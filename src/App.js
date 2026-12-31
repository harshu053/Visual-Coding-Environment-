import React, { useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import MidArea from "./components/MidArea";
import PreviewArea from "./components/PreviewArea";
import SpritePanel from "./components/SpritePanel";
import { createBlock } from "./engine/blockDefs";
import { updateBlockParam, removeBlockById, extractBlock, addBlockToContainer } from "./engine/scriptUtils";
import { stepSprite, resetRunState } from "./engine/runner";
import { isColliding } from "./engine/collision";

const TICK_MS = 50;

function createSprite(index) {
  const pairIndex = Math.floor(index / 2);
  return {
    id: "sprite-" + Math.random().toString(36).slice(2, 10),
    name: "Sprite " + (index + 1),
    hue: (index * 70) % 360,
    x: index % 2 === 0 ? -150 : 150,
    y: pairIndex * 60,
    direction: 0,
    script: [],
    topIndex: 0,
    repeatIndex: 0,
    waitUntil: null,
    bubble: null,
  };
}

function applyCollisions(sprites, collidingPairs) {
  const stillColliding = new Set();
  let result = sprites;

  for (let i = 0; i < sprites.length; i++) {
    for (let j = i + 1; j < sprites.length; j++) {
      const a = sprites[i];
      const b = sprites[j];
      const pairKey = a.id + "::" + b.id;

      if (!isColliding(a, b)) continue;
      stillColliding.add(pairKey);

      if (!collidingPairs.has(pairKey)) {
        result = result.map((sprite) => {
          if (sprite.id === a.id) return { ...resetRunState(sprite), script: b.script };
          if (sprite.id === b.id) return { ...resetRunState(sprite), script: a.script };
          return sprite;
        });
      }
    }
  }

  collidingPairs.clear();
  stillColliding.forEach((key) => collidingPairs.add(key));
  return result;
}

export default function App() {
  const [sprites, setSprites] = useState(() => [createSprite(0)]);
  const [selectedSpriteId, setSelectedSpriteId] = useState(() => sprites[0].id);
  const [isPlaying, setIsPlaying] = useState(false);

  const spritesRef = useRef(sprites);
  const collidingPairsRef = useRef(new Set());
  const accumulatedMsRef = useRef(0);
  const lastFrameTimeRef = useRef(null);
  const animationFrameRef = useRef(null);
  const isPlayingRef = useRef(false);

  function updateSprites(updater) {
    const next = updater(spritesRef.current);
    spritesRef.current = next;
    setSprites(next);
  }

  const selectedSprite = sprites.find((sprite) => sprite.id === selectedSpriteId) || null;

  function handleAddSprite() {
    const newSprite = createSprite(spritesRef.current.length);
    updateSprites((prev) => [...prev, newSprite]);
    setSelectedSpriteId(newSprite.id);
  }

  function handleChangeParam(blockId, field, value) {
    updateSprites((prev) =>
      prev.map((sprite) =>
        sprite.id === selectedSpriteId
          ? { ...sprite, script: updateBlockParam(sprite.script, blockId, field, value) }
          : sprite
      )
    );
  }

  function handleDeleteBlock(blockId) {
    updateSprites((prev) =>
      prev.map((sprite) =>
        sprite.id === selectedSpriteId ? { ...sprite, script: removeBlockById(sprite.script, blockId) } : sprite
      )
    );
  }

  function handleDropBlock(data, targetContainerId) {
    updateSprites((prev) =>
      prev.map((sprite) => {
        if (sprite.id !== selectedSpriteId) return sprite;

        let newBlock;
        let script = sprite.script;

        if (data.source === "palette") {
          newBlock = createBlock(data.blockType);
        } else if (data.source === "workspace") {
          const extracted = extractBlock(script, data.blockId);
          if (!extracted.block) return sprite;
          newBlock = extracted.block;
          script = extracted.script;
        } else {
          return sprite;
        }

        if (targetContainerId && newBlock.type === "control.repeat") return sprite;

        const newScript = targetContainerId
          ? addBlockToContainer(script, targetContainerId, newBlock)
          : [...script, newBlock];

        return { ...sprite, script: newScript };
      })
    );
  }

  function handleTogglePlay() {
    if (isPlaying) {
      isPlayingRef.current = false;
      setIsPlaying(false);
      updateSprites((prev) => prev.map(resetRunState));
    } else {
      collidingPairsRef.current = new Set();
      updateSprites((prev) => prev.map(resetRunState));
      isPlayingRef.current = true;
      setIsPlaying(true);
    }
  }

  useEffect(() => {
    if (!isPlaying) return;

    isPlayingRef.current = true;
    lastFrameTimeRef.current = null;

    function tick(now) {
      if (!isPlayingRef.current) return;

      if (lastFrameTimeRef.current === null) lastFrameTimeRef.current = now;
      accumulatedMsRef.current += now - lastFrameTimeRef.current;
      lastFrameTimeRef.current = now;

      let current = spritesRef.current;

      if (accumulatedMsRef.current >= TICK_MS) {
        accumulatedMsRef.current = 0;
        current = current.map((sprite) => stepSprite(sprite, Date.now()));
      }

      current = applyCollisions(current, collidingPairsRef.current);

      spritesRef.current = current;
      setSprites(current);

      animationFrameRef.current = requestAnimationFrame(tick);
    }

    animationFrameRef.current = requestAnimationFrame(tick);

    return () => {
      isPlayingRef.current = false;
      cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isPlaying]);

  return (
    <div className="bg-blue-100 pt-6 font-sans">
      <div className="h-screen overflow-hidden flex flex-row">
        <div className="flex-1 h-screen overflow-hidden flex flex-row bg-white border-t border-r border-gray-200 rounded-tr-xl mr-2">
          <Sidebar />
          <MidArea
            sprite={selectedSprite}
            onChangeParam={handleChangeParam}
            onDelete={handleDeleteBlock}
            onDropBlock={handleDropBlock}
          />
        </div>

        <div className="w-1/3 h-screen overflow-hidden flex flex-col bg-white border-t border-l border-gray-200 rounded-tl-xl ml-2">
          <PreviewArea
            sprites={sprites}
            selectedSpriteId={selectedSpriteId}
            onSelectSprite={setSelectedSpriteId}
            isPlaying={isPlaying}
            onTogglePlay={handleTogglePlay}
          />
          <SpritePanel
            sprites={sprites}
            selectedSpriteId={selectedSpriteId}
            onSelect={setSelectedSpriteId}
            onAddSprite={handleAddSprite}
          />
        </div>
      </div>
    </div>
  );
}
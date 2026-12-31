import { clampToStage } from "./collision";

function getCurrentBlock(sprite) {
  const topBlock = sprite.script[sprite.topIndex];
  if (!topBlock) return null;

  if (topBlock.type === "control.repeat") {
    if (topBlock.children.length === 0) return null;
    return topBlock.children[sprite.repeatIndex];
  }

  return topBlock;
}

function advance(sprite) {
  const topBlock = sprite.script[sprite.topIndex];

  if (topBlock && topBlock.type === "control.repeat" && topBlock.children.length > 0) {
    const nextRepeatIndex = (sprite.repeatIndex + 1) % topBlock.children.length;
    return { ...sprite, repeatIndex: nextRepeatIndex };
  }

  return { ...sprite, topIndex: sprite.topIndex + 1, repeatIndex: 0 };
}

export function stepSprite(sprite, now) {
  if (sprite.waitUntil !== null) {
    if (now < sprite.waitUntil) return sprite;
    return advance({ ...sprite, waitUntil: null, bubble: null });
  }

  const block = getCurrentBlock(sprite);
  if (!block) return sprite;

  switch (block.type) {
    case "motion.move": {
      const steps = Number(block.params.steps) || 0;
      const radians = (sprite.direction * Math.PI) / 180;
      const { x, y } = clampToStage(
        sprite.x + steps * Math.cos(radians),
        sprite.y + steps * Math.sin(radians)
      );
      return advance({ ...sprite, x, y });
    }

    case "motion.turn": {
      const degrees = Number(block.params.degrees) || 0;
      return advance({ ...sprite, direction: sprite.direction + degrees });
    }

    case "motion.goto": {
      const { x, y } = clampToStage(Number(block.params.x) || 0, Number(block.params.y) || 0);
      return advance({ ...sprite, x, y });
    }

    case "looks.say":
    case "looks.think": {
      const seconds = Number(block.params.seconds) || 1;
      return {
        ...sprite,
        bubble: { kind: block.type === "looks.say" ? "say" : "think", text: block.params.text },
        waitUntil: now + seconds * 1000,
      };
    }

    default:
      return advance(sprite);
  }
}

export function resetRunState(sprite) {
  return { ...sprite, topIndex: 0, repeatIndex: 0, waitUntil: null, bubble: null };
}
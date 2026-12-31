import React from "react";
import CatSprite from "./CatSprite";
import { SPRITE_SIZE, CAT_NATURAL_SIZE } from "../engine/collision";

const SCALE = SPRITE_SIZE / CAT_NATURAL_SIZE;

export default function Sprite({ sprite, isSelected, onSelect }) {
  const outerStyle = {
    position: "absolute",
    left: "50%",
    top: "50%",
    width: SPRITE_SIZE,
    height: SPRITE_SIZE,
    transform: `translate(-50%, -50%) translate(${sprite.x}px, ${sprite.y}px)`,
  };

  const innerStyle = {
    width: CAT_NATURAL_SIZE,
    height: CAT_NATURAL_SIZE,
    transform: `scale(${SCALE}) rotate(${sprite.direction}deg)`,
    filter: `hue-rotate(${sprite.hue}deg)`,
  };

  return (
    <div style={outerStyle} onClick={onSelect} className="cursor-pointer">
      <div style={innerStyle} className={isSelected ? "rounded-full ring-2 ring-blue-400" : ""}>
        <CatSprite />
      </div>

      {sprite.bubble && (
        <div
          style={{ position: "absolute", left: "50%", top: -24, transform: "translateX(-50%)" }}
          className={`whitespace-nowrap text-xs px-2 py-1 bg-white border border-gray-400 ${
            sprite.bubble.kind === "think" ? "rounded-full" : "rounded"
          }`}
        >
          {sprite.bubble.text}
        </div>
      )}
    </div>
  );
}
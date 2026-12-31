import React from "react";
import CatSprite from "./CatSprite";
import Icon from "./Icon";
import { CAT_NATURAL_SIZE } from "../engine/collision";

const THUMB_SIZE = 32;
const THUMB_SCALE = THUMB_SIZE / CAT_NATURAL_SIZE;

export default function SpritePanel({ sprites, selectedSpriteId, onSelect, onAddSprite }) {
  return (
    <div className="border-t border-gray-200 p-2 flex flex-row flex-wrap items-center gap-2">
      {sprites.map((sprite) => (
        <button
          key={sprite.id}
          onClick={() => onSelect(sprite.id)}
          className={`flex flex-col items-center p-1 rounded border ${
            sprite.id === selectedSpriteId ? "border-blue-500 bg-blue-50" : "border-gray-200"
          }`}
        >
          <div style={{ width: THUMB_SIZE, height: THUMB_SIZE, overflow: "hidden" }}>
            <div
              style={{
                width: CAT_NATURAL_SIZE,
                height: CAT_NATURAL_SIZE,
                transform: `scale(${THUMB_SCALE})`,
                transformOrigin: "top left",
                filter: `hue-rotate(${sprite.hue}deg)`,
              }}
            >
              <CatSprite />
            </div>
          </div>
          <span className="text-xs mt-1">{sprite.name}</span>
        </button>
      ))}

      <button
        onClick={onAddSprite}
        className="flex flex-col items-center justify-center p-2 rounded border border-dashed border-gray-300 text-gray-500"
      >
        <Icon name="plus" size={18} />
        <span className="text-xs mt-1">Add</span>
      </button>
    </div>
  );
}
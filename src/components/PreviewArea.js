import React from "react";
import Sprite from "./Sprite";
import Icon from "./Icon";
import { STAGE_WIDTH, STAGE_HEIGHT } from "../engine/collision";

export default function PreviewArea({ sprites, selectedSpriteId, onSelectSprite, isPlaying, onTogglePlay }) {
  return (
    <div className="flex-1 overflow-y-auto p-2 flex flex-col items-center">
      <div className="w-full flex flex-row justify-end mb-2">
        <button
          onClick={onTogglePlay}
          className={`flex flex-row items-center px-3 py-1 rounded text-white text-sm ${
            isPlaying ? "bg-red-500" : "bg-green-500"
          }`}
        >
          <Icon name={isPlaying ? "stop" : "play"} size={14} className="mr-1" />
          {isPlaying ? "Stop" : "Play"}
        </button>
      </div>

      <div
        style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT, position: "relative" }}
        className="bg-blue-50 border border-gray-300 overflow-hidden"
      >
        {sprites.map((sprite) => (
          <Sprite
            key={sprite.id}
            sprite={sprite}
            isSelected={sprite.id === selectedSpriteId}
            onSelect={() => onSelectSprite(sprite.id)}
          />
        ))}
      </div>
    </div>
  );
}
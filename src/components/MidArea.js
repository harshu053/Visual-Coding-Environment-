import React from "react";
import ScriptBlock from "./blocks/ScriptBlock";

export default function MidArea({ sprite, onChangeParam, onDelete, onDropBlock }) {
  function handleDrop(event) {
    event.preventDefault();
    const raw = event.dataTransfer.getData("text/plain");
    if (!raw) return;
    onDropBlock(JSON.parse(raw), null);
  }

  if (!sprite) {
    return <div className="flex-1 h-full overflow-auto p-4 text-gray-400">Add a sprite to get started.</div>;
  }

  return (
    <div
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
      className="flex-1 h-full overflow-auto p-4"
    >
      <div className="font-bold mb-2">{sprite.name}'s script</div>

      {sprite.script.length === 0 && (
        <div className="text-gray-400 text-sm">Drag blocks from the left to build {sprite.name}'s script.</div>
      )}

      {sprite.script.map((block) => (
        <ScriptBlock
          key={block.id}
          block={block}
          onChangeParam={onChangeParam}
          onDelete={onDelete}
          onDropBlock={onDropBlock}
        />
      ))}
    </div>
  );
}
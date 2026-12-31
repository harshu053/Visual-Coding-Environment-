import React from "react";
import { getBlockDef } from "../../engine/blockDefs";

export default function ScriptBlock({ block, onChangeParam, onDelete, onDropBlock }) {
  const def = getBlockDef(block.type);

  function handleDragStart(event) {
    event.dataTransfer.setData("text/plain", JSON.stringify({ source: "workspace", blockId: block.id }));
    event.stopPropagation();
  }

  function handleChildDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    const raw = event.dataTransfer.getData("text/plain");
    if (!raw) return;
    onDropBlock(JSON.parse(raw), block.id);
  }

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className={`${def.color} text-white text-sm rounded px-2 py-1 my-1 cursor-move`}
    >
      <div className="flex flex-row flex-wrap items-center">
        {def.text.map((part, index) =>
          typeof part === "string" ? (
            <span key={index} className="mx-1">
              {part}
            </span>
          ) : (
            <input
              key={index}
              type={part.inputType}
              value={block.params[part.field]}
              draggable={false}
              onMouseDown={(event) => event.stopPropagation()}
              onClick={(event) => event.stopPropagation()}
              onChange={(event) => onChangeParam(block.id, part.field, event.target.value)}
              className="w-14 border border-gray-300 text-black rounded px-1 mx-1"
            />
          )
        )}
        <button
          onMouseDown={(event) => event.stopPropagation()}
          onClick={() => onDelete(block.id)}
          className="ml-auto text-white font-bold px-1"
        >
          ×
        </button>
      </div>

      {def.isContainer && (
        <div
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleChildDrop}
          className="ml-4 mt-1 p-1 border-2 border-dashed border-yellow-200"
          style={{ minHeight: "2rem" }}
        >
          {block.children.length === 0 && <div className="text-xs opacity-80">Drop blocks here</div>}
          {block.children.map((child) => (
            <ScriptBlock
              key={child.id}
              block={child}
              onChangeParam={onChangeParam}
              onDelete={onDelete}
              onDropBlock={onDropBlock}
            />
          ))}
        </div>
      )}
    </div>
  );
}
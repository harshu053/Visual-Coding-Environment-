import React from "react";
import { BLOCK_DEFS } from "../engine/blockDefs";

const CATEGORY_LABELS = { motion: "Motion", looks: "Looks", control: "Controls" };
const CATEGORIES = ["motion", "looks", "control"];

export default function Sidebar() {
  function handleDragStart(event, blockType) {
    event.dataTransfer.setData("text/plain", JSON.stringify({ source: "palette", blockType }));
  }

  return (
    <div className="w-60 flex-none h-full overflow-y-auto flex flex-col items-start p-2 border-r border-gray-200">
      {CATEGORIES.map((category) => (
        <React.Fragment key={category}>
          <div className="font-bold mt-2">{CATEGORY_LABELS[category]}</div>
          {BLOCK_DEFS.filter((def) => def.category === category).map((def) => (
            <div
              key={def.type}
              draggable
              onDragStart={(event) => handleDragStart(event, def.type)}
              className={`${def.color} text-white px-2 py-1 my-1 text-sm cursor-pointer rounded flex flex-row flex-wrap items-center`}
            >
              {def.text.map((part, index) =>
                typeof part === "string" ? (
                  <span key={index} className="mx-1">
                    {part}
                  </span>
                ) : (
                  <span key={index} className="mx-1 italic opacity-80">
                    {def.defaultParams[part.field]}
                  </span>
                )
              )}
            </div>
          ))}
        </React.Fragment>
      ))}
    </div>
  );
}
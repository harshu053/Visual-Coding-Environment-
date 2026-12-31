export const BLOCK_DEFS = [
  {
    type: "motion.move",
    category: "motion",
    color: "bg-blue-500",
    text: ["Move", { field: "steps", inputType: "number" }, "steps"],
    defaultParams: { steps: 10 },
  },
  {
    type: "motion.turn",
    category: "motion",
    color: "bg-blue-500",
    text: ["Turn", { field: "degrees", inputType: "number" }, "degrees"],
    defaultParams: { degrees: 15 },
  },
  {
    type: "motion.goto",
    category: "motion",
    color: "bg-blue-500",
    text: [
      "Go to x:",
      { field: "x", inputType: "number" },
      "y:",
      { field: "y", inputType: "number" },
    ],
    defaultParams: { x: 0, y: 0 },
  },
  {
    type: "looks.say",
    category: "looks",
    color: "bg-purple-500",
    text: [
      "Say",
      { field: "text", inputType: "text" },
      "for",
      { field: "seconds", inputType: "number" },
      "sec",
    ],
    defaultParams: { text: "Hello!", seconds: 2 },
  },
  {
    type: "looks.think",
    category: "looks",
    color: "bg-purple-500",
    text: [
      "Think",
      { field: "text", inputType: "text" },
      "for",
      { field: "seconds", inputType: "number" },
      "sec",
    ],
    defaultParams: { text: "Hmm...", seconds: 2 },
  },
  {
    type: "control.repeat",
    category: "control",
    color: "bg-yellow-600",
    text: ["Repeat animation"],
    defaultParams: {},
    isContainer: true, 
  },
];

export function getBlockDef(type) {
  return BLOCK_DEFS.find((def) => def.type === type);
}

let nextId = 1;

export function createBlock(type) {
  const def = getBlockDef(type);
  const block = {
    id: "block-" + nextId++,
    type,
    params: { ...def.defaultParams },
  };
  if (def.isContainer) {
    block.children = [];
  }
  return block;
}
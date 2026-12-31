export function updateBlockParam(blocks, blockId, field, value) {
  return blocks.map((block) => {
    if (block.id === blockId) {
      return { ...block, params: { ...block.params, [field]: value } };
    }
    if (block.children) {
      return { ...block, children: updateBlockParam(block.children, blockId, field, value) };
    }
    return block;
  });
}

export function removeBlockById(blocks, blockId) {
  return blocks
    .filter((block) => block.id !== blockId)
    .map((block) =>
      block.children ? { ...block, children: removeBlockById(block.children, blockId) } : block
    );
}

export function findBlockById(blocks, blockId) {
  for (const block of blocks) {
    if (block.id === blockId) return block;
    if (block.children) {
      const found = findBlockById(block.children, blockId);
      if (found) return found;
    }
  }
  return null;
}

export function extractBlock(blocks, blockId) {
  const block = findBlockById(blocks, blockId);
  const script = removeBlockById(blocks, blockId);
  return { block, script };
}

export function addBlockToContainer(blocks, containerId, newBlock) {
  return blocks.map((block) => {
    if (block.id === containerId && block.children) {
      return { ...block, children: [...block.children, newBlock] };
    }
    if (block.children) {
      return { ...block, children: addBlockToContainer(block.children, containerId, newBlock) };
    }
    return block;
  });
}
import { v4 as uuidv4 } from "uuid";

export const cleanAndTransformBlocks = (blocksJson) => {
  const blocks = JSON.parse(JSON.stringify(blocksJson));

  const assignIds = (b) => {
    b.forEach((block) => {
      block.id = uuidv4();
      if (block.innerBlocks) {
        assignIds(block.innerBlocks);
      }
    });
  };

  assignIds(blocks);

  return blocks;
};

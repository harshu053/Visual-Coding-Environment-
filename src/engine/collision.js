export const STAGE_WIDTH = 480;        
export const STAGE_HEIGHT = 360;       
export const SPRITE_SIZE = 60;         
export const CAT_NATURAL_SIZE = 100;   


export function clampToStage(x, y) {
  const half = SPRITE_SIZE / 2;
  const maxX = STAGE_WIDTH / 2 - half;
  const maxY = STAGE_HEIGHT / 2 - half;
  return {
    x: Math.max(-maxX, Math.min(maxX, x)),
    y: Math.max(-maxY, Math.min(maxY, y)),
  };
}


export function isColliding(a, b) {
  return Math.abs(a.x - b.x) < SPRITE_SIZE && Math.abs(a.y - b.y) < SPRITE_SIZE;
}
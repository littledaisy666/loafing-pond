import type { DuckState, Viewport } from '@loafing-pond/shared';

export function isDuckInViewport(duck: DuckState, viewport: Viewport) {
  return (
    duck.x >= viewport.x &&
    duck.x <= viewport.x + viewport.width &&
    duck.y >= viewport.y &&
    duck.y <= viewport.y + viewport.height
  );
}

export function worldToScreen(
  x: number,
  y: number,
  viewport: Viewport,
  canvasWidth: number,
  canvasHeight: number,
) {
  return {
    x: ((x - viewport.x) / viewport.width) * canvasWidth,
    y: ((y - viewport.y) / viewport.height) * canvasHeight,
  };
}

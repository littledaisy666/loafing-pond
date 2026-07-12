import type { PoolWorld, Viewport } from '@loafing-pond/shared';
import { viewportHeight, viewportWidth } from './constants.js';

export function createWorld(onlineCount: number): PoolWorld {
  const safeCount = Math.max(1, onlineCount);
  const columns = Math.ceil(Math.sqrt(safeCount));
  const rows = Math.ceil(safeCount / columns);

  return {
    width: columns * viewportWidth,
    height: rows * viewportHeight,
    columns,
    rows,
    viewportWidth,
    viewportHeight,
  };
}

export function createViewportForWorld(index: number, world: PoolWorld): Viewport {
  const column = index % world.columns;
  const row = Math.floor(index / world.columns);

  return {
    x: column * viewportWidth,
    y: row * viewportHeight,
    width: viewportWidth,
    height: viewportHeight,
    index,
  };
}

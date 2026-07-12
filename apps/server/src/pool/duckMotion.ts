import type { DuckState, PoolWorld } from '@loafing-pond/shared';
import { duckPadding } from './constants.js';

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

export function randomPoint(world: PoolWorld) {
  const maxX = Math.max(duckPadding, world.width - duckPadding);
  const maxY = Math.max(duckPadding, world.height - duckPadding);

  return {
    x: randomBetween(duckPadding, maxX),
    y: randomBetween(duckPadding, maxY),
  };
}

export function createDuck(id: string, world: PoolWorld): DuckState {
  const position = randomPoint(world);
  const target = randomPoint(world);

  return {
    id,
    x: position.x,
    y: position.y,
    targetX: target.x,
    targetY: target.y,
    speed: randomBetween(42, 68),
    angle: Math.atan2(target.y - position.y, target.x - position.x),
    updatedAt: Date.now(),
  };
}

export function moveDuck(duck: DuckState, world: PoolWorld, deltaSeconds: number): DuckState {
  const dx = duck.targetX - duck.x;
  const dy = duck.targetY - duck.y;
  const distance = Math.hypot(dx, dy);
  let targetX = duck.targetX;
  let targetY = duck.targetY;

  if (distance < 18) {
    const target = randomPoint(world);
    targetX = target.x;
    targetY = target.y;
  }

  const nextDx = targetX - duck.x;
  const nextDy = targetY - duck.y;
  const nextDistance = Math.max(1, Math.hypot(nextDx, nextDy));
  const step = Math.min(nextDistance, duck.speed * deltaSeconds);
  const x = clamp(duck.x + (nextDx / nextDistance) * step, duckPadding, Math.max(duckPadding, world.width - duckPadding));
  const y = clamp(duck.y + (nextDy / nextDistance) * step, duckPadding, Math.max(duckPadding, world.height - duckPadding));

  return {
    ...duck,
    x,
    y,
    targetX,
    targetY,
    angle: Math.atan2(nextDy, nextDx),
    updatedAt: Date.now(),
  };
}

export function keepDuckInsideWorld(duck: DuckState, world: PoolWorld): DuckState {
  return {
    ...duck,
    x: clamp(duck.x, duckPadding, Math.max(duckPadding, world.width - duckPadding)),
    y: clamp(duck.y, duckPadding, Math.max(duckPadding, world.height - duckPadding)),
    targetX: clamp(duck.targetX, duckPadding, Math.max(duckPadding, world.width - duckPadding)),
    targetY: clamp(duck.targetY, duckPadding, Math.max(duckPadding, world.height - duckPadding)),
  };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

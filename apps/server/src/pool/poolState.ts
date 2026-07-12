import type { DuckState, PoolStatePayload, PoolWorld, Viewport } from '@loafing-pond/shared';
import { maxDuckCount } from './constants.js';
import { createDuck, keepDuckInsideWorld, moveDuck } from './duckMotion.js';
import { createViewportForWorld, createWorld } from './viewportAllocator.js';

export interface ClientState {
  id: string;
  socketId: string;
  joinedAt: number;
  viewport: Viewport;
}

export interface PoolState {
  world: PoolWorld;
  clients: ClientState[];
  ducks: DuckState[];
}

export const poolState: PoolState = {
  world: createWorld(0),
  clients: [],
  ducks: [],
};

let nextClientId = 1;
let nextDuckId = 1;

export function addClient(socketId: string): ClientState {
  const client: ClientState = {
    id: `client-${nextClientId}`,
    socketId,
    joinedAt: Date.now(),
    viewport: createViewportForWorld(poolState.clients.length, poolState.world),
  };
  nextClientId += 1;
  poolState.clients.push(client);
  reconcilePoolForOnlineCount();
  return client;
}

export function removeClient(socketId: string) {
  poolState.clients = poolState.clients.filter((client) => client.socketId !== socketId);
  reconcilePoolForOnlineCount();
}

export function reconcilePoolForOnlineCount() {
  poolState.world = createWorld(poolState.clients.length);
  poolState.clients = poolState.clients.map((client, index) => ({
    ...client,
    viewport: createViewportForWorld(index, poolState.world),
  }));

  const desiredDuckCount = getDuckCount(poolState.clients.length);
  while (poolState.ducks.length < desiredDuckCount) {
    poolState.ducks.push(createDuck(`duck-${nextDuckId}`, poolState.world));
    nextDuckId += 1;
  }
  if (poolState.ducks.length > desiredDuckCount) {
    poolState.ducks = poolState.ducks.slice(0, desiredDuckCount);
  }
  poolState.ducks = poolState.ducks.map((duck) => keepDuckInsideWorld(duck, poolState.world));
}

export function tickPool(deltaSeconds: number) {
  poolState.ducks = poolState.ducks.map((duck) => moveDuck(duck, poolState.world, deltaSeconds));
}

export function getDuckCount(onlineCount: number) {
  return Math.min(maxDuckCount, Math.max(1, Math.ceil(Math.max(1, onlineCount) / 10)));
}

export function createPoolStatePayload(): PoolStatePayload {
  return {
    onlineCount: poolState.clients.length,
    world: poolState.world,
    ducks: poolState.ducks,
    serverTime: Date.now(),
  };
}

export function findClient(socketId: string) {
  return poolState.clients.find((client) => client.socketId === socketId);
}

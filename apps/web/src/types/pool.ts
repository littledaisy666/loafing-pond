import type { DuckState, PoolWorld, Viewport } from '@loafing-pond/shared';

export interface DuckVisualState {
  x: number;
  y: number;
  angle: number;
  bob: number;
}

export interface Ripple {
  x: number;
  y: number;
  bornAt: number;
  lifeMs: number;
  maxRadius: number;
}

export interface ClientPoolState {
  clientId: string | null;
  onlineCount: number;
  duckCount: number;
  world: PoolWorld | null;
  viewport: Viewport | null;
  ducks: DuckState[];
}

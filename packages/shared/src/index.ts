export interface PoolWorld {
  width: number;
  height: number;
  columns: number;
  rows: number;
  viewportWidth: number;
  viewportHeight: number;
}

export interface Viewport {
  x: number;
  y: number;
  width: number;
  height: number;
  index: number;
}

export interface DuckState {
  id: string;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  speed: number;
  angle: number;
  updatedAt: number;
}

export interface ServerStatusPayload {
  onlineCount: number;
  duckCount: number;
  serverTime: number;
}

export interface WelcomePayload {
  clientId: string;
  onlineCount: number;
  world: PoolWorld;
  viewport: Viewport;
  ducks: DuckState[];
  serverTime: number;
}

export interface ViewportAssignedPayload {
  viewport: Viewport;
  world: PoolWorld;
  serverTime: number;
}

export interface PoolStatePayload {
  onlineCount: number;
  world: PoolWorld;
  ducks: DuckState[];
  serverTime: number;
}

export interface OnlineCountPayload {
  onlineCount: number;
  duckCount: number;
  serverTime: number;
}

export interface ConnectionStatus {
  connected: boolean;
  onlineCount: number;
  duckCount: number;
}

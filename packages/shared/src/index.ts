export interface ServerStatusPayload {
  onlineCount: number;
  serverTime: number;
}

export interface ConnectionStatus {
  connected: boolean;
  onlineCount: number;
}

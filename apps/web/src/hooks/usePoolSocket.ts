import { useEffect, useMemo, useState } from 'react';
import { io } from 'socket.io-client';
import type {
  OnlineCountPayload,
  PoolStatePayload,
  ServerStatusPayload,
  ViewportAssignedPayload,
  WelcomePayload,
} from '@loafing-pond/shared';
import type { ClientPoolState } from '../types/pool';

const socketUrl = import.meta.env.VITE_SOCKET_URL ?? 'http://localhost:4000';

const initialPoolState: ClientPoolState = {
  clientId: null,
  onlineCount: 0,
  duckCount: 0,
  world: null,
  viewport: null,
  ducks: [],
};

export function usePoolSocket() {
  const [connected, setConnected] = useState(false);
  const [poolState, setPoolState] = useState<ClientPoolState>(initialPoolState);

  useEffect(() => {
    const socket = io(socketUrl, {
      transports: ['websocket'],
    });

    socket.on('connect', () => {
      setConnected(true);
    });

    socket.on('disconnect', () => {
      setConnected(false);
    });

    socket.on('server:welcome', (payload: WelcomePayload) => {
      setPoolState({
        clientId: payload.clientId,
        onlineCount: payload.onlineCount,
        duckCount: payload.ducks.length,
        world: payload.world,
        viewport: payload.viewport,
        ducks: payload.ducks,
      });
    });

    socket.on('server:status', (payload: ServerStatusPayload) => {
      setPoolState((current) => ({
        ...current,
        onlineCount: payload.onlineCount,
        duckCount: payload.duckCount,
      }));
    });

    socket.on('server:online_count', (payload: OnlineCountPayload) => {
      setPoolState((current) => ({
        ...current,
        onlineCount: payload.onlineCount,
        duckCount: payload.duckCount,
      }));
    });

    socket.on('server:viewport_assigned', (payload: ViewportAssignedPayload) => {
      setPoolState((current) => ({
        ...current,
        world: payload.world,
        viewport: payload.viewport,
      }));
    });

    socket.on('server:pool_state', (payload: PoolStatePayload) => {
      setPoolState((current) => ({
        ...current,
        onlineCount: payload.onlineCount,
        duckCount: payload.ducks.length,
        world: payload.world,
        ducks: payload.ducks,
      }));
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return useMemo(
    () => ({
      connected,
      ...poolState,
    }),
    [connected, poolState],
  );
}

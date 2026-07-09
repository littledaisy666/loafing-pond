import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import type { ServerStatusPayload } from '@loafing-pond/shared';

const socketUrl = import.meta.env.VITE_SOCKET_URL ?? 'http://localhost:4000';

export function usePoolSocket() {
  const [connected, setConnected] = useState(false);
  const [onlineCount, setOnlineCount] = useState(0);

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

    socket.on('server:status', (payload: ServerStatusPayload) => {
      setOnlineCount(payload.onlineCount);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return { connected, onlineCount };
}

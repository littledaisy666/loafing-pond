import express from 'express';
import { createServer } from 'node:http';
import { Server } from 'socket.io';
import type { OnlineCountPayload, ServerStatusPayload, ViewportAssignedPayload, WelcomePayload } from '@loafing-pond/shared';
import { config, isOriginAllowed } from './config.js';
import { broadcastIntervalMs, tickIntervalMs } from './pool/constants.js';
import {
  addClient,
  createPoolStatePayload,
  findClient,
  poolState,
  removeClient,
  tickPool,
} from './pool/poolState.js';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: (origin: string | undefined, callback: (error: Error | null, success?: boolean) => void) => {
      if (isOriginAllowed(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error(`Origin ${origin} is not allowed by CORS`));
    },
    methods: ['GET', 'POST'],
  },
});

app.use((_request, response, next) => {
  const origin = _request.header('origin');
  if (isOriginAllowed(origin)) {
    response.header('Access-Control-Allow-Origin', origin ?? config.allowedOrigins[0] ?? '*');
  }
  response.header('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  response.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

app.get('/health', (_request, response) => {
  response.json({
    ok: true,
    onlineCount: poolState.clients.length,
    duckCount: poolState.ducks.length,
    world: poolState.world,
    serverTime: Date.now(),
  });
});

const emitOnlineCount = () => {
  const payload: OnlineCountPayload = {
    onlineCount: poolState.clients.length,
    duckCount: poolState.ducks.length,
    serverTime: Date.now(),
  };
  io.emit('server:online_count', payload);
};

const emitServerStatus = () => {
  const payload: ServerStatusPayload = {
    onlineCount: poolState.clients.length,
    duckCount: poolState.ducks.length,
    serverTime: Date.now(),
  };
  io.emit('server:status', payload);
};

const emitViewportAssignments = () => {
  for (const client of poolState.clients) {
    const payload: ViewportAssignedPayload = {
      viewport: client.viewport,
      world: poolState.world,
      serverTime: Date.now(),
    };
    io.to(client.socketId).emit('server:viewport_assigned', payload);
  }
};

const emitWelcome = (socketId: string) => {
  const client = findClient(socketId);
  if (!client) return;

  const payload: WelcomePayload = {
    clientId: client.id,
    onlineCount: poolState.clients.length,
    world: poolState.world,
    viewport: client.viewport,
    ducks: poolState.ducks,
    serverTime: Date.now(),
  };
  io.to(socketId).emit('server:welcome', payload);
};

const syncPresence = () => {
  emitOnlineCount();
  emitServerStatus();
  emitViewportAssignments();
};

let lastTickAt = Date.now();
setInterval(() => {
  const now = Date.now();
  const deltaSeconds = (now - lastTickAt) / 1000;
  lastTickAt = now;
  tickPool(deltaSeconds);
}, tickIntervalMs);

setInterval(() => {
  io.emit('server:pool_state', createPoolStatePayload());
}, broadcastIntervalMs);

io.on('connection', (socket) => {
  const client = addClient(socket.id);
  console.log(`[socket] connected ${socket.id} as ${client.id}`);
  emitWelcome(socket.id);
  syncPresence();

  socket.on('disconnect', (reason) => {
    removeClient(socket.id);
    console.log(`[socket] disconnected ${socket.id}: ${reason}`);
    syncPresence();
  });
});

httpServer.listen(config.port, () => {
  console.log(`Loafing Pond server listening on http://localhost:${config.port}`);
});

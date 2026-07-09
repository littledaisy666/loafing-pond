import express from 'express';
import { createServer } from 'node:http';
import { Server } from 'socket.io';
import type { ServerStatusPayload } from '@loafing-pond/shared';
import { config } from './config.js';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: config.clientOrigin,
    methods: ['GET', 'POST'],
  },
});

app.use((_request, response, next) => {
  response.header('Access-Control-Allow-Origin', config.clientOrigin);
  response.header('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  response.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

app.get('/health', (_request, response) => {
  response.json({ ok: true, onlineCount: io.engine.clientsCount, serverTime: Date.now() });
});

const broadcastStatus = () => {
  const payload: ServerStatusPayload = {
    onlineCount: io.engine.clientsCount,
    serverTime: Date.now(),
  };
  io.emit('server:status', payload);
};

io.on('connection', (socket) => {
  console.log(`[socket] connected ${socket.id}`);
  socket.emit('server:status', {
    onlineCount: io.engine.clientsCount,
    serverTime: Date.now(),
  } satisfies ServerStatusPayload);
  broadcastStatus();

  socket.on('disconnect', (reason) => {
    console.log(`[socket] disconnected ${socket.id}: ${reason}`);
    broadcastStatus();
  });
});

httpServer.listen(config.port, () => {
  console.log(`Loafing Pond server listening on http://localhost:${config.port}`);
});

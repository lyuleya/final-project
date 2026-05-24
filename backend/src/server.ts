import { createServer } from 'http';
import { app } from './app.js';
import { env } from './config/env.js';
import { initSocketServer } from './socket/socket.js';
import { challengesService } from './services/challenges.service.js';

const httpServer = createServer(app);

initSocketServer(httpServer);

setInterval(() => {
  void challengesService.expireOverdueDuels();
}, 60_000);

httpServer.listen(env.port, () => {
  console.log(`Server started: http://localhost:${env.port}`);
});
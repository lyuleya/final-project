import type { Server as HttpServer } from 'http';
import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { chatRepository } from '../repositories/chat.repository.js';

type JwtPayload = {
  userId: number;
};

let io: Server | null = null;

function getJwtSecret(): string {
  return env.jwt.secret;
}

export function initSocketServer(httpServer: HttpServer) {
  io = new Server(httpServer, {
    cors: {
      origin: env.clientUrl,
      credentials: true,
    },
  });

  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth.token;

      if (typeof token !== 'string' || !token.trim()) {
        next(new Error('Unauthorized'));
        return;
      }

      const decoded = jwt.verify(token, getJwtSecret()) as JwtPayload;

      socket.data.userId = decoded.userId;

      next();
    } catch {
      next(new Error('Unauthorized'));
    }
  });

  io.on('connection', (socket) => {
    socket.join(`user:${socket.data.userId}`);

    socket.on('join_conversation', async (conversationId: number) => {
      if (!Number.isInteger(conversationId)) {
        return;
      }

      const participant = await chatRepository.isUserParticipant(
        conversationId,
        socket.data.userId,
      );

      if (!participant) {
        return;
      }

      socket.join(`conversation:${conversationId}`);
    });

    socket.on('leave_conversation', (conversationId: number) => {
      if (!Number.isInteger(conversationId)) {
        return;
      }

      socket.leave(`conversation:${conversationId}`);
    });
  });

  return io;
}

export function getIo() {
  if (!io) {
    throw new Error('Socket.io server is not initialized');
  }

  return io;
}

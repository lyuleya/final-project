import type { NextFunction, Request, Response } from 'express';
import { chatService } from '../services/chat.service.js';
import { parseIdOrThrow } from '../utils/parse-id.js';
import { getIo } from '../socket/socket.js';

export const chatController = {
  async getOrCreateDirectConversation(
    request: Request,
    response: Response,
    next: NextFunction,
  ) {
    try {
      const otherUserId = parseIdOrThrow(
        request.params.otherUserId,
        'other user id',
      );

      const conversation = await chatService.getOrCreateDirectConversation(
        request.userId,
        otherUserId,
      );

      response.json(conversation);
    } catch (error) {
      next(error);
    }
  },

  async getMyConversations(
    request: Request,
    response: Response,
    next: NextFunction,
  ) {
    try {
      const conversations = await chatService.getUserConversations(request.userId);
      response.json(conversations);
    } catch (error) {
      next(error);
    }
  },

  async getConversationMessages(
    request: Request,
    response: Response,
    next: NextFunction,
  ) {
    try {
      const conversationId = parseIdOrThrow(
        request.params.conversationId,
        'conversation id',
      );

      const messages = await chatService.getConversationMessages(
        conversationId,
        request.userId,
      );

      response.json(messages);
    } catch (error) {
      next(error);
    }
  },

  async markConversationAsRead(
    request: Request,
    response: Response,
    next: NextFunction,
  ) {
    try {
      const conversationId = parseIdOrThrow(
        request.params.conversationId,
        'conversation id',
      );

      const result = await chatService.markConversationAsRead(
        conversationId,
        request.userId,
      );

      const participants = await chatService.getConversationParticipants(conversationId);

      for (const participant of participants) {
        getIo()
          .to(`user:${participant.user_id}`)
          .emit('conversation_read', {
            conversationId,
            readByUserId: request.userId,
          });
      }

      response.json(result);
    } catch (error) {
      next(error);
    }
  },

  async sendMessage(
    request: Request,
    response: Response,
    next: NextFunction,
  ) {
    try {
      const conversationId = parseIdOrThrow(
        request.params.conversationId,
        'conversation id',
      );

      const text =
        typeof request.body.text === 'string' ? request.body.text : '';

      const { message, newAchievements } = await chatService.sendMessage(
        conversationId,
        request.userId,
        text,
      );

      const io = getIo();

      io.to(`conversation:${conversationId}`).emit('new_message', message);

      const participants = await chatService.getConversationParticipants(conversationId);

      for (const participant of participants) {
        io.to(`user:${participant.user_id}`).emit('conversation_updated', {
          conversationId,
          lastMessage: message,
        });
      }

      response.status(201).json({ message, newAchievements });
    } catch (error) {
      next(error);
    }
  },
};
import { BadRequestError, ForbiddenError, NotFoundError } from '../errors/http-errors.js';
import { chatRepository } from '../repositories/chat.repository.js';
import { friendshipsRepository } from '../repositories/friendships.repository.js';
import { usersRepository } from '../repositories/users.repository.js';
import { conversationReadStatesRepository } from '../repositories/conversation-read-states.repository.js';
import { achievementsService } from './achievements.service.js';
import { achievementsRepository } from '../repositories/achievements.repository.js';

export const chatService = {
  async getOrCreateDirectConversation(currentUserId: number, otherUserId: number) {
    if (currentUserId === otherUserId) {
      throw new BadRequestError('You cannot create a chat with yourself');
    }

    const otherUser = await usersRepository.findById(otherUserId);

    if (!otherUser) {
      throw new NotFoundError('User not found');
    }

    const friendship = await friendshipsRepository.findAcceptedRelationBetweenUsers(
      currentUserId,
      otherUserId,
    );

    if (!friendship) {
      throw new ForbiddenError('You can only chat with friends');
    }

    const existingConversation = await chatRepository.findDirectConversationBetweenUsers(
      currentUserId,
      otherUserId,
    );

    if (existingConversation) {
      return existingConversation;
    }

    return chatRepository.createDirectConversation(currentUserId, otherUserId);
  },

  getUserConversations(userId: number) {
    return chatRepository.getUserConversations(userId);
  },

  async getConversationMessages(conversationId: number, userId: number) {
    const participant = await chatRepository.isUserParticipant(conversationId, userId);

    if (!participant) {
      throw new ForbiddenError('You do not have access to this conversation');
    }

    return chatRepository.getConversationMessages(conversationId);
  },

  async markConversationAsRead(conversationId: number, userId: number) {
    const participant = await chatRepository.isUserParticipant(
      conversationId,
      userId,
    );

    if (!participant) {
      throw new ForbiddenError('You do not have access to this conversation');
    }

    const lastMessage = await chatRepository.findLastMessageByConversationId(
      conversationId,
    );

    await conversationReadStatesRepository.markConversationAsRead(
      conversationId,
      userId,
      lastMessage?.id ?? null,
    );

    return { success: true };
  },

  async sendMessage(conversationId: number, userId: number, text: string) {
    const normalizedText = text.trim();

    if (!normalizedText) {
      throw new BadRequestError('Message text is required');
    }

    const participant = await chatRepository.isUserParticipant(conversationId, userId);

    if (!participant) {
      throw new ForbiddenError('You do not have access to this conversation');
    }

    const participants = await chatRepository.getConversationParticipants(conversationId);

    if (participants.length !== 2) {
      throw new ForbiddenError('Only direct conversations are supported');
    }

    const otherParticipant = participants.find(
      (conversationParticipant) => conversationParticipant.user_id !== userId,
    );

    if (!otherParticipant) {
      throw new ForbiddenError('Conversation participant not found');
    }

    const friendship = await friendshipsRepository.findAcceptedRelationBetweenUsers(
      userId,
      otherParticipant.user_id,
    );

    if (!friendship) {
      throw new ForbiddenError('You can only send messages to friends');
    }

    const message = await chatRepository.createMessage(
      conversationId,
      userId,
      normalizedText,
    );

    const newAchievementKeys = await achievementsService.checkMessageAchievement(userId);

    const newAchievements =
      newAchievementKeys.length > 0
        ? await achievementsRepository.findByKeys(newAchievementKeys)
        : [];

    return { message, newAchievements };
  },

  getConversationParticipants(conversationId: number) {
    return chatRepository.getConversationParticipants(conversationId);
  },
};
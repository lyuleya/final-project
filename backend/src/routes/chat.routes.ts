import { Router } from 'express';
import { chatController } from '../controllers/chat.controller.js';
import { requireAuth } from '../middlewares/require-auth.middleware.js';

const chatRouter = Router();

chatRouter.post(
  '/direct/:otherUserId',
  requireAuth,
  chatController.getOrCreateDirectConversation,
);

chatRouter.get(
  '/conversations',
  requireAuth,
  chatController.getMyConversations,
);

chatRouter.get(
  '/conversations/:conversationId/messages',
  requireAuth,
  chatController.getConversationMessages,
);

chatRouter.post(
  '/conversations/:conversationId/messages',
  requireAuth,
  chatController.sendMessage,
);

chatRouter.patch(
  '/conversations/:conversationId/read',
  requireAuth,
  chatController.markConversationAsRead,
);

export { chatRouter };
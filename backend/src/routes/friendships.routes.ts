import { Router } from 'express';
import { friendshipsController } from '../controllers/friendships.controller.js';
import { requireAuth } from '../middlewares/require-auth.middleware.js';

const friendshipsRouter = Router();

friendshipsRouter.post('/request', requireAuth, friendshipsController.sendRequest);
friendshipsRouter.get(
  '/search-users',
  requireAuth,
  friendshipsController.searchUsers,
);
friendshipsRouter.get(
  '/requests/incoming',
  requireAuth,
  friendshipsController.getIncomingRequests,
);
friendshipsRouter.patch(
  '/:friendshipId/accept',
  requireAuth,
  friendshipsController.acceptRequest,
);
friendshipsRouter.patch(
  '/:friendshipId/reject',
  requireAuth,
  friendshipsController.rejectRequest,
);
friendshipsRouter.get(
  '/friends',
  requireAuth,
  friendshipsController.getFriends,
);
friendshipsRouter.get(
  '/requests/outgoing',
  requireAuth,
  friendshipsController.getOutgoingRequests,
);
friendshipsRouter.delete(
  '/friends/:friendUserId',
  requireAuth,
  friendshipsController.removeFriend,
);

export { friendshipsRouter };
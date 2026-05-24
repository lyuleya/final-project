import { Router } from 'express';
import { usersController } from '../controllers/users.controller.js';
import { requireAuth } from '../middlewares/require-auth.middleware.js';
import { analyticsController } from '../controllers/analytics.controller.js';

const usersRouter = Router();

usersRouter.patch('/me', requireAuth, usersController.updateMe);
usersRouter.get('/me/stats', requireAuth, usersController.getMyStats);
usersRouter.get(
  '/me/analytics',
  requireAuth,
  analyticsController.getMyAnalytics,
);

export { usersRouter };
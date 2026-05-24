import { Router } from 'express';
import { progressController } from '../controllers/progress.controller.js';
import { requireAuth } from '../middlewares/require-auth.middleware.js';

const progressRouter = Router();

progressRouter.patch(
  '/movements/:movementId/complete',
  requireAuth,
  progressController.markCompleted,
);

progressRouter.patch(
  '/movements/:movementId/incomplete',
  requireAuth,
  progressController.markIncomplete,
);

progressRouter.get(
  '/dances/:danceId',
  requireAuth,
  progressController.getDanceProgress,
);

progressRouter.get('/summary', requireAuth, progressController.getProgressSummary);

export { progressRouter };
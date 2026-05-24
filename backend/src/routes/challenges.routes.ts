import { Router } from 'express';
import { challengesController } from '../controllers/challenges.controller.js';
import { requireAuth } from '../middlewares/require-auth.middleware.js';

export const challengesRouter = Router();

challengesRouter.get('/templates', requireAuth, challengesController.getTemplates);
challengesRouter.post('/templates', requireAuth, challengesController.createTemplate);

challengesRouter.post('/', requireAuth, challengesController.createDuel);
challengesRouter.get('/me', requireAuth, challengesController.getMyDuels);
challengesRouter.patch('/:duelId/respond', requireAuth, challengesController.respondToDuel);
challengesRouter.get('/invitations', requireAuth, challengesController.getPendingInvitations);
challengesRouter.get('/accepted-notifications', requireAuth, challengesController.getAcceptedDuels);
challengesRouter.get('/finished', requireAuth, challengesController.getFinishedDuels);
challengesRouter.get('/:duelId/progress', requireAuth, challengesController.getDuelProgress);
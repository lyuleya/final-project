import { Router } from 'express';
import { achievementsController } from '../controllers/achievements.controller.js';
import { requireAuth } from '../middlewares/require-auth.middleware.js';

export const achievementsRouter = Router();

achievementsRouter.get('/me', requireAuth, achievementsController.getMyAchievements);
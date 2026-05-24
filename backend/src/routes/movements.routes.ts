import { Router } from 'express';
import { movementsController } from '../controllers/movements.controller.js';

const movementsRouter = Router({ mergeParams: true });

movementsRouter.get('/', movementsController.getByDanceId);
movementsRouter.get('/:movementId', movementsController.getByDanceIdAndMovementId);

export { movementsRouter };
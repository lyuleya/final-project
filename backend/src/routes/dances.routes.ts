import { Router } from 'express';
import { dancesController } from '../controllers/dances.controller.js';
import { movementsRouter } from './movements.routes.js';

const dancesRouter = Router();

dancesRouter.get('/', dancesController.getAllDances);
dancesRouter.get('/:danceId', dancesController.getDanceById);
dancesRouter.use('/:danceId/movements', movementsRouter);

export { dancesRouter };
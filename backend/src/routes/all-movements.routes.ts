import { Router } from 'express';
import { movementsController } from '../controllers/movements.controller.js';

const allMovementsRouter = Router();

allMovementsRouter.get('/', movementsController.getAllMovements);

export { allMovementsRouter };
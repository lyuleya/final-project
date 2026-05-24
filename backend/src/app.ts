import express from 'express';
import cors from 'cors';
import { authRouter } from './routes/auth.routes.js';
import { dancesRouter } from './routes/dances.routes.js';
import { allMovementsRouter } from './routes/all-movements.routes.js';
import { friendshipsRouter } from './routes/friendships.routes.js';
import { errorHandler } from './middlewares/error-handler.middleware.js';
import { notFoundHandler } from './middlewares/not-found.middleware.js';
import { db } from './config/db.js';
import { progressRouter } from './routes/progress.routes.js';
import { usersRouter } from './routes/users.routes.js';
import { chatRouter } from './routes/chat.routes.js';
import { env } from './config/env.js';
import { achievementsRouter } from './routes/achievements.routes.js';
import { challengesRouter } from './routes/challenges.routes.js';
import { challengesService } from './services/challenges.service.js';

const app = express();

app.use(cors({ origin: env.clientUrl }));
app.use(express.json());

app.get('/api/health', async (_request, response) => {
  try {
    await db.raw('select 1');

    response.json({
      message: 'Server works',
      database: 'connected',
    });
  } catch (error) {
    response.status(500).json({
      message: 'Server works, but database connection failed',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

app.use('/api/auth', authRouter);
app.use('/api/dances', dancesRouter);
app.use('/api/movements', allMovementsRouter);
app.use('/api/friendships', friendshipsRouter);
app.use('/api/progress', progressRouter);
app.use('/api/users', usersRouter);
app.use('/api/chat', chatRouter);
app.use('/api/achievements', achievementsRouter);
app.use('/api/challenges', challengesRouter);
app.use(notFoundHandler);
app.use(errorHandler);

export { app };
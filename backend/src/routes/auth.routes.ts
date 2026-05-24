import { Router } from 'express';
import { authController } from '../controllers/auth.controller.js';
import { requireAuth } from '../middlewares/require-auth.middleware.js';
import { passwordResetController } from '../controllers/password-reset.controller.js';

const authRouter = Router();

authRouter.post('/register', authController.register);
authRouter.post('/login', authController.login);
authRouter.get('/me', requireAuth, authController.me);
authRouter.post(
  '/forgot-password',
  passwordResetController.requestPasswordReset,
);

authRouter.post(
  '/reset-password',
  passwordResetController.resetPassword,
);

export { authRouter };
import jwt, { type SignOptions } from 'jsonwebtoken';
import { env } from '../config/env.js';

type TokenPayload = {
  userId: number;
};

export function createAccessToken(userId: number): string {
  return jwt.sign(
    { userId },
    env.jwt.secret,
    { expiresIn: env.jwt.expiresIn } as SignOptions,
  );
}

export function verifyAccessToken(token: string): TokenPayload {
  return jwt.verify(token, env.jwt.secret) as TokenPayload;
}
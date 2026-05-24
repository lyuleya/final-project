import 'dotenv/config';

function getRequiredEnv(key: string): string {
  const value = process.env[key];

  if (!value) {
    throw new Error(`${key} is not configured`);
  }

  return value;
}

function getNumberEnv(key: string, fallback: number): number {
  const value = process.env[key];

  if (!value) {
    return fallback;
  }

  return Number(value);
}

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: getNumberEnv('PORT', 3000),
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',

  db: {
    host: getRequiredEnv('DB_HOST'),
    port: getNumberEnv('DB_PORT', 5433),
    user: getRequiredEnv('DB_USER'),
    password: getRequiredEnv('DB_PASSWORD'),
    database: getRequiredEnv('DB_NAME'),
  },

  jwt: {
    secret: getRequiredEnv('JWT_SECRET'),
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },

  email: {
    user: getRequiredEnv('EMAIL_USER'),
    appPassword: getRequiredEnv('EMAIL_APP_PASSWORD'),
    from: process.env.EMAIL_FROM || getRequiredEnv('EMAIL_USER'),
  },
};
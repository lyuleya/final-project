import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
    globals: false,
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'json-summary'],
      include: [
        'src/errors/**/*.ts',
        'src/middlewares/**/*.ts',
        'src/utils/auth-validation.ts',
        'src/utils/parse-id.ts',
        'src/services/auth.service.ts',
        'src/services/users.service.ts',
        'src/services/friendships.service.ts',
        'src/services/progress.service.ts',
      ],
      exclude: ['src/**/*.d.ts'],
      thresholds: {
        statements: 90,
        branches: 90,
        functions: 90,
        lines: 90,
      },
    },
  },
});

import { defineConfig } from 'vitest/config';

// The e2e tests need the MongoDB container running: `docker compose up -d mongodb`.
// They use their own database so they never touch the development data.
const TEST_MONGODB_URI = 'mongodb://localhost:27017/evm_project_tracker_test';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    // E2E tests mirror the file they exercise: an endpoint's test sits in the
    // folder of its controller and carries its operationId as its name.
    include: ['test/e2e/**/*.e2e-spec.ts'],
    env: { MONGODB_URI: TEST_MONGODB_URI },
  },
});

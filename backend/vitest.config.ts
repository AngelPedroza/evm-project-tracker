import { defineConfig } from 'vitest/config';

// The business layer is src/projects/domain: `npm run test:cov` measures it
// and fails when any of its coverage figures drops below this percentage.
const MIN_DOMAIN_COVERAGE = 80;

export default defineConfig({
  // Resolves the path aliases declared in tsconfig.json, including the ones
  // added by `nest g library`. Requires Vite 8, which ships this option.
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    // Unit tests mirror src: test/unit/<path>.spec.ts tests src/<path>.ts.
    include: ['test/unit/**/*.spec.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/projects/domain/**'],
      thresholds: {
        lines: MIN_DOMAIN_COVERAGE,
        statements: MIN_DOMAIN_COVERAGE,
        functions: MIN_DOMAIN_COVERAGE,
        branches: MIN_DOMAIN_COVERAGE,
      },
    },
  },
});

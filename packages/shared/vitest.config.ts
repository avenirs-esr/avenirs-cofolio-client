import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import {
  configDefaults,
  coverageConfigDefaults,
  defineConfig,
} from 'vitest/config'

const sharedRoot = fileURLToPath(new URL('./', import.meta.url))

const sharedTestUtilsPath = fileURLToPath(
  new URL('./test-utils/', import.meta.url),
)

const coverageDirectory = fileURLToPath(
  new URL('./coverage/', import.meta.url),
)

const sharedExclusions = [
  'e2e/*',
  'a11y/*',
  '**/*types.ts',
  '**/*stub.ts',
  '**/*.stories.ts',
  'src/common/types/*',
  'src/bootstrap.ts',
  'src/main.ts',
  'src/features/**/index.ts',
  'src/api/**/generated/**',
  '**/*.d.ts',
  '**/*.fixtures.ts',
  '**/*.handlers.ts',
  'src/App.vue',
  'public/mockServiceWorker.js',
  'src/__mocks__/*',
]

const COVERAGE_THRESHOLD = 85

export default defineConfig({
  plugins: [vue()],

  resolve: {
    alias: [
      {
        find: /^#shared\/test-utils\/(.*)$/,
        replacement: `${sharedTestUtilsPath}$1`,
      },
    ],
  },

  test: {
    globals: true,
    root: sharedRoot,

    exclude: [
      ...configDefaults.exclude,
      ...sharedExclusions,
    ],

    projects: [
      {
        extends: true,
        test: {
          name: 'runtime',
          environment: 'node',
          include: ['src/**/*.test.ts'],
          exclude: [
            'src/ui/**/*.test.ts',
            'src/composables/**/*.test.ts',
          ],
        },
      },
      {
        extends: true,
        test: {
          name: 'test-utils',
          environment: 'jsdom',
          include: ['test-utils/**/*.test.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'composables',
          environment: 'jsdom',
          setupFiles: [
            fileURLToPath(
              new URL('./vitest-msw-setup.ts', import.meta.url),
            ),
          ],
          include: ['src/composables/**/*.test.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'ui',
          environment: 'jsdom',
          setupFiles: [
            fileURLToPath(
              new URL('./vitest-setup.ts', import.meta.url),
            ),
            fileURLToPath(
              new URL('./vitest-msw-setup.ts', import.meta.url),
            ),
          ],
          include: ['src/ui/**/*.test.ts'],
        },
      },
    ],

    coverage: {
      provider: 'v8',
      reportsDirectory: coverageDirectory,
      reporter: ['text', 'json-summary', 'html'],
      include: [
        'src/**/*.{ts,vue}',
        'test-utils/**/*.ts',
      ],
      exclude: [
        ...coverageConfigDefaults.exclude,
        ...sharedExclusions,
      ],
      thresholds: {
        branches: COVERAGE_THRESHOLD,
        functions: COVERAGE_THRESHOLD,
        lines: COVERAGE_THRESHOLD,
        statements: COVERAGE_THRESHOLD,
      },
    },
  },
})

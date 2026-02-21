import path from 'path';
import { loadEnv } from 'vite';
import { defineConfig, configDefaults } from 'vitest/config';

export default defineConfig(({ mode }) => ({
  test: {
    env: loadEnv(mode, process.cwd(), ''),
    watch: false,
    coverage: {
      reporter: ['text', 'json', 'html'],
      exclude: [
        ...configDefaults.exclude,
        '**/dist/**',
        '**/build/**',
        '**/migrations/**',
        '**/.{eslint,mocha,prettier}rc.{?(c|m)js,yml}',
        '**/server.ts',
        '**/test-helper/**',
      ],
    },
    unstubEnvs: true,
    silent: 'passed-only',
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@tests': path.resolve(__dirname, './tests'),
    },
  },
}));

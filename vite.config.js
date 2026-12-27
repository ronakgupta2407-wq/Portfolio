import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import process from 'node:process';

const repository = process.env.GITHUB_REPOSITORY?.split('/')[1];
const owner = process.env.GITHUB_REPOSITORY?.split('/')[0];
const isUserSite = repository === `${owner}.github.io`;
const base =
  process.env.GITHUB_ACTIONS === 'true' && repository
    ? isUserSite
      ? '/'
      : `/${repository}/`
    : '/';

export default defineConfig({
  plugins: [react()],
  base,
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          motion: ['framer-motion', 'lenis'],
        },
      },
    },
  },
});

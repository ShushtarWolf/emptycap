import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages serves this project from /emptycap/; other hosts use the root.
  base: process.env.GITHUB_ACTIONS === 'true' ? '/emptycap/' : '/',
});

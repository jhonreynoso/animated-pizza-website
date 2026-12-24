import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set both when publishing under a subfolder, e.g. GitHub Pages:
  // SITE_URL=https://user.github.io BASE_PATH=/repo-name npm run build
  ...(process.env.SITE_URL ? { site: process.env.SITE_URL } : {}),
  base: process.env.BASE_PATH ?? '/',
  devToolbar: { enabled: false },
});

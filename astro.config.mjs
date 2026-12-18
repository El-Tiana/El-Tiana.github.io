import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://el-tiana.github.io',
  vite: {
    server: { allowedHosts: ['.trycloudflare.com'] },
    preview: { allowedHosts: ['.trycloudflare.com'] },
  },
});

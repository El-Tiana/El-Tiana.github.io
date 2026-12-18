import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://el-tiana.github.io',
  // Lets Cloudflare quick tunnels (temporary *.trycloudflare.com links) reach the local dev and preview servers
  vite: {
    server: { allowedHosts: ['.trycloudflare.com'] },
    preview: { allowedHosts: ['.trycloudflare.com'] },
  },
});

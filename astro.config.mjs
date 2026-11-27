import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://concepts.atomapps.space',
  base: '/',
  trailingSlash: 'ignore',
  integrations: [react()],
  devToolbar: { enabled: false },
  server: { host: '0.0.0.0', port: 3000, allowedHosts: true },
  vite: {
    server: {
      // Sandbox gateway proxies external hosts (e.g. *.fcapp.run) to this
      // dev server — Vite's host check must allow them or requests are blocked.
      allowedHosts: true,
    },
  },
  build: { inlineStylesheets: 'auto' },
});

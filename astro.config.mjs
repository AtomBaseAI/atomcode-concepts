import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://concepts.atomapps.space',
  base: '/concepts',
  trailingSlash: 'ignore',
  integrations: [react()],
  devToolbar: { enabled: false },
  server: { host: '0.0.0.0', port: 3050 },
  build: { inlineStylesheets: 'auto' },
});

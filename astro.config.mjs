import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cambia `site` por el dominio definitivo: se usa para canonical, Open Graph y sitemap.
export default defineConfig({
  site: 'https://lacajaroja.fm',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});

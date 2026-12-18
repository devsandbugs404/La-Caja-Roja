# La Caja Roja · web en Astro

Web informativa del programa de cultura y humor **La Caja Roja** (Salamanca · Vive! Radio).

## Arrancar

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/ listo para subir a Netlify, Vercel, Cloudflare Pages o cualquier hosting estático
```

## Dónde se edita cada cosa

- `src/data/site.ts` · todos los textos, presentadores, emisoras, casetes del archivo, secciones y enlaces a redes.
- `src/content/blog/*.md` · entradas del blog (añade un .md nuevo y aparece solo).
- `astro.config.mjs` · cambia `site` por el dominio definitivo (se usa en canonical, Open Graph, sitemap).
- `public/robots.txt` · cambia también el dominio del sitemap.
- `public/img/og-image.jpg` · imagen para compartir en redes (1200×630). `logo-512.png`, `apple-touch-icon.png`, `favicon.svg` · iconos.
- `public/img/ladrillo.jpg` · textura de la pared de fondo.

## Rendimiento

- Las animaciones se pausan cuando su sección no está en pantalla y dejan de calcular cuando están quietas.
- En móviles y equipos modestos (o con ahorro de datos) se activa automáticamente un modo ligero (`html.lite`): menos partículas, onda a menor resolución, sin desenfoques caros.
- Se respeta `prefers-reduced-motion`.
- YouTube y Spotify solo se cargan al pulsar (más rápido y sin cookies de terceros hasta entonces).

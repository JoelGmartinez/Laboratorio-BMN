// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://bmn.com.co',
  // URLs antiguas del sitio PHP -> rutas nuevas de Astro
  redirects: {
    '/index.php': '/',
    '/Servicios.php': '/servicios',
    '/Nosotros.php': '/nosotros',
    '/Sheq.php': '/sheq'
  },
  vite: {
    plugins: [tailwindcss()]
  }
});

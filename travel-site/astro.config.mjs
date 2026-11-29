// @ts-check
import { defineConfig } from 'astro/config';

// ⚙️ Настройка адреса для GitHub Pages.
// Если репозиторий называется  ВАШ-ЛОГИН.github.io  → base: '/'
// Если репозиторий называется иначе, например  travel-site  → base: '/travel-site'
export default defineConfig({
  site: 'https://Taissiya.github.io',
  base: process.env.SITE_BASE ?? '/travel-site/travel-site',
  trailingSlash: 'always',
});

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import siteConfig from './src/data/site-config';

// https://astro.build/config
export default defineConfig({
    site: 'https://AndresTheAnalyst.github.io',
    i18n: {
        locales: ['es', 'en', 'fr'],
        defaultLocale: 'es',
        routing: { prefixDefaultLocale: false }
    },
    vite: {
        plugins: [tailwindcss()]
    },
    integrations: [mdx(), sitemap()]
});

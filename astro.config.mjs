// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { codeBlockTransformer } from './src/lib/shiki-code-block.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://gerardogarnica.dev',
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      // Tema provisional; pendiente un tema propio (palabras clave en ámbar, tipos en celeste).
      theme: 'github-dark',
      transformers: [codeBlockTransformer()],
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});

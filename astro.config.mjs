// @ts-check
import { defineConfig, envField } from 'astro/config';
import node from '@astrojs/node';
import react from '@astrojs/react';
import { loadEnv } from 'vite';

const configuredSite = process.env.SITE_URL || loadEnv(process.env.NODE_ENV || 'development', process.cwd(), 'SITE_URL').SITE_URL;
if (!configuredSite && process.env.NODE_ENV === 'production') {
  throw new Error('Set SITE_URL to the public site origin before building.');
}
const siteUrl = new URL(configuredSite || 'http://localhost:4321');
if (!['http:', 'https:'].includes(siteUrl.protocol) || siteUrl.username || siteUrl.password || siteUrl.pathname !== '/' || siteUrl.search || siteUrl.hash) {
  throw new Error('SITE_URL must be an HTTP(S) origin without credentials, path, query or fragment.');
}

// https://astro.build/config
export default defineConfig({
  site: siteUrl.origin,
  server: {
    host: "0.0.0.0"
  },
  env: {
    schema: {
      // Read at runtime from the environment, never inlined into the build.
      LEADS_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      LEADS_API_BASE_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      W1DO_DEFAULT_CITY: envField.string({ context: 'server', access: 'secret', default: 'moscow' }),
      POLZA_AI_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      POLZA_AI_MODEL: envField.string({ context: 'server', access: 'secret', default: 'openai/gpt-4o-mini' }),
      REDIS_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      TRUSTED_PROXY_HOPS: envField.number({ context: 'server', access: 'secret', default: 0 }),
      CHAT_LEAD_HASH_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
      RAG_API_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      RAG_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      RAG_PROJECT_ID: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Курсы: код плана подписки и слаги коллекций CMS. Значения по умолчанию заданы
      // в src/lib/server/w1do/courses.ts, переменные нужны для смены без правки кода.
      COURSES_PLAN_CODE: envField.string({ context: 'server', access: 'secret', optional: true }),
      COURSES_CATEGORIES_COLLECTION: envField.string({ context: 'server', access: 'secret', optional: true }),
      COURSES_COLLECTION: envField.string({ context: 'server', access: 'secret', optional: true }),
      COURSES_LESSONS_COLLECTION: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
  output: 'server',
  adapter: node({
    // Свой сервер (server.mjs) отдаёт статику с долгим кешем и Range, SSR — через handler.
    mode: 'middleware'
  }),
  // Normalize slashes in middleware after resolving legacy aliases in one hop.
  trailingSlash: 'ignore',
  integrations: [react()],
  prefetch: true,
  build: {
    assets: '_astro',
    // Keep generated assets on the current origin, including after domain changes.
    inlineStylesheets: 'auto'
  },
  vite: {
    build: {
      cssCodeSplit: true,
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true,
        },
      },
      rollupOptions: {
        output: {
          assetFileNames: 'assets/[name].[hash][extname]',
          chunkFileNames: 'chunks/[name].[hash].js',
          entryFileNames: 'entry/[name].[hash].js'
        }
      }
    },
  },
});

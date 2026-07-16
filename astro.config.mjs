// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { normalizeWeather, upstreamUrl } from './functions/api/weather.js';

function localWeatherApi() {
  return {
    name: 'dongshi-local-weather-api',
    /** @param {import('vite').ViteDevServer} server */
    configureServer(server) {
      /**
       * @param {import('node:http').IncomingMessage} request
       * @param {import('node:http').ServerResponse} response
       * @param {() => void} next
       */
      server.middlewares.use(async (request, response, next) => {
        const pathname = new URL(request.url ?? '/', 'http://localhost').pathname;
        if (pathname !== '/api/weather') return next();

        response.setHeader('Content-Type', 'application/json; charset=utf-8');
        response.setHeader('Cache-Control', 'no-store');
        if (request.method !== 'GET') {
          response.statusCode = 405;
          response.end(JSON.stringify({ error: 'method_not_allowed' }));
          return;
        }

        try {
          const upstream = await fetch(upstreamUrl(), { headers: { Accept: 'application/json' } });
          if (!upstream.ok) throw new Error(`Weather API returned ${upstream.status}`);
          response.end(JSON.stringify(normalizeWeather(await upstream.json())));
        } catch (error) {
          console.error('local weather request failed', error);
          response.statusCode = 502;
          response.end(JSON.stringify({ error: 'weather_unavailable' }));
        }
      });
    },
  };
}

export default defineConfig({
  site: 'https://dongshi.org',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss(), localWeatherApi()],
  },
});

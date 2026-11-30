// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://amte-workshop.github.io',
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
    // Bind mounts on macOS do not forward file events into the container.
    server: { watch: { usePolling: true, interval: 500 } },
  },
});

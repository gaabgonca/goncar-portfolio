import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://goncar.co',
  build: {
    // Inline all CSS into the HTML so the built page is fully
    // self-contained (also removes a render-blocking request).
    inlineStylesheets: 'always',
  },
});

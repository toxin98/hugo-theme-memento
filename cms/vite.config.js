import { defineConfig } from 'vite';

export default defineConfig({
  // Load the files of the CMS relative to the script, wherever the folder is served from
  base: './',
  build: {
    outDir: '../static/admin/cms',
    emptyOutDir: true,
    // The main script is large, but the rest is split into files that are only loaded when needed
    chunkSizeWarningLimit: 3000,
    rolldownOptions: {
      input: 'main.js',
      output: {
        entryFileNames: 'sveltia-cms.js',
      },
    },
  },
});

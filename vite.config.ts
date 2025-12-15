import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, resolve(__dirname), '');

  return {
    plugins: [react()],
    server: {
      port: Number(env.PORT || 3000),
      host: true,
    },
    define: {
      'process.env': {
        NODE_ENV: JSON.stringify(mode),
      },
      global: 'globalThis',
    },
    build: {
      lib: {
        entry: resolve(__dirname, 'src/main.tsx'),
        name: 'MyWebComponent',
        formats: ['iife'],
        fileName: () => `main.js`,
      },
      rollupOptions: {
        output: {
          format: 'iife',
          name: 'MyWebComponent',
          inlineDynamicImports: true,
          preserveModules: false,
          assetFileNames: (assetInfo) => {
            if (!assetInfo.names) return 'static/[ext]/[name].[ext]';

            if (assetInfo.names.join('').endsWith('.css')) {
              return 'static/css/main.css';
            }

            if (
              assetInfo.names.join('').endsWith('.tsx') ||
              assetInfo.names.join('').endsWith('.ts')
            ) {
              return 'static/js/[name].js';
            }
            return 'static/media/[name].[ext]';
          },
          chunkFileNames: 'static/js/[name].chunk.js',
          entryFileNames: 'static/js/main.js',
        },
      },
      sourcemap: true,
      outDir: 'dist',
      assetsDir: 'static',
      emptyOutDir: true,
    },
  };
});

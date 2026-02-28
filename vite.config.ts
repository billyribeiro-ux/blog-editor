import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: 'demo',
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'BlogEditor',
      formats: ['es', 'umd'],
      fileName: (format: string) => format === 'es' ? 'blog-editor.js' : 'blog-editor.umd.js',
    },
    target: 'esnext',
    minify: 'esbuild',
    sourcemap: true,
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
});

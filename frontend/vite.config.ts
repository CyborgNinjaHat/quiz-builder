import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import browserslistToEsbuild from 'browserslist-to-esbuild';
import path from 'node:path';

/** @type {import('vite').UserConfig} */
export default {
  root: import.meta.dirname,
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    target: browserslistToEsbuild(),
  },
};

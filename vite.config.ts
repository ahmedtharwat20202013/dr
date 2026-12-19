import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
// @ts-expect-error ESM Vite plugin without @types/node
import { drcreativeBookingProxy } from './vite/drcreativeProxy.mjs';

export default defineConfig({
  plugins: [react(), tailwindcss(), drcreativeBookingProxy()],
});

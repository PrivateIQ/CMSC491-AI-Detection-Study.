import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
export default defineConfig({base:'./',build:{rollupOptions:{input:{participant:fileURLToPath(new URL('./index.html',import.meta.url)),researcher:fileURLToPath(new URL('./researcher.html',import.meta.url))}}}});

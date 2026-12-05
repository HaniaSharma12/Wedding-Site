import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import obfuscatorPlugin from 'vite-plugin-javascript-obfuscator';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    obfuscatorPlugin({
      apply: 'build', // Sirf deploy/build karte waqt code obfuscate hoga
      exclude: [/node_modules/], // External libraries ko chhod kar sirf aapka code protect hoga
      options: {
        compact: true,
        controlFlowFlattening: true,
        stringArray: true,
        stringArrayEncoding: ['base64'],
        // Agar aap chahti hain ke code sirf aapki website par chale, to niche wali line se '//' hata kar apna Netlify link likhein:
        // domainLock: ['aapki-website.netlify.app'],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
    },
  },
  build: {
    sourcemap: false, // Is se browser ke Inspect/DevTools mein aapka asal TypeScript code nahi dikhega
  },
});
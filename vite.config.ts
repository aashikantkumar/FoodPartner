import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./', import.meta.url)),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://13.53.100.146:8080',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/api/, ''),
        configure: (proxy, _options) => {
          proxy.on('error', (err, _req, _res) => {
            console.error('🔴 Proxy error:', err);
          });
          proxy.on('proxyReq', (proxyReq, req, _res) => {
            console.log(
              '🔄 Proxying:',
              req.method,
              req.url,
              '→',
              proxyReq.path
            );
            // Remove auth headers for public endpoints
            if (req.url?.includes('/auth/')) {
              proxyReq.removeHeader('authorization');
              proxyReq.removeHeader('Authorization');
              console.log('🚫 Removed auth headers for:', req.url);
            }
          });
          proxy.on('proxyRes', (proxyRes, req, _res) => {
            console.log('✅ Proxy response:', proxyRes.statusCode, req.url);
          });
        },
      },
    },
  },
});

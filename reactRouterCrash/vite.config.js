import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/wp-account': {
        target: 'http://localhost',
        changeOrigin: true,
        cookiePathRewrite: '/',
        rewrite: (path) => path.replace(/^\/wp-account/, '/reactwp/wp-admin/admin-ajax.php'),
      },
      '/wp-api': {
        target: 'http://localhost',
        changeOrigin: true,
        cookiePathRewrite: '/',
        rewrite: (path) => path.replace(/^\/wp-api/, '/reactwp/wp-json'),
      },
    },
  },
});

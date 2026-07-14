import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 前端开发服务器配置：固定端口 5173，并代理 /api 到后端（后续接 Gin 时启用）
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
});

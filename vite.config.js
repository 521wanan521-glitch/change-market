import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'

// uni-app cli 项目(Vue3 + Vite)标准配置
// 支持多端: app(android/ios) / app-harmony(鸿蒙) / h5 / mp-weixin 等
export default defineConfig({
  plugins: [uni()],
  server: {
    port: 5173,
    host: '0.0.0.0',
    proxy: {
      // 开发环境把 /api 转发到本地 Node 后端 server/index.js
      '/api': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true
      }
    }
  }
})

import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// element-Plus按需导入
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    // element自动按需引入
    AutoImport({
      resolvers: [ElementPlusResolver({
        importStyle: 'css'
      })]
    }),
    Components({
      resolvers: [
        ElementPlusResolver({
          importStyle: 'sass', // 1、配置elementPlus采用sass配色系统。必须指定为 'sass'，才能让主题变量生效
        }),
      ],
    }),
  ],
  // axios,配置 Vite 开发代理
  server: {
    proxy: {
      // 凡是以 /api 开头的请求，都会走这个代理
      '/api': {
        target: 'https://pcapi-xiaotuxian-front-devtest.itheima.net',
        changeOrigin: true,  // 必须开启，解决跨域
        rewrite: (path) => path.replace(/^\/api/, '') // 把 /api 前缀去掉
      }
    }
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // 2、自动导入定制化样式文件进行样式覆盖
        // 这行很关键：让每个 Vue 组件在编译时都能引入你的变量覆盖
        additionalData: 
          `
          @use "sass:color" as color;
          @use "@/styles/element/index.scss" as *;
          @use "@/styles/var.scss" as *;
          `
      },
    },
  },
})

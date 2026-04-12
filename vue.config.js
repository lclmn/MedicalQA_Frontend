const { defineConfig } = require('@vue/cli-service')
// 开发模式跨域代理设置
module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    port: 8081,
    proxy: {
    '/api': {
        target: "http://127.0.0.1:5001",
        changeOrigin: true,
        pathRewrite: {
        '^/api': ''
        }
    },
    '/loginSuccess': {
        target: "http://localhost",
      },
    '/loginError': {
      target: "http://localhost",
    }
    },     
},
lintOnSave: false,
})


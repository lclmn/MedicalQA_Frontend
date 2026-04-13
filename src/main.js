import Vue from 'vue'
import Vuex from 'vuex'
import App from './App.vue'
import router from './router'
import axios from 'axios'
import store from './store'
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import lang from 'element-ui/lib/locale/lang/ja'
import locale from 'element-ui/lib/locale'
import echarts from 'echarts'

// 配置Element UI语言
// locale.use(lang)

Vue.prototype.$axios = axios
Vue.prototype.$echarts = echarts

// 设置基础URL
axios.defaults.baseURL = '/api'
let isPro = process.env.NODE_ENV === 'production'
if (isPro) {
  axios.defaults.baseURL = '';
}

// 请求拦截器 - 自动添加Token
axios.interceptors.request.use(
  config => {
    const token = localStorage.getItem('access_token')
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器 - 统一处理错误
axios.interceptors.response.use(
  response => {
    // 如果响应成功，直接返回数据
    return response
  },
  error => {
    // 处理401未授权错误
    if (error.response && error.response.status === 401) {
      // Token过期或无效，清除本地存储并跳转到登录页
      localStorage.removeItem('access_token')
      localStorage.removeItem('is_admin')
      store.commit('logout')
      
      // 如果当前不在登录页面，则跳转
      if (router.currentRoute.path !== '/Login') {
        router.push('/Login')
        Vue.prototype.$message.warning('登录已过期，请重新登录')
      }
    }
    
    // 处理429速率限制错误
    if (error.response && error.response.status === 429) {
      Vue.prototype.$message.warning('请求过于频繁，请稍后再试')
    }
    
    // 处理500服务器错误
    if (error.response && error.response.status === 500) {
      Vue.prototype.$message.error('服务器错误，请稍后重试')
    }
    
    return Promise.reject(error)
  }
)

Vue.use(ElementUI);
Vue.use(Vuex)
Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App),
}).$mount('#app')

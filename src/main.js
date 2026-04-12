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
// locale.use(lang)

Vue.prototype.$axios = axios
Vue.prototype.$echarts = echarts
axios.defaults.baseURL = '/api'
let isPro = process.env.NODE_ENV === 'production'
if (isPro) {
  axios.defaults.baseURL = '';
}
Vue.use(ElementUI);
Vue.use(Vuex)
Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App),
}).$mount('#app')

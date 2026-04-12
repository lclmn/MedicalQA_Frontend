import Vue from 'vue'
import Vuex from 'vuex'
import createPersistedState from "vuex-persistedstate"
Vue.use(Vuex)
// 设置vuex(暂时用不上)
export default new Vuex.Store({
  namespaced:true,
  state: {
    userInfo: null,
    searchEntity:'',
  },
  mutations: {
    login (state, payload) {
      state.userInfo = payload
    },
    logout (state) {
      state.userInfo = null;
    },
    setSearchEntity (state, payload) {
      state.searchEntity = payload
    },
  },
  actions: {
  },
  modules: {
  },
  plugins: [createPersistedState({
    storage: window.localStorage
  })]
})

import Vue from "vue";
import VueRouter from "vue-router";
import Medical from "../components/MainPage.vue";
import EchartGraph from "../components/EchartGraph.vue";
import IllSearch from "../components/Search2.vue";
import homePage from "../components/homePage.vue";
import Login from "../components/Login.vue";
import Admin from "../components/Admin.vue";
import ChatPage from "../components/ChatPage.vue";
import AnalysisPage from "../components/AnalysisPage.vue"; // 导入新页面
// 设置vue 路由
Vue.use(VueRouter);
const routes = [
  {
    path: "/",
    name: "Medical",
    meta: {
      title: "MedicalQA",
    },
    component: Medical,
    children: [
      {
        path: "/graph",
        name: "Graph",
        component: EchartGraph,
      },
      {
        path: "/IllSearch",
        name: "IllSearch",
        component: IllSearch,
      },
      {
        path: "/homePage",
        name: "homePage",
        component: homePage,
      },
      {
        path: "/chat",
        name: "Chat",
        component: ChatPage,
      },
      {
        path: "/analysis", // 新增的路由
        name: "Analysis",
        component: AnalysisPage,
      },
    ],
  },
  {
    path: "/Login",
    name: "Login",
    meta: {
      title: "Login",
    },
    component: Login,
  },
  {
    path: "/Admin",
    name: "Admin",
    meta: {
      title: "Admin",
    },
    component: Admin,
  },
];

//History Model
const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
});
export default router;

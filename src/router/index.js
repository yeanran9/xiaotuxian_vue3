// createRouter:创建router实例对象，createWebHistory:创建history模式路由
import { createRouter, createWebHistory } from "vue-router";
import Login from "@/views/Login/index.vue"
import Layout from "@/views/Layout/index.vue"
import Home from "@/views/Home/index.vue"
import Category from "@/views/Category/index.vue"
import subCategory from "@/views/subCategory/index.vue"

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path:'/',
      name: 'layout',
      component:Layout,
      children:[
        {
          path:'',
          name: 'home',
          component:Home
        },
        {
          path: 'category/:id',
          name: 'category',
          component: Category
        },
        {
          path:'category/sub/:id',
          name: 'subCategory',
          component:subCategory
        }
      ]
    },
    {
      path:'/login',
      name: 'login',
      component:Login
    }
  ],
  scrollBehavior(){
    return {
      top: 0
    }
  }
});

export default router;

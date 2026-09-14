// createRouter:创建router实例对象，createWebHistory:创建history模式路由
import { createRouter, createWebHistory } from "vue-router";
import Login from "@/views/Login/index.vue"
import Layout from "@/views/Layout/index.vue"
import Home from "@/views/Home/index.vue"
import Category from "@/views/Category/index.vue"
import subCategory from "@/views/subCategory/index.vue"
import Detail from "@/views/Detail/index.vue"
import CartList from "@/views/CartList/index.vue"
import CheckOut from "@/views/CheckOut/index.vue"
import Pay from "@/views/Pay/index.vue"
import PayCallBack from "@/views/PayCallBack/index.vue"
import Member from "@/views/Member/index.vue"
import UserInfo from "@/views/Member/components/UserInfo.vue"
import UserOrder from "@/views/Member/components/UserOrder.vue"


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
        },
        {
          path: 'detail/:id',
          name: 'detail',
          component: Detail
        },
        {
          path: 'cartlist',
          name: 'cartlist',
          component: CartList
        },
        {
          path: 'checkout',
          name: 'checkout',
          component: CheckOut
        },
        {
          path: 'pay',
          name: 'pay',
          component: Pay
        },
        {
          path: 'paycallback',
          name: 'paycallback',
          component: PayCallBack
        },
        {
          path: 'member',
          name: 'member',
          component: Member,
          children: [
            {
              path: 'user',
              name: 'user',
              component: UserInfo
            },
            {
              path: 'order',
              name: 'order',
              component: UserOrder
            }
          ]
        }
      ]
    },
    {
      path:'/login',
      name: 'login',
      component:Login
    }
  ],
  // 路由跳转滚动行为定制
  scrollBehavior(){
    return {
      top: 0
    }
  }
});

export default router;

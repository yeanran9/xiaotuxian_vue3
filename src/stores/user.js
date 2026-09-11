// 管理登录用户数据相关

import { defineStore } from "pinia";
import { getLoginAPI } from "@/apis/user";
import { ref } from "vue";
import { useCartStore } from "./cart";

export const useUserStore = defineStore('user',() => {
    // 1、定义管理用户数据的state
    const userInfo = ref({});

    const cartStore = useCartStore();
    
    // 2、定义获取接口的action函
    const getUserInfo = async ({account,password}) => {
        const res =await getLoginAPI({account,password})
        userInfo.value = res.data.result;
        // console.log(userInfo.value)

        // 合并购物车
        cartStore.mergeCart();
    }
    // 清空userInfo数据
    const clearUserInfo = () => {
        userInfo.value = {}
        cartStore.clearCart();
    }
    // 3、以对象的格式吧state和action返回
    return {
        userInfo,
        getUserInfo,
        clearUserInfo
    }
},
{
    persist: true
},
)
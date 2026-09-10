// 封装购物车模块

import { defineStore } from "pinia";
import { ref,computed } from "vue";

export const useCartStore = defineStore("cart",() => {
    // 1. 定义state - cartList
    const cartList = ref([]);
    // 2. 定义action - addCart
    const addCart = (goods) => {
        // 添加购物车操作
        // 已添加过 - count + 1
        // 没有添加过 - 直接push
        // 思路：通过匹配传递过来的商品对象中的skuId能不能在cartList中找到，找到了就是添加过
          //skuId是每个不同规格唯一的id,所以只用笔记skuId
        const item = cartList.value.find((item) => item.skuId === goods.skuId)
        // console.log(item)
        if(item) {
            item.count = item.count + goods.count;
        }else {
            cartList.value.push(goods);
        }
    }
    //3、删除购物车
    const delCart = (skuId) => {
        const index = cartList.value.findIndex((item) => skuId === item.skuId)
        cartList.value.splice(index, 1)
    }
    // 单选功能实现
    const singleCheck = (skuId,selected) => {
        // 通过skuId找到要修改的那一项 然后把它的selected修改为传过来的selected
        const item = cartList.value.find((item) => item.skuId === skuId);
        item.selected = selected;
    }
    //计算属性
    //4、统计购物车里的商品数量
    const allAcount = computed(() => {
        return cartList.value.reduce((accumulator,currentValue) => accumulator += currentValue.count,0)
    })
    // 5、统计购物车内所有商品总金额
    const allPrice = computed(() => {
        return cartList.value.reduce((accumulator,currentValue) => accumulator += currentValue.price * currentValue.count,0)
    })
    return {
        cartList,
        addCart,
        delCart,
        singleCheck,
        allAcount,
        allPrice
    }
},
{
    persist: true
}
)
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
    //6、单选功能实现
    const singleCheck = (skuId,selected) => {
        // 通过skuId找到要修改的那一项 然后把它的selected修改为传过来的selected
        const item = cartList.value.find((item) => item.skuId === skuId);
        item.selected = selected;
    }
    // 8、点击全选更改所有的selected
    const allCheck = (selected) => {
        cartList.value.forEach((currentValue) => {
            currentValue.selected = selected;
        })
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
    // 7、cartList中元素的selected全为true才为true
    const isAll = computed(() => {
        return cartList.value.every((item) => item.selected === true)
    })
    // 9、累计购物车里有多少商品被选中
    const selectedCount = computed(() => {
        return cartList.value.reduce((accumulator,curValue) => {
            if(curValue.selected){
                accumulator += curValue.count;
            }
            return accumulator
        },0)
    })
    // 10、累计购物车里被选中商品总价
    const selectedPrice = computed(() => {
        return cartList.value.reduce((accumulator,curValue) => {
            if(curValue.selected){
                accumulator += curValue.count * curValue.price;
            }
            return accumulator
        },0)
    })

    return {
        cartList,
        isAll,
        addCart,
        delCart,
        singleCheck,
        allCheck,
        allAcount,
        allPrice,
        selectedCount,
        selectedPrice
    }
},
{
    persist: true
}
)
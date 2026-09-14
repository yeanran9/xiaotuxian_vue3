// 封装购物车模块
import { defineStore } from "pinia";
import { ref,computed } from "vue";
import { useUserStore } from "./user";
import { insertCartAPI,getNewCartListAPI,delCartAPI,mergeCartAPI } from "@/apis/cart";

export const useCartStore = defineStore("cart",() => {
    // 定义state  
    // 1、购物车里的一组商品cartList
    const cartList = ref([]);
    // 11、引入用户数据
    const userStore = useUserStore();
    // 15、获取已登录用户的最新的购物车列表
    const newCartList = async () => {
        const res = await getNewCartListAPI()
        // console.log(res)
        cartList.value = res.data.result
    }

    //定义action
    //2、将商品加入购物车addCart
    const addCart = async (goods) => {
        // 添加购物车操作
        if(isLogin.value){
            // 14、思路：
            // 若已登录则提交要加入购物车的商品skuId和count
            const {skuId,count} = goods
            // console.log(skuId,count)
            // 登录之后的加入购车逻辑
            await insertCartAPI({skuId,count});
            newCartList();
        }else{
            // 已添加过 - count + goods.count
            // 没有添加过 - 直接push
            // 思路：通过匹配传递过来的商品对象中的skuId能不能在cartList中找到，找到了就是添加过
            //skuId是每个不同规格唯一的id,所以只用比较skuId
            const item = cartList.value.find((item) => item.skuId === goods.skuId)
            // console.log(item)
            if(item) {
                item.count = item.count + goods.count;
            }else {
                cartList.value.push(goods);
            }
        }
    }
    //3、删除购物车
    const delCart = async (skuId) => {
        if(isLogin.value){
            //16、 调用接口实现接口购物车中的删除功能
            await delCartAPI([skuId])
            newCartList()
        }else{
            const index = cartList.value.findIndex((item) => skuId === item.skuId)
            cartList.value.splice(index, 1)
        }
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
    // 16、清空购物车
    const clearCart = () => {
        cartList.value = [];
    }
    // 17、合并购物车
    const mergeCart = async () => {
        const mergeData =  cartList.value.reduce((accumulator,acc) =>{
            accumulator = [...accumulator,...[{skuId:acc.skuId,selected: acc.selected,count: acc.count}]]
            return accumulator;
        },[])
        console.log(mergeData)
        await mergeCartAPI(mergeData)
        newCartList();
    }

    //计算属性
    //4、统计购物车里的商品数量
    const allCount = computed(() => {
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
    // 13、确认用户数据中的token状态
    const isLogin = computed(() => userStore.userInfo.token);

    return {
        cartList,
        isAll,
        addCart,
        delCart,
        singleCheck,
        allCheck,
        clearCart,
        mergeCart,
        newCartList,
        allCount,
        allPrice,
        selectedCount,
        selectedPrice
    }
},
{
    persist: true
}
)
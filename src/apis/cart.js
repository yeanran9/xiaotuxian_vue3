import httpInstance from "@/utils/http";

// 加入购物车
export const insertCartAPI = ({skuId,count}) => {
    return httpInstance({
        url: '/member/cart',
        method: 'POST',
        data: {
            skuId,
            count
        }
    })
}

// 获取已登录状态下最新的购物车列表
export const getNewCartListAPI = () => {
    return httpInstance({
        url: '/member/cart',
    })
}

// 删除购物车
export const delCartAPI = (skuId) => {
    return httpInstance({
        url: '/member/cart',
        method: 'DELETE',
        data: {
            ids:skuId
        }
    })
}

// 合并购物车
export const mergeCartAPI = (localCartList) => {
    return httpInstance({
        url: '/member/cart/merge',
        method: 'POST',
        data: localCartList
    })
}
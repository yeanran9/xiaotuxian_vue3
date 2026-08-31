import httpInstance from "@/utils/http";

/**
 * @description: 获取新鲜好物商品详情
 * @param {id}
 * @return {*}
 */
export const getDetailAPI = (id) => {
    return httpInstance({
        url: 'goods',
        params: {
            id
        }
    })
}
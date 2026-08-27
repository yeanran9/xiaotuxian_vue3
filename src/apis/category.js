import httpInstance from "@/utils/http";

/**
 * @description: 获取分类数据
 * @param {*} id 分类id 
 * @return {*}
 */
export const getCategoryDetailsAPI = (id) => {
    return httpInstance({
        url:'/category',
        params:{
            id
        }
    })
}

export const getCategoryFilterAPI = (id) => {
    return httpInstance({
        url:'/category/sub/filter',
        params: {
            id
        }
    })
}
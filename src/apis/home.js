/**
 * @description: 获取banner图
 * @return {*}
 */
import httpInstance from "@/utils/http";

export const getBannerAPI = () => {
    return httpInstance({
        url:'/home/banner'
    })
}
/**
 * @description: 获取新鲜好物
 * @param {*}
 * @return {*}
 */
export const getNewAPI = () => {
    return httpInstance({
        url:"/home/new"
    })
}
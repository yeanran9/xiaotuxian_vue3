import httpInstance from "@/utils/http";

// getCategoryAPI:调用此接口可以获取/home/category/head的数据
export function getCategoryAPI(){
    return httpInstance({
        url:'/home/category/head/',
        method:'get'
    })
}
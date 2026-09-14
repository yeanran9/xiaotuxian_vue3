import httpInstance from "@/utils/http";
//封装所有后用户相关的接口函数
export const getLoginAPI = ({account,password}) => {
    return httpInstance({
        url:'/login',
        method:'POST',
        data: {
            account,
            password
        }
    })
}

// 会员中心的个人中心的猜你喜欢数据
export const getLikeListAPI = (limit = 4) => {
    return httpInstance({
        url:'/goods/relevant',
        params: {
        limit
        }
    })
}
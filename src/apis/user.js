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
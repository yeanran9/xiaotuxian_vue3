import { useIntersectionObserver } from "@vueuse/core";

export const lazyPlugin = {
    install(app) {
        app.directive('img-lazy',{
            mounted(el,binding) {
                // //el:命令绑定的元素，b-v:指令接收的数据
                // console.log(el,binding.value)
                const { stop } = useIntersectionObserver(
                    el,
                    ([{isIntersecting}]) => {
                        if(isIntersecting){
                            el.src = binding.value;
                            stop();
                        }
                    },
                )
            }
        })
    }
}
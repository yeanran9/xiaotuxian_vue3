import { useRoute,onBeforeRouteUpdate } from "vue-router";
import { getCategoryDetailsAPI } from "@/apis/category";
import { ref, onMounted } from "vue";

export function getCategory() {
    const route = useRoute();
    const categoryDetails = ref({});

    const getCategoryDetails = async (id) => {
        const res = await getCategoryDetailsAPI(id)
        // console.log(res)
        categoryDetails.value = res.data.result
    }

    onMounted(() => {
        getCategoryDetails(route.params.id)
    })
    // 路由守卫：解决路由中组件复用问题
    // 若URL里/user/a,第二次切换到/user/b，则这两次user是被重复用的不会去获取新数据
    onBeforeRouteUpdate((to) => {
        getCategoryDetails(to.params.id)
    })

    return { categoryDetails }
}
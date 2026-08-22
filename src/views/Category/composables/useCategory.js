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
    onBeforeRouteUpdate((to) => {
        getCategoryDetails(to.params.id)
    })

    return { categoryDetails }
}
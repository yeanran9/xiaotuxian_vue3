import { defineStore } from "pinia";
import { ref } from "vue";
import { getCategoryAPI } from '@/apis/layout';

export const useCategoryStore = defineStore('category',() => {
    // 数据
    const categoryList = ref([]);
    // acitons
    const getCategory = async () => {
        const res = await getCategoryAPI();
        // console.log(res);
        categoryList.value = res.data.result;
    }

    return {categoryList,getCategory}
})

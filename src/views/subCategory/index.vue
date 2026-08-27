<script setup>
import { getCategoryFilterAPI, getSubCategoryAPI } from '@/apis/category';
import { ref,onMounted } from "vue"
import { useRoute } from 'vue-router';
import GoodsItem from '@/views/Home/components/GoodsItem.vue';
// 获取面包屑导航数据
const route = useRoute();
const filterData = ref({})
const getFilterData = async (id) => {
    const res = await getCategoryFilterAPI(id);
    // console.log(res)
    filterData.value = res.data.result;
}

onMounted(() => getFilterData(route.params.id))

// 获取基础列表数据渲染
const goodList = ref([])
const reqData = ref({
    categoryId: route.params.id,
    page: 1,
    pageSize: 20,
    sortField: 'publishTime'
})
const getGoodList = async (data = {}) => {
    const res = await getSubCategoryAPI(data)
    // console.log(res)
    goodList.value = res.data.result.items;
}

onMounted(() => getGoodList(reqData.value))
</script>

<template>
    <div class="container">
        <div class="bread-container">
            <el-breadcrumb separator=">">
                <el-breadcrumb-item :to="{path: '/'}">首页</el-breadcrumb-item>
                <el-breadcrumb-item :to="{path: `/category/${filterData.parentId}`}">{{ filterData.parentName }}</el-breadcrumb-item>
                <el-breadcrumb-item>{{ filterData.name }}</el-breadcrumb-item>
            </el-breadcrumb>
        </div>
        <div class="sub-container">
            <el-tabs>
                <el-tab-pane label="最新商品" name="publishTime"></el-tab-pane>
                <el-tab-pane label="最高人气" name="orderNum"></el-tab-pane>
                <el-tab-pane label="评论最多" name="evaluateNum"></el-tab-pane>
            </el-tabs>
            <div class="body">
                <GoodsItem v-for="good in goodList" :key="good.id" :goods="good"></GoodsItem>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.bread-container {
    padding: 25px 0;
    color: #666;
}

.sub-container {
    padding: 20px 10px;
    background-color: #fff;

    .body {
        display: flex;
        flex-wrap: wrap;
        padding: 0 10px;
    }

    .goods-item {
        display: block;
        width: 220px;
        margin-right: 20px;
        padding: 20px 30px;
        text-align: center;

        img {
            width: 160px;
            height: 160px;
        }

        p {
            padding-top: 10px;
        }

        .name {
            font-size: 16px;
        }

        .desc {
            color: #999;
            height: 29px;
        }

        .price {
            color: $priceColor;
            font-size: 20px;
        }
    }

    .pagination-container {
        margin-top: 20px;
        display: flex;
        justify-content: center;
    }


}
</style>
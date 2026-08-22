<template>
  <LayoutFixed></LayoutFixed>
   <LayoutNav />
  <LayoutHeader />
  <RouterView :key="$route.fullPath"/>
  <LayoutFooter />
</template>

<script setup>
import LayoutNav from './components/LayoutNav.vue'
import LayoutHeader from './components/LayoutHeader.vue'
import LayoutFooter from './components/LayoutFooter.vue'
import LayoutFixed from './components/LayoutFixed.vue';
import { useCategoryStore } from "@/stores/category.js"
import { onMounted } from "vue";

const categoryStore = useCategoryStore();
// 实现从2次请求到1次
onMounted(() => categoryStore.getCategory());
</script>

<style lang="scss">
</style>
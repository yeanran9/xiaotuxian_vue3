import { createApp } from "vue";
import { createPinia } from "pinia";
import router from "@/router/index.js";
import App from "./App.vue";

// 引入初始化样式文件
import "@/styles/common.scss"

//测试axios
// import { getCategory } from "@/apis/testAPI.js";
// getCategory().then(res => {
//     console.log(res);
// })



const app = createApp(App);

app.use(createPinia());
app.use(router)
app.mount("#app");

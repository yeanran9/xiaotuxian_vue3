1、文件夹
 - apis:API接口文件夹
 - composables:组合函数文件夹
 - directive：全局指令文件夹
 - style：全局样式文件夹
 - utils:工具函数文件夹

2、创建git本地仓库 git init  git add .  git commit -m "init"
3、CLI方式不用配置路径"@/"，Vite要。去看jsconfig.json

4、安装配置elementPlus——>https://element-plus.org/zh-CN/guide/design

5、axios
 - Axios 是一个基于 promise 网络请求库
 - 安装axios —> 创建axios实例 —> 
 - axios实例包含基地地址(数据来源)、超时时间、请求拦截器、响应拦截器

 6、Error Lens插件：错误预警插件

 7、<template>跟div类似，div是在DOM树上的一个DOM节点，而template则在最终的页面上会消失，只做逻辑分组

 8、使用axios
  - 步骤
    - 创建axios实例，看https://www.axios-http.cn/docs/req_config
    - 创建专门用于获取baseURL+xxx/xxx/xxx,如/home/category/head的数据的接口函数
    - 调用该接口函数
  - 注意：
    - 可在文档用例里面查看如何接收数据

 9、VueUse 是基于 组合式 API 的实用函数集合。

 10、如图可示，明明我只请求了一次数据（在src->views->Layout->index.vue），结果显示两次请求![alt text](image.png)
  - 因为老师的线上后端接口更新了路由规则，在/home/category/head后面加个"/"

 11、组件封装可解决①复用问题②业务维护问题
  - 新鲜好物和人气推荐模块，在结构上非常相似，只是内容不同，通过组件封装可以实现复用结构的效果
  - 核心思路：把可复用的结构只写一次，把可能发生变化的部分抽象成组件参数（props / 插槽）
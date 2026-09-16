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

 12、自定义指令
  - 自定义指令的钩子函数
    - created(元素出生前):Vue 刚解析到这个元素，但还没设置任何属性
    - beforeMount（元素挂载前）:元素的属性、事件都设置好了，但还没被插入到网页（DOM）里
    - mounted:元素已经被插入到网页里了
    - beforeUpdate(元素更新前):指令依赖的响应式数据变了，但元素的 DOM 还没刷新
    - undated(更新后):元素因为数据变化重新渲染完成后
    - beforeUnmounted(卸载前):元素马上就要被 Vue 从页面上移除了，但还没移
    - unmounted(卸载后):元素彻底从页面上被移除了

 13、面包屑导航
  - element—Plus中的el-breadcrumb 
  - 可在 `src\views\Category\index.vue` 查看

 14、 const { distributionSite = '1' } = params
  - 从 params 对象中取出 distributionSite 属性，赋值给常量 distributionSite。如果 params 中没有该属性，或者该属性的值为 undefined，则使用默认值 '1'。

 15、active-class="激活样式":选中RouterLink标签后可更新为激活状态样式

 16、路由缓存问题之一：路由只有参数变化时，会复用组件实例
  - 解决方法一：在RouterView上加 :key="$route.fullpath"
    - 原理：给 router-view 一个唯一的 key。一旦 URL 变了，key 就变了，Vue 会认为这是两个完全不同的组件。
  - 解决方法二：路由守卫：beforeRouteUpdate 或 onBeforeRouteUpdate
    - 前一个是选项式api(vue2/3)， 后一个是组合式api(vue3)
  - 总结：在意性能问题，选择onBeforeUpdate, 精细化控制 不在意性能问题，选择key，简单粗暴
  - 可在 `src\views\Category\composables\useCategory.js` 查看

 17、基于逻辑函数拆分业务是指把同一个组件中独立的业务代码通过函数做封装处理
  - 好处：提升代码可维护性
  - 如下图，把分类业务和banner业务分别封装，然后导入
    - ![alt text](image-1.png)
  - 具体步骤：(有点像pinia)
   - 按照业务声明以 `use` 打头的逻辑函数
   - 把独立的业务逻辑封装到各个函数内部
   - 函数内部把组件中需要用到的数据或者方法return出去
   - 在组件中调用函数把数据或者方法组合回来使用
 
 18、element-Plus中el-tabs 
  - 其中el-tabs是容器，负责管理整体的标签栏；el-tab-pane 是容器内的每一个具体标签页，负责展示各自的内容
  - 解读：https://chat.deepseek.com/share/zkfm8icanbgct7q0rp
  - 例子：src\views\subCategory\index.vue

 19、v-infinite-scroll="load"
  - v-infinite-scroll 是 Element Plus 提供的一个内置指令，用于在滚动容器到达底部时，自动触发加载更多数据，从而实现无限滚动效果
  - 实现 `src\views\subCategory\index.vue`
  - 注意该指令已过时，最新用el-scrollbar
   - 可看 https://chat.deepseek.com/share/yua0dk9us2kfq4mq76
   - el-scrollbar不好用，它内部会出现滚动条结果与外面滚动条冲突，很难触发

  20、scrollBehavior 路由跳转后滚动行为定制
   - 实现-> `src\router\index.js`
  
  21、father.vue页面挂载一个son.vue，son不是子路由
    - 无论在 father.vue 还是 son.vue 中调用 const route = useRoute()，拿到的都是当前浏览器 URL 所匹配到的同一个路由状态对象。

  22、useMouseInElement
    - 是 VueUse 库中一个非常实用的组合式函数，用于实时、响应式地追踪鼠标相对于特定 DOM 元素的位置和状态
    - 参数
      - elementX: 元素内鼠标的x坐标 
      - elementY: 元素内鼠标的y坐标
      - isOutside: 鼠标是否在元素外

  23、封装复杂交互组件的通用思路
    - 如图 ![alt text](image-4.png)
    - 参考: src\components\ImageView\index.vue
    - 注：这种可被复用的组件叫封装，其他的叫实现
  
  24、在实际工作中，遇到别人写好的组件，熟悉一个三方组件，重点看什么？
    - props和emit，props决定了当前组件接收什么数据，emit决定了会产出什么数据

  25、el-form 
    - 是 Element Plus 中用于收集、校验和提交数据的核心组件
    - 在el-from 用ref绑定表单元素，model绑定表单数据对象，rules绑定数据对象的规则数据对象
    - 规则字段
      - required：是否必填
      - message: 错误提示
      - min/max: 字符串或数组最小/最大长度
      - trigger: 触发校验的事件，常用 'blur'（失去焦点）或 'change'（值改变）
      - validator(rule,val,callback): 自定义校验
        - rule: 当前触发的这条校验规则对象
        - val: 输入的数据
        - 校验完成后的回调函数。必须调用。不调用则一直处于校验中状态
    - 统一校验：ref绑定表单元素X，X.value.validate((valid)=>{……})实现
      - valid:所有表单都通过校验  才为true
  
  26、token
    - 在ai里，token指的是文本处理的最小单元
    - 在写代码、登录系统或调试接口，Token指临时的数字通行证——时效性：一般2小时
    - 在Web3或投资虚拟币上，Token指链上的可流通数字资产

  28、element-Plus自动按需导入
    - 如图 ![alt text](image-6.png)
    - 其中分两种
      - Components: 在你的template中有使用ele-Plus的组件看到会自动引入
      - AutoImport: 在你的Script看到有使用element-Plus中的组件就自动引入

  27、pinia-plugin-persistedstate 是一个由社区开发者维护的第三方插件
    - 自动把 Pinia 里的数据存到浏览器的 localStorage（本地存储）里。
    - `https://prazdevs.github.io/pinia-plugin-persistedstate/zh/guide/`
    - 现已不维护，可能失效

  28、el-popconfirm
    - 一个确认的对话框
    - 作用：用于在用户执行某个操作（如删除）前，弹出一个轻量的气泡确认框来二次确认，以防止误操作
    - src\views\Layout\components\LayoutNav.vue
  
  29、上下文
    - 上下文（Context），就是程序在运行到某一时刻时，它“脑子里记得”的所有背景信息。

  30、el-input-number 
    - 是 Element Plus 中处理数字输入的核心组件
    - 在后台管理、电商、配置面板等场景中非常常用（只能输入数字）

  31、数组.find(callback(element[, index[, array]])[, thisArg])
    - callback回调函数，element当前遍历元素，index当前索引，array数组本身，thisArg：执行回调时绑定给 this 的值
    - element必写，[,index]可写可不写
      - [,index[,array]]必须先写完index，才能写array
  
  32、el-empty
    - 是 Element Plus 中的一个组件，用于在数据为空、无搜索结果或错误状态时，展示一个优雅的占位提示
    - description 属性自定义描述文字

  33、el-checkbox
    - 是Element Plus 中用于在多个选项中进行多选的基础组件。它的核心逻辑是：单个使用时绑定布尔值，成组使用时绑定数组。
    - model-value是确定是否为选中状态，value是与那个值相互绑定
    - 事件：@change

  34、dayjs
    - Day.js 是一个处理日期和时间的 JavaScript 轻量库
    - 过程：安装库 > 引入 > 使用
    - 工作中常用dayjs() 或 dayjs().format('YYYY-MM-DD HH:mm:ss')
    - src\composables\useCountDown.js

  35、el-pagination 是 Element Plus 里用来做分页的组件
    - 其中属性若为0则不显示

  
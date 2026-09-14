1、TypeError：无法读取未定义的属性（读取‘1’）
 - 如图 ![alt text](image-2.png)
 - 解析：goods一开始{}  {}.categories -> undefined  -> undefined[1]
   - src\views\Detail\index.vue
 - 场景：渲染模版时遇到对象的多层属性访问
 - 解决办法：
   - 1、可选链语法（?）  
   - 2、v-if手动控制渲染时机 保证只有数据存在才渲染

2、 ReferenceError: hotType is not defined
  - 如图![alt text](image-3.png)
  - 解析：未传参给defineProps
    - src\views\Detail\components\DetailHot.vue

3、Uncaught (in promise) AxiosError: Request failed with status code 500
  - 如图 ![alt text](image-5.png)
  - 解析：未捕获的（在 promise 中）AxiosError：请求失败，状态码为 500
  - 在提交数据过程中没.value
  - src\views\Login\index.vue

4、引入了element-Plus的ElMessage,结果不知哪里出错没有显示
  - 解决办法：在按需引入模式下ElMessage的样式要自己引入
    - 上面的解决办法是错误的，现在按需自动导入已不用手动引入样式了
  - src\views\Login\index.vue


5、TypeError: Cannot read properties of undefined (reading 'push')
  - 如图 ![alt text](image-7.png)
  - src\utils\http.js
  - 解析：TypeError：无法读取未定义的属性（读取‘push’）
    - userRouter调用了inject函数创建Router，inject是在setup或生命周期钩子才有。而Js文件里没有setup或
    - router通过 createRouter() 创建好的单例对象（包含了所有的路由配置、历史模式等）。

6、const item = 数组.find((item) => {item.id = goods.id})中item.id === goods.id明明是true，但是返回值却是undefined
  - 原因：加了{}，表示函数体，要加return
  - src\stores\cart.js

7、 v-for="item in []" 里的 item.id 不会报错
  - 在底层渲染函数（render）中，循环体内的代码根本不会进入迭代（相当于 for 循环的 i < 0 条件为假，直接跳过）。

8、AxiosError: Request failed with status code 400
  - 如图 ![alt text](image-8.png) 
  - AxiosError：请求失败，状态码400
  - 原因:接口的参数删了，忘添加了
  - src\apis\cart.js

9、lighten() is deprecated
  - 如图 ![alt text](image-10.png)
  - lighten方法过时了
  - 解决：
   - 先换成color.scale($color, $lightness: 50%)/color.adjust($color, $lightness: 50%)
   - 然后在该文件的样式最顶上加上@use "sass:color"; 或者 在vite.config.js文件中的scss的additionalData中加入`@use "sass:color" as color;`

10、Undefined variable.
  - 如图 ![alt text](image-9.png)
  - 解析：为定义变量
  - 原因：xtxColor 写成了 xTxColor
  - src\views\CheckOut\index.vue

11、[plugin:vite:vue] Codegen node is missing for element/if/for node. Apply appropriate transforms first.
  - 如图 ![alt text](image-11.png) ![alt text](image-12.png)
  - 解析：
    - 加载资源失败：服务器响应状态为500（内部服务器错误）
    - [plugin:vite:vue]元素/if/for node缺少代码根节点首先应用适当的转换。
  - 原因：Vite 的 Vue 插件在编译你的 .vue 文件时.vue 文件时抛出的核心错误。它表明 Vue 编译器在尝试将你的模板转换成渲染函数时，遇到了一个它无法理解的节点结构。这500是vite服务器返回的，在开发环境下，Vite 的职责是实时编译你的源代码（如 .vue 文件），然后将编译好的 JavaScript 代码返回给浏览器。当你的代码中存在语法错误或编译无法处理的写法时，@vitejs/plugin-vue 插件在编译过程中会抛出异常。Vite 开发服务器捕获到这个异常后，无法生成有效的 JavaScript 代码。由于它无法完成对浏览器请求的正常响应，便只能返回一个 HTTP 500 状态码。
  - src\views\CheckOut\index.vue 在这个文件中我把el-dialog的具名插槽放进了一个div里，所以导致编译错误返回500

12、Failed to resolve component: P
  - 如图 ![alt text](image-13.png)
  - 解析：无法解析组件：P
  - src\views\Pay\index.vue 在该组件中误将p标签写成P

13、检查的网络里的预览可看到返回了数据，结果控制台打印出来确实undefined
  - 如图 ![alt text](image-14.png)
  - src\apis\pay.js
  - 原因：没写return

14、在支付宝沙箱支付成功后跳转回自己的指定的前端页面时，显示无法访问此网址
  - 如图 ![alt text](image-15.png)
  - ![alt text](image-16.png)
  - 原因：支付宝沙箱的回调地址（通常是后端配置的 return_url）可能写死了 http://127.0.0.1:5173，而你本地启动的前端通常是 http://localhost:5173，当跳转时浏览器或 Vite 的 Host 检查机制会拒绝 127.0.0.1 的访问

15、TypeError: Cannot read properties of undefined (reading 'limit')
  - 如图 ![alt text](image-17.png)
  - 解析：TypeError：无法读取未定义的属性（读取‘limit’）
  - 因为在apis的user.js的获取喜欢的数据的接口用的是解构赋值，若调用时不传参数，则传过去的是undefined，解析时undefined.limit就会报错
  - src\apis\user.js


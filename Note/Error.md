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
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
# node require函数

```typescript
require('./core/predefine');
require('./tween');
require('./core');

require('./base/predefine');
require('./base');

// 用法一：
require(文件夹路径);
// 用法二：
require(文件路径);
```

- 用法一

  入口文件优先级：package.json(main字段指定文件) > index.js

  注意：不存在 package.json或者存在 package.json但没有 main字段，则默认 index.js，如果连index.js都没有，则报错！！！

- 用法二

  指定文件不存在，则报错！！！



** **

**require重复引入**

nodejs会缓存引入的模块，重复引入时会直接使用缓存的模块

****

**模块缓存策略**

通过路径定位模块文件，即使文件名相同，路径不同也会缓存

****

**require同步？异步？**

require是同步的。require引入的是本地文件，并且node底层在回把引入的模块代码加载到一个自运行函数中执行



参考文章

- [1] [require时，exports和module.exports的区别你真的懂吗？](https://juejin.cn/post/6844903919726886920)
- [2] [javascript require](https://blog.csdn.net/sczbq1/article/details/93324500)
# 阶段 03-任务5.3-VueRouter安装与配置

**对应子任务**：任务5.3 Vue Router 安装与配置
**阶段类型**：代码

## 本阶段状态

路由骨架落地：URL 与页面组件建立映射，应用具备多页面切换能力。

## 相对上一阶段的变化

- 新增 src/router/routes.ts（9 条路由）
- 新增 src/router/index.ts（createRouter + History 模式）
- main.ts 导入并 .use(router)
- App.vue 由 <Home /> 改为 <router-view />
- 引入全部页面组件（ProductDetail/Cart/Checkout 暂为占位页）

## 运行

```bash
cd 03-任务5.3-VueRouter安装与配置
npm run dev
```

> 完整演进说明见项目根目录《模块5-6项目代码递进式拆解.md》。

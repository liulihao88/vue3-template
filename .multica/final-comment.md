已完成 sybz-components 接入整理：保留组件库与 utilities 样式、工具函数全局挂载及 Vite 插件配置，并将组件库注册调整到 Element Plus 插件之后。补充声明了页面直接使用的 `@element-plus/icons-vue` 依赖。

验证：`pnpm exec eslint --no-cache src/main.ts` 通过。`pnpm typecheck` 仍被 `src/views/components/split-pane-left-right.vue:55` 的插槽类型错误阻断；添加图标依赖后原有 icons-vue 缺失错误已消失。`pnpm build` 仍因 `ace-builds/src-noconflict/mode-json` 无法解析失败。

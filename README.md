# QueCrayon 雀绘组件库

灵感源自《崩坏：星穹铁道》青雀与日系蜡笔涂鸦绘本画风的 **Vue 3 + TypeScript** 组件库。内置 53 个手绘组件与命令式 `QcMessage`，所有边框、水彩底色、图标与趣味组件均由实时 SVG 蜡笔滤镜生成，零外部 UI 依赖、零系统 Emoji。

- **在线交互文档 & AI Skills 技能包**：https://1052088090.github.io/quecrayon/
- **GitHub 仓库**：https://github.com/1052088090/quecrayon

## 安装

```bash
npm install quecrayon
```

## 快速开始

在 `src/main.ts` 中引入样式并注册插件（或按需导入）：

```ts
import { createApp } from 'vue'
import QueCrayon from 'quecrayon'
import 'quecrayon/style.css'
import App from './App.vue'

createApp(App).use(QueCrayon).mount('#app')
```

在根组件 `App.vue` 中挂载一次全局 SVG 滤镜 `<QcFilters />`：

```vue
<template>
  <div class="qc-paper-grain" data-qc-palette="qingque" data-qc-boil="off">
    <QcFilters roughness="crayon" />
    <QcButton type="primary" icon="tile" @click="sayHi">开始摸牌</QcButton>
  </div>
</template>

<script setup lang="ts">
import { QcButton, QcFilters, QcMessage } from 'quecrayon'

function sayHi() {
  QcMessage.success('暗杠成功！四张同花色自摸胡牌！')
}
</script>
```

## 主题切换

支持三套莫兰迪粉彩色盘与三档笔触颗粒：

- `data-qc-palette`：`'qingque'`（青雀主题，默认）/ `'fuxuan'`（符玄主题）/ `'huohuo'`（藿藿主题）
- `<QcFilters roughness="..." />`：`'pencil'`（细腻彩铅）/ `'crayon'`（原图蜡笔）/ `'pastel'`（粗粝油画棒）
- `data-qc-boil`：`'on'` 开启手绘微抖动动效 / `'off'` 关闭

> 若页面中使用了弹窗、抽屉、下拉菜单等 Teleport 弹层，建议同步将 `data-qc-palette` 和 `data-qc-boil` 设置在 `document.documentElement` 上。

## 让 AI 编程助手学会使用 QueCrayon（Agent Skill）

本包与仓库内置了标准的 Agent Skill，位于 [`skills/quecrayon/SKILL.md`](./skills/quecrayon/SKILL.md)：

- **通过 GitHub 安装**：将仓库上传后，其他开发者可直接复制 `skills/quecrayon/` 到其 AI 工具的 skills 目录（如 `.agents/skills/quecrayon/` 或 `~/.agents/skills/quecrayon/`）
- **通过 npm 包获取**：安装 `quecrayon` 后，可在 `node_modules/quecrayon/skills/quecrayon/SKILL.md` 找到完整技能手册与分类 API 参考文档

## 开发与构建命令

```bash
npm run dev         # 启动组件库交互文档站
npm run build:lib   # 打包 npm 库产物（dist/quecrayon.js、dist/quecrayon.cjs、dist/style.css、dist/types/）
npm run build:docs  # 构建文档站点（dist-docs/）
```

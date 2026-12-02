<template>
  <div class="doc-page">
    <h2 class="page-title">Skills AI 技能包</h2>
    <p class="page-desc">
      内置标准 Agent Skill（<code>SKILL.md</code> + 3 份分类 API 参考手册），随 <code>quecrayon</code> npm 包同步分发，让 Antigravity、Cursor、Claude Code、Codex 等 AI 助手直接准确写出 QueCrayon 页面。
    </p>

    <div class="skill-actions">
      <QcButton type="primary" icon="copy" @click="copyFullBundle">一键复制全量版（适合直接发给 AI）</QcButton>
      <QcButton type="default" icon="copy" @click="copyText(skillMainRaw, '已复制 SKILL.md 主文件')">仅复制 SKILL.md</QcButton>
      <QcButton type="warning" plain @click="downloadFile('SKILL.md', skillMainRaw)">下载 SKILL.md</QcButton>
    </div>

    <QcAlert
      type="info"
      title="核心防踩坑规则已内置于 Skill 中"
      description="AI 在使用本技能包时，会自动引入 quecrayon/style.css、在根组件挂载一次 <QcFilters />，并在使用 Teleport 弹层时同步设置 documentElement 的色盘与微抖动属性。"
      :closable="false"
      style="margin-bottom: 20px;"
    />

    <QcDivider content-position="left">3 步接入 AI 编程助手</QcDivider>

    <div class="doc-grid-3">
      <QcCard header="1. 安装 npm 包" shadow>
        <p class="card-p">在你的 Vue 3 + TypeScript 项目中安装 <code>quecrayon</code>，包内已自带 <code>skills/quecrayon/</code> 目录。</p>
        <div class="cmd-box">
          <code>npm install quecrayon</code>
          <button type="button" class="mini-copy" @click="copyText('npm install quecrayon', '已复制安装命令')">复制</button>
        </div>
      </QcCard>

      <QcCard header="2. 复制到 AI Skills 目录" shadow>
        <p class="card-p">把包内内置的技能目录复制到项目或全局 <code>.agents/skills/</code> 即可被自动识别。</p>
        <div class="cmd-box">
          <code>cp -r node_modules/quecrayon/skills/quecrayon .agents/skills/</code>
          <button
            type="button"
            class="mini-copy"
            @click="copyText('cp -r node_modules/quecrayon/skills/quecrayon .agents/skills/', '已复制同步命令')"
          >
            复制
          </button>
        </div>
      </QcCard>

      <QcCard header="3. 直接向 AI 下达需求" shadow>
        <p class="card-p">告诉 AI 使用 <code>quecrayon</code> 组件库和色盘名称，即可生成完整手绘风格界面。</p>
        <div class="cmd-box">
          <code>用 quecrayon 写一个青雀主题的待办手账页</code>
          <button
            type="button"
            class="mini-copy"
            @click="copyText('请使用 quecrayon 组件库（青雀主题）帮我写一个带表单校验和活页手账日历的待办页面，别忘了挂载 QcFilters 和引入 quecrayon/style.css。', '已复制示例提示词')"
          >
            复制
          </button>
        </div>
      </QcCard>
    </div>

    <QcDivider content-position="left">技能包目录结构与在线预览（共 4 个文件）</QcDivider>

    <QcSurface fill="var(--qc-paper)" :stroke-width="2.8" :radius="15" seed="skills-viewer" class="viewer-box">
      <div class="viewer-top">
        <div class="viewer-path">
          <QcTag type="primary" size="small" round>{{ currentFile.badge }}</QcTag>
          <code class="path-code">{{ currentFile.path }}</code>
        </div>
        <div class="viewer-btns">
          <QcButton size="small" plain type="primary" icon="copy" @click="copyText(currentFile.content, `已复制 ${currentFile.filename}`)">
            复制此文件
          </QcButton>
          <QcButton size="small" @click="downloadFile(currentFile.filename, currentFile.content)">
            下载此文件
          </QcButton>
        </div>
      </div>

      <div class="viewer-tabs">
        <QcTabs v-model="activeFile" :items="fileTabs">
          <QcScrollbar height="420px">
            <pre class="skill-code"><code>{{ currentFile.content }}</code></pre>
          </QcScrollbar>
        </QcTabs>
      </div>
    </QcSurface>

    <QcDivider content-position="left">分享方式速查</QcDivider>

    <div class="doc-grid-2">
      <QcCard header="方式 A：随 npm 包一起分享（推荐）" shadow>
        <p class="card-p">
          <code>package.json</code> 的 <code>files</code> 字段已包含 <code>skills/</code>。运行 <code>npm publish</code> 发布后，任何人安装 <code>quecrayon</code> 都能在 <code>node_modules/quecrayon/skills/quecrayon/</code> 中拿到全套最新 Skill。
        </p>
      </QcCard>
      <QcCard header="方式 B：单文件发给网页版 AI" shadow>
        <p class="card-p">
          点击页面顶部「一键复制全量版」，会把 <code>SKILL.md</code> 与 3 份分类参考手册合并为一段完整上下文，直接粘贴给 ChatGPT、Gemini 或 Claude 即可开始生成代码。
        </p>
      </QcCard>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  QcAlert,
  QcButton,
  QcCard,
  QcDivider,
  QcMessage,
  QcScrollbar,
  QcSurface,
  QcTabs,
  QcTag,
  type QcTabItem
} from '@/lib'

import skillMainRaw from '../../../skills/quecrayon/SKILL.md?raw'
import refCoreRaw from '../../../skills/quecrayon/references/core-basic-form.md?raw'
import refDataRaw from '../../../skills/quecrayon/references/data-nav-feedback.md?raw'
import refFunRaw from '../../../skills/quecrayon/references/fun-components.md?raw'

interface SkillFileEntry {
  key: string
  filename: string
  path: string
  badge: string
  content: string
}

const files: SkillFileEntry[] = [
  {
    key: 'skill',
    filename: 'SKILL.md',
    path: 'skills/quecrayon/SKILL.md',
    badge: '入口规范',
    content: skillMainRaw
  },
  {
    key: 'core',
    filename: 'core-basic-form.md',
    path: 'skills/quecrayon/references/core-basic-form.md',
    badge: 'Core / Basic / Form',
    content: refCoreRaw
  },
  {
    key: 'data',
    filename: 'data-nav-feedback.md',
    path: 'skills/quecrayon/references/data-nav-feedback.md',
    badge: 'Data / Nav / Feedback',
    content: refDataRaw
  },
  {
    key: 'fun',
    filename: 'fun-components.md',
    path: 'skills/quecrayon/references/fun-components.md',
    badge: '18 个趣味组件',
    content: refFunRaw
  }
]

const fileTabs: QcTabItem[] = [
  { name: 'skill', label: 'SKILL.md' },
  { name: 'core', label: '基础与表单参考' },
  { name: 'data', label: '数据导航反馈参考' },
  { name: 'fun', label: '趣味组件参考' }
]

const activeFile = ref('skill')
const currentFile = computed(() => files.find((f) => f.key === activeFile.value) ?? files[0])

async function copyText(text: string, successMsg: string) {
  try {
    await navigator.clipboard.writeText(text)
    QcMessage.success(successMsg)
  } catch {
    QcMessage.warning('剪贴板权限受限，请手动选择下方文本复制')
  }
}

function copyFullBundle() {
  const bundle = [skillMainRaw, refCoreRaw, refDataRaw, refFunRaw].join('\n\n---\n\n')
  copyText(bundle, '已复制完整 QueCrayon Skill（含全部 54 个组件参考）')
}

function downloadFile(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
  QcMessage.success(`已开始下载 ${filename}`)
}
</script>

<style scoped>
.page-title {
  margin: 0 0 6px;
  font-size: 22px;
  font-weight: 900;
}
.page-desc {
  margin: 0 0 16px;
  font-size: 13px;
  line-height: 1.65;
  color: var(--qc-ink-soft);
}
.page-desc code,
.card-p code {
  font-family: var(--qc-font-mono);
  font-size: 12px;
  background: var(--qc-paper-warm);
  padding: 1px 5px;
  border-radius: 5px;
  color: var(--qc-ink);
}
.skill-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 18px;
}
.doc-grid-3 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 16px;
  margin-bottom: 22px;
}
.doc-grid-2 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
}
.card-p {
  margin: 0;
  font-size: 13px;
  line-height: 1.65;
  color: var(--qc-ink-soft);
}
.cmd-box {
  margin-top: 12px;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1.5px dashed var(--qc-line-soft);
  background: var(--qc-paper-warm);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.cmd-box code {
  font-family: var(--qc-font-mono);
  font-size: 11px;
  color: var(--qc-ink);
  word-break: break-all;
}
.mini-copy {
  flex-shrink: 0;
  border: 1.5px solid var(--qc-ink);
  border-radius: 7px;
  padding: 2px 8px;
  background: var(--qc-paper);
  color: var(--qc-ink);
  font-family: inherit;
  font-size: 11px;
  font-weight: 800;
  cursor: pointer;
}
.mini-copy:hover {
  background: var(--qc-primary-light);
}
.viewer-box {
  margin-bottom: 22px;
}
.viewer-top {
  padding: 12px 16px;
  border-bottom: 2px dashed var(--qc-line-soft);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.viewer-path {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.path-code {
  font-family: var(--qc-font-mono);
  font-size: 12px;
  font-weight: 700;
  color: var(--qc-ink);
}
.viewer-btns {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 8px;
}
.viewer-tabs {
  padding: 12px 16px 16px;
}
.skill-code {
  margin: 0;
  padding: 14px 16px;
  border-radius: 11px;
  background: var(--qc-paper-warm);
  border: 1.5px dashed var(--qc-line-soft);
  font-family: var(--qc-font-mono);
  font-size: 12px;
  line-height: 1.65;
  color: var(--qc-ink);
  white-space: pre-wrap;
  word-break: break-word;
}
</style>

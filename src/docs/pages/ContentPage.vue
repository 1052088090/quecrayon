<template>
  <div class="doc-page">
    <h2 class="page-title">Code &amp; Markdown 代码与文档组件</h2>
    <p class="page-desc">
      零外部依赖的纯手绘代码高亮器、Markdown 文件查看器与实时分栏 Markdown 编辑器，自带三套莫兰迪粉彩语法高亮色盘与 XSS 安全防护。
    </p>

    <DemoBlock
      title="CodeBlock 蜡笔代码高亮器"
      description="支持 Vue / TypeScript / CSS / JSON / Bash / Python / Markdown 等多语言高亮、行号、高亮重点行、一键复制与自动换行。"
      :code="codeBlockUsage"
    >
      <div class="demo-stack">
        <div class="demo-row">
          <QcSegmented v-model="activeLang" :options="langOptions" />
          <QcCheckbox v-model="showLineNum" label="显示行号" />
          <QcCheckbox v-model="wrapLines" label="自动换行" />
        </div>
        <QcCodeBlock
          :code="sampleCodeMap[activeLang]"
          :language="activeLang"
          :filename="sampleFileMap[activeLang]"
          :show-line-numbers="showLineNum"
          :wrap="wrapLines"
          :highlight-lines="activeLang === 'vue' ? [3, 10] : [2]"
          @copy="QcMessage.success('代码已复制到剪贴板')"
        />
      </div>
    </DemoBlock>

    <DemoBlock
      title="MarkdownViewer Markdown 文档查看器（支持目录 + 本地 .md 导入）"
      description="内置 GFM 标题、表格、任务清单、引用块、行内/多行代码高亮与可点击目录大纲；也可点击按钮直接读取本地 .md 文件预览。"
      :code="viewerUsage"
    >
      <div class="demo-stack">
        <div class="demo-row">
          <QcButton size="small" type="primary" plain icon="plus" @click="triggerUpload">打开本地 .md 文件</QcButton>
          <QcButton size="small" @click="viewerContent = defaultDoc; viewerTitle = '太卜司摸鱼手账.md'">恢复示例文档</QcButton>
          <QcCheckbox v-model="showToc" label="显示目录大纲" />
          <input ref="fileInputEl" type="file" accept=".md,.markdown,.txt" style="display: none;" @change="onFilePicked" />
        </div>
        <QcMarkdownViewer
          :content="viewerContent"
          :title="viewerTitle"
          :show-toc="showToc"
          max-height="360px"
        />
      </div>
    </DemoBlock>

    <DemoBlock
      title="MarkdownEditor 实时分栏 Markdown 编辑器"
      description="支持「编辑 / 分栏 / 预览」三模式切换、排版快捷工具栏（选中文本自动包裹）、Tab 缩进、Ctrl+S 触发保存与一键导出 .md。"
      :code="editorUsage"
    >
      <QcMarkdownEditor
        v-model="editorContent"
        height="380px"
        filename="qingque-notes.md"
        @save="QcMessage.success('已触发 Ctrl+S 保存事件！')"
      />
    </DemoBlock>

    <PropTable title="CodeBlock / MarkdownViewer / MarkdownEditor 核心属性" :rows="contentProps" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  QcButton,
  QcCheckbox,
  QcCodeBlock,
  QcMarkdownEditor,
  QcMarkdownViewer,
  QcMessage,
  QcSegmented,
  type QcSegmentedOption
} from '@/lib'
import DemoBlock from '../DemoBlock.vue'
import PropTable, { type PropRow } from '../PropTable.vue'

const activeLang = ref<'vue' | 'ts' | 'bash'>('vue')
const showLineNum = ref(true)
const wrapLines = ref(false)

const langOptions: QcSegmentedOption[] = [
  { label: 'Vue SFC', value: 'vue' },
  { label: 'TypeScript', value: 'ts' },
  { label: 'Bash', value: 'bash' }
]

const sampleFileMap: Record<'vue' | 'ts' | 'bash', string> = {
  vue: 'QingqueDesk.vue',
  ts: 'tileEngine.ts',
  bash: 'install.sh'
}

const sampleCodeMap: Record<'vue' | 'ts' | 'bash', string> = {
  vue: `<template>
  <div class="qc-paper-grain" data-qc-palette="qingque">
    <QcFilters roughness="crayon" />
    <QcButton type="primary" icon="tile" @click="drawTile">摸一张牌</QcButton>
  </div>
</template>

<script setup lang="ts">
import { QcButton, QcFilters, QcMessage } from 'quecrayon'

function drawTile() {
  QcMessage.success('暗杠成功！四张同花色自摸胡牌！')
}
<\/script>`,
  ts: `// 青雀摸牌手气模拟器
export interface TileHand {
  suit: 'bird' | 'fish' | 'moon'
  count: number
}

export function isConcealedKong(hand: TileHand): boolean {
  return hand.count >= 4
}`,
  bash: `# 安装 QueCrayon 组件库与内置 AI Skill
npm install quecrayon
cp -r node_modules/quecrayon/skills/quecrayon .agents/skills/`
}

const defaultDoc = `# 太卜司书库摸鱼手账

> 工作做到刚好及格就行，剩下的时间留给一壶热茶和 ==帝垣琼玉==。

## 今日任务清单

- [x] 清点玉兆书库前三架古籍
- [x] 趁太卜大人开会前泡好一壶乌龙茶
- [ ] 下班约牌友去长乐天连胡三把

## 牌局战绩统计

| 牌友 | 常驻地点 | 今日手气 |
| :--- | :---: | ---: |
| **青雀** | 太卜司书库 | 暗杠自摸 |
| **符玄** | 穷观阵大厅 | 严阵以待 |
| **桂乃芬** | 长乐天茶馆 | 围观叫好 |

## 快速接入代码

\`\`\`ts
import { QcMarkdownViewer, QcCodeBlock } from 'quecrayon'

const mood = '摸鱼大吉'
console.log(\`今日状态：\${mood}\`)
\`\`\`

查看完整开源仓库：[QueCrayon on GitHub](https://github.com/1052088090/quecrayon)
`

const viewerContent = ref(defaultDoc)
const viewerTitle = ref('太卜司摸鱼手账.md')
const showToc = ref(true)
const fileInputEl = ref<HTMLInputElement | null>(null)

function triggerUpload() {
  fileInputEl.value?.click()
}

function onFilePicked(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    viewerContent.value = String(reader.result || '')
    viewerTitle.value = file.name
    QcMessage.success(`已加载本地文件：${file.name}`)
  }
  reader.readAsText(file, 'utf-8')
  input.value = ''
}

const editorContent = ref(`# 青雀的实时 Markdown 笔记本

点击上方工具栏按钮可以快速插入标题、**加粗**、~~删除线~~、\`行内代码\` 或表格，也可以直接在左侧输入体验实时分栏预览！

> 按 \`Ctrl + S\` 会触发 \`@save\` 事件，右下角支持一键复制或导出 \`.md\` 文件。

- [x] 支持编辑 / 分栏 / 预览三模式
- [x] 内置代码高亮器，无需第三方依赖
- [ ] 写下你今天的小计划...

\`\`\`vue
<QcMarkdownEditor v-model="doc" mode="split" height="380px" />
\`\`\`
`)

const codeBlockUsage = `<QcCodeBlock
  :code="code"
  language="vue"
  filename="App.vue"
  :highlight-lines="[3, 10]"
  @copy="onCopy"
/>`

const viewerUsage = `<QcMarkdownViewer
  :content="markdownText"
  title="README.md"
  show-toc
  max-height="360px"
/>`

const editorUsage = `<QcMarkdownEditor
  v-model="markdownText"
  mode="split"
  height="380px"
  filename="note.md"
  @save="onSave"
/>`

const contentProps: PropRow[] = [
  { name: 'code / language', desc: 'QcCodeBlock 代码文本与语言（vue / ts / css / json / bash / python / md）', type: 'string / QcCodeLanguage', defaultVal: "'' / 'ts'" },
  { name: 'highlightLines', desc: 'QcCodeBlock 需要高亮标出的行号数组（从 1 开始）', type: 'number[]', defaultVal: '[]' },
  { name: 'content / showToc', desc: 'QcMarkdownViewer 的 Markdown 原文与是否显示可点击目录', type: 'string / boolean', defaultVal: "'' / false" },
  { name: 'v-model / mode', desc: 'QcMarkdownEditor 双向绑定文本与视图模式', type: "string / 'split' | 'edit' | 'preview'", defaultVal: "'' / 'split'" },
  { name: '@save', desc: 'QcMarkdownEditor 按下 Ctrl+S / Cmd+S 时触发', type: '(value: string) => void', defaultVal: '-' }
]
</script>

<style scoped>
.page-title {
  margin: 0 0 6px;
  font-size: 22px;
  font-weight: 900;
}
.page-desc {
  margin: 0 0 18px;
  font-size: 13px;
  color: var(--qc-ink-soft);
}
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
</style>

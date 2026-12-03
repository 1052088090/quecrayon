<template>
  <QcSurface
    fill="var(--qc-paper)"
    :stroke-width="2.9"
    :radius="15"
    :seed="`mde-${uid}`"
    class="qc-mde"
  >
    <!-- Toolbar -->
    <div v-if="showToolbar" class="qc-mde__toolbar">
      <div class="qc-mde__tools">
        <button
          v-for="tool in formatTools"
          :key="tool.key"
          type="button"
          class="qc-mde__tool"
          :title="tool.title"
          :disabled="readonly || currentMode === 'preview'"
          @click="applyTool(tool.key)"
        >
          {{ tool.label }}
        </button>
      </div>

      <div class="qc-mde__modes">
        <button
          v-for="m in MODE_LIST"
          :key="m.value"
          type="button"
          class="qc-mde__mode-btn"
          :class="{ 'is-active': currentMode === m.value }"
          @click="currentMode = m.value"
        >
          {{ m.label }}
        </button>
      </div>
    </div>

    <!-- Workspace -->
    <div class="qc-mde__body" :class="`is-${currentMode}`" :style="{ height }">
      <div v-show="currentMode !== 'preview'" class="qc-mde__pane qc-mde__pane--edit">
        <textarea
          ref="textareaEl"
          class="qc-mde__textarea"
          :value="modelValue"
          :placeholder="placeholder"
          :readonly="readonly"
          spellcheck="false"
          @input="onInput"
          @keydown="onKeydown"
        />
      </div>

      <div v-show="currentMode !== 'edit'" class="qc-mde__pane qc-mde__pane--preview">
        <QcScrollbar :height="height">
          <QcMarkdownViewer :content="modelValue" :bordered="false" />
        </QcScrollbar>
      </div>
    </div>

    <!-- Status Bar -->
    <div v-if="showStatusBar" class="qc-mde__status">
      <div class="qc-mde__metrics">
        <span>{{ lineCount }} 行</span>
        <span>{{ charCount }} 字</span>
        <span class="qc-mde__hint">支持 Ctrl+S 触发保存 / Tab 缩进</span>
      </div>
      <div class="qc-mde__status-actions">
        <button type="button" class="qc-mde__foot-btn" @click="copyMarkdown">
          <QcIcon :name="copied ? 'check' : 'copy'" :size="12" />
          <span>{{ copied ? '已复制' : '复制 MD' }}</span>
        </button>
        <button type="button" class="qc-mde__foot-btn" @click="downloadMarkdown">
          <span>导出 .md</span>
        </button>
      </div>
    </div>
  </QcSurface>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, useId, watch } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcIcon from '../../core/QcIcon.vue'
import QcScrollbar from '../basic/QcScrollbar.vue'
import QcMarkdownViewer from '../data/QcMarkdownViewer.vue'

export type QcMarkdownEditorMode = 'split' | 'edit' | 'preview'

const MODE_LIST: { value: QcMarkdownEditorMode; label: string }[] = [
  { value: 'edit', label: '编辑' },
  { value: 'split', label: '分栏' },
  { value: 'preview', label: '预览' }
]

const formatTools = [
  { key: 'h2', label: 'H2', title: '二级标题' },
  { key: 'h3', label: 'H3', title: '三级标题' },
  { key: 'bold', label: 'B', title: '粗体' },
  { key: 'italic', label: 'I', title: '斜体' },
  { key: 'strike', label: 'S', title: '删除线' },
  { key: 'code', label: '</>', title: '行内代码' },
  { key: 'codeblock', label: '代码块', title: '插入高亮代码块' },
  { key: 'quote', label: '引用', title: '引用段落' },
  { key: 'list', label: '列表', title: '无序列表' },
  { key: 'task', label: '任务', title: '任务清单' },
  { key: 'table', label: '表格', title: '插入 Markdown 表格' },
  { key: 'link', label: '链接', title: '插入链接' }
] as const

type ToolKey = (typeof formatTools)[number]['key']

const props = withDefaults(
  defineProps<{
    modelValue?: string
    placeholder?: string
    height?: string
    mode?: QcMarkdownEditorMode
    readonly?: boolean
    showToolbar?: boolean
    showStatusBar?: boolean
    filename?: string
  }>(),
  {
    modelValue: '',
    placeholder: '用 Markdown 写下你的手账或文档...',
    height: '380px',
    mode: 'split',
    readonly: false,
    showToolbar: true,
    showStatusBar: true,
    filename: 'quecrayon-note.md'
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string]
  save: [value: string]
}>()

const uid = useId()
const textareaEl = ref<HTMLTextAreaElement | null>(null)
const currentMode = ref<QcMarkdownEditorMode>(props.mode)
const copied = ref(false)
let copyTimer: number | null = null

watch(
  () => props.mode,
  (val) => {
    currentMode.value = val
  }
)

const lineCount = computed(() => (props.modelValue ? props.modelValue.split('\n').length : 1))
const charCount = computed(() => props.modelValue.replace(/\s+/g, '').length)

function updateVal(val: string) {
  emit('update:modelValue', val)
  emit('change', val)
}

function onInput(e: Event) {
  updateVal((e.target as HTMLTextAreaElement).value)
}

function replaceRange(prefix: string, suffix: string, fallback: string) {
  const el = textareaEl.value
  const src = props.modelValue
  if (!el) {
    updateVal(src + prefix + fallback + suffix)
    return
  }
  const start = el.selectionStart
  const end = el.selectionEnd
  const selected = src.slice(start, end) || fallback
  const next = src.slice(0, start) + prefix + selected + suffix + src.slice(end)
  updateVal(next)
  nextTick(() => {
    el.focus()
    const selStart = start + prefix.length
    el.setSelectionRange(selStart, selStart + selected.length)
  })
}

function applyTool(key: ToolKey) {
  if (props.readonly) return
  switch (key) {
    case 'h2':
      replaceRange('\n## ', '', '二级标题')
      break
    case 'h3':
      replaceRange('\n### ', '', '三级标题')
      break
    case 'bold':
      replaceRange('**', '**', '加粗文字')
      break
    case 'italic':
      replaceRange('*', '*', '斜体文字')
      break
    case 'strike':
      replaceRange('~~', '~~', '删除线')
      break
    case 'code':
      replaceRange('`', '`', 'QcButton')
      break
    case 'codeblock':
      replaceRange('\n```ts\n', '\n```\n', "import { QcButton } from 'quecrayon'")
      break
    case 'quote':
      replaceRange('\n> ', '', '在这里写一句摘录')
      break
    case 'list':
      replaceRange('\n- ', '', '列表条目')
      break
    case 'task':
      replaceRange('\n- [ ] ', '', '待办事项')
      break
    case 'table':
      replaceRange(
        '\n| 列名 | 说明 |\n| --- | --- |\n| ',
        ' | 示例内容 |\n',
        '帝垣琼玉'
      )
      break
    case 'link':
      replaceRange('[', '](https://github.com/1052088090/quecrayon)', 'QueCrayon')
      break
  }
}

function onKeydown(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
    e.preventDefault()
    emit('save', props.modelValue)
    return
  }
  if (e.key === 'Tab' && !props.readonly) {
    e.preventDefault()
    replaceRange('  ', '', '')
  }
}

async function copyMarkdown() {
  try {
    await navigator.clipboard.writeText(props.modelValue)
  } catch {
    // ignore
  }
  copied.value = true
  if (copyTimer) window.clearTimeout(copyTimer)
  copyTimer = window.setTimeout(() => {
    copied.value = false
  }, 1600)
}

function downloadMarkdown() {
  const blob = new Blob([props.modelValue], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = props.filename
  a.click()
  URL.revokeObjectURL(url)
}
</script>

<style scoped>
.qc-mde {
  width: 100%;
}
.qc-mde__toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 12px;
  background: var(--qc-paper-warm);
  border-bottom: 2px dashed var(--qc-line-soft);
  border-top-left-radius: 13px;
  border-top-right-radius: 13px;
}
.qc-mde__tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
}
.qc-mde__tool {
  padding: 3px 8px;
  border: 1.8px dashed var(--qc-line-soft);
  border-radius: 8px;
  background: var(--qc-paper);
  color: var(--qc-ink);
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.14s ease, border-color 0.14s ease;
}
.qc-mde__tool:hover:not(:disabled) {
  background: var(--qc-primary-light);
  border-color: var(--qc-ink);
}
.qc-mde__tool:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.qc-mde__modes {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px;
  border-radius: 9px;
  border: 1.8px solid var(--qc-ink);
  background: var(--qc-paper);
}
.qc-mde__mode-btn {
  padding: 2px 9px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--qc-ink-soft);
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 800;
  cursor: pointer;
}
.qc-mde__mode-btn.is-active {
  background: var(--qc-primary);
  color: var(--qc-white);
}
.qc-mde__body {
  display: grid;
  grid-template-columns: 1fr;
  overflow: hidden;
}
.qc-mde__body.is-split {
  grid-template-columns: 1fr;
}
@media (min-width: 780px) {
  .qc-mde__body.is-split {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
}
.qc-mde__pane {
  min-width: 0;
  height: 100%;
  overflow: hidden;
}
.qc-mde__body.is-split .qc-mde__pane--edit {
  border-bottom: 2px dashed var(--qc-line-soft);
}
@media (min-width: 780px) {
  .qc-mde__body.is-split .qc-mde__pane--edit {
    border-bottom: none;
    border-right: 2px dashed var(--qc-line-soft);
  }
}
.qc-mde__textarea {
  width: 100%;
  height: 100%;
  border: none;
  outline: none;
  resize: none;
  padding: 14px 16px;
  background: transparent;
  color: var(--qc-ink);
  font-family: var(--qc-font-mono);
  font-size: 12.5px;
  line-height: 1.7;
}
.qc-mde__textarea::placeholder {
  color: var(--qc-ink-muted);
}
.qc-mde__status {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 14px;
  background: var(--qc-paper-warm);
  border-top: 2px dashed var(--qc-line-soft);
  border-bottom-left-radius: 13px;
  border-bottom-right-radius: 13px;
  font-size: 11px;
  font-weight: 700;
  color: var(--qc-ink-soft);
}
.qc-mde__metrics {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
.qc-mde__hint {
  color: var(--qc-ink-muted);
}
.qc-mde__status-actions {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.qc-mde__foot-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border: 1.6px dashed var(--qc-line-soft);
  border-radius: 7px;
  background: var(--qc-paper);
  color: var(--qc-ink);
  font-family: inherit;
  font-size: 11px;
  font-weight: 800;
  cursor: pointer;
}
.qc-mde__foot-btn:hover {
  background: var(--qc-primary-light);
  border-color: var(--qc-ink);
}
</style>

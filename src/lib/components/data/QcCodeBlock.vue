<template>
  <QcSurface
    fill="var(--qc-paper)"
    :stroke-width="2.8"
    :radius="14"
    :seed="`code-${uid}`"
    class="qc-code"
  >
    <div v-if="showHeader" class="qc-code__head">
      <div class="qc-code__meta">
        <span class="qc-code__dots" aria-hidden="true">
          <span class="qc-code__dot" style="background: var(--qc-danger);" />
          <span class="qc-code__dot" style="background: var(--qc-warning);" />
          <span class="qc-code__dot" style="background: var(--qc-success);" />
        </span>
        <span v-if="filename" class="qc-code__file">{{ filename }}</span>
        <span v-if="language" class="qc-code__lang">{{ language }}</span>
      </div>

      <div class="qc-code__actions">
        <button
          v-if="copyable"
          type="button"
          class="qc-code__btn"
          :class="{ 'is-copied': copied }"
          @click="handleCopy"
        >
          <QcIcon :name="copied ? 'check' : 'copy'" :size="13" />
          <span>{{ copied ? '已复制' : '复制代码' }}</span>
        </button>
      </div>
    </div>

    <component
      :is="maxHeight ? QcScrollbar : 'div'"
      :max-height="maxHeight"
      class="qc-code__body-wrap"
    >
      <div class="qc-code__scroll" :class="{ 'is-wrap': wrap }">
        <pre class="qc-code__pre"><code><span
          v-for="(lineHtml, idx) in renderedLines"
          :key="idx"
          class="qc-code__line"
          :class="{ 'is-highlight': highlightSet.has(idx + 1) }"
        ><span v-if="showLineNumbers" class="qc-code__ln">{{ idx + 1 }}</span><span class="qc-code__lc" v-html="lineHtml || '&nbsp;'" /></span></code></pre>
      </div>
    </component>
  </QcSurface>
</template>

<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcIcon from '../../core/QcIcon.vue'
import QcScrollbar from '../basic/QcScrollbar.vue'
import { highlightLinesHtml, type QcCodeLanguage } from '../../core/highlight'

const props = withDefaults(
  defineProps<{
    code: string
    language?: QcCodeLanguage
    filename?: string
    showLineNumbers?: boolean
    highlightLines?: number[]
    copyable?: boolean
    showHeader?: boolean
    wrap?: boolean
    maxHeight?: string
  }>(),
  {
    language: 'ts',
    filename: '',
    showLineNumbers: true,
    highlightLines: () => [],
    copyable: true,
    showHeader: true,
    wrap: false,
    maxHeight: ''
  }
)

const emit = defineEmits<{
  copy: [code: string]
}>()

const uid = useId()
const copied = ref(false)
let copyTimer: number | null = null

const renderedLines = computed(() => highlightLinesHtml(props.code.replace(/\r\n/g, '\n'), props.language))
const highlightSet = computed(() => new Set(props.highlightLines))

async function handleCopy() {
  try {
    await navigator.clipboard.writeText(props.code)
  } catch {
    // Fallback if clipboard API is unavailable
  }
  copied.value = true
  emit('copy', props.code)
  if (copyTimer) window.clearTimeout(copyTimer)
  copyTimer = window.setTimeout(() => {
    copied.value = false
  }, 1800)
}
</script>

<style scoped>
.qc-code {
  width: 100%;
}
.qc-code__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 14px;
  background: var(--qc-paper-warm);
  border-bottom: 2px dashed var(--qc-line-soft);
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
}
.qc-code__meta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.qc-code__dots {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.qc-code__dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  border: 1.6px solid var(--qc-ink);
  display: inline-block;
}
.qc-code__file {
  font-family: var(--qc-font-mono);
  font-size: 12px;
  font-weight: 800;
  color: var(--qc-ink);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.qc-code__lang {
  font-family: var(--qc-font-mono);
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  padding: 1px 7px;
  border-radius: 99px;
  background: var(--qc-primary-light);
  border: 1.5px solid var(--qc-ink);
  color: var(--qc-ink);
}
.qc-code__actions {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.qc-code__btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 9px;
  border: 1.8px dashed var(--qc-line-soft);
  border-radius: 8px;
  background: var(--qc-paper);
  color: var(--qc-ink);
  font-family: inherit;
  font-size: 11px;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.14s ease, border-color 0.14s ease;
}
.qc-code__btn:hover,
.qc-code__btn.is-copied {
  background: var(--qc-primary-light);
  border-color: var(--qc-ink);
}
.qc-code__scroll {
  overflow-x: auto;
  padding: 12px 0;
}
.qc-code__pre {
  margin: 0;
  font-family: var(--qc-font-mono);
  font-size: 12.5px;
  line-height: 1.7;
  color: var(--qc-ink);
}
.qc-code__pre code {
  display: block;
  min-width: max-content;
}
.qc-code__scroll.is-wrap .qc-code__pre code {
  min-width: 0;
}
.qc-code__line {
  display: flex;
  align-items: baseline;
  padding: 0 14px;
  transition: background-color 0.12s ease;
}
.qc-code__line:hover {
  background: rgba(60, 50, 44, 0.035);
}
.qc-code__line.is-highlight {
  background: var(--qc-warning-light);
  box-shadow: inset 3px 0 0 var(--qc-warning);
}
.qc-code__ln {
  flex-shrink: 0;
  width: 30px;
  margin-right: 12px;
  text-align: right;
  font-size: 11px;
  color: var(--qc-ink-muted);
  user-select: none;
  font-variant-numeric: tabular-nums;
}
.qc-code__lc {
  flex: 1;
  white-space: pre;
}
.qc-code__scroll.is-wrap .qc-code__lc {
  white-space: pre-wrap;
  word-break: break-word;
}
</style>

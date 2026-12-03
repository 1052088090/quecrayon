<template>
  <component
    :is="bordered ? QcSurface : 'div'"
    v-bind="bordered ? { fill: 'var(--qc-paper)', strokeWidth: 2.8, radius: 15, seed: `mdv-${uid}` } : {}"
    class="qc-mdv"
    :class="{ 'is-bare': !bordered }"
  >
    <div v-if="title || (showToc && parsed.headings.length > 0)" class="qc-mdv__top">
      <div v-if="title" class="qc-mdv__title-row">
        <span class="qc-mdv__title">{{ title }}</span>
        <span class="qc-mdv__stats">{{ charCount }} 字</span>
      </div>
      <div v-if="showToc && parsed.headings.length > 0" class="qc-mdv__toc">
        <span class="qc-mdv__toc-label">目录：</span>
        <button
          v-for="h in parsed.headings"
          :key="h.id"
          type="button"
          class="qc-mdv__toc-item"
          @click="scrollToHeading(h.id)"
        >
          {{ h.text }}
        </button>
      </div>
    </div>

    <component
      :is="maxHeight ? QcScrollbar : 'div'"
      :max-height="maxHeight"
      class="qc-mdv__body-wrap"
    >
      <div ref="bodyEl" class="qc-mdv__prose" v-html="parsed.html" />
    </component>
  </component>
</template>

<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcScrollbar from '../basic/QcScrollbar.vue'
import { renderMarkdown } from '../../core/markdown'

const props = withDefaults(
  defineProps<{
    content: string
    bordered?: boolean
    title?: string
    maxHeight?: string
    showToc?: boolean
  }>(),
  {
    bordered: true,
    title: '',
    maxHeight: '',
    showToc: false
  }
)

const uid = useId()
const bodyEl = ref<HTMLElement | null>(null)
const parsed = computed(() => renderMarkdown(props.content || ''))
const charCount = computed(() => (props.content || '').replace(/\s+/g, '').length)

function scrollToHeading(id: string) {
  const target = bodyEl.value?.querySelector<HTMLElement>(`#${CSS.escape(id)}`)
  target?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
}
</script>

<style scoped>
.qc-mdv {
  width: 100%;
}
.qc-mdv__top {
  padding: 10px 16px;
  background: var(--qc-paper-warm);
  border-bottom: 2px dashed var(--qc-line-soft);
  border-top-left-radius: 13px;
  border-top-right-radius: 13px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.qc-mdv__title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.qc-mdv__title {
  font-size: 14px;
  font-weight: 900;
  color: var(--qc-ink);
}
.qc-mdv__stats {
  font-size: 11px;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: 99px;
  background: var(--qc-paper);
  border: 1.5px dashed var(--qc-line-soft);
  color: var(--qc-ink-soft);
}
.qc-mdv__toc {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.qc-mdv__toc-label {
  font-size: 11px;
  font-weight: 800;
  color: var(--qc-ink-muted);
}
.qc-mdv__toc-item {
  border: 1.5px dashed var(--qc-line-soft);
  border-radius: 99px;
  padding: 2px 9px;
  background: var(--qc-paper);
  color: var(--qc-ink);
  font-family: inherit;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}
.qc-mdv__toc-item:hover {
  background: var(--qc-primary-light);
  border-color: var(--qc-ink);
}
.qc-mdv__prose {
  padding: 16px 20px;
  font-size: 13.5px;
  line-height: 1.75;
  color: var(--qc-ink);
  word-break: break-word;
}
.qc-mdv.is-bare .qc-mdv__prose {
  padding: 12px 14px;
}

.qc-mdv__prose :deep(.qc-md__h1) {
  margin: 0 0 12px;
  padding-bottom: 6px;
  font-size: 20px;
  font-weight: 900;
  border-bottom: 2.5px dashed var(--qc-line-soft);
}
.qc-mdv__prose :deep(.qc-md__h2) {
  margin: 18px 0 10px;
  padding-bottom: 4px;
  font-size: 17px;
  font-weight: 900;
  border-bottom: 2px dashed var(--qc-line-soft);
}
.qc-mdv__prose :deep(.qc-md__h3) {
  margin: 14px 0 8px;
  font-size: 15px;
  font-weight: 800;
  color: var(--qc-primary);
}
.qc-mdv__prose :deep(.qc-md__h4),
.qc-mdv__prose :deep(.qc-md__h5),
.qc-mdv__prose :deep(.qc-md__h6) {
  margin: 12px 0 6px;
  font-size: 13.5px;
  font-weight: 800;
}
.qc-mdv__prose :deep(.qc-md__p) {
  margin: 0 0 10px;
}
.qc-mdv__prose :deep(.qc-md__p:last-child) {
  margin-bottom: 0;
}
.qc-mdv__prose :deep(.qc-md__inline-code) {
  font-family: var(--qc-font-mono);
  font-size: 12px;
  padding: 1px 6px;
  border-radius: 6px;
  background: var(--qc-paper-warm);
  border: 1.5px solid var(--qc-line-soft);
  color: var(--qc-danger);
}
.qc-mdv__prose :deep(.qc-md__code-wrap) {
  position: relative;
  margin: 12px 0;
  border-radius: 11px;
  background: var(--qc-paper-warm);
  border: 2px solid var(--qc-ink);
  overflow: hidden;
}
.qc-mdv__prose :deep(.qc-md__code-lang) {
  position: absolute;
  top: 6px;
  right: 10px;
  font-family: var(--qc-font-mono);
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  padding: 1px 6px;
  border-radius: 99px;
  background: var(--qc-primary-light);
  border: 1.4px solid var(--qc-ink);
  color: var(--qc-ink);
}
.qc-mdv__prose :deep(.qc-md__pre) {
  margin: 0;
  padding: 12px 14px;
  overflow-x: auto;
  font-family: var(--qc-font-mono);
  font-size: 12px;
  line-height: 1.65;
}
.qc-mdv__prose :deep(.qc-md__quote) {
  margin: 10px 0;
  padding: 9px 14px;
  border-left: 4px solid var(--qc-primary);
  border-radius: 0 10px 10px 0;
  background: var(--qc-paper-warm);
  color: var(--qc-ink-soft);
  font-weight: 600;
}
.qc-mdv__prose :deep(.qc-md__hr) {
  border: none;
  border-top: 2px dashed var(--qc-line-soft);
  margin: 14px 0;
}
.qc-mdv__prose :deep(.qc-md__ul),
.qc-mdv__prose :deep(.qc-md__ol) {
  margin: 0 0 10px;
  padding-left: 20px;
}
.qc-mdv__prose :deep(.qc-md__ul li),
.qc-mdv__prose :deep(.qc-md__ol li) {
  margin-bottom: 4px;
}
.qc-mdv__prose :deep(.qc-md__task) {
  list-style: none;
  margin-left: -18px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.qc-mdv__prose :deep(.qc-md__check) {
  width: 16px;
  height: 16px;
  border-radius: 5px;
  border: 2px solid var(--qc-ink);
  background: var(--qc-paper);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 900;
  color: var(--qc-white);
  flex-shrink: 0;
}
.qc-mdv__prose :deep(.qc-md__task.is-done .qc-md__check) {
  background: var(--qc-primary);
}
.qc-mdv__prose :deep(.qc-md__task.is-done > span:last-child) {
  text-decoration: line-through;
  opacity: 0.6;
}
.qc-mdv__prose :deep(.qc-md__table-wrap) {
  margin: 12px 0;
  overflow-x: auto;
}
.qc-mdv__prose :deep(.qc-md__table) {
  width: 100%;
  border-collapse: collapse;
  font-size: 12.5px;
}
.qc-mdv__prose :deep(.qc-md__table th),
.qc-mdv__prose :deep(.qc-md__table td) {
  padding: 7px 10px;
  border: 1.5px dashed var(--qc-line-soft);
}
.qc-mdv__prose :deep(.qc-md__table th) {
  background: var(--qc-paper-warm);
  font-weight: 800;
}
.qc-mdv__prose :deep(.qc-md__link) {
  color: var(--qc-primary);
  font-weight: 700;
  text-decoration: underline wavy;
  text-underline-offset: 3px;
}
.qc-mdv__prose :deep(.qc-md__mark) {
  background: var(--qc-warning-light);
  color: var(--qc-ink);
  padding: 0 4px;
  border-radius: 4px;
}
.qc-mdv__prose :deep(.qc-md__img) {
  max-width: 100%;
  border-radius: 10px;
  border: 2px solid var(--qc-ink);
}
</style>

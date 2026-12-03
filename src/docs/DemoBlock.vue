<template>
  <QcSurface fill="var(--qc-paper)" :stroke-width="2.8" :radius="15" :seed="`demo-${uid}`" class="demo-block">
    <div class="demo-block__head">
      <div>
        <h3 class="demo-block__title">{{ title }}</h3>
        <p v-if="description" class="demo-block__desc">{{ description }}</p>
      </div>
      <div class="demo-block__actions">
        <button type="button" class="demo-action-btn" @click="copyCode">
          <QcIcon name="copy" :size="13" />
          <span>复制</span>
        </button>
        <button type="button" class="demo-action-btn" @click="showCode = !showCode">
          <span>{{ showCode ? '收起代码' : '查看代码' }}</span>
        </button>
      </div>
    </div>

    <div class="demo-block__stage">
      <slot />
    </div>

    <div v-if="showCode" class="demo-block__code">
      <pre><code v-html="highlightedCode" /></pre>
    </div>
  </QcSurface>
</template>

<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { QcIcon, QcSurface, QcMessage, highlightCode } from '@/lib'

const props = defineProps<{
  title: string
  description?: string
  code: string
}>()

const uid = useId()
const showCode = ref(false)
const highlightedCode = computed(() => highlightCode(props.code, 'vue'))

async function copyCode() {
  try {
    await navigator.clipboard.writeText(props.code)
    QcMessage.success('示例代码已复制到剪贴板')
  } catch {
    QcMessage.info('请展开代码区域手动复制')
  }
}
</script>

<style scoped>
.demo-block {
  width: 100%;
  margin-bottom: 22px;
}
.demo-block__head {
  padding: 13px 18px;
  border-bottom: 2px dashed var(--qc-line-soft);
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}
.demo-block__title {
  margin: 0;
  font-size: 15px;
  font-weight: 800;
  color: var(--qc-ink);
}
.demo-block__desc {
  margin: 4px 0 0;
  font-size: 12px;
  color: var(--qc-ink-soft);
}
.demo-block__actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.demo-action-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border: 2px dashed var(--qc-line-soft);
  border-radius: 9px;
  padding: 4px 10px;
  background: var(--qc-paper-warm);
  color: var(--qc-ink);
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}
.demo-action-btn:hover {
  background: var(--qc-primary-light);
  border-color: var(--qc-ink);
}
.demo-block__stage {
  padding: 20px 18px;
}
.demo-block__code {
  border-top: 2px dashed var(--qc-line-soft);
  background: var(--qc-paper-warm);
  padding: 14px 18px;
  overflow-x: auto;
  border-bottom-left-radius: 13px;
  border-bottom-right-radius: 13px;
}
.demo-block__code pre {
  margin: 0;
  font-family: var(--qc-font-mono);
  font-size: 12px;
  line-height: 1.65;
  color: var(--qc-ink);
}
</style>

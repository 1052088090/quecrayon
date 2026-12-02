<template>
  <nav class="qc-pagination" aria-label="分页导航">
    <span v-if="showTotal" class="qc-pagination__total">共 {{ total }} 条</span>
    <button
      type="button"
      class="qc-page-btn qc-interactive"
      :class="{ 'is-disabled': currentPage <= 1 }"
      :disabled="currentPage <= 1"
      aria-label="上一页"
      @click="go(currentPage - 1)"
    >
      <QcSurface inline fill="var(--qc-paper)" :stroke-width="2.4" :radius="9" :seed="`pg-p-${uid}`">
        <span class="qc-page-btn__inner">
          <QcIcon name="chevron-left" :size="14" />
        </span>
      </QcSurface>
    </button>

    <button
      v-for="p in pageCount"
      :key="p"
      type="button"
      class="qc-page-btn qc-interactive"
      @click="go(p)"
    >
      <QcSurface
        inline
        :fill="p === currentPage ? 'var(--qc-primary)' : 'var(--qc-paper)'"
        :stroke-width="2.4"
        :radius="9"
        :seed="`pg-${uid}-${p}`"
      >
        <span class="qc-page-btn__inner" :style="{ color: p === currentPage ? 'var(--qc-white)' : 'var(--qc-ink)' }">
          {{ p }}
        </span>
      </QcSurface>
    </button>

    <button
      type="button"
      class="qc-page-btn qc-interactive"
      :class="{ 'is-disabled': currentPage >= pageCount }"
      :disabled="currentPage >= pageCount"
      aria-label="下一页"
      @click="go(currentPage + 1)"
    >
      <QcSurface inline fill="var(--qc-paper)" :stroke-width="2.4" :radius="9" :seed="`pg-n-${uid}`">
        <span class="qc-page-btn__inner">
          <QcIcon name="chevron-right" :size="14" />
        </span>
      </QcSurface>
    </button>
  </nav>
</template>

<script setup lang="ts">
import { computed, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcIcon from '../../core/QcIcon.vue'

const props = withDefaults(
  defineProps<{
    currentPage?: number
    pageSize?: number
    total: number
    showTotal?: boolean
  }>(),
  {
    currentPage: 1,
    pageSize: 10,
    showTotal: true
  }
)

const emit = defineEmits<{
  'update:currentPage': [page: number]
  change: [page: number]
}>()

const uid = useId()
const pageCount = computed(() => Math.max(1, Math.ceil(props.total / props.pageSize)))

function go(p: number) {
  const clamped = Math.max(1, Math.min(pageCount.value, p))
  if (clamped === props.currentPage) return
  emit('update:currentPage', clamped)
  emit('change', clamped)
}
</script>

<style scoped>
.qc-pagination {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.qc-pagination__total {
  font-size: 12px;
  font-weight: 700;
  color: var(--qc-ink-soft);
  margin-right: 4px;
}
.qc-page-btn {
  padding: 0;
  border: none;
  background: transparent;
  font-family: inherit;
}
.qc-page-btn__inner {
  min-width: 30px;
  height: 30px;
  padding: 0 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}
</style>

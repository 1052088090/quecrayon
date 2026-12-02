<template>
  <QcSurface
    inline
    fill="var(--qc-paper-warm)"
    :stroke-width="2.6"
    :radius="13"
    :seed="`seg-${uid}`"
    class="qc-segmented"
  >
    <div class="qc-segmented__track" role="radiogroup">
      <div
        v-if="activeIndex >= 0"
        class="qc-segmented__thumb"
        :style="{
          width: `calc((100% - 8px) / ${options.length})`,
          transform: `translateX(${activeIndex * 100}%)`
        }"
      />
      <button
        v-for="opt in options"
        :key="String(opt.value)"
        type="button"
        role="radio"
        class="qc-segmented__item"
        :class="{ 'is-active': opt.value === modelValue }"
        :aria-checked="opt.value === modelValue"
        @click="select(opt.value)"
      >
        {{ opt.label }}
      </button>
    </div>
  </QcSurface>
</template>

<script setup lang="ts">
import { computed, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'

export interface QcSegmentedOption {
  label: string
  value: string | number
}

const props = defineProps<{
  modelValue: string | number
  options: QcSegmentedOption[]
}>()

const emit = defineEmits<{
  'update:modelValue': [val: string | number]
  change: [val: string | number]
}>()

const uid = useId()
const activeIndex = computed(() => props.options.findIndex((o) => o.value === props.modelValue))

function select(val: string | number) {
  emit('update:modelValue', val)
  emit('change', val)
}
</script>

<style scoped>
.qc-segmented__track {
  position: relative;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(76px, 1fr);
  padding: 4px;
}
.qc-segmented__thumb {
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 4px;
  border-radius: 9px;
  background: var(--qc-primary);
  border: 2px solid var(--qc-ink);
  transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);
  z-index: 0;
}
.qc-segmented__item {
  position: relative;
  z-index: 1;
  border: none;
  background: transparent;
  padding: 6px 14px;
  font-family: inherit;
  font-size: 13px;
  font-weight: 800;
  color: var(--qc-ink-soft);
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.16s ease;
}
.qc-segmented__item.is-active {
  color: var(--qc-white);
}
</style>

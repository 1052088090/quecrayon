<template>
  <div class="qc-progress">
    <QcSurface
      fill="var(--qc-paper-warm)"
      :stroke-width="2.5"
      :radius="12"
      :seed="`prog-${uid}`"
      class="qc-progress__bar"
    >
      <div class="qc-progress__track" :style="{ height: `${strokeWidth}px` }">
        <div
          class="qc-progress__fill"
          :style="{ width: `${clamped}%`, backgroundColor: fillColor }"
        />
      </div>
    </QcSurface>
    <span v-if="showText" class="qc-progress__text">{{ clamped }}%</span>
  </div>
</template>

<script setup lang="ts">
import { computed, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import type { QcSemanticType } from '../basic/QcButton.vue'

const props = withDefaults(
  defineProps<{
    percentage: number
    status?: Exclude<QcSemanticType, 'default'>
    strokeWidth?: number
    showText?: boolean
  }>(),
  {
    status: 'primary',
    strokeWidth: 14,
    showText: true
  }
)

const uid = useId()
const clamped = computed(() => Math.max(0, Math.min(100, Math.round(props.percentage))))

const COLOR_MAP: Record<Exclude<QcSemanticType, 'default'>, string> = {
  primary: 'var(--qc-primary)',
  success: 'var(--qc-success)',
  warning: 'var(--qc-warning)',
  danger: 'var(--qc-danger)',
  info: 'var(--qc-info)'
}

const fillColor = computed(() => COLOR_MAP[props.status])
</script>

<style scoped>
.qc-progress {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
}
.qc-progress__bar {
  flex: 1;
}
.qc-progress__track {
  width: 100%;
  border-radius: 10px;
  overflow: hidden;
  padding: 2px;
}
.qc-progress__fill {
  height: 100%;
  border-radius: 8px;
  transition: width 0.25s ease;
}
.qc-progress__text {
  min-width: 38px;
  text-align: right;
  font-size: 12px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: var(--qc-ink);
}
</style>

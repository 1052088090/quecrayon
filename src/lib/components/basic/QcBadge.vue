<template>
  <span class="qc-badge">
    <slot />
    <sup v-if="!hidden && isDot" class="qc-badge__sup is-dot">
      <svg class="qc-icon-svg" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <circle cx="7" cy="7" r="4.6" :fill="bgColor" stroke="var(--qc-ink)" stroke-width="2.1" filter="url(#qc-stroke)" />
      </svg>
    </sup>
    <sup v-else-if="!hidden && displayValue !== ''" class="qc-badge__sup">
      <QcSurface
        tag="span"
        inline
        :fill="bgColor"
        :stroke-width="2.2"
        :radius="12"
        :seed="`bdg-${uid}`"
      >
        <span class="qc-badge__num">{{ displayValue }}</span>
      </QcSurface>
    </sup>
  </span>
</template>

<script setup lang="ts">
import { computed, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import type { QcSemanticType } from './QcButton.vue'

const props = withDefaults(
  defineProps<{
    value?: string | number
    max?: number
    isDot?: boolean
    hidden?: boolean
    type?: Exclude<QcSemanticType, 'default'>
  }>(),
  {
    value: '',
    max: 99,
    isDot: false,
    hidden: false,
    type: 'danger'
  }
)

const uid = useId()

const displayValue = computed(() => {
  if (typeof props.value === 'number' && props.value > props.max) {
    return `${props.max}+`
  }
  return String(props.value)
})

const COLOR_MAP: Record<Exclude<QcSemanticType, 'default'>, string> = {
  primary: 'var(--qc-primary)',
  success: 'var(--qc-success)',
  warning: 'var(--qc-warning)',
  danger: 'var(--qc-danger)',
  info: 'var(--qc-info)'
}

const bgColor = computed(() => COLOR_MAP[props.type])
</script>

<style scoped>
.qc-badge {
  position: relative;
  display: inline-flex;
  vertical-align: middle;
}
.qc-badge__sup {
  position: absolute;
  top: 0;
  right: 0;
  transform: translate(58%, -52%);
  z-index: 4;
  pointer-events: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.qc-badge__sup.is-dot {
  transform: translate(40%, -40%);
}
.qc-badge__num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 19px;
  padding: 0 6px;
  color: var(--qc-white);
  font-size: 11px;
  font-weight: 800;
  line-height: 1;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
</style>

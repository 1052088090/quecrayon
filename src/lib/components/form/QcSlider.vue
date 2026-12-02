<template>
  <div class="qc-slider" :class="{ 'is-disabled': disabled }">
    <div class="qc-slider__track-wrap">
      <svg class="qc-slider__svg" viewBox="0 0 300 28" preserveAspectRatio="none" aria-hidden="true">
        <rect
          x="8"
          y="10"
          width="284"
          height="8"
          rx="4"
          fill="var(--qc-paper-deep)"
          stroke="var(--qc-ink)"
          stroke-width="2"
          stroke-opacity="0.45"
          filter="url(#qc-stroke)"
        />
        <rect
          v-if="fillWidth > 1"
          x="8"
          y="10"
          :width="fillWidth"
          height="8"
          rx="4"
          fill="var(--qc-primary)"
          stroke="var(--qc-ink)"
          stroke-width="1.6"
          filter="url(#qc-stroke)"
        />
      </svg>

      <svg
        class="qc-slider__thumb qc-icon-svg"
        :style="{ left: `calc(${percent}% - ${(percent / 100) * 24}px)` }"
        width="24"
        height="24"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="14" cy="14" r="9.5" fill="var(--qc-warning-light)" stroke="var(--qc-ink)" stroke-width="2.8" filter="url(#qc-stroke)" />
        <path d="M10 11 L12.5 9 L15 11.5 L17.5 9.5" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>

      <input
        type="range"
        class="qc-slider__input"
        :min="min"
        :max="max"
        :step="step"
        :value="modelValue"
        :disabled="disabled"
        @input="onInput"
      />
    </div>
    <span v-if="showValue" class="qc-slider__value">{{ modelValue }}{{ unit }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue?: number
    min?: number
    max?: number
    step?: number
    showValue?: boolean
    unit?: string
    disabled?: boolean
  }>(),
  {
    modelValue: 0,
    min: 0,
    max: 100,
    step: 1,
    showValue: true,
    unit: '',
    disabled: false
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: number]
  change: [value: number]
}>()

const percent = computed(() => {
  const span = props.max - props.min || 1
  return Math.max(0, Math.min(100, ((props.modelValue - props.min) / span) * 100))
})

const fillWidth = computed(() => Math.round((percent.value / 100) * 284))

function onInput(e: Event) {
  const val = Number((e.target as HTMLInputElement).value)
  emit('update:modelValue', val)
  emit('change', val)
}
</script>

<style scoped>
.qc-slider {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
}
.qc-slider__track-wrap {
  position: relative;
  flex: 1;
  height: 28px;
  display: flex;
  align-items: center;
}
.qc-slider__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 28px;
  pointer-events: none;
}
.qc-slider__thumb {
  position: absolute;
  top: 2px;
  pointer-events: none;
  z-index: 2;
}
.qc-slider__input {
  position: relative;
  z-index: 3;
  width: 100%;
  height: 28px;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.qc-slider__value {
  min-width: 42px;
  text-align: right;
  font-size: 12px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: var(--qc-ink);
}
</style>

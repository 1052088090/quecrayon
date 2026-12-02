<template>
  <div class="qc-rate" :class="{ 'is-disabled': disabled }" @mouseleave="hoverValue = 0">
    <button
      v-for="idx in max"
      :key="idx"
      type="button"
      class="qc-rate__item"
      :class="{ 'is-pop': lastPop === idx }"
      :disabled="disabled"
      :aria-label="`${idx} 分`"
      @mouseenter="!disabled && (hoverValue = idx)"
      @click="choose(idx)"
    >
      <svg class="qc-icon-svg" width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <!-- Hand-drawn burst rays on active pop -->
        <g v-if="lastPop === idx" stroke="var(--qc-warning)" stroke-width="2.2" stroke-linecap="round">
          <path d="M16 1 V4.5 M27 6 L24.5 8.5 M5 6 L7.5 8.5 M29 18 H26 M3 18 H6" filter="url(#qc-stroke)" />
        </g>

        <path
          v-if="shape === 'heart'"
          d="M16 26.5 C16 26.5, 6 20.5, 6 13 C6 9, 9 6.5, 12 6.5 C14 6.5, 15.3 7.8, 16 9.2 C16.7 7.8, 18 6.5, 20 6.5 C23 6.5, 26 9, 26 13 C26 20.5, 16 26.5, 16 26.5 Z"
          :fill="idx <= displayValue ? 'var(--qc-danger)' : 'var(--qc-paper)'"
          stroke="var(--qc-ink)"
          stroke-width="2.4"
          stroke-linejoin="round"
          filter="url(#qc-stroke)"
        />
        <path
          v-else
          d="M16 5 L19.4 11.8 L27 12.8 L21.4 18.1 L22.8 25.6 L16 21.9 L9.2 25.6 L10.6 18.1 L5 12.8 L12.6 11.8 Z"
          :fill="idx <= displayValue ? 'var(--qc-warning)' : 'var(--qc-paper)'"
          stroke="var(--qc-ink)"
          stroke-width="2.4"
          stroke-linejoin="round"
          filter="url(#qc-stroke)"
        />
      </svg>
    </button>

    <span v-if="showText && activeText" class="qc-rate__text">{{ activeText }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue?: number
    max?: number
    shape?: 'star' | 'heart'
    texts?: string[]
    showText?: boolean
    disabled?: boolean
  }>(),
  {
    modelValue: 0,
    max: 5,
    shape: 'star',
    texts: () => ['再想想', '一般般', '还不错', '很喜欢', '超棒的'],
    showText: true,
    disabled: false
  }
)

const emit = defineEmits<{
  'update:modelValue': [val: number]
  change: [val: number]
}>()

const hoverValue = ref(0)
const lastPop = ref(0)
let popTimer: number | null = null

const displayValue = computed(() => hoverValue.value || props.modelValue)
const activeText = computed(() => {
  const idx = displayValue.value - 1
  return idx >= 0 && idx < props.texts.length ? props.texts[idx] : ''
})

function choose(val: number) {
  if (props.disabled) return
  emit('update:modelValue', val)
  emit('change', val)
  lastPop.value = val
  if (popTimer) window.clearTimeout(popTimer)
  popTimer = window.setTimeout(() => {
    lastPop.value = 0
  }, 420)
}
</script>

<style scoped>
.qc-rate {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.qc-rate__item {
  border: none;
  background: transparent;
  padding: 2px;
  cursor: pointer;
  display: inline-flex;
  transition: transform 0.14s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.qc-rate__item:hover:not(:disabled) {
  transform: scale(1.16) rotate(-5deg);
}
.qc-rate__item.is-pop {
  animation: qc-rate-pop 0.36s cubic-bezier(0.34, 1.56, 0.64, 1);
}
@keyframes qc-rate-pop {
  0% { transform: scale(0.85); }
  50% { transform: scale(1.28) rotate(-8deg); }
  100% { transform: scale(1); }
}
.qc-rate__text {
  margin-left: 8px;
  font-size: 13px;
  font-weight: 800;
  color: var(--qc-ink-soft);
}
</style>

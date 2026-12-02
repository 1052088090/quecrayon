<template>
  <button
    type="button"
    class="qc-stamp"
    :class="[`qc-stamp--${type}`, { 'is-slamming': slamming }]"
    :style="{ '--stamp-rotate': `${rotate}deg` }"
    @click="triggerSlam"
  >
    <svg class="qc-stamp__svg qc-icon-svg" viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle
        cx="60"
        cy="60"
        r="51"
        :fill="tintFill"
        fill-opacity="0.22"
        :stroke="strokeColor"
        stroke-width="4.2"
        filter="url(#qc-stroke)"
      />
      <circle
        cx="60"
        cy="60"
        r="42"
        fill="none"
        :stroke="strokeColor"
        stroke-width="2.2"
        stroke-dasharray="6 4"
        filter="url(#qc-stroke)"
      />
      <path
        d="M22 44 H98 M22 76 H98"
        :stroke="strokeColor"
        stroke-width="2.4"
        stroke-linecap="round"
        filter="url(#qc-stroke)"
      />
    </svg>
    <span class="qc-stamp__content" :style="{ color: strokeColor }">
      <span v-if="subtext" class="qc-stamp__sub">{{ subtext }}</span>
      <span class="qc-stamp__label">{{ label }}</span>
    </span>
  </button>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

export type QcStampType = 'danger' | 'primary' | 'success' | 'warning'

const props = withDefaults(
  defineProps<{
    label: string
    subtext?: string
    type?: QcStampType
    rotate?: number
  }>(),
  {
    subtext: 'APPROVED',
    type: 'danger',
    rotate: -12
  }
)

const emit = defineEmits<{
  stamp: []
}>()

const slamming = ref(false)

const COLOR_MAP: Record<QcStampType, { stroke: string; fill: string }> = {
  danger: { stroke: 'var(--qc-danger)', fill: 'var(--qc-danger-light)' },
  primary: { stroke: 'var(--qc-primary)', fill: 'var(--qc-primary-light)' },
  success: { stroke: 'var(--qc-success)', fill: 'var(--qc-success-light)' },
  warning: { stroke: 'var(--qc-warning)', fill: 'var(--qc-warning-light)' }
}

const strokeColor = computed(() => COLOR_MAP[props.type].stroke)
const tintFill = computed(() => COLOR_MAP[props.type].fill)

function triggerSlam() {
  slamming.value = false
  requestAnimationFrame(() => {
    slamming.value = true
    emit('stamp')
    window.setTimeout(() => {
      slamming.value = false
    }, 340)
  })
}
</script>

<style scoped>
.qc-stamp {
  position: relative;
  width: 112px;
  height: 112px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transform: rotate(var(--stamp-rotate, -12deg));
  transition: transform 0.16s ease;
  font-family: inherit;
}
.qc-stamp:hover {
  transform: rotate(calc(var(--stamp-rotate, -12deg) + 3deg)) scale(1.04);
}
.qc-stamp.is-slamming {
  animation: qc-stamp-slam 0.32s cubic-bezier(0.22, 1.35, 0.36, 1);
}
@keyframes qc-stamp-slam {
  0% {
    transform: rotate(var(--stamp-rotate, -12deg)) scale(1.55);
    opacity: 0.45;
  }
  60% {
    transform: rotate(calc(var(--stamp-rotate, -12deg) - 3deg)) scale(0.92);
    opacity: 1;
  }
  100% {
    transform: rotate(var(--stamp-rotate, -12deg)) scale(1);
    opacity: 1;
  }
}
.qc-stamp__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.qc-stamp__content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  text-align: center;
  line-height: 1.1;
}
.qc-stamp__sub {
  font-size: 9px;
  font-weight: 900;
  letter-spacing: 0.1em;
  opacity: 0.85;
}
.qc-stamp__label {
  font-size: 16px;
  font-weight: 900;
  letter-spacing: 0.08em;
}
</style>

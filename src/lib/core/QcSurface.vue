<template>
  <component
    :is="tag"
    ref="rootEl"
    class="qc-surface"
    :class="{ 'is-inline': inline, 'has-shadow': shadow }"
  >
    <svg
      v-if="boxW > 1 && boxH > 1"
      class="qc-surface-frame"
      :viewBox="`0 0 ${boxW + 8} ${boxH + 8}`"
      aria-hidden="true"
    >
      <path
        v-if="shadow"
        :d="fillPath"
        transform="translate(4.5, 5.2)"
        fill="rgba(60, 50, 44, 0.13)"
        filter="url(#qc-wash)"
      />
      <path
        v-if="fill !== 'none'"
        :d="fillPath"
        transform="translate(1.1, 1.3)"
        :fill="fill"
        filter="url(#qc-wash)"
      />
      <path
        v-if="zigzag && boxW > 50"
        :d="zigzagPath"
        fill="none"
        stroke="#ffffff"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        opacity="0.72"
        filter="url(#qc-stroke)"
      />
      <path
        v-if="focusRing"
        :d="focusPath"
        transform="translate(-1, -1)"
        fill="none"
        :stroke="focusColor"
        stroke-width="2.2"
        opacity="0.58"
        filter="url(#qc-stroke)"
      />
      <path
        v-if="strokeWidth > 0"
        :d="strokePath"
        fill="none"
        :stroke="stroke"
        :stroke-width="strokeWidth"
        :stroke-dasharray="dashed ? '7 5' : undefined"
        stroke-linecap="round"
        stroke-linejoin="round"
        filter="url(#qc-stroke)"
      />
    </svg>
    <div class="qc-surface-content">
      <slot />
    </div>
  </component>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { buildHandRectPath, hashString } from './path'

const props = withDefaults(
  defineProps<{
    tag?: string
    fill?: string
    stroke?: string
    strokeWidth?: number
    radius?: number
    seed?: number | string
    zigzag?: boolean
    dashed?: boolean
    shadow?: boolean
    inline?: boolean
    focusRing?: boolean
    focusColor?: string
  }>(),
  {
    tag: 'div',
    fill: 'var(--qc-paper)',
    stroke: 'var(--qc-ink)',
    strokeWidth: 2.8,
    radius: 12,
    seed: 17,
    zigzag: false,
    dashed: false,
    shadow: false,
    inline: false,
    focusRing: false,
    focusColor: 'var(--qc-primary)'
  }
)

const rootEl = ref<HTMLElement | null>(null)
const boxW = ref(0)
const boxH = ref(0)
let observer: ResizeObserver | null = null

const numericSeed = computed(() =>
  typeof props.seed === 'number' ? props.seed : hashString(props.seed)
)

const fillPath = computed(() =>
  buildHandRectPath(boxW.value, boxH.value, props.radius, numericSeed.value + 53, 2.0)
)

const strokePath = computed(() =>
  buildHandRectPath(boxW.value, boxH.value, props.radius, numericSeed.value, 1.8)
)

const focusPath = computed(() =>
  buildHandRectPath(boxW.value + 2, boxH.value + 2, props.radius + 2, numericSeed.value + 11, 1.8)
)

const zigzagPath = computed(() => {
  const zx = Math.min(22, Math.max(12, boxW.value * 0.2))
  return `M ${zx} 10.5 L ${zx + 3.6} 7 L ${zx + 7.2} 11 L ${zx + 10.8} 7.2 L ${zx + 14.4} 10.5`
})

function measure() {
  if (!rootEl.value) return
  const rect = rootEl.value.getBoundingClientRect()
  boxW.value = Math.round(rect.width)
  boxH.value = Math.round(rect.height)
}

onMounted(() => {
  measure()
  if (rootEl.value && typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(measure)
    observer.observe(rootEl.value)
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<style scoped>
.qc-surface {
  position: relative;
  display: block;
}
.qc-surface.is-inline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.qc-surface-frame {
  position: absolute;
  inset: -4px;
  width: calc(100% + 8px);
  height: calc(100% + 8px);
  pointer-events: none;
  overflow: visible;
  z-index: 0;
}
.qc-surface-content {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
}
</style>

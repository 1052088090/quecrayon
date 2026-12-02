<template>
  <div class="qc-scrollbar" :class="{ 'is-dragging': dragging }">
    <div
      ref="wrapRef"
      class="qc-scrollbar__wrap"
      :class="{ 'has-bar': hasOverflow }"
      :style="wrapStyle"
      @scroll="updateThumb"
    >
      <div ref="viewRef" class="qc-scrollbar__view">
        <slot />
      </div>
    </div>

    <!-- Custom hand-drawn SVG crayon vertical rail & draggable thumb -->
    <div
      v-show="hasOverflow"
      class="qc-scrollbar__bar"
      :class="{ 'is-always': always }"
      @mousedown.self="onTrackClick"
    >
      <svg class="qc-scrollbar__rail" viewBox="0 0 12 100" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M6 2 Q 4.5 28, 6 50 T 6 98"
          fill="none"
          stroke="var(--qc-ink)"
          stroke-width="1.6"
          stroke-dasharray="4 4"
          opacity="0.24"
          stroke-linecap="round"
        />
      </svg>

      <div
        class="qc-scrollbar__thumb"
        :style="{ height: `${thumbH}px`, transform: `translateY(${thumbTop}px)` }"
        @pointerdown.prevent="onThumbDown"
      >
        <svg
          class="qc-icon-svg"
          width="12"
          :height="thumbH"
          :viewBox="`0 0 12 ${thumbH}`"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="2"
            y="2"
            width="8"
            :height="Math.max(12, thumbH - 4)"
            rx="4"
            :fill="dragging ? 'var(--qc-primary)' : 'var(--qc-primary-light)'"
            stroke="var(--qc-ink)"
            stroke-width="2"
            filter="url(#qc-stroke)"
          />
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

const props = withDefaults(
  defineProps<{
    height?: string
    maxHeight?: string
    always?: boolean
  }>(),
  {
    height: '',
    maxHeight: '',
    always: true
  }
)

const wrapRef = ref<HTMLElement | null>(null)
const viewRef = ref<HTMLElement | null>(null)
const hasOverflow = ref(false)
const thumbH = ref(32)
const thumbTop = ref(0)
const dragging = ref(false)

let ro: ResizeObserver | null = null
let dragStartY = 0
let dragStartScrollTop = 0

const wrapStyle = computed(() => ({
  height: props.height || undefined,
  maxHeight: props.maxHeight || undefined
}))

function updateThumb() {
  const el = wrapRef.value
  if (!el) return
  const clientH = el.clientHeight
  const scrollH = el.scrollHeight
  if (scrollH <= clientH + 1) {
    hasOverflow.value = false
    return
  }
  hasOverflow.value = true
  const trackH = Math.max(24, clientH - 8)
  const h = Math.max(26, Math.round((clientH / scrollH) * trackH))
  const maxScroll = scrollH - clientH
  const maxTop = Math.max(1, trackH - h)
  thumbH.value = h
  thumbTop.value = Math.round((el.scrollTop / maxScroll) * maxTop)
}

function onThumbDown(e: PointerEvent) {
  const el = wrapRef.value
  if (!el) return
  dragging.value = true
  dragStartY = e.clientY
  dragStartScrollTop = el.scrollTop
  window.addEventListener('pointermove', onThumbMove)
  window.addEventListener('pointerup', onThumbUp)
}

function onThumbMove(e: PointerEvent) {
  const el = wrapRef.value
  if (!el || !dragging.value) return
  const trackH = Math.max(24, el.clientHeight - 8)
  const maxTop = Math.max(1, trackH - thumbH.value)
  const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight)
  const delta = e.clientY - dragStartY
  el.scrollTop = dragStartScrollTop + (delta / maxTop) * maxScroll
}

function onThumbUp() {
  dragging.value = false
  window.removeEventListener('pointermove', onThumbMove)
  window.removeEventListener('pointerup', onThumbUp)
}

function onTrackClick(e: MouseEvent) {
  const el = wrapRef.value
  if (!el) return
  const bar = e.currentTarget as HTMLElement
  const rect = bar.getBoundingClientRect()
  const ratio = Math.max(0, Math.min(1, (e.clientY - rect.top - thumbH.value / 2) / Math.max(1, rect.height - thumbH.value)))
  el.scrollTop = ratio * (el.scrollHeight - el.clientHeight)
}

onMounted(() => {
  nextTick(updateThumb)
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(updateThumb)
    if (wrapRef.value) ro.observe(wrapRef.value)
    if (viewRef.value) ro.observe(viewRef.value)
  }
})

onBeforeUnmount(() => {
  ro?.disconnect()
  onThumbUp()
})

defineExpose({
  update: updateThumb
})
</script>

<style scoped>
.qc-scrollbar {
  position: relative;
  width: 100%;
  overflow: hidden;
}
.qc-scrollbar__wrap {
  width: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.qc-scrollbar__wrap.has-bar {
  padding-right: 16px;
}
.qc-scrollbar__wrap::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}
.qc-scrollbar__bar {
  position: absolute;
  top: 4px;
  bottom: 4px;
  right: 2px;
  width: 12px;
  z-index: 5;
  opacity: 0;
  transition: opacity 0.18s ease;
  cursor: pointer;
}
.qc-scrollbar:hover .qc-scrollbar__bar,
.qc-scrollbar.is-dragging .qc-scrollbar__bar,
.qc-scrollbar__bar.is-always {
  opacity: 1;
}
.qc-scrollbar__rail {
  position: absolute;
  inset: 0;
  width: 12px;
  height: 100%;
  pointer-events: none;
}
.qc-scrollbar__thumb {
  position: absolute;
  top: 0;
  left: 0;
  width: 12px;
  cursor: grab;
  user-select: none;
  touch-action: none;
}
.qc-scrollbar.is-dragging .qc-scrollbar__thumb {
  cursor: grabbing;
}
</style>

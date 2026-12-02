<template>
  <div
    class="qc-flip"
    :style="{ width, height }"
    role="button"
    tabindex="0"
    :aria-pressed="flipped"
    @click="toggle"
    @keydown.enter.space.prevent="toggle"
  >
    <div class="qc-flip__inner" :class="{ 'is-flipped': flipped }">
      <div class="qc-flip__face qc-flip__front">
        <QcSurface :fill="frontFill" :stroke-width="2.9" :radius="15" :seed="`flf-${uid}`" shadow class="qc-flip__surf">
          <div class="qc-flip__body">
            <slot name="front">
              <div class="qc-flip__tag">正面 · 点击翻转</div>
              <div class="qc-flip__title">{{ frontTitle }}</div>
              <p class="qc-flip__desc">{{ frontText }}</p>
            </slot>
          </div>
        </QcSurface>
      </div>

      <div class="qc-flip__face qc-flip__back">
        <QcSurface :fill="backFill" :stroke-width="2.9" :radius="15" :seed="`flb-${uid}`" shadow class="qc-flip__surf">
          <div class="qc-flip__body">
            <slot name="back">
              <div class="qc-flip__tag">背面 · 揭晓</div>
              <div class="qc-flip__title">{{ backTitle }}</div>
              <p class="qc-flip__desc">{{ backText }}</p>
            </slot>
          </div>
        </QcSurface>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'

withDefaults(
  defineProps<{
    width?: string
    height?: string
    frontTitle?: string
    frontText?: string
    backTitle?: string
    backText?: string
    frontFill?: string
    backFill?: string
  }>(),
  {
    width: '240px',
    height: '156px',
    frontTitle: '小问题卡',
    frontText: '点击这张手账卡翻到背面看答案',
    backTitle: '答案揭晓',
    backText: '使用 CSS 3D 透视 + QcSurface 双面蜡笔描边！',
    frontFill: 'var(--qc-paper)',
    backFill: 'var(--qc-primary-light)'
  }
)

const emit = defineEmits<{
  flip: [flipped: boolean]
}>()

const uid = useId()
const flipped = ref(false)

function toggle() {
  flipped.value = !flipped.value
  emit('flip', flipped.value)
}
</script>

<style scoped>
.qc-flip {
  perspective: 900px;
  cursor: pointer;
  user-select: none;
  max-width: 100%;
}
.qc-flip__inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.52s cubic-bezier(0.34, 1.4, 0.64, 1);
}
.qc-flip__inner.is-flipped {
  transform: rotateY(180deg);
}
.qc-flip__face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}
.qc-flip__back {
  transform: rotateY(180deg);
}
.qc-flip__surf {
  width: 100%;
  height: 100%;
}
.qc-flip__body {
  height: 100%;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
}
.qc-flip__tag {
  font-size: 11px;
  font-weight: 800;
  color: var(--qc-ink-soft);
}
.qc-flip__title {
  font-size: 16px;
  font-weight: 900;
  color: var(--qc-ink);
}
.qc-flip__desc {
  margin: 0;
  font-size: 12px;
  line-height: 1.55;
  color: var(--qc-ink-soft);
}
</style>

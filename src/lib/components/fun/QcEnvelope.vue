<template>
  <div class="qc-env" :class="{ 'is-open': isOpen }">
    <div class="qc-env__scene" @click="toggle">
      <!-- Sliding inner letter card -->
      <div class="qc-env__letter" :class="{ 'is-out': isOpen }">
        <QcSurface fill="var(--qc-paper)" :stroke-width="2.6" :radius="12" :seed="`envl-${uid}`" shadow>
          <div class="qc-env__letter-body">
            <div class="qc-env__letter-title">{{ title }}</div>
            <p class="qc-env__letter-text">
              <slot>{{ content }}</slot>
            </p>
            <div v-if="sender" class="qc-env__letter-sign">—— {{ sender }}</div>
          </div>
        </QcSurface>
      </div>

      <!-- Envelope front pocket & wax seal -->
      <svg class="qc-env__svg qc-icon-svg" viewBox="0 0 280 164" fill="none" aria-hidden="true">
        <!-- Back wall -->
        <rect x="10" y="28" width="260" height="126" rx="14" fill="var(--qc-paper-deep)" stroke="var(--qc-ink)" stroke-width="3" filter="url(#qc-stroke)" />
        <!-- Top flap (flips up when opened) -->
        <path
          v-if="isOpen"
          d="M14 34 L140 4 L266 34"
          fill="var(--qc-paper-warm)"
          stroke="var(--qc-ink)"
          stroke-width="3"
          stroke-linejoin="round"
          filter="url(#qc-stroke)"
        />
        <!-- Left & right side folds + bottom pocket -->
        <path
          d="M12 34 L126 102 L12 150 Z M268 34 L154 102 L268 150 Z"
          fill="var(--qc-paper-warm)"
          stroke="var(--qc-ink)"
          stroke-width="2.6"
          stroke-linejoin="round"
          filter="url(#qc-stroke)"
        />
        <path
          d="M14 152 L140 82 L266 152 Z"
          fill="var(--qc-paper)"
          stroke="var(--qc-ink)"
          stroke-width="2.8"
          stroke-linejoin="round"
          filter="url(#qc-stroke)"
        />
        <!-- Closed top flap + crimson wax seal -->
        <g v-if="!isOpen">
          <path
            d="M14 34 L140 108 L266 34 Z"
            fill="var(--qc-paper-warm)"
            stroke="var(--qc-ink)"
            stroke-width="3"
            stroke-linejoin="round"
            filter="url(#qc-stroke)"
          />
          <circle cx="140" cy="102" r="20" fill="var(--qc-danger)" stroke="var(--qc-ink)" stroke-width="2.8" filter="url(#qc-stroke)" />
          <circle cx="140" cy="102" r="14" fill="none" stroke="var(--qc-danger-light)" stroke-width="1.6" stroke-dasharray="3 2" />
          <text x="140" y="107" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="900">{{ sealText }}</text>
        </g>
      </svg>
    </div>

    <div class="qc-env__hint">
      {{ isOpen ? '点击信封可将信纸折回收起' : '点击火漆印拆开这封手写便笺' }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'

withDefaults(
  defineProps<{
    title?: string
    content?: string
    sender?: string
    sealText?: string
  }>(),
  {
    title: '太卜司摸鱼密信',
    content: '今日玉兆已提前归档完毕，酉时三刻长乐天茶馆老位置，三缺一等你来凑暗杠！',
    sender: '青雀 留',
    sealText: '雀'
  }
)

const emit = defineEmits<{
  toggle: [open: boolean]
}>()

const uid = useId()
const isOpen = ref(false)

function toggle() {
  isOpen.value = !isOpen.value
  emit('toggle', isOpen.value)
}
</script>

<style scoped>
.qc-env {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: min(296px, 100%);
}
.qc-env__scene {
  position: relative;
  width: 100%;
  padding-top: 96px;
  cursor: pointer;
  user-select: none;
}
.qc-env__svg {
  position: relative;
  z-index: 2;
  display: block;
  width: 100%;
  height: auto;
}
.qc-env__letter {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 24px;
  z-index: 1;
  transform: translateY(10px) scale(0.95);
  opacity: 0;
  pointer-events: none;
  transition: transform 0.42s cubic-bezier(0.34, 1.45, 0.64, 1), opacity 0.28s ease;
}
.qc-env__letter.is-out {
  z-index: 3;
  transform: translateY(-96px) scale(1);
  opacity: 1;
  pointer-events: auto;
}
.qc-env__letter-body {
  padding: 13px 15px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.qc-env__letter-title {
  font-size: 13px;
  font-weight: 900;
  color: var(--qc-danger);
  border-bottom: 1.5px dashed var(--qc-line-soft);
  padding-bottom: 4px;
}
.qc-env__letter-text {
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.6;
  color: var(--qc-ink);
}
.qc-env__letter-sign {
  text-align: right;
  font-size: 12px;
  font-weight: 800;
  color: var(--qc-ink-soft);
}
.qc-env__hint {
  font-size: 12px;
  font-weight: 700;
  color: var(--qc-ink-soft);
}
</style>

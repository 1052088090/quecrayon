<template>
  <div class="qc-sticky" :style="{ '--note-tilt': `${tilt}deg` }">
    <!-- Translucent hand-drawn washi tape strip at top -->
    <svg class="qc-sticky__tape qc-icon-svg" width="84" height="24" viewBox="0 0 84 24" fill="none" aria-hidden="true">
      <path
        d="M5 4 L79 2 L76 20 L8 22 Z"
        :fill="tapeColor"
        fill-opacity="0.82"
        stroke="var(--qc-ink)"
        stroke-width="1.8"
        stroke-dasharray="4 3"
        filter="url(#qc-stroke)"
      />
    </svg>

    <QcSurface
      :fill="noteBg"
      :stroke-width="2.8"
      :radius="12"
      :seed="`sticky-${uid}`"
      shadow
      class="qc-sticky__body"
    >
      <div class="qc-sticky__inner">
        <div v-if="title" class="qc-sticky__title">{{ title }}</div>
        <textarea
          v-if="editable"
          :value="modelValue"
          :rows="rows"
          :placeholder="placeholder"
          class="qc-sticky__textarea"
          @input="onInput"
        />
        <div v-else class="qc-sticky__text">
          <slot>{{ modelValue }}</slot>
        </div>
        <div v-if="$slots.footer" class="qc-sticky__footer">
          <slot name="footer" />
        </div>
      </div>
    </QcSurface>
  </div>
</template>

<script setup lang="ts">
import { computed, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'

export type StickyTone = 'yellow' | 'teal' | 'rose' | 'cream'

const props = withDefaults(
  defineProps<{
    modelValue?: string
    title?: string
    tone?: StickyTone
    tilt?: number
    editable?: boolean
    rows?: number
    placeholder?: string
  }>(),
  {
    modelValue: '',
    title: '',
    tone: 'yellow',
    tilt: -1.6,
    editable: true,
    rows: 3,
    placeholder: '写一张手绘便利贴...'
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const uid = useId()

const TONE_MAP: Record<StickyTone, { bg: string; tape: string }> = {
  yellow: { bg: 'var(--qc-warning-light)', tape: 'var(--qc-primary-light)' },
  teal: { bg: 'var(--qc-primary-light)', tape: 'var(--qc-warning-light)' },
  rose: { bg: 'var(--qc-danger-light)', tape: 'var(--qc-warning-light)' },
  cream: { bg: 'var(--qc-paper-warm)', tape: 'var(--qc-danger-light)' }
}

const noteBg = computed(() => TONE_MAP[props.tone].bg)
const tapeColor = computed(() => TONE_MAP[props.tone].tape)

function onInput(e: Event) {
  emit('update:modelValue', (e.target as HTMLTextAreaElement).value)
}
</script>

<style scoped>
.qc-sticky {
  position: relative;
  padding-top: 12px;
  transform: rotate(var(--note-tilt, -1.6deg));
  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.qc-sticky:hover,
.qc-sticky:focus-within {
  transform: rotate(0deg) translateY(-2px);
}
.qc-sticky__tape {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%) rotate(-2deg);
  z-index: 3;
  pointer-events: none;
}
.qc-sticky__inner {
  padding: 18px 14px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.qc-sticky__title {
  font-size: 13px;
  font-weight: 800;
  color: var(--qc-ink);
  border-bottom: 1.5px dashed var(--qc-line-soft);
  padding-bottom: 5px;
}
.qc-sticky__textarea {
  width: 100%;
  border: none;
  outline: none;
  resize: none;
  background: transparent;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.6;
  color: var(--qc-ink);
}
.qc-sticky__textarea::placeholder {
  color: var(--qc-ink-muted);
}
.qc-sticky__text {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.6;
  color: var(--qc-ink);
}
.qc-sticky__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: var(--qc-ink-soft);
}
</style>

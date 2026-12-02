<template>
  <QcSurface
    :fill="focused ? 'var(--qc-primary-light)' : 'var(--qc-paper)'"
    :stroke="hasError ? 'var(--qc-danger)' : 'var(--qc-ink)'"
    :stroke-width="2.8"
    :radius="type === 'textarea' ? 14 : 11"
    :seed="`inp-${uid}`"
    :focus-ring="focused"
    :focus-color="hasError ? 'var(--qc-danger)' : 'var(--qc-primary)'"
    class="qc-input"
    :class="[`qc-input--${size}`, { 'is-disabled': disabled, 'is-focused': focused, 'is-textarea': type === 'textarea' }]"
  >
    <!-- Multi-line Textarea Layout with custom hand-drawn crayon scrollbar -->
    <div v-if="type === 'textarea'" class="qc-input__textarea-wrap">
      <div class="qc-input__textarea-stage">
        <textarea
          ref="textareaRef"
          :value="modelValue"
          :rows="rows"
          :maxlength="maxlength"
          :placeholder="placeholder"
          :disabled="disabled"
          class="qc-input__inner qc-input__textarea"
          :class="{ 'has-bar': taOverflow }"
          @input="onInput"
          @scroll="syncTextareaScroll"
          @focus="onFocus"
          @blur="onBlur"
        />

        <!-- Custom hand-drawn SVG crayon scrollbar (zero native arrows) -->
        <div
          v-show="taOverflow"
          class="qc-ta-bar"
          @mousedown.self="onTaTrackClick"
        >
          <svg class="qc-ta-bar__rail" viewBox="0 0 12 100" preserveAspectRatio="none" aria-hidden="true">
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
            class="qc-ta-bar__thumb"
            :style="{ height: `${taThumbH}px`, transform: `translateY(${taThumbTop}px)` }"
            @pointerdown.prevent="onTaThumbDown"
          >
            <svg
              class="qc-icon-svg"
              width="12"
              :height="taThumbH"
              :viewBox="`0 0 12 ${taThumbH}`"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="2"
                y="2"
                width="8"
                :height="Math.max(12, taThumbH - 4)"
                rx="4"
                :fill="taDragging ? 'var(--qc-primary)' : 'var(--qc-paper-warm)'"
                stroke="var(--qc-ink)"
                stroke-width="2"
                filter="url(#qc-stroke)"
              />
            </svg>
          </div>
        </div>
      </div>

      <div v-if="(showWordLimit && maxlength) || showBlush" class="qc-input__textarea-foot">
        <span v-if="showBlush" class="qc-input__blush" :class="{ 'is-visible': focused }">
          <QcIcon name="blush" :size="16" color="var(--qc-blush)" />
        </span>
        <span v-else />
        <span v-if="showWordLimit && maxlength" class="qc-input__count">
          {{ String(modelValue || '').length }} / {{ maxlength }}
        </span>
      </div>
    </div>

    <!-- Single-line Input Layout -->
    <div v-else class="qc-input__wrap">
      <QcIcon
        v-if="prefixIcon"
        :name="prefixIcon"
        :size="15"
        color="var(--qc-ink-soft)"
      />

      <input
        :type="type"
        :value="modelValue"
        :maxlength="maxlength"
        :placeholder="placeholder"
        :disabled="disabled"
        class="qc-input__inner"
        @input="onInput"
        @focus="onFocus"
        @blur="onBlur"
      />

      <button
        v-if="clearable && modelValue && !disabled"
        type="button"
        class="qc-input__clear"
        aria-label="清空"
        @mousedown.prevent
        @click="onClear"
      >
        <QcIcon name="close" :size="13" />
      </button>

      <!-- Signature chibi slash blush marks when focused -->
      <span v-if="showBlush" class="qc-input__blush" :class="{ 'is-visible': focused }">
        <QcIcon name="blush" :size="18" color="var(--qc-blush)" />
      </span>

      <span v-if="showWordLimit && maxlength" class="qc-input__count">
        {{ String(modelValue || '').length }} / {{ maxlength }}
      </span>
    </div>
  </QcSurface>
</template>

<script setup lang="ts">
import { inject, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcIcon, { type QcIconName } from '../../core/QcIcon.vue'
import type { QcSize } from '../basic/QcButton.vue'
import { FORM_ITEM_KEY } from './formContext'

const props = withDefaults(
  defineProps<{
    modelValue?: string | number
    type?: 'text' | 'password' | 'textarea' | 'number'
    size?: QcSize
    placeholder?: string
    clearable?: boolean
    disabled?: boolean
    prefixIcon?: QcIconName
    rows?: number
    maxlength?: number
    showWordLimit?: boolean
    showBlush?: boolean
  }>(),
  {
    modelValue: '',
    type: 'text',
    size: 'default',
    placeholder: '请输入内容...',
    clearable: false,
    disabled: false,
    rows: 3,
    showWordLimit: false,
    showBlush: true
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  input: [value: string]
  clear: []
  focus: [e: FocusEvent]
  blur: [e: FocusEvent]
}>()

const uid = useId()
const focused = ref(false)
const formItem = inject(FORM_ITEM_KEY, null)
const hasError = formItem ? formItem.hasError : ref(false)

// Custom hand-drawn scrollbar state for textarea
const textareaRef = ref<HTMLTextAreaElement | null>(null)
const taOverflow = ref(false)
const taThumbH = ref(28)
const taThumbTop = ref(0)
const taDragging = ref(false)
let taRo: ResizeObserver | null = null
let taStartY = 0
let taStartScrollTop = 0

function syncTextareaScroll() {
  const el = textareaRef.value
  if (!el) return
  const clientH = el.clientHeight
  const scrollH = el.scrollHeight
  if (scrollH <= clientH + 1) {
    taOverflow.value = false
    return
  }
  taOverflow.value = true
  const trackH = Math.max(20, clientH - 4)
  const h = Math.max(22, Math.round((clientH / scrollH) * trackH))
  const maxScroll = scrollH - clientH
  const maxTop = Math.max(1, trackH - h)
  taThumbH.value = h
  taThumbTop.value = Math.round((el.scrollTop / maxScroll) * maxTop)
}

function onTaThumbDown(e: PointerEvent) {
  const el = textareaRef.value
  if (!el) return
  taDragging.value = true
  taStartY = e.clientY
  taStartScrollTop = el.scrollTop
  window.addEventListener('pointermove', onTaThumbMove)
  window.addEventListener('pointerup', onTaThumbUp)
}

function onTaThumbMove(e: PointerEvent) {
  const el = textareaRef.value
  if (!el || !taDragging.value) return
  const trackH = Math.max(20, el.clientHeight - 4)
  const maxTop = Math.max(1, trackH - taThumbH.value)
  const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight)
  el.scrollTop = taStartScrollTop + ((e.clientY - taStartY) / maxTop) * maxScroll
  syncTextareaScroll()
}

function onTaThumbUp() {
  taDragging.value = false
  window.removeEventListener('pointermove', onTaThumbMove)
  window.removeEventListener('pointerup', onTaThumbUp)
}

function onTaTrackClick(e: MouseEvent) {
  const el = textareaRef.value
  if (!el) return
  const bar = e.currentTarget as HTMLElement
  const rect = bar.getBoundingClientRect()
  const ratio = Math.max(0, Math.min(1, (e.clientY - rect.top - taThumbH.value / 2) / Math.max(1, rect.height - taThumbH.value)))
  el.scrollTop = ratio * (el.scrollHeight - el.clientHeight)
  syncTextareaScroll()
}

watch(
  () => props.modelValue,
  () => {
    if (props.type === 'textarea') nextTick(syncTextareaScroll)
  }
)

onMounted(() => {
  if (props.type === 'textarea') {
    nextTick(syncTextareaScroll)
    if (textareaRef.value && typeof ResizeObserver !== 'undefined') {
      taRo = new ResizeObserver(syncTextareaScroll)
      taRo.observe(textareaRef.value)
    }
  }
})

onBeforeUnmount(() => {
  taRo?.disconnect()
  onTaThumbUp()
})

function onInput(e: Event) {
  const val = (e.target as HTMLInputElement | HTMLTextAreaElement).value
  emit('update:modelValue', val)
  emit('input', val)
  formItem?.validate('change')
  if (props.type === 'textarea') nextTick(syncTextareaScroll)
}

function onFocus(e: FocusEvent) {
  focused.value = true
  emit('focus', e)
}

function onBlur(e: FocusEvent) {
  focused.value = false
  emit('blur', e)
  formItem?.validate('blur')
}

function onClear() {
  emit('update:modelValue', '')
  emit('clear')
  formItem?.validate('change')
}
</script>

<style scoped>
.qc-input {
  width: 100%;
}
.qc-input__wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  width: 100%;
}
.qc-input--small .qc-input__wrap {
  padding: 4px 10px;
}
.qc-input--large .qc-input__wrap {
  padding: 10px 14px;
}
.qc-input__textarea-wrap {
  display: flex;
  flex-direction: column;
  padding: 10px 12px 7px;
  width: 100%;
  gap: 4px;
}
.qc-input__textarea-stage {
  position: relative;
  width: 100%;
  display: flex;
}
.qc-input__textarea-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 18px;
  padding-top: 2px;
  border-top: 1.5px dashed rgba(60, 50, 44, 0.12);
}
.qc-input__inner {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: var(--qc-ink);
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.55;
}
.qc-input__inner::placeholder {
  color: var(--qc-ink-muted);
  font-weight: 500;
}
.qc-input__textarea {
  width: 100%;
  resize: none;
  min-height: 64px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.qc-input__textarea.has-bar {
  padding-right: 16px;
}
.qc-input__textarea::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}
.qc-ta-bar {
  position: absolute;
  top: 2px;
  bottom: 2px;
  right: 0;
  width: 12px;
  z-index: 4;
  cursor: pointer;
}
.qc-ta-bar__rail {
  position: absolute;
  inset: 0;
  width: 12px;
  height: 100%;
  pointer-events: none;
}
.qc-ta-bar__thumb {
  position: absolute;
  top: 0;
  left: 0;
  width: 12px;
  cursor: grab;
  user-select: none;
  touch-action: none;
}
.qc-input__clear {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px;
  border: none;
  background: transparent;
  color: var(--qc-ink-soft);
  cursor: pointer;
}
.qc-input__clear:hover {
  color: var(--qc-danger);
}
.qc-input__blush {
  display: inline-flex;
  opacity: 0;
  transform: scale(0.8);
  transition: opacity 0.16s ease, transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1);
  pointer-events: none;
}
.qc-input__blush.is-visible {
  opacity: 1;
  transform: scale(1);
}
.qc-input__count {
  font-size: 11px;
  font-weight: 700;
  color: var(--qc-ink-soft);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
</style>

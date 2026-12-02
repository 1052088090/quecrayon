<template>
  <div ref="rootEl" class="qc-select" :class="[`qc-select--${size}`, { 'is-disabled': disabled }]">
    <button
      type="button"
      class="qc-select__trigger"
      :disabled="disabled"
      :aria-expanded="open"
      @click="toggle"
    >
      <QcSurface
        :fill="open ? 'var(--qc-primary-light)' : 'var(--qc-paper)'"
        :stroke="hasError ? 'var(--qc-danger)' : 'var(--qc-ink)'"
        :stroke-width="size === 'small' ? 2.4 : 2.8"
        :radius="size === 'small' ? 9 : 11"
        :seed="`sel-${uid}`"
        :focus-ring="open"
      >
        <div class="qc-select__inner">
          <span class="qc-select__text" :class="{ 'is-placeholder': !selectedOption }">
            {{ selectedOption ? selectedOption.label : placeholder }}
          </span>
          <span class="qc-select__actions">
            <span
              v-if="clearable && selectedOption && !disabled"
              class="qc-select__clear"
              role="button"
              aria-label="清空"
              @click.stop="clear"
            >
              <QcIcon name="close" :size="12" />
            </span>
            <QcIcon
              name="chevron-down"
              :size="15"
              class="qc-select__arrow"
              :class="{ 'is-open': open }"
            />
          </span>
        </div>
      </QcSurface>
    </button>

    <Teleport to="body">
      <div
        v-if="open"
        ref="floatingEl"
        class="qc-select__dropdown"
        :class="`qc-select--${size}`"
        :style="floatingStyle"
      >
        <QcSurface fill="var(--qc-paper)" :stroke-width="2.8" :radius="13" :seed="`sel-m-${uid}`" shadow>
          <QcScrollbar max-height="220px">
            <div class="qc-select__menu" role="listbox">
              <button
                v-for="opt in options"
                :key="String(opt.value)"
                type="button"
                role="option"
                class="qc-select__option"
                :class="{ 'is-selected': opt.value === modelValue, 'is-disabled': opt.disabled }"
                :disabled="opt.disabled"
                @click="choose(opt)"
              >
                <span>{{ opt.label }}</span>
                <QcIcon v-if="opt.value === modelValue" name="check" :size="14" color="var(--qc-primary)" />
              </button>
              <div v-if="options.length === 0" class="qc-select__empty">暂无可选项</div>
            </div>
          </QcScrollbar>
        </QcSurface>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcIcon from '../../core/QcIcon.vue'
import { useFloating } from '../../core/useFloating'
import QcScrollbar from '../basic/QcScrollbar.vue'
import { FORM_ITEM_KEY } from './formContext'

export interface QcSelectOption {
  label: string
  value: string | number
  disabled?: boolean
}

const props = withDefaults(
  defineProps<{
    modelValue?: string | number | null
    options: QcSelectOption[]
    size?: 'small' | 'default'
    placeholder?: string
    clearable?: boolean
    disabled?: boolean
  }>(),
  {
    modelValue: '',
    size: 'default',
    placeholder: '请选择',
    clearable: false,
    disabled: false
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string | number | null]
  change: [value: string | number | null]
}>()

const uid = useId()
const rootEl = ref<HTMLElement | null>(null)
const floatingEl = ref<HTMLElement | null>(null)
const open = ref(false)
const formItem = inject(FORM_ITEM_KEY, null)
const hasError = formItem ? formItem.hasError : ref(false)

const { floatingStyle } = useFloating(rootEl, floatingEl, open, {
  placement: 'bottom-start',
  offset: 8,
  matchMinWidth: true
})

const selectedOption = computed(() =>
  props.options.find((o) => o.value === props.modelValue)
)

function toggle() {
  if (props.disabled) return
  open.value = !open.value
}

function choose(opt: QcSelectOption) {
  if (opt.disabled) return
  emit('update:modelValue', opt.value)
  emit('change', opt.value)
  open.value = false
  formItem?.validate('change')
}

function clear() {
  emit('update:modelValue', '')
  emit('change', '')
  formItem?.validate('change')
}

function onDocClick(e: MouseEvent) {
  const target = e.target as Node
  if (
    rootEl.value &&
    !rootEl.value.contains(target) &&
    (!floatingEl.value || !floatingEl.value.contains(target))
  ) {
    open.value = false
  }
}

onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))
</script>

<style scoped>
.qc-select {
  position: relative;
  width: 100%;
}
.qc-select__trigger {
  width: 100%;
  padding: 0;
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
}
.qc-select__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 12px;
  min-height: 36px;
}
.qc-select--small .qc-select__inner {
  padding: 4px 10px;
  min-height: 30px;
}
.qc-select--small .qc-select__text {
  font-size: 12px;
  font-weight: 700;
}
.qc-select__text {
  font-size: 13px;
  font-weight: 600;
  color: var(--qc-ink);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.qc-select__text.is-placeholder {
  color: var(--qc-ink-muted);
  font-weight: 500;
}
.qc-select__actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}
.qc-select__clear {
  display: inline-flex;
  padding: 2px;
  color: var(--qc-ink-soft);
}
.qc-select__clear:hover {
  color: var(--qc-danger);
}
.qc-select__arrow {
  transition: transform 0.16s ease;
}
.qc-select__arrow.is-open {
  transform: rotate(180deg);
}
.qc-select__dropdown {
  width: max-content;
  max-width: min(280px, 90vw);
}
.qc-select__menu {
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.qc-select__option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  padding: 7px 10px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--qc-ink);
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  text-align: left;
  transition: background-color 0.12s ease, transform 0.12s ease;
}
.qc-select--small .qc-select__option {
  padding: 6px 10px;
  font-size: 12px;
}
.qc-select__option:hover:not(:disabled) {
  background: var(--qc-primary-light);
  transform: translateX(2px);
}
.qc-select__option.is-selected {
  color: var(--qc-primary);
  font-weight: 700;
}
.qc-select__empty {
  padding: 12px;
  text-align: center;
  font-size: 12px;
  color: var(--qc-ink-muted);
}
</style>

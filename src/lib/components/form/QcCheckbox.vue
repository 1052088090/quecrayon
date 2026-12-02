<template>
  <label class="qc-checkbox" :class="{ 'is-disabled': disabled }">
    <input
      type="checkbox"
      class="qc-sr-only"
      :checked="modelValue"
      :disabled="disabled"
      @change="onChange"
    />
    <svg class="qc-icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        :fill="modelValue ? 'var(--qc-primary-light)' : 'var(--qc-paper)'"
        stroke="var(--qc-ink)"
        stroke-width="2.6"
        filter="url(#qc-stroke)"
      />
      <path
        v-if="modelValue"
        d="M6.8 12.6 L10.6 16.5 L17.6 8"
        stroke="var(--qc-ink)"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
        filter="url(#qc-stroke)"
      />
    </svg>
    <span v-if="label || $slots.default" class="qc-checkbox__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue?: boolean
    label?: string
    disabled?: boolean
  }>(),
  {
    modelValue: false,
    label: '',
    disabled: false
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  change: [value: boolean]
}>()

function onChange(e: Event) {
  if (props.disabled) return
  const checked = (e.target as HTMLInputElement).checked
  emit('update:modelValue', checked)
  emit('change', checked)
}
</script>

<style scoped>
.qc-checkbox {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
  user-select: none;
}
.qc-checkbox__label {
  font-size: 13px;
  font-weight: 700;
  color: var(--qc-ink);
}
</style>

<template>
  <div class="qc-radio-group" role="radiogroup">
    <label
      v-for="opt in options"
      :key="String(opt.value)"
      class="qc-radio"
      :class="{ 'is-disabled': disabled || opt.disabled }"
    >
      <input
        type="radio"
        class="qc-sr-only"
        :checked="modelValue === opt.value"
        :disabled="disabled || opt.disabled"
        @change="select(opt.value)"
      />
      <svg class="qc-icon-svg" width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle
          cx="12"
          cy="12"
          r="8.5"
          fill="var(--qc-paper)"
          stroke="var(--qc-ink)"
          stroke-width="2.5"
          filter="url(#qc-stroke)"
        />
        <circle
          v-if="modelValue === opt.value"
          cx="12"
          cy="12"
          r="4.5"
          fill="var(--qc-primary)"
          filter="url(#qc-stroke)"
        />
      </svg>
      <span class="qc-radio__label">{{ opt.label }}</span>
    </label>
  </div>
</template>

<script setup lang="ts">
export interface QcRadioOption {
  label: string
  value: string | number
  disabled?: boolean
}

const props = withDefaults(
  defineProps<{
    modelValue?: string | number
    options: QcRadioOption[]
    disabled?: boolean
  }>(),
  {
    modelValue: '',
    disabled: false
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  change: [value: string | number]
}>()

function select(val: string | number) {
  if (props.disabled) return
  emit('update:modelValue', val)
  emit('change', val)
}
</script>

<style scoped>
.qc-radio-group {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}
.qc-radio {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  user-select: none;
}
.qc-radio__label {
  font-size: 13px;
  font-weight: 700;
  color: var(--qc-ink);
}
</style>

<template>
  <button
    type="button"
    role="switch"
    class="qc-switch"
    :class="{ 'is-disabled': disabled }"
    :aria-checked="modelValue"
    :disabled="disabled"
    @click="toggle"
  >
    <span v-if="inactiveText" class="qc-switch__text" :class="{ 'is-active': !modelValue }">
      {{ inactiveText }}
    </span>
    <svg class="qc-icon-svg" width="48" height="28" viewBox="0 0 52 30" fill="none" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="46"
        height="24"
        rx="12"
        :fill="modelValue ? 'var(--qc-primary)' : 'var(--qc-paper-deep)'"
        stroke="var(--qc-ink)"
        stroke-width="2.6"
        filter="url(#qc-stroke)"
      />
      <circle
        :cx="modelValue ? 36 : 16"
        cy="15"
        r="8.2"
        fill="var(--qc-paper)"
        stroke="var(--qc-ink)"
        stroke-width="2.5"
        filter="url(#qc-stroke)"
        style="transition: cx 0.18s cubic-bezier(0.34, 1.56, 0.64, 1);"
      />
    </svg>
    <span v-if="activeText" class="qc-switch__text" :class="{ 'is-active': modelValue }">
      {{ activeText }}
    </span>
  </button>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue?: boolean
    activeText?: string
    inactiveText?: string
    disabled?: boolean
  }>(),
  {
    modelValue: false,
    activeText: '',
    inactiveText: '',
    disabled: false
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  change: [value: boolean]
}>()

function toggle() {
  if (props.disabled) return
  const next = !props.modelValue
  emit('update:modelValue', next)
  emit('change', next)
}
</script>

<style scoped>
.qc-switch {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  font-family: inherit;
}
.qc-switch__text {
  font-size: 13px;
  font-weight: 700;
  color: var(--qc-ink-muted);
}
.qc-switch__text.is-active {
  color: var(--qc-ink);
}
</style>

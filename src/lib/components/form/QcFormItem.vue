<template>
  <div class="qc-form-item" :class="{ 'is-error': hasError }">
    <label v-if="label" class="qc-form-item__label" :style="{ width: labelWidth }">
      <span v-if="isRequired" class="qc-form-item__req">*</span>
      {{ label }}
    </label>
    <div class="qc-form-item__content">
      <slot />
      <div v-if="errorMsg" class="qc-form-item__error">{{ errorMsg }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, provide, ref } from 'vue'
import { FORM_ITEM_KEY, FORM_KEY, type QcFormItemContext } from './formContext'

const props = withDefaults(
  defineProps<{
    label?: string
    prop?: string
    required?: boolean
  }>(),
  {
    label: '',
    prop: '',
    required: false
  }
)

const form = inject(FORM_KEY, null)
const errorMsg = ref('')
const hasError = computed(() => errorMsg.value.length > 0)
const labelWidth = computed(() => form?.labelWidth || '88px')

const itemRules = computed(() => {
  if (!form?.rules || !props.prop) return []
  return form.rules[props.prop] || []
})

const isRequired = computed(
  () => props.required || itemRules.value.some((r) => r.required)
)

function validate(trigger?: 'blur' | 'change'): boolean {
  if (!form || !props.prop) return true
  const val = form.model[props.prop]
  const rules = trigger
    ? itemRules.value.filter((r) => !r.trigger || r.trigger === trigger)
    : itemRules.value

  for (const rule of rules) {
    if (rule.required) {
      const empty =
        val === undefined ||
        val === null ||
        val === '' ||
        (Array.isArray(val) && val.length === 0)
      if (empty) {
        errorMsg.value = rule.message
        return false
      }
    }
    if (typeof rule.min === 'number' && typeof val === 'string' && val.length < rule.min) {
      errorMsg.value = rule.message
      return false
    }
    if (typeof rule.max === 'number' && typeof val === 'string' && val.length > rule.max) {
      errorMsg.value = rule.message
      return false
    }
    if (rule.validator) {
      const res = rule.validator(val)
      if (res !== true) {
        errorMsg.value = typeof res === 'string' ? res : rule.message
        return false
      }
    }
  }
  errorMsg.value = ''
  return true
}

function clearValidate() {
  errorMsg.value = ''
}

const ctx: QcFormItemContext = {
  prop: props.prop,
  hasError,
  validate,
  clearValidate
}

provide(FORM_ITEM_KEY, ctx)

onMounted(() => form?.registerItem(ctx))
onBeforeUnmount(() => form?.unregisterItem(ctx))
</script>

<style scoped>
.qc-form-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
@media (min-width: 640px) {
  .qc-form-item {
    flex-direction: row;
    align-items: flex-start;
    gap: 12px;
  }
}
.qc-form-item__label {
  flex-shrink: 0;
  font-size: 13px;
  font-weight: 700;
  color: var(--qc-ink);
  padding-top: 8px;
  line-height: 1.3;
}
.qc-form-item__req {
  color: var(--qc-danger);
  margin-right: 3px;
}
.qc-form-item__content {
  flex: 1;
  min-width: 0;
}
.qc-form-item__error {
  margin-top: 5px;
  font-size: 12px;
  font-weight: 700;
  color: var(--qc-danger);
}
</style>

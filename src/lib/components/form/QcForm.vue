<template>
  <form class="qc-form" @submit.prevent="onSubmit">
    <slot />
  </form>
</template>

<script setup lang="ts">
import { provide } from 'vue'
import { FORM_KEY, type QcFormItemContext, type QcFormRules } from './formContext'

const props = withDefaults(
  defineProps<{
    model: Record<string, unknown>
    rules?: QcFormRules
    labelWidth?: string
  }>(),
  {
    labelWidth: '88px'
  }
)

const emit = defineEmits<{
  submit: []
}>()

const items = new Set<QcFormItemContext>()

provide(FORM_KEY, {
  model: props.model,
  rules: props.rules,
  labelWidth: props.labelWidth,
  registerItem(item) {
    items.add(item)
  },
  unregisterItem(item) {
    items.delete(item)
  }
})

function validate(): boolean {
  let ok = true
  items.forEach((item) => {
    if (!item.validate()) ok = false
  })
  return ok
}

function clearValidate() {
  items.forEach((item) => item.clearValidate())
}

function onSubmit() {
  emit('submit')
}

defineExpose({
  validate,
  clearValidate
})
</script>

<style scoped>
.qc-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}
</style>

<template>
  <div class="qc-tabs">
    <div class="qc-tabs__nav" role="tablist">
      <button
        v-for="tab in items"
        :key="tab.name"
        type="button"
        role="tab"
        class="qc-tabs__item"
        :class="{ 'is-active': tab.name === modelValue, 'is-disabled': tab.disabled }"
        :aria-selected="tab.name === modelValue"
        :disabled="tab.disabled"
        @click="select(tab)"
      >
        <span>{{ tab.label }}</span>
        <svg
          v-if="tab.name === modelValue"
          class="qc-tabs__bar qc-icon-svg"
          viewBox="0 0 80 8"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M3 4 Q 24 2, 40 4.5 T 77 4"
            fill="none"
            stroke="var(--qc-primary)"
            stroke-width="4"
            stroke-linecap="round"
            filter="url(#qc-stroke)"
          />
        </svg>
      </button>
    </div>
    <div class="qc-tabs__body">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
export interface QcTabItem {
  name: string
  label: string
  disabled?: boolean
}

const props = defineProps<{
  modelValue: string
  items: QcTabItem[]
}>()

const emit = defineEmits<{
  'update:modelValue': [name: string]
  change: [name: string]
}>()

function select(tab: QcTabItem) {
  if (tab.disabled || tab.name === props.modelValue) return
  emit('update:modelValue', tab.name)
  emit('change', tab.name)
}
</script>

<style scoped>
.qc-tabs {
  width: 100%;
}
.qc-tabs__nav {
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 2px dashed var(--qc-line-soft);
  overflow-x: auto;
  padding-bottom: 2px;
}
.qc-tabs__item {
  position: relative;
  border: none;
  background: transparent;
  padding: 8px 14px 10px;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  color: var(--qc-ink-soft);
  white-space: nowrap;
  cursor: pointer;
}
.qc-tabs__item:hover:not(:disabled) {
  color: var(--qc-ink);
}
.qc-tabs__item.is-active {
  color: var(--qc-ink);
  font-weight: 800;
}
.qc-tabs__bar {
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: -2px;
  width: calc(100% - 16px);
  height: 8px;
}
.qc-tabs__body {
  padding-top: 14px;
}
</style>

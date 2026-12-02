<template>
  <nav class="qc-menu" :class="`qc-menu--${mode}`">
    <button
      v-for="item in items"
      :key="item.index"
      type="button"
      class="qc-menu__btn"
      :class="{ 'is-active': item.index === modelValue }"
      @click="select(item.index)"
    >
      <QcSurface
        v-if="item.index === modelValue"
        fill="var(--qc-primary-light)"
        :stroke-width="2.5"
        :radius="11"
        :seed="`menu-${item.index}`"
      >
        <span class="qc-menu__inner">
          <QcIcon v-if="item.icon" :name="item.icon" :size="15" />
          <span>{{ item.label }}</span>
        </span>
      </QcSurface>
      <span v-else class="qc-menu__inner qc-menu__idle">
        <QcIcon v-if="item.icon" :name="item.icon" :size="15" />
        <span>{{ item.label }}</span>
      </span>
    </button>
  </nav>
</template>

<script setup lang="ts">
import QcSurface from '../../core/QcSurface.vue'
import QcIcon, { type QcIconName } from '../../core/QcIcon.vue'

export interface QcMenuItem {
  index: string
  label: string
  icon?: QcIconName
}

withDefaults(
  defineProps<{
    modelValue: string
    items: QcMenuItem[]
    mode?: 'vertical' | 'horizontal'
  }>(),
  {
    mode: 'vertical'
  }
)

const emit = defineEmits<{
  'update:modelValue': [index: string]
  select: [index: string]
}>()

function select(index: string) {
  emit('update:modelValue', index)
  emit('select', index)
}
</script>

<style scoped>
.qc-menu {
  display: flex;
  gap: 6px;
}
.qc-menu--vertical {
  flex-direction: column;
}
.qc-menu--horizontal {
  flex-direction: row;
  flex-wrap: wrap;
}
.qc-menu__btn {
  padding: 0;
  border: none;
  background: transparent;
  font-family: inherit;
  cursor: pointer;
  text-align: left;
}
.qc-menu__inner {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  font-size: 13px;
  font-weight: 800;
  color: var(--qc-ink);
  border-radius: 11px;
}
.qc-menu__idle {
  font-weight: 700;
  color: var(--qc-ink-soft);
  transition: background-color 0.14s ease, transform 0.12s ease, color 0.14s ease;
}
.qc-menu__idle:hover {
  background: var(--qc-paper-warm);
  color: var(--qc-ink);
  transform: translateX(2px);
}
</style>

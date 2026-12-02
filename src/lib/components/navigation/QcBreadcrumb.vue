<template>
  <nav class="qc-breadcrumb" aria-label="面包屑">
    <template v-for="(item, idx) in items" :key="item.label">
      <button
        v-if="idx < items.length - 1"
        type="button"
        class="qc-breadcrumb__link"
        @click="emit('navigate', item)"
      >
        {{ item.label }}
      </button>
      <span v-else class="qc-breadcrumb__current">{{ item.label }}</span>
      <span v-if="idx < items.length - 1" class="qc-breadcrumb__sep">/</span>
    </template>
  </nav>
</template>

<script setup lang="ts">
export interface QcBreadcrumbItem {
  label: string
  to?: string
}

defineProps<{
  items: QcBreadcrumbItem[]
}>()

const emit = defineEmits<{
  navigate: [item: QcBreadcrumbItem]
}>()
</script>

<style scoped>
.qc-breadcrumb {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: 13px;
}
.qc-breadcrumb__link {
  border: none;
  background: transparent;
  padding: 0;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  color: var(--qc-ink-soft);
  cursor: pointer;
}
.qc-breadcrumb__link:hover {
  color: var(--qc-primary);
  text-decoration: underline;
}
.qc-breadcrumb__sep {
  color: var(--qc-ink-muted);
  font-weight: 800;
}
.qc-breadcrumb__current {
  font-weight: 800;
  color: var(--qc-ink);
}
</style>

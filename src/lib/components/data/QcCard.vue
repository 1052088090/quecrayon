<template>
  <QcSurface
    :fill="fill"
    :stroke-width="2.9"
    :radius="16"
    :seed="`card-${uid}`"
    :shadow="shadow"
    class="qc-card"
  >
    <div v-if="header || $slots.header" class="qc-card__header">
      <slot name="header">
        <span class="qc-card__title">{{ header }}</span>
      </slot>
    </div>
    <div class="qc-card__body">
      <slot />
    </div>
    <div v-if="$slots.footer" class="qc-card__footer">
      <slot name="footer" />
    </div>
  </QcSurface>
</template>

<script setup lang="ts">
import { useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'

withDefaults(
  defineProps<{
    header?: string
    fill?: string
    shadow?: boolean
  }>(),
  {
    header: '',
    fill: 'var(--qc-paper)',
    shadow: false
  }
)

const uid = useId()
</script>

<style scoped>
.qc-card {
  width: 100%;
}
.qc-card__header {
  padding: 13px 18px;
  border-bottom: 2px dashed var(--qc-line-soft);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.qc-card__title {
  font-size: 15px;
  font-weight: 800;
  color: var(--qc-ink);
}
.qc-card__body {
  padding: 16px 18px;
}
.qc-card__footer {
  padding: 12px 18px;
  border-top: 2px dashed var(--qc-line-soft);
}
</style>

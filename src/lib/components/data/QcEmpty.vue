<template>
  <div class="qc-empty">
    <svg class="qc-icon-svg" width="84" height="72" viewBox="0 0 84 72" fill="none" aria-hidden="true">
      <rect x="14" y="18" width="56" height="40" rx="8" fill="var(--qc-paper-warm)" stroke="var(--qc-ink)" stroke-width="2.8" filter="url(#qc-stroke)" />
      <path d="M14 32 H32 C34 38, 50 38, 52 32 H70" stroke="var(--qc-ink)" stroke-width="2.6" stroke-linecap="round" filter="url(#qc-stroke)" />
      <path d="M24 10 L28 15 M60 10 L56 15 M42 6 V13" stroke="var(--qc-warning)" stroke-width="2.8" stroke-linecap="round" filter="url(#qc-stroke)" />
    </svg>
    <p class="qc-empty__desc">{{ description }}</p>
    <div v-if="$slots.default" class="qc-empty__extra">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    description?: string
  }>(),
  {
    description: '这张画纸还是空的'
  }
)
</script>

<style scoped>
.qc-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 28px 16px;
  text-align: center;
  gap: 8px;
}
.qc-empty__desc {
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  color: var(--qc-ink-soft);
}
.qc-empty__extra {
  margin-top: 6px;
}
</style>

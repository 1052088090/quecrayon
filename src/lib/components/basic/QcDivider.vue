<template>
  <div class="qc-divider" :class="`qc-divider--${contentPosition}`">
    <svg class="qc-divider__line" viewBox="0 0 300 10" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M2 5 Q 40 2.2, 80 5 T 160 5 T 240 5 T 298 5"
        fill="none"
        stroke="var(--qc-ink)"
        stroke-width="2.2"
        :stroke-dasharray="dashed ? '7 5' : undefined"
        opacity="0.28"
        stroke-linecap="round"
        filter="url(#qc-stroke)"
      />
    </svg>
    <span v-if="$slots.default" class="qc-divider__text">
      <slot />
    </span>
    <svg
      v-if="$slots.default"
      class="qc-divider__line"
      viewBox="0 0 300 10"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M2 5 Q 40 7.8, 80 5 T 160 5 T 240 5 T 298 5"
        fill="none"
        stroke="var(--qc-ink)"
        stroke-width="2.2"
        :stroke-dasharray="dashed ? '7 5' : undefined"
        opacity="0.28"
        stroke-linecap="round"
        filter="url(#qc-stroke)"
      />
    </svg>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    dashed?: boolean
    contentPosition?: 'left' | 'center' | 'right'
  }>(),
  {
    dashed: true,
    contentPosition: 'center'
  }
)
</script>

<style scoped>
.qc-divider {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  margin: 16px 0;
}
.qc-divider__line {
  flex: 1;
  height: 10px;
  min-width: 24px;
}
.qc-divider--left .qc-divider__line:first-child {
  flex: 0 0 28px;
}
.qc-divider--right .qc-divider__line:last-child {
  flex: 0 0 28px;
}
.qc-divider__text {
  font-size: 12px;
  font-weight: 700;
  color: var(--qc-ink-soft);
  white-space: nowrap;
}
</style>

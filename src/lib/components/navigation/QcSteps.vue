<template>
  <div class="qc-steps">
    <div
      v-for="(step, idx) in items"
      :key="step.title"
      class="qc-step"
      :class="{
        'is-done': idx < active,
        'is-current': idx === active
      }"
    >
      <div class="qc-step__head">
        <div class="qc-step__circle">
          <svg class="qc-icon-svg" width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <circle
              cx="16"
              cy="16"
              r="12.5"
              :fill="idx < active ? 'var(--qc-success-light)' : idx === active ? 'var(--qc-primary)' : 'var(--qc-paper)'"
              stroke="var(--qc-ink)"
              stroke-width="2.5"
              filter="url(#qc-stroke)"
            />
          </svg>
          <span class="qc-step__num" :style="{ color: idx === active ? 'var(--qc-white)' : 'var(--qc-ink)' }">
            <QcIcon v-if="idx < active" name="check" :size="14" color="var(--qc-ink)" />
            <template v-else>{{ idx + 1 }}</template>
          </span>
        </div>
        <div v-if="idx < items.length - 1" class="qc-step__line" :class="{ 'is-filled': idx < active }" />
      </div>
      <div class="qc-step__info">
        <div class="qc-step__title">{{ step.title }}</div>
        <div v-if="step.description" class="qc-step__desc">{{ step.description }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import QcIcon from '../../core/QcIcon.vue'

export interface QcStepItem {
  title: string
  description?: string
}

withDefaults(
  defineProps<{
    active: number
    items: QcStepItem[]
  }>(),
  {
    active: 0
  }
)
</script>

<style scoped>
.qc-steps {
  display: flex;
  align-items: flex-start;
  width: 100%;
  gap: 8px;
}
.qc-step {
  flex: 1;
  min-width: 0;
}
.qc-step__head {
  display: flex;
  align-items: center;
  gap: 8px;
}
.qc-step__circle {
  position: relative;
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.qc-step__num {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 800;
}
.qc-step__line {
  flex: 1;
  height: 0;
  border-top: 2.5px dashed var(--qc-line-soft);
}
.qc-step__line.is-filled {
  border-top-style: solid;
  border-top-color: var(--qc-primary);
}
.qc-step__info {
  margin-top: 8px;
  padding-right: 8px;
}
.qc-step__title {
  font-size: 13px;
  font-weight: 800;
  color: var(--qc-ink);
}
.qc-step__desc {
  margin-top: 2px;
  font-size: 12px;
  color: var(--qc-ink-soft);
}
</style>

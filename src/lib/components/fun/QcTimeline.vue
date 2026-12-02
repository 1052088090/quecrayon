<template>
  <ul class="qc-timeline">
    <li v-for="(item, idx) in items" :key="`${item.timestamp}-${idx}`" class="qc-timeline__item">
      <div class="qc-timeline__rail">
        <svg class="qc-icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle
            cx="12"
            cy="12"
            r="7.5"
            :fill="nodeColor(item.type)"
            stroke="var(--qc-ink)"
            stroke-width="2.4"
            filter="url(#qc-stroke)"
          />
        </svg>
        <span v-if="idx < items.length - 1" class="qc-timeline__line" />
      </div>
      <div class="qc-timeline__content">
        <div class="qc-timeline__time">{{ item.timestamp }}</div>
        <div class="qc-timeline__title">{{ item.title }}</div>
        <p v-if="item.description" class="qc-timeline__desc">{{ item.description }}</p>
      </div>
    </li>
  </ul>
</template>

<script setup lang="ts">
export interface QcTimelineItem {
  timestamp: string
  title: string
  description?: string
  type?: 'primary' | 'success' | 'warning' | 'danger'
}

defineProps<{
  items: QcTimelineItem[]
}>()

function nodeColor(type?: QcTimelineItem['type']) {
  if (type === 'success') return 'var(--qc-success-light)'
  if (type === 'warning') return 'var(--qc-warning-light)'
  if (type === 'danger') return 'var(--qc-danger-light)'
  return 'var(--qc-primary-light)'
}
</script>

<style scoped>
.qc-timeline {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}
.qc-timeline__item {
  display: flex;
  align-items: stretch;
  gap: 12px;
}
.qc-timeline__rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
}
.qc-timeline__line {
  flex: 1;
  width: 0;
  min-height: 24px;
  border-left: 2.5px dashed var(--qc-line-soft);
  margin: 3px 0;
}
.qc-timeline__content {
  padding-bottom: 18px;
  min-width: 0;
}
.qc-timeline__item:last-child .qc-timeline__content {
  padding-bottom: 0;
}
.qc-timeline__time {
  font-size: 12px;
  font-weight: 800;
  color: var(--qc-ink-muted);
  font-variant-numeric: tabular-nums;
}
.qc-timeline__title {
  margin-top: 2px;
  font-size: 14px;
  font-weight: 800;
  color: var(--qc-ink);
}
.qc-timeline__desc {
  margin: 3px 0 0;
  font-size: 12px;
  line-height: 1.55;
  color: var(--qc-ink-soft);
}
</style>

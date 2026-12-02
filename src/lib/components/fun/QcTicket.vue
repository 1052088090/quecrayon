<template>
  <div class="qc-ticket" :class="{ 'is-redeemed': redeemed }">
    <!-- Main Ticket Left Part -->
    <div class="qc-ticket__main">
      <QcSurface :fill="bgColor" :stroke-width="2.8" :radius="14" :seed="`tkm-${uid}`" shadow>
        <div class="qc-ticket__main-inner">
          <div class="qc-ticket__eyebrow">{{ code }}</div>
          <div class="qc-ticket__title">{{ title }}</div>
          <div class="qc-ticket__desc">{{ description }}</div>
        </div>
      </QcSurface>
    </div>

    <!-- Perforated Stub Right Part -->
    <button
      type="button"
      class="qc-ticket__stub"
      :class="{ 'is-torn': redeemed }"
      @click="toggleRedeem"
    >
      <QcSurface :fill="redeemed ? 'var(--qc-paper-deep)' : 'var(--qc-paper)'" :stroke-width="2.8" :radius="14" :seed="`tks-${uid}`" shadow dashed>
        <div class="qc-ticket__stub-inner">
          <span class="qc-ticket__stub-tag">{{ redeemed ? '已核销' : '撕下核销' }}</span>
          <span class="qc-ticket__stub-hint">{{ redeemed ? '点此复原' : actionText }}</span>
        </div>
      </QcSurface>
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'

export type QcTicketTone = 'primary' | 'warning' | 'danger'

const props = withDefaults(
  defineProps<{
    title: string
    description?: string
    code?: string
    actionText?: string
    tone?: QcTicketTone
  }>(),
  {
    description: '凭此券可兑换一次轻松摸鱼或下午茶时光',
    code: 'NO. 2026-01',
    actionText: '点击撕券',
    tone: 'warning'
  }
)

const emit = defineEmits<{
  redeem: [redeemed: boolean]
}>()

const uid = useId()
const redeemed = ref(false)

const bgColor = computed(() => {
  if (props.tone === 'primary') return 'var(--qc-primary-light)'
  if (props.tone === 'danger') return 'var(--qc-danger-light)'
  return 'var(--qc-warning-light)'
})

function toggleRedeem() {
  redeemed.value = !redeemed.value
  emit('redeem', redeemed.value)
}
</script>

<style scoped>
.qc-ticket {
  display: inline-flex;
  align-items: stretch;
  max-width: 100%;
  gap: 2px;
}
.qc-ticket__main {
  width: min(240px, 66vw);
}
.qc-ticket__main-inner {
  padding: 13px 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.qc-ticket__eyebrow {
  font-size: 10px;
  font-weight: 800;
  font-family: var(--qc-font-mono);
  letter-spacing: 0.08em;
  color: var(--qc-ink-soft);
}
.qc-ticket__title {
  font-size: 16px;
  font-weight: 900;
  color: var(--qc-ink);
}
.qc-ticket__desc {
  font-size: 12px;
  line-height: 1.45;
  color: var(--qc-ink-soft);
}
.qc-ticket__stub {
  width: 96px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  transform-origin: bottom left;
  transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.28s ease;
}
.qc-ticket__stub:hover:not(.is-torn) {
  transform: rotate(3deg) translateX(2px);
}
.qc-ticket__stub.is-torn {
  transform: translate(16px, 8px) rotate(14deg);
  opacity: 0.72;
}
.qc-ticket__stub-inner {
  height: 100%;
  padding: 12px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
}
.qc-ticket__stub-tag {
  font-size: 13px;
  font-weight: 900;
  color: var(--qc-danger);
}
.qc-ticket__stub-hint {
  font-size: 11px;
  font-weight: 700;
  color: var(--qc-ink-soft);
}
</style>

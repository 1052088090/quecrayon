<template>
  <QcSurface fill="var(--qc-paper)" :stroke-width="2.9" :radius="16" :seed="`pomo-${uid}`" shadow class="qc-pomo">
    <div class="qc-pomo__inner">
      <QcSegmented v-model="mode" :options="modeOptions" @change="onModeChange" />

      <div class="qc-pomo__dial">
        <svg class="qc-icon-svg" width="154" height="154" viewBox="0 0 160 160" fill="none" aria-hidden="true">
          <circle cx="80" cy="80" r="64" fill="var(--qc-paper-warm)" stroke="var(--qc-ink)" stroke-width="2.6" stroke-dasharray="6 5" opacity="0.55" filter="url(#qc-stroke)" />
          <circle
            cx="80"
            cy="80"
            r="64"
            fill="none"
            :stroke="mode === 'rest' ? 'var(--qc-success)' : 'var(--qc-primary)'"
            stroke-width="9"
            stroke-linecap="round"
            :stroke-dasharray="CIRCUMFERENCE"
            :stroke-dashoffset="dashOffset"
            transform="rotate(-90 80 80)"
            filter="url(#qc-stroke)"
            style="transition: stroke-dashoffset 0.35s linear;"
          />
        </svg>
        <div class="qc-pomo__center">
          <div class="qc-pomo__time">{{ formattedTime }}</div>
          <div class="qc-pomo__label">{{ running ? '计时中' : remaining === 0 ? '已完成' : '待开始' }}</div>
        </div>
      </div>

      <div class="qc-pomo__actions">
        <QcButton size="small" :type="running ? 'warning' : 'primary'" @click="toggle">
          {{ running ? '暂停' : remaining === 0 ? '再来一轮' : '开始计时' }}
        </QcButton>
        <QcButton size="small" @click="reset">重置</QcButton>
      </div>
    </div>
  </QcSurface>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcButton from '../basic/QcButton.vue'
import QcSegmented from './QcSegmented.vue'

const emit = defineEmits<{
  finish: [mode: string]
}>()

const uid = useId()
const CIRCUMFERENCE = 2 * Math.PI * 64

const DURATIONS: Record<string, number> = {
  quick: 15,
  rest: 5 * 60,
  focus: 25 * 60
}

const modeOptions = [
  { label: '体验 15s', value: 'quick' },
  { label: '摸鱼 5m', value: 'rest' },
  { label: '专注 25m', value: 'focus' }
]

const mode = ref<string>('quick')
const remaining = ref(DURATIONS.quick)
const running = ref(false)
let timer: number | null = null

const totalSeconds = computed(() => DURATIONS[mode.value] || 15)
const dashOffset = computed(() => CIRCUMFERENCE * (1 - remaining.value / totalSeconds.value))

const formattedTime = computed(() => {
  const m = Math.floor(remaining.value / 60)
  const s = remaining.value % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
})

function stopTimer() {
  if (timer) {
    window.clearInterval(timer)
    timer = null
  }
  running.value = false
}

function toggle() {
  if (running.value) {
    stopTimer()
    return
  }
  if (remaining.value <= 0) {
    remaining.value = totalSeconds.value
  }
  running.value = true
  timer = window.setInterval(() => {
    if (remaining.value > 1) {
      remaining.value--
    } else {
      remaining.value = 0
      stopTimer()
      emit('finish', mode.value)
    }
  }, 1000)
}

function reset() {
  stopTimer()
  remaining.value = totalSeconds.value
}

function onModeChange() {
  reset()
}

onBeforeUnmount(stopTimer)
</script>

<style scoped>
.qc-pomo {
  width: min(300px, 100%);
}
.qc-pomo__inner {
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}
.qc-pomo__dial {
  position: relative;
  width: 154px;
  height: 154px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.qc-pomo__center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
}
.qc-pomo__time {
  font-size: 28px;
  font-weight: 900;
  font-variant-numeric: tabular-nums;
  color: var(--qc-ink);
  line-height: 1;
}
.qc-pomo__label {
  font-size: 12px;
  font-weight: 700;
  color: var(--qc-ink-soft);
}
.qc-pomo__actions {
  display: flex;
  gap: 8px;
}
</style>

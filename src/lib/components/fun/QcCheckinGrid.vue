<template>
  <QcSurface fill="var(--qc-paper)" :stroke-width="2.9" :radius="15" :seed="`chk-${uid}`" shadow class="qc-checkin">
    <div class="qc-checkin__inner">
      <div class="qc-checkin__head">
        <div>
          <div class="qc-checkin__title">{{ title }}</div>
          <div class="qc-checkin__sub">点击任意小方格即可涂色打卡（共 4 档深浅）</div>
        </div>
        <div class="qc-checkin__stats">
          <span class="qc-checkin__pill">已涂 <strong>{{ activeDays }}</strong> 天</span>
          <span class="qc-checkin__pill">近期连签 <strong>{{ streak }}</strong> 天</span>
        </div>
      </div>

      <div class="qc-checkin__scroll">
        <svg
          class="qc-checkin__svg"
          :width="weeks * 22"
          :height="7 * 22"
          :viewBox="`0 0 ${weeks * 22} ${7 * 22}`"
          role="grid"
          aria-label="手绘打卡热力墙"
        >
          <g filter="url(#qc-stroke)">
            <rect
              v-for="(level, idx) in cells"
              :key="idx"
              :x="Math.floor(idx / 7) * 22 + 3"
              :y="(idx % 7) * 22 + 3"
              width="16"
              height="16"
              rx="4"
              class="qc-checkin__rect"
              :fill="LEVEL_FILLS[level]"
              stroke="var(--qc-ink)"
              :stroke-width="level === 0 ? 1.3 : 2"
              :stroke-opacity="level === 0 ? 0.28 : 0.88"
              @click="cycle(idx)"
            >
              <title>第 {{ idx + 1 }} 天 · 涂色深度 {{ level }}</title>
            </rect>
          </g>
        </svg>
      </div>

      <div class="qc-checkin__foot">
        <div class="qc-checkin__legend">
          <span>浅</span>
          <svg v-for="lv in 4" :key="lv" width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <rect
              x="2"
              y="2"
              width="16"
              height="16"
              rx="4"
              :fill="LEVEL_FILLS[lv - 1]"
              stroke="var(--qc-ink)"
              :stroke-width="lv === 1 ? 1.4 : 2"
              :stroke-opacity="lv === 1 ? 0.25 : 0.85"
              filter="url(#qc-stroke)"
            />
          </svg>
          <span>深</span>
        </div>
        <div class="qc-checkin__btns">
          <QcButton size="small" @click="randomize">随机涂满</QcButton>
          <QcButton size="small" @click="clearAll">清空画格</QcButton>
        </div>
      </div>
    </div>
  </QcSurface>
</template>

<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcButton from '../basic/QcButton.vue'

const props = withDefaults(
  defineProps<{
    title?: string
    weeks?: number
  }>(),
  {
    title: '太卜司摸鱼打卡热力墙',
    weeks: 16
  }
)

const emit = defineEmits<{
  change: [levels: number[]]
}>()

const uid = useId()
const LEVEL_FILLS = [
  'var(--qc-paper-warm)',
  'var(--qc-primary-light)',
  'var(--qc-warning-light)',
  'var(--qc-primary)'
]

function makeInitial(n: number) {
  const arr: number[] = []
  for (let i = 0; i < n; i++) {
    const seed = (i * 37 + 13) % 11
    arr.push(seed < 4 ? 0 : seed < 7 ? 1 : seed < 9 ? 2 : 3)
  }
  // Ensure recent 4-day streak for lively initial preview
  for (let i = Math.max(0, n - 4); i < n; i++) {
    arr[i] = Math.max(1, arr[i])
  }
  return arr
}

const cells = ref<number[]>(makeInitial(props.weeks * 7))

const activeDays = computed(() => cells.value.filter((v) => v > 0).length)
const streak = computed(() => {
  let s = 0
  for (let i = cells.value.length - 1; i >= 0; i--) {
    if (cells.value[i] > 0) s++
    else break
  }
  return s
})

function cycle(idx: number) {
  cells.value[idx] = (cells.value[idx] + 1) % 4
  emit('change', [...cells.value])
}

function randomize() {
  cells.value = cells.value.map(() => Math.floor(Math.random() * 4))
  emit('change', [...cells.value])
}

function clearAll() {
  cells.value = cells.value.map(() => 0)
  emit('change', [...cells.value])
}
</script>

<style scoped>
.qc-checkin {
  width: 100%;
  max-width: 560px;
}
.qc-checkin__inner {
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.qc-checkin__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}
.qc-checkin__title {
  font-size: 14px;
  font-weight: 900;
  color: var(--qc-ink);
}
.qc-checkin__sub {
  margin-top: 2px;
  font-size: 12px;
  color: var(--qc-ink-soft);
}
.qc-checkin__stats {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.qc-checkin__pill {
  font-size: 12px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 99px;
  background: var(--qc-paper-warm);
  color: var(--qc-ink-soft);
}
.qc-checkin__pill strong {
  color: var(--qc-primary);
  font-variant-numeric: tabular-nums;
}
.qc-checkin__scroll {
  overflow-x: auto;
  padding: 4px 2px;
}
.qc-checkin__svg {
  display: block;
}
.qc-checkin__rect {
  cursor: pointer;
  transition: opacity 0.12s ease;
}
.qc-checkin__rect:hover {
  opacity: 0.78;
}
.qc-checkin__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-top: 8px;
  border-top: 1.5px dashed var(--qc-line-soft);
}
.qc-checkin__legend {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 700;
  color: var(--qc-ink-soft);
}
.qc-checkin__btns {
  display: flex;
  gap: 8px;
}
</style>

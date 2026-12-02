<template>
  <QcSurface fill="var(--qc-paper)" :stroke-width="3" :radius="16" :seed="`cal-${uid}`" class="qc-calendar">
    <div class="qc-calendar__inner">
      <div class="qc-calendar__header">
        <div class="qc-calendar__title">{{ viewYear }} 年 {{ viewMonth + 1 }} 月</div>
        <QcSurface inline fill="var(--qc-paper-warm)" :stroke-width="2.5" :radius="10" :seed="`cal-g-${uid}`">
          <div class="qc-calendar__btn-group">
            <button type="button" class="qc-calendar__gbtn" @click="stepMonth(-1)">上个月</button>
            <button type="button" class="qc-calendar__gbtn" @click="goToday">今天</button>
            <button type="button" class="qc-calendar__gbtn" @click="stepMonth(1)">下个月</button>
          </div>
        </QcSurface>
      </div>

      <div class="qc-calendar__weekdays">
        <span v-for="(w, idx) in WEEKDAYS" :key="w" :class="{ 'is-weekend': idx >= 5 }">{{ w }}</span>
      </div>

      <div class="qc-calendar__grid">
        <button
          v-for="cell in cells"
          :key="cell.key"
          type="button"
          class="qc-calendar__cell"
          :class="{
            'is-other': cell.other,
            'is-today': cell.key === todayKey,
            'is-selected': cell.key === modelValue
          }"
          @click="selectCell(cell)"
        >
          <div class="qc-calendar__cell-top">
            <span class="qc-calendar__day-num">{{ cell.d }}</span>
            <span v-if="cell.key === todayKey" class="qc-calendar__today-pill">今</span>
          </div>
          <div class="qc-calendar__cell-slot">
            <slot name="date-cell" :data="{ day: cell.key, isSelected: cell.key === modelValue, type: cell.type }" />
          </div>
        </button>
      </div>
    </div>
  </QcSurface>
</template>

<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'

interface CalCell {
  y: number
  m: number
  d: number
  other: boolean
  type: 'prev-month' | 'current-month' | 'next-month'
  key: string
}

const WEEKDAYS = ['一', '二', '三', '四', '五', '六', '日']

const props = withDefaults(
  defineProps<{
    modelValue?: string
  }>(),
  {
    modelValue: ''
  }
)

const emit = defineEmits<{
  'update:modelValue': [day: string]
  select: [day: string]
}>()

const uid = useId()
const now = new Date()
const todayY = now.getFullYear()
const todayM = now.getMonth()
const todayD = now.getDate()

function fmt(y: number, m: number, d: number) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

const todayKey = fmt(todayY, todayM, todayD)
const viewYear = ref(todayY)
const viewMonth = ref(todayM)

const cells = computed<CalCell[]>(() => {
  const y = viewYear.value
  const m = viewMonth.value
  const firstDay = new Date(y, m, 1)
  const startOffset = (firstDay.getDay() + 6) % 7
  const daysInMonth = new Date(y, m + 1, 0).getDate()
  const prevDays = new Date(y, m, 0).getDate()
  const total = startOffset + daysInMonth > 35 ? 42 : 35
  const out: CalCell[] = []
  for (let i = 0; i < total; i++) {
    let cy = y
    let cm = m
    let cd = 1
    let other = false
    let type: CalCell['type'] = 'current-month'
    if (i < startOffset) {
      other = true
      type = 'prev-month'
      cm = m - 1
      if (cm < 0) {
        cm = 11
        cy--
      }
      cd = prevDays - startOffset + 1 + i
    } else if (i >= startOffset + daysInMonth) {
      other = true
      type = 'next-month'
      cm = m + 1
      if (cm > 11) {
        cm = 0
        cy++
      }
      cd = i - (startOffset + daysInMonth) + 1
    } else {
      cd = i - startOffset + 1
    }
    out.push({ y: cy, m: cm, d: cd, other, type, key: fmt(cy, cm, cd) })
  }
  return out
})

function stepMonth(delta: number) {
  let m = viewMonth.value + delta
  let y = viewYear.value
  if (m < 0) {
    m = 11
    y--
  } else if (m > 11) {
    m = 0
    y++
  }
  viewYear.value = y
  viewMonth.value = m
}

function goToday() {
  viewYear.value = todayY
  viewMonth.value = todayM
  emit('update:modelValue', todayKey)
  emit('select', todayKey)
}

function selectCell(cell: CalCell) {
  if (cell.other) {
    viewYear.value = cell.y
    viewMonth.value = cell.m
  }
  emit('update:modelValue', cell.key)
  emit('select', cell.key)
}
</script>

<style scoped>
.qc-calendar {
  width: 100%;
}
.qc-calendar__inner {
  padding: 16px;
}
.qc-calendar__header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 12px;
  margin-bottom: 10px;
  border-bottom: 2px dashed var(--qc-line-soft);
}
.qc-calendar__title {
  font-size: 17px;
  font-weight: 800;
  color: var(--qc-ink);
}
.qc-calendar__btn-group {
  display: inline-flex;
  align-items: center;
  overflow: hidden;
  border-radius: 8px;
}
.qc-calendar__gbtn {
  border: none;
  background: transparent;
  padding: 5px 11px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  color: var(--qc-ink);
  cursor: pointer;
}
.qc-calendar__gbtn:hover {
  background: var(--qc-primary-light);
}
.qc-calendar__gbtn + .qc-calendar__gbtn {
  border-left: 2px solid var(--qc-ink);
}
.qc-calendar__weekdays {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  text-align: center;
  font-size: 12px;
  font-weight: 800;
  color: var(--qc-ink-soft);
  padding-bottom: 6px;
}
.qc-calendar__weekdays .is-weekend {
  color: var(--qc-danger);
}
.qc-calendar__grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  border-top: 2px solid var(--qc-line-soft);
  border-left: 2px solid var(--qc-line-soft);
}
.qc-calendar__cell {
  position: relative;
  min-height: 76px;
  padding: 6px 7px;
  border: none;
  border-right: 2px solid var(--qc-line-soft);
  border-bottom: 2px solid var(--qc-line-soft);
  background: transparent;
  text-align: left;
  font-family: inherit;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 4px;
  min-width: 0;
}
.qc-calendar__cell:hover {
  background: rgba(114, 154, 149, 0.12);
}
.qc-calendar__cell.is-other {
  opacity: 0.42;
}
.qc-calendar__cell.is-selected {
  background: var(--qc-primary-light);
}
.qc-calendar__cell.is-selected::after {
  content: '';
  position: absolute;
  inset: 2px;
  border: 2px dashed var(--qc-primary);
  border-radius: 6px;
  pointer-events: none;
}
.qc-calendar__cell-top {
  display: flex;
  align-items: center;
  gap: 5px;
}
.qc-calendar__day-num {
  font-size: 13px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: var(--qc-ink);
}
.qc-calendar__cell.is-today .qc-calendar__day-num {
  color: var(--qc-danger);
}
.qc-calendar__today-pill {
  font-size: 11px;
  font-weight: 800;
  padding: 0 5px;
  border-radius: 6px;
  background: var(--qc-warning-light);
  color: var(--qc-ink);
}
.qc-calendar__cell-slot {
  width: 100%;
  min-width: 0;
}
</style>

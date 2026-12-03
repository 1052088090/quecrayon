<template>
  <div class="qc-dice">
    <div class="qc-dice__tray">
      <button
        v-for="(val, idx) in values"
        :key="idx"
        type="button"
        class="qc-die"
        :class="{ 'is-rolling': rolling }"
        :style="{ '--die-delay': `${idx * 45}ms` }"
        aria-label="掷骰子"
        @click="roll"
      >
        <svg class="qc-icon-svg" width="66" height="66" viewBox="0 0 68 68" fill="none" aria-hidden="true">
          <rect
            x="6"
            y="6"
            width="56"
            height="56"
            rx="13"
            fill="var(--qc-paper)"
            stroke="var(--qc-ink)"
            stroke-width="3.2"
            filter="url(#qc-stroke)"
          />
          <circle
            v-for="(pt, pIdx) in PIPS[val]"
            :key="pIdx"
            :cx="pt[0]"
            :cy="pt[1]"
            :r="val === 1 ? 7 : 5"
            :fill="val === 1 || val === 4 ? 'var(--qc-danger)' : 'var(--qc-ink)'"
            filter="url(#qc-stroke)"
          />
        </svg>
      </button>
    </div>

    <div class="qc-dice__bar">
      <div class="qc-dice__summary">
        <span class="qc-dice__total">总点数 <strong>{{ total }}</strong></span>
        <span class="qc-dice__verdict">{{ verdict }}</span>
      </div>
      <div class="qc-dice__actions">
        <QcSegmented v-model="diceCount" :options="countOptions" @change="onCountChange" />
        <QcButton size="small" type="primary" :disabled="rolling" @click="roll">
          {{ rolling ? '翻滚中...' : '掷骰子' }}
        </QcButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import QcButton from '../basic/QcButton.vue'
import QcSegmented from './QcSegmented.vue'

const PIPS: Record<number, [number, number][]> = {
  1: [[34, 34]],
  2: [[22, 22], [46, 46]],
  3: [[21, 21], [34, 34], [47, 47]],
  4: [[22, 22], [46, 22], [22, 46], [46, 46]],
  5: [[21, 21], [47, 21], [34, 34], [21, 47], [47, 47]],
  6: [[22, 20], [46, 20], [22, 34], [46, 34], [22, 48], [46, 48]]
}

const emit = defineEmits<{
  roll: [values: number[], total: number]
}>()

const diceCount = ref<number>(2)
const countOptions = [
  { label: '1 颗', value: 1 },
  { label: '2 颗', value: 2 },
  { label: '3 颗', value: 3 }
]

const values = ref<number[]>([6, 4])
const rolling = ref(false)

const total = computed(() => values.value.reduce((a, b) => a + b, 0))

const verdict = computed(() => {
  const max = values.value.length * 6
  const ratio = total.value / max
  if (values.value.length >= 2 && values.value.every((v) => v === values.value[0])) {
    return '豹子天胡！今天牌运势不可挡'
  }
  if (ratio >= 0.8) return '手气大旺，宜约长乐天牌局'
  if (ratio >= 0.5) return '稳中向好，适合喝茶慢慢来'
  return '点数偏小，先摸会儿鱼蓄力吧'
})

function randomFace() {
  return 1 + Math.floor(Math.random() * 6)
}

function onCountChange() {
  values.value = Array.from({ length: diceCount.value }, () => randomFace())
}

function roll() {
  if (rolling.value) return
  rolling.value = true
  let ticks = 0
  const iv = window.setInterval(() => {
    values.value = values.value.map(() => randomFace())
    ticks++
    if (ticks >= 7) {
      window.clearInterval(iv)
      rolling.value = false
      emit('roll', [...values.value], total.value)
    }
  }, 65)
}
</script>

<style scoped>
.qc-dice {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.qc-dice__tray {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  min-height: 74px;
}
.qc-die {
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  transition: transform 0.14s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.qc-die:hover {
  transform: translateY(-3px) rotate(-4deg);
}
.qc-die.is-rolling {
  animation: qc-die-tumble 0.22s ease-in-out infinite alternate;
  animation-delay: var(--die-delay, 0ms);
}
@keyframes qc-die-tumble {
  from { transform: translateY(-6px) rotate(-14deg) scale(0.95); }
  to { transform: translateY(2px) rotate(14deg) scale(1.04); }
}
.qc-dice__bar {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.qc-dice__summary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.qc-dice__total {
  font-size: 13px;
  font-weight: 800;
  color: var(--qc-ink);
}
.qc-dice__total strong {
  font-size: 16px;
  color: var(--qc-danger);
  font-variant-numeric: tabular-nums;
}
.qc-dice__verdict {
  font-size: 12px;
  font-weight: 700;
  color: var(--qc-ink-soft);
}
.qc-dice__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
</style>

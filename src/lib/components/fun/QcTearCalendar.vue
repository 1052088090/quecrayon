<template>
  <div class="qc-tear-cal">
    <div class="qc-tear-cal__stack">
      <!-- Underneath next-day preview sheet -->
      <div class="qc-tear-cal__under">
        <QcSurface fill="var(--qc-paper-warm)" :stroke-width="2.6" :radius="14" :seed="`tcu-${uid}`">
          <div class="qc-tear-cal__sheet">
            <div class="qc-tear-cal__top">
              <span>{{ nextInfo.ym }}</span>
              <span>{{ nextInfo.weekday }}</span>
            </div>
            <div class="qc-tear-cal__day">{{ nextInfo.day }}</div>
            <div class="qc-tear-cal__almanac">
              <span class="almanac-good">宜：{{ nextFortune.good }}</span>
              <span class="almanac-bad">忌：{{ nextFortune.bad }}</span>
            </div>
          </div>
        </QcSurface>
      </div>

      <!-- Active top tearable sheet -->
      <div class="qc-tear-cal__front" :class="{ 'is-tearing': tearing }">
        <QcSurface fill="var(--qc-paper)" :stroke-width="3" :radius="14" :seed="`tcf-${uid}`" shadow>
          <div class="qc-tear-cal__sheet">
            <!-- Red top header band like classic desk tear-off calendar -->
            <div class="qc-tear-cal__band">
              <span>{{ currentInfo.ym }}</span>
              <span>{{ currentInfo.weekday }}</span>
            </div>
            <div class="qc-tear-cal__perf" />
            <div class="qc-tear-cal__day">{{ currentInfo.day }}</div>
            <div class="qc-tear-cal__quote">{{ currentFortune.quote }}</div>
            <div class="qc-tear-cal__almanac">
              <span class="almanac-good">宜：{{ currentFortune.good }}</span>
              <span class="almanac-bad">忌：{{ currentFortune.bad }}</span>
            </div>
          </div>
        </QcSurface>
      </div>
    </div>

    <div class="qc-tear-cal__actions">
      <QcButton size="small" type="primary" :disabled="tearing" @click="tearPage">
        撕掉这一页
      </QcButton>
      <QcButton v-if="dayOffset !== 0" size="small" @click="resetToday">
        回到今天
      </QcButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcButton from '../basic/QcButton.vue'

interface FortuneEntry {
  good: string
  bad: string
  quote: string
}

const FORTUNES: FortuneEntry[] = [
  { good: '画一张小涂鸦', bad: '忘记按保存', quote: '慢一点也没关系，笔触歪一点更可爱' },
  { good: '泡一壶热乌龙', bad: '连续加班', quote: '今天的纸面很温柔，适合早点收工' },
  { good: '整理桌面与待办', bad: '纠结细枝末节', quote: '先把第一笔落下，后面的灵感会自己跑出来' },
  { good: '散步晒太阳', bad: '对着屏幕发呆', quote: '好心情和好颜色一样，都藏在浅浅的光里' },
  { good: '尝试新配色', bad: '把草稿全删掉', quote: '留一点不完美，才有手绘的温度' },
  { good: '约朋友下午茶', bad: '临时改需求', quote: '稳扎稳打，今天也会是顺心的一页' }
]

const WEEKDAYS = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']

const emit = defineEmits<{
  tear: [dateStr: string]
}>()

const uid = useId()
const baseDate = new Date()
const dayOffset = ref(0)
const tearing = ref(false)

function formatOffset(offset: number) {
  const dt = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + offset)
  return {
    ym: `${dt.getFullYear()} 年 ${dt.getMonth() + 1} 月`,
    day: dt.getDate(),
    weekday: WEEKDAYS[dt.getDay()],
    key: `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`
  }
}

const currentInfo = computed(() => formatOffset(dayOffset.value))
const nextInfo = computed(() => formatOffset(dayOffset.value + 1))

const currentFortune = computed(() => FORTUNES[((dayOffset.value % FORTUNES.length) + FORTUNES.length) % FORTUNES.length])
const nextFortune = computed(() => FORTUNES[(((dayOffset.value + 1) % FORTUNES.length) + FORTUNES.length) % FORTUNES.length])

function tearPage() {
  if (tearing.value) return
  tearing.value = true
  window.setTimeout(() => {
    dayOffset.value++
    tearing.value = false
    emit('tear', currentInfo.value.key)
  }, 420)
}

function resetToday() {
  dayOffset.value = 0
}
</script>

<style scoped>
.qc-tear-cal {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 236px;
}
.qc-tear-cal__stack {
  position: relative;
  width: 100%;
  height: 244px;
}
.qc-tear-cal__under {
  position: absolute;
  inset: 0;
  transform: translate(3px, 4px) rotate(1deg);
  opacity: 0.9;
}
.qc-tear-cal__front {
  position: absolute;
  inset: 0;
  transform-origin: top left;
  transition: transform 0.42s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.42s ease;
}
.qc-tear-cal__front.is-tearing {
  transform: translate(34px, 46px) rotate(18deg);
  opacity: 0;
}
.qc-tear-cal__sheet {
  height: 244px;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
  border-radius: 12px;
}
.qc-tear-cal__band,
.qc-tear-cal__top {
  width: 100%;
  padding: 10px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 800;
}
.qc-tear-cal__band {
  background: var(--qc-danger);
  color: var(--qc-white);
}
.qc-tear-cal__top {
  background: var(--qc-paper-deep);
  color: var(--qc-ink-soft);
}
.qc-tear-cal__perf {
  width: 100%;
  border-top: 2px dashed rgba(60, 50, 44, 0.24);
}
.qc-tear-cal__day {
  margin-top: 12px;
  font-size: 62px;
  font-weight: 900;
  line-height: 1;
  color: var(--qc-ink);
  font-variant-numeric: tabular-nums;
}
.qc-tear-cal__quote {
  margin: 10px 14px 0;
  font-size: 11px;
  font-weight: 700;
  color: var(--qc-ink-soft);
  text-align: center;
  line-height: 1.45;
  min-height: 32px;
}
.qc-tear-cal__almanac {
  margin-top: auto;
  width: 100%;
  padding: 9px 12px;
  border-top: 1.5px dashed var(--qc-line-soft);
  display: flex;
  justify-content: space-between;
  gap: 6px;
  font-size: 11px;
  font-weight: 800;
}
.almanac-good {
  color: var(--qc-success);
}
.almanac-bad {
  color: var(--qc-danger);
}
.qc-tear-cal__actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.qc-tear-btn {
  border: 2px solid var(--qc-ink);
  border-radius: 10px;
  padding: 5px 12px;
  background: var(--qc-paper);
  color: var(--qc-ink);
  font-family: inherit;
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
}
.qc-tear-btn.is-primary {
  background: var(--qc-primary);
  color: var(--qc-white);
}
.qc-tear-btn:hover:not(:disabled) {
  transform: translateY(-1px);
}
</style>

<template>
  <div class="qc-jcal">
    <!-- Left: Spiral Desk Calendar -->
    <div class="qc-jcal__left">
      <!-- Hand-drawn wire binder rings at top -->
      <div class="qc-jcal__rings" aria-hidden="true">
        <svg v-for="n in 5" :key="n" class="qc-icon-svg qc-jcal__ring" width="28" height="40" viewBox="0 0 28 40" fill="none">
          <circle cx="14" cy="31" r="4.5" fill="var(--qc-paper-warm)" stroke="var(--qc-ink)" stroke-width="2.6" filter="url(#qc-stroke)" />
          <path
            d="M10 30 C7 18, 9 5, 14 5 C19 5, 21 17, 17 28"
            stroke="var(--qc-ink)"
            stroke-width="3.1"
            stroke-linecap="round"
            fill="none"
            filter="url(#qc-stroke)"
          />
        </svg>
      </div>

      <QcSurface fill="var(--qc-paper)" :stroke-width="3.2" :radius="18" :seed="`jcal-l-${uid}`" shadow>
        <div class="qc-jcal__sheet">
          <!-- Month Header -->
          <div class="qc-jcal__header">
            <div class="qc-jcal__nav">
              <button type="button" class="qc-jcal__nav-btn qc-interactive" aria-label="上个月" @click="stepMonth(-1)">
                <QcSurface inline fill="var(--qc-paper-warm)" :stroke-width="2.6" :radius="10" :seed="`jcal-p-${uid}`">
                  <span class="qc-jcal__nav-inner">
                    <QcIcon name="chevron-left" :size="15" />
                  </span>
                </QcSurface>
              </button>

              <div class="qc-jcal__ym">
                <span class="qc-jcal__month">{{ viewMonth + 1 }}月</span>
                <span class="qc-jcal__year">{{ viewYear }}年</span>
              </div>

              <button type="button" class="qc-jcal__nav-btn qc-interactive" aria-label="下个月" @click="stepMonth(1)">
                <QcSurface inline fill="var(--qc-paper-warm)" :stroke-width="2.6" :radius="10" :seed="`jcal-n-${uid}`">
                  <span class="qc-jcal__nav-inner">
                    <QcIcon name="chevron-right" :size="15" />
                  </span>
                </QcSurface>
              </button>
            </div>

            <div class="qc-jcal__header-right">
              <span class="qc-jcal__stat">本月 {{ monthTodoCount }} 条手账</span>
              <QcButton size="small" type="primary" @click="goToday">回到今天</QcButton>
            </div>
          </div>

          <!-- Wobbly dashed divider -->
          <svg class="qc-jcal__wave" viewBox="0 0 400 12" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M4 6 Q 50 2, 100 6 T 200 6 T 300 6 T 396 6"
              fill="none"
              stroke="var(--qc-ink)"
              stroke-width="2.3"
              stroke-dasharray="7 5"
              opacity="0.28"
              stroke-linecap="round"
              filter="url(#qc-stroke)"
            />
          </svg>

          <!-- Weekday Header -->
          <div class="qc-jcal__weekdays">
            <span v-for="(w, i) in WEEKDAYS" :key="w" :class="{ 'is-weekend': i >= 5 }">{{ w }}</span>
          </div>

          <!-- Calendar Grid -->
          <div class="qc-jcal__grid" role="grid" aria-label="手账日历">
            <button
              v-for="cell in cells"
              :key="cell.key"
              type="button"
              class="qc-jcal__cell"
              :class="{ 'is-other': cell.other }"
              :aria-pressed="cell.key === selectedKey"
              @click="selectCell(cell)"
            >
              <!-- Centered today watercolor dot + centered crimson crayon loop -->
              <svg
                v-if="cell.key === todayKey || cell.key === selectedKey"
                class="qc-jcal__ring-svg qc-icon-svg"
                viewBox="0 0 80 80"
                preserveAspectRatio="xMidYMid meet"
                aria-hidden="true"
              >
                <circle
                  v-if="cell.key === todayKey"
                  cx="40"
                  cy="40"
                  r="21"
                  fill="var(--qc-warning-light)"
                  filter="url(#qc-wash)"
                />
                <path
                  v-if="cell.key === selectedKey"
                  d="M 24 19 C 41 11, 64 18, 65 40 C 66 61, 45 68, 25 63 C 12 59, 12 38, 19 23 C 24 15, 38 13, 49 16"
                  fill="none"
                  stroke="var(--qc-danger)"
                  stroke-width="3.6"
                  stroke-linecap="round"
                  filter="url(#qc-stroke)"
                />
              </svg>

              <!-- Centered date number -->
              <span
                class="qc-jcal__day-num"
                :style="{ color: cell.weekend && !cell.other ? 'var(--qc-danger)' : 'var(--qc-ink)' }"
              >
                {{ cell.d }}
              </span>

              <!-- Tilted mini hand-drawn SVG stamp at top-right -->
              <span v-if="stampsByDate[cell.key]" class="qc-jcal__cell-stamp">
                <svg class="qc-icon-svg" width="18" height="18" viewBox="0 0 28 28" fill="none" aria-hidden="true" v-html="getStampSvg(stampsByDate[cell.key])" />
              </span>

              <!-- Colored crayon todo dots at bottom-center -->
              <span v-if="(todosByDate[cell.key] || []).length > 0" class="qc-jcal__cell-dots">
                <span
                  v-for="t in (todosByDate[cell.key] || []).slice(0, 3)"
                  :key="t.id"
                  class="qc-jcal__dot"
                  :style="{ background: dotColor(t.color), opacity: t.done ? 0.42 : 1 }"
                />
              </span>
            </button>
          </div>

          <!-- Legend -->
          <div class="qc-jcal__legend">
            <div class="qc-jcal__legend-items">
              <span class="qc-jcal__legend-item">
                <span class="qc-jcal__leg-dot" style="background: var(--qc-warning-light); border: 2px solid var(--qc-ink);" />
                今天
              </span>
              <span class="qc-jcal__legend-item">
                <span class="qc-jcal__leg-dot" style="border: 2.4px solid var(--qc-danger);" />
                蜡笔圈选
              </span>
              <span class="qc-jcal__legend-item">
                <span class="qc-jcal__leg-dot" style="background: var(--qc-primary);" />
                有日程
              </span>
            </div>
            <span>点击任意日期即可记事或盖章</span>
          </div>
        </div>
      </QcSurface>
    </div>

    <!-- Right: Daily Hand-Drawn Memo Card -->
    <div class="qc-jcal__right">
      <QcSurface fill="var(--qc-paper-warm)" :stroke-width="3" :radius="18" :seed="`jcal-r-${uid}`" shadow>
        <div class="qc-jcal__panel">
          <!-- Selected Date Header + Blush + Stamp Preview -->
          <div class="qc-jcal__panel-head">
            <div>
              <div class="qc-jcal__panel-date-row">
                <span class="qc-jcal__panel-date">{{ selectedInfo.m }}月{{ selectedInfo.d }}日</span>
                <span v-if="selectedKey === todayKey" class="qc-jcal__today-badge">今天</span>
              </div>
              <div class="qc-jcal__panel-week">{{ selectedInfo.y }}年 · {{ selectedInfo.weekday }}</div>
            </div>

            <div class="qc-jcal__panel-head-right">
              <QcIcon name="blush" :size="20" color="var(--qc-blush)" />
              <QcSurface inline fill="var(--qc-paper)" :stroke-width="2.5" :radius="11" :seed="`jcal-sp-${uid}`">
                <span class="qc-jcal__stamp-box">
                  <svg
                    v-if="currentStamp"
                    class="qc-icon-svg"
                    width="26"
                    height="26"
                    viewBox="0 0 28 28"
                    fill="none"
                    aria-hidden="true"
                    v-html="getStampSvg(currentStamp)"
                  />
                  <span v-else class="qc-jcal__stamp-empty">空</span>
                </span>
              </QcSurface>
            </div>
          </div>

          <!-- 6 Hand-Drawn SVG Stamps Picker -->
          <div class="qc-jcal__section">
            <div class="qc-jcal__sec-head">
              <span>手绘印章（点击盖到日历上）</span>
              <button v-if="currentStamp" type="button" class="qc-jcal__link-btn" @click="clearStamp">擦掉</button>
            </div>
            <div class="qc-jcal__stamps">
              <button
                v-for="s in STAMPS"
                :key="s.id"
                type="button"
                class="qc-jcal__stamp-btn"
                :class="{ 'is-active': currentStamp === s.id }"
                :title="s.label"
                @click="toggleStamp(s.id)"
              >
                <svg class="qc-icon-svg" width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true" v-html="s.svg" />
              </button>
            </div>
          </div>

          <!-- Daily Todo List -->
          <div class="qc-jcal__section">
            <div class="qc-jcal__sec-head">
              <span>日程小便签</span>
              <span class="qc-jcal__count">{{ currentTodos.length }} 项</span>
            </div>

            <QcScrollbar v-if="currentTodos.length > 0" max-height="184px">
              <div class="qc-jcal__todos">
                <QcSurface
                  v-for="item in currentTodos"
                  :key="item.id"
                  fill="var(--qc-paper)"
                  :stroke-width="2.6"
                  :radius="11"
                  :seed="`jtodo-${item.id}`"
                >
                  <div class="qc-jcal__todo-row">
                    <QcCheckbox v-model="item.done" />
                    <span class="qc-jcal__todo-dot" :style="{ background: dotColor(item.color) }" />
                    <span class="qc-jcal__todo-text" :class="{ 'is-done': item.done }">{{ item.text }}</span>
                    <button type="button" class="qc-jcal__todo-del" title="删除" @click="removeTodo(item.id)">
                      <QcIcon name="close" :size="12" />
                    </button>
                  </div>
                </QcSurface>
              </div>
            </QcScrollbar>

            <div v-else class="qc-jcal__empty">
              这天太卜司风平浪静，记一笔摸鱼计划或盖个章吧
            </div>
          </div>

          <!-- Add Todo Form -->
          <form class="qc-jcal__form" @submit.prevent="addTodo">
            <QcInput v-model="newTodoText" placeholder="记一条今日摸鱼或牌局计划..." :maxlength="36" :show-blush="false" />
            <div class="qc-jcal__form-foot">
              <div class="qc-jcal__colors" role="radiogroup" aria-label="便签颜色">
                <button
                  v-for="c in COLOR_OPTS"
                  :key="c.id"
                  type="button"
                  class="qc-jcal__color-btn"
                  :title="c.label"
                  @click="activeColor = c.id"
                >
                  <svg class="qc-icon-svg" width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                    <circle
                      v-if="activeColor === c.id"
                      cx="14"
                      cy="14"
                      r="12"
                      fill="none"
                      stroke="var(--qc-ink)"
                      stroke-width="2"
                      stroke-dasharray="4 3"
                      filter="url(#qc-stroke)"
                    />
                    <circle
                      cx="14"
                      cy="14"
                      r="8.5"
                      :fill="c.css"
                      stroke="var(--qc-ink)"
                      stroke-width="2.2"
                      filter="url(#qc-stroke)"
                    />
                  </svg>
                </button>
              </div>
              <QcButton size="small" type="danger" native-type="submit">贴上便签</QcButton>
            </div>
          </form>
        </div>
      </QcSurface>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcIcon from '../../core/QcIcon.vue'
import QcButton from '../basic/QcButton.vue'
import QcScrollbar from '../basic/QcScrollbar.vue'
import QcInput from '../form/QcInput.vue'
import QcCheckbox from '../form/QcCheckbox.vue'

export interface QcJournalTodo {
  id: number
  text: string
  color: 'primary' | 'danger' | 'warning'
  done: boolean
}

const WEEKDAYS = ['一', '二', '三', '四', '五', '六', '日']
const WEEKDAYS_CN = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']

const COLOR_OPTS: { id: QcJournalTodo['color']; label: string; css: string }[] = [
  { id: 'primary', label: '主色', css: 'var(--qc-primary)' },
  { id: 'danger', label: '绯红', css: 'var(--qc-danger)' },
  { id: 'warning', label: '鹅黄', css: 'var(--qc-warning)' }
]

const STAMPS = [
  {
    id: 'tile',
    label: '小麻将牌',
    svg: `
      <rect x="6" y="4" width="16" height="20" rx="3.5" fill="var(--qc-paper)" stroke="var(--qc-ink)" stroke-width="2.3" filter="url(#qc-stroke)" />
      <path d="M10.5 11.5 L17.5 11.5 M14 9 L14 19 M11 16.5 L17 16.5" stroke="var(--qc-primary)" stroke-width="2.2" stroke-linecap="round" filter="url(#qc-stroke)" />
    `
  },
  {
    id: 'star',
    label: '重要星星',
    svg: `
      <path d="M14 4 L17 10.5 L24 11.2 L18.8 16 L20.2 23 L14 19.4 L7.8 23 L9.2 16 L4 11.2 L11 10.5 Z"
        fill="var(--qc-warning)" stroke="var(--qc-ink)" stroke-width="2.2" stroke-linejoin="round" filter="url(#qc-stroke)" />
    `
  },
  {
    id: 'cup',
    label: '喝茶休息',
    svg: `
      <path d="M7 13 L20 13 L18.6 22.5 C18.3 23.8, 8.7 23.8, 8.4 22.5 Z" fill="var(--qc-primary-light)" stroke="var(--qc-ink)" stroke-width="2.2" stroke-linejoin="round" filter="url(#qc-stroke)" />
      <path d="M19.5 15 C23.2 15, 23.2 20, 19.2 20" fill="none" stroke="var(--qc-ink)" stroke-width="2.2" stroke-linecap="round" filter="url(#qc-stroke)" />
      <path d="M11 9.5 Q10 7 11.5 5 M15.5 9.5 Q14.5 7 16 5" fill="none" stroke="var(--qc-ink-soft)" stroke-width="2" stroke-linecap="round" filter="url(#qc-stroke)" />
    `
  },
  {
    id: 'flower',
    label: '小红花',
    svg: `
      <circle cx="14" cy="7.5" r="3.6" fill="var(--qc-danger-light)" stroke="var(--qc-ink)" stroke-width="2" filter="url(#qc-stroke)" />
      <circle cx="20" cy="12" r="3.6" fill="var(--qc-danger-light)" stroke="var(--qc-ink)" stroke-width="2" filter="url(#qc-stroke)" />
      <circle cx="17.8" cy="19" r="3.6" fill="var(--qc-danger-light)" stroke="var(--qc-ink)" stroke-width="2" filter="url(#qc-stroke)" />
      <circle cx="10.2" cy="19" r="3.6" fill="var(--qc-danger-light)" stroke="var(--qc-ink)" stroke-width="2" filter="url(#qc-stroke)" />
      <circle cx="8" cy="12" r="3.6" fill="var(--qc-danger-light)" stroke="var(--qc-ink)" stroke-width="2" filter="url(#qc-stroke)" />
      <circle cx="14" cy="14" r="3.5" fill="var(--qc-warning)" stroke="var(--qc-ink)" stroke-width="2" filter="url(#qc-stroke)" />
    `
  },
  {
    id: 'heart',
    label: '纪念爱心',
    svg: `
      <path d="M14 23 C14 23, 5 17.5, 5 11.2 C5 7.8, 7.6 5.5, 10.4 5.5 C12.2 5.5, 13.4 6.6, 14 7.8 C14.6 6.6, 15.8 5.5, 17.6 5.5 C20.4 5.5, 23 7.8, 23 11.2 C23 17.5, 14 23, 14 23 Z"
        fill="var(--qc-danger)" stroke="var(--qc-ink)" stroke-width="2.2" stroke-linejoin="round" filter="url(#qc-stroke)" />
    `
  },
  {
    id: 'moon',
    label: '放空弯月',
    svg: `
      <path d="M18.8 6.5 C13.5 6.8, 9.8 11, 10.5 16.2 C11.1 20.4, 15 23, 19.5 22.3 C14.2 24.5, 7.5 21.8, 6.2 16 C4.8 9.8, 9.8 4.5, 16.2 5.2 C17.2 5.3, 18.1 5.8, 18.8 6.5 Z"
        fill="var(--qc-warning-light)" stroke="var(--qc-ink)" stroke-width="2.2" stroke-linejoin="round" filter="url(#qc-stroke)" />
    `
  }
]

const uid = useId()
const now = new Date()
const todayY = now.getFullYear()
const todayM = now.getMonth()
const todayD = now.getDate()

function fmt(y: number, m: number, d: number) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}
function offsetKey(delta: number) {
  const dt = new Date(todayY, todayM, todayD + delta)
  return fmt(dt.getFullYear(), dt.getMonth(), dt.getDate())
}

const todayKey = fmt(todayY, todayM, todayD)
const viewYear = ref(todayY)
const viewMonth = ref(todayM)
const selectedKey = ref(todayKey)
const newTodoText = ref('')
const activeColor = ref<QcJournalTodo['color']>('primary')
let nextId = 100

const todosByDate = reactive<Record<string, QcJournalTodo[]>>({
  [todayKey]: [
    { id: 1, text: '借口整理典籍，偷偷摸两把帝垣琼玉', color: 'primary', done: true },
    { id: 2, text: '去长乐天牌馆约三缺一，目标暗杠！', color: 'danger', done: false }
  ],
  [offsetKey(2)]: [{ id: 3, text: '绕开符玄大人，去茶水间泡杯仙舟清茶', color: 'warning', done: false }],
  [offsetKey(5)]: [{ id: 4, text: '休沐日睡到日上三竿，再打通宵琼玉牌', color: 'primary', done: false }],
  [offsetKey(-2)]: [{ id: 5, text: '把太卜司玉兆归档，卡点下班绝不加班', color: 'warning', done: true }]
})

const stampsByDate = reactive<Record<string, string>>({
  [todayKey]: 'tile',
  [offsetKey(2)]: 'star',
  [offsetKey(5)]: 'cup',
  [offsetKey(-2)]: 'flower'
})

function getStampSvg(id: string) {
  return STAMPS.find((s) => s.id === id)?.svg || ''
}

function dotColor(color: QcJournalTodo['color']) {
  if (color === 'danger') return 'var(--qc-danger)'
  if (color === 'warning') return 'var(--qc-warning)'
  return 'var(--qc-primary)'
}

interface JCell {
  y: number
  m: number
  d: number
  other: boolean
  weekend: boolean
  key: string
}

const cells = computed<JCell[]>(() => {
  const y = viewYear.value
  const m = viewMonth.value
  const firstDay = new Date(y, m, 1)
  const startOffset = (firstDay.getDay() + 6) % 7
  const daysInMonth = new Date(y, m + 1, 0).getDate()
  const prevDays = new Date(y, m, 0).getDate()
  const total = startOffset + daysInMonth > 35 ? 42 : 35
  const out: JCell[] = []
  for (let i = 0; i < total; i++) {
    let cy = y
    let cm = m
    let cd = 1
    let other = false
    if (i < startOffset) {
      other = true
      cm = m - 1
      if (cm < 0) {
        cm = 11
        cy--
      }
      cd = prevDays - startOffset + 1 + i
    } else if (i >= startOffset + daysInMonth) {
      other = true
      cm = m + 1
      if (cm > 11) {
        cm = 0
        cy++
      }
      cd = i - (startOffset + daysInMonth) + 1
    } else {
      cd = i - startOffset + 1
    }
    const col = i % 7
    out.push({ y: cy, m: cm, d: cd, other, weekend: col >= 5, key: fmt(cy, cm, cd) })
  }
  return out
})

const monthTodoCount = computed(() => {
  const daysInMonth = new Date(viewYear.value, viewMonth.value + 1, 0).getDate()
  let count = 0
  for (let d = 1; d <= daysInMonth; d++) {
    const list = todosByDate[fmt(viewYear.value, viewMonth.value, d)]
    if (list) count += list.length
  }
  return count
})

const selectedInfo = computed(() => {
  const [y, m, d] = selectedKey.value.split('-').map(Number)
  const dt = new Date(y, m - 1, d)
  return { y, m, d, weekday: WEEKDAYS_CN[dt.getDay()] }
})

const currentStamp = computed(() => stampsByDate[selectedKey.value] || '')
const currentTodos = computed(() => todosByDate[selectedKey.value] || [])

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
  selectedKey.value = todayKey
}

function selectCell(cell: JCell) {
  selectedKey.value = cell.key
  if (cell.other) {
    viewYear.value = cell.y
    viewMonth.value = cell.m
  }
}

function toggleStamp(stampId: string) {
  if (stampsByDate[selectedKey.value] === stampId) {
    delete stampsByDate[selectedKey.value]
  } else {
    stampsByDate[selectedKey.value] = stampId
  }
}

function clearStamp() {
  delete stampsByDate[selectedKey.value]
}

function addTodo() {
  const text = newTodoText.value.trim()
  if (!text) return
  if (!todosByDate[selectedKey.value]) todosByDate[selectedKey.value] = []
  todosByDate[selectedKey.value].push({
    id: nextId++,
    text,
    color: activeColor.value,
    done: false
  })
  newTodoText.value = ''
}

function removeTodo(id: number) {
  const list = todosByDate[selectedKey.value]
  if (!list) return
  todosByDate[selectedKey.value] = list.filter((t) => t.id !== id)
}
</script>

<style scoped>
.qc-jcal {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  align-items: start;
  width: 100%;
}
@media (min-width: 960px) {
  .qc-jcal {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  }
}
.qc-jcal__left {
  position: relative;
  padding-top: 14px;
  min-width: 0;
}
.qc-jcal__rings {
  position: absolute;
  top: -4px;
  left: 24px;
  right: 24px;
  display: flex;
  justify-content: space-around;
  pointer-events: none;
  z-index: 6;
}
.qc-jcal__sheet {
  padding: 28px 16px 14px;
}
.qc-jcal__header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 8px;
}
.qc-jcal__nav {
  display: flex;
  align-items: center;
  gap: 8px;
}
.qc-jcal__nav-btn {
  padding: 0;
  border: none;
  background: transparent;
}
.qc-jcal__nav-inner {
  width: 30px;
  height: 30px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.qc-jcal__ym {
  display: flex;
  align-items: baseline;
  gap: 6px;
  padding: 0 4px;
}
.qc-jcal__month {
  font-size: 26px;
  font-weight: 900;
  color: var(--qc-primary);
  line-height: 1;
}
.qc-jcal__year {
  font-size: 13px;
  font-weight: 800;
  color: var(--qc-ink-soft);
}
.qc-jcal__header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}
.qc-jcal__stat {
  font-size: 12px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 99px;
  background: var(--qc-paper-warm);
  color: var(--qc-ink-soft);
}
.qc-jcal__wave {
  width: 100%;
  height: 12px;
  margin-bottom: 6px;
}
.qc-jcal__weekdays {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  text-align: center;
  font-size: 12px;
  font-weight: 800;
  color: var(--qc-ink-soft);
  padding-bottom: 6px;
}
.qc-jcal__weekdays .is-weekend {
  color: var(--qc-danger);
}
.qc-jcal__grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 4px;
}
.qc-jcal__cell {
  position: relative;
  height: 60px;
  border: none;
  border-radius: 12px;
  padding: 0;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-family: inherit;
  transition: transform 0.14s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.14s ease;
}
.qc-jcal__cell:hover {
  transform: translateY(-2px) rotate(-0.6deg);
  background: rgba(114, 154, 149, 0.1);
}
.qc-jcal__cell.is-other {
  opacity: 0.35;
}
.qc-jcal__ring-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.qc-jcal__day-num {
  position: relative;
  z-index: 2;
  font-size: 14px;
  font-weight: 800;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.qc-jcal__cell-stamp {
  position: absolute;
  top: 2px;
  right: 2px;
  z-index: 3;
  transform: rotate(8deg);
  pointer-events: none;
}
.qc-jcal__cell-dots {
  position: absolute;
  bottom: 4px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 3px;
  z-index: 3;
  pointer-events: none;
}
.qc-jcal__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}
.qc-jcal__legend {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1.5px dashed var(--qc-line-soft);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  color: var(--qc-ink-soft);
}
.qc-jcal__legend-items {
  display: flex;
  align-items: center;
  gap: 12px;
}
.qc-jcal__legend-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.qc-jcal__leg-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
}

.qc-jcal__right {
  padding-top: 14px;
  min-width: 0;
}
.qc-jcal__panel {
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.qc-jcal__panel-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 12px;
  border-bottom: 2px dashed var(--qc-line-soft);
}
.qc-jcal__panel-date-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.qc-jcal__panel-date {
  font-size: 18px;
  font-weight: 900;
  color: var(--qc-ink);
}
.qc-jcal__today-badge {
  font-size: 11px;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 99px;
  background: var(--qc-warning-light);
  color: var(--qc-ink);
}
.qc-jcal__panel-week {
  margin-top: 2px;
  font-size: 12px;
  font-weight: 700;
  color: var(--qc-ink-soft);
}
.qc-jcal__panel-head-right {
  display: flex;
  align-items: center;
  gap: 6px;
}
.qc-jcal__stamp-box {
  width: 38px;
  height: 38px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.qc-jcal__stamp-empty {
  font-size: 12px;
  font-weight: 800;
  color: var(--qc-ink-muted);
}
.qc-jcal__sec-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 800;
  color: var(--qc-ink-soft);
  margin-bottom: 8px;
}
.qc-jcal__link-btn {
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  color: var(--qc-ink-soft);
  text-decoration: underline;
  cursor: pointer;
}
.qc-jcal__stamps {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.qc-jcal__stamp-btn {
  width: 38px;
  height: 38px;
  border: 2px dashed transparent;
  border-radius: 10px;
  background: transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.14s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.14s ease;
}
.qc-jcal__stamp-btn:hover {
  transform: scale(1.1) rotate(-4deg);
  background: rgba(60, 50, 44, 0.05);
}
.qc-jcal__stamp-btn.is-active {
  background: var(--qc-warning-light);
  border-color: var(--qc-ink);
  transform: scale(1.06) rotate(-2deg);
}
.qc-jcal__todos {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 6px 6px 8px;
}
.qc-jcal__todo-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
}
.qc-jcal__todo-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.qc-jcal__todo-text {
  flex: 1;
  min-width: 0;
  font-size: 12px;
  font-weight: 700;
  color: var(--qc-ink);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.qc-jcal__todo-text.is-done {
  text-decoration: line-through;
  text-decoration-thickness: 2px;
  opacity: 0.55;
}
.qc-jcal__todo-del {
  border: none;
  background: transparent;
  padding: 2px;
  color: var(--qc-ink-soft);
  cursor: pointer;
}
.qc-jcal__todo-del:hover {
  color: var(--qc-danger);
}
.qc-jcal__empty {
  padding: 18px 12px;
  text-align: center;
  font-size: 12px;
  font-weight: 700;
  color: var(--qc-ink-muted);
  border: 2px dashed var(--qc-line-soft);
  border-radius: 12px;
}
.qc-jcal__form {
  padding-top: 12px;
  border-top: 2px dashed var(--qc-line-soft);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.qc-jcal__form-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.qc-jcal__colors {
  display: flex;
  align-items: center;
  gap: 4px;
}
.qc-jcal__color-btn {
  width: 26px;
  height: 26px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
}
</style>

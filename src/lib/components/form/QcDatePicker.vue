<template>
  <div ref="rootEl" class="qc-dp" :class="{ 'is-disabled': disabled }">
    <!-- Trigger input (hidden when inlinePanel is true and user wants panel only, otherwise always visible) -->
    <button
      type="button"
      class="qc-dp__trigger"
      :disabled="disabled"
      @click="toggleOpen"
    >
      <QcSurface
        :fill="isOpen ? 'var(--qc-primary-light)' : 'var(--qc-paper)'"
        :stroke-width="2.8"
        :radius="11"
        :seed="`dp-in-${uid}`"
        :focus-ring="isOpen"
      >
        <div class="qc-dp__input-inner">
          <QcIcon name="calendar" :size="15" color="var(--qc-ink-soft)" />
          <template v-if="type === 'daterange'">
            <span class="qc-dp__val" :class="{ 'is-placeholder': !rangeStart }">
              {{ rangeStart || startPlaceholder }}
            </span>
            <span class="qc-dp__sep">至</span>
            <span class="qc-dp__val" :class="{ 'is-placeholder': !rangeEnd }">
              {{ rangeEnd || endPlaceholder }}
            </span>
          </template>
          <template v-else>
            <span class="qc-dp__val" :class="{ 'is-placeholder': !singleValue }">
              {{ singleValue || placeholder }}
            </span>
          </template>
          <span
            v-if="clearable && hasValue && !disabled"
            class="qc-dp__clear"
            role="button"
            aria-label="清空"
            @click.stop="clearValue"
          >
            <QcIcon name="close" :size="12" />
          </span>
        </div>
      </QcSurface>
    </button>

    <!-- Picker Popover (teleported to body) or Inline Panel -->
    <Teleport to="body" :disabled="inlinePanel">
      <div
        v-if="inlinePanel || isOpen"
        ref="floatingEl"
        class="qc-dp__panel-wrap"
        :class="{ 'is-inline-panel': inlinePanel, 'is-range': type === 'daterange' }"
        :style="inlinePanel ? undefined : floatingStyle"
      >
      <QcSurface
        fill="var(--qc-paper)"
        :stroke-width="2.9"
        :radius="14"
        :seed="`dp-p-${uid}`"
        :shadow="!inlinePanel"
      >
        <!-- Single Date Panel (with Year / Month / Date views) -->
        <div v-if="type === 'date'" class="qc-dp__single">
          <div class="qc-dp__header">
            <div class="qc-dp__nav-group">
              <button type="button" class="qc-dp__nav-btn" title="上一年" @click="stepYear(-1)">
                <QcIcon name="d-arrow-left" :size="14" />
              </button>
              <button v-if="viewMode === 'date'" type="button" class="qc-dp__nav-btn" title="上个月" @click="stepMonth(-1)">
                <QcIcon name="chevron-left" :size="14" />
              </button>
            </div>

            <div class="qc-dp__title-group">
              <button type="button" class="qc-dp__title-btn" @click="viewMode = 'year'">
                {{ viewMode === 'year' ? `${decadeStart} 年 - ${decadeStart + 9} 年` : `${viewYear} 年` }}
              </button>
              <button v-if="viewMode === 'date'" type="button" class="qc-dp__title-btn" @click="viewMode = 'month'">
                {{ viewMonth + 1 }} 月
              </button>
            </div>

            <div class="qc-dp__nav-group">
              <button v-if="viewMode === 'date'" type="button" class="qc-dp__nav-btn" title="下个月" @click="stepMonth(1)">
                <QcIcon name="chevron-right" :size="14" />
              </button>
              <button type="button" class="qc-dp__nav-btn" title="下一年" @click="stepYear(1)">
                <QcIcon name="d-arrow-right" :size="14" />
              </button>
            </div>
          </div>

          <!-- Year View -->
          <div v-if="viewMode === 'year'" class="qc-dp__ym-grid">
            <button
              v-for="y in decadeYears"
              :key="y"
              type="button"
              class="qc-dp__ym-cell"
              :class="{ 'is-current': y === todayY, 'is-active': y === viewYear }"
              @click="selectYear(y)"
            >
              {{ y }}
            </button>
          </div>

          <!-- Month View -->
          <div v-else-if="viewMode === 'month'" class="qc-dp__ym-grid">
            <button
              v-for="(label, idx) in MONTH_LABELS"
              :key="label"
              type="button"
              class="qc-dp__ym-cell"
              :class="{ 'is-current': viewYear === todayY && idx === todayM, 'is-active': idx === viewMonth }"
              @click="selectMonth(idx)"
            >
              {{ label }}
            </button>
          </div>

          <!-- Date View -->
          <template v-else>
            <div class="qc-dp__weekdays">
              <span v-for="(w, i) in WEEKDAYS" :key="w" :class="{ 'is-weekend': i >= 5 }">{{ w }}</span>
            </div>
            <div class="qc-dp__days">
              <button
                v-for="cell in singleMatrix"
                :key="cell.key"
                type="button"
                class="qc-dp__day"
                :class="{
                  'is-other': cell.other,
                  'is-today': cell.key === todayKey,
                  'is-selected': cell.key === singleValue
                }"
                @click="pickSingle(cell)"
              >
                <svg
                  v-if="cell.key === singleValue"
                  class="qc-dp__circle qc-icon-svg"
                  viewBox="0 0 36 36"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="18" cy="18" r="14" fill="var(--qc-primary)" filter="url(#qc-wash)" />
                  <path
                    d="M 10 8 C 18 3, 31 7, 32 18 C 33 28, 22 33, 12 30 C 4 27, 4 15, 9 9"
                    fill="none"
                    stroke="var(--qc-ink)"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    filter="url(#qc-stroke)"
                  />
                </svg>
                <span class="qc-dp__num">{{ cell.d }}</span>
              </button>
            </div>
          </template>

          <div class="qc-dp__footer">
            <span class="qc-dp__hint">点年月可切换视图</span>
            <button type="button" class="qc-dp__today-btn" @click="pickToday">今天</button>
          </div>
        </div>

        <!-- Dual-Month Date Range Panel + Shortcuts -->
        <div v-else class="qc-dp__range-layout">
          <div v-if="shortcuts" class="qc-dp__shortcuts">
            <button type="button" class="qc-dp__shortcut-btn" @click="applyShortcut('week')">最近一周</button>
            <button type="button" class="qc-dp__shortcut-btn" @click="applyShortcut('month')">最近一月</button>
            <button type="button" class="qc-dp__shortcut-btn" @click="applyShortcut('quarter')">最近三月</button>
            <button type="button" class="qc-dp__shortcut-btn" @click="applyShortcut('thisMonth')">本月整月</button>
          </div>

          <div class="qc-dp__dual">
            <!-- Left Month -->
            <div class="qc-dp__month-pane">
              <div class="qc-dp__header">
                <div class="qc-dp__nav-group">
                  <button type="button" class="qc-dp__nav-btn" @click="stepRangeYear(-1)">
                    <QcIcon name="d-arrow-left" :size="13" />
                  </button>
                  <button type="button" class="qc-dp__nav-btn" @click="stepRangeMonth(-1)">
                    <QcIcon name="chevron-left" :size="13" />
                  </button>
                </div>
                <span class="qc-dp__pane-title">{{ viewYear }} 年 {{ viewMonth + 1 }} 月</span>
                <span class="qc-dp__nav-spacer" />
              </div>
              <div class="qc-dp__weekdays">
                <span v-for="(w, i) in WEEKDAYS" :key="w" :class="{ 'is-weekend': i >= 5 }">{{ w }}</span>
              </div>
              <div class="qc-dp__days">
                <button
                  v-for="cell in singleMatrix"
                  :key="cell.key"
                  type="button"
                  class="qc-dp__day"
                  :class="rangeCellClass(cell)"
                  @mouseenter="onRangeHover(cell)"
                  @click="pickRange(cell)"
                >
                  <span class="qc-dp__band" />
                  <svg
                    v-if="!cell.other && isRangeEdge(cell.key)"
                    class="qc-dp__circle qc-icon-svg"
                    viewBox="0 0 36 36"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="18" cy="18" r="14" fill="var(--qc-primary)" filter="url(#qc-wash)" />
                    <path
                      d="M 10 8 C 18 3, 31 7, 32 18 C 33 28, 22 33, 12 30 C 4 27, 4 15, 9 9"
                      fill="none"
                      stroke="var(--qc-ink)"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      filter="url(#qc-stroke)"
                    />
                  </svg>
                  <span class="qc-dp__num">{{ cell.d }}</span>
                </button>
              </div>
            </div>

            <!-- Right Month -->
            <div class="qc-dp__month-pane">
              <div class="qc-dp__header">
                <span class="qc-dp__nav-spacer" />
                <span class="qc-dp__pane-title">{{ rightYM.y }} 年 {{ rightYM.m + 1 }} 月</span>
                <div class="qc-dp__nav-group">
                  <button type="button" class="qc-dp__nav-btn" @click="stepRangeMonth(1)">
                    <QcIcon name="chevron-right" :size="13" />
                  </button>
                  <button type="button" class="qc-dp__nav-btn" @click="stepRangeYear(1)">
                    <QcIcon name="d-arrow-right" :size="13" />
                  </button>
                </div>
              </div>
              <div class="qc-dp__weekdays">
                <span v-for="(w, i) in WEEKDAYS" :key="w" :class="{ 'is-weekend': i >= 5 }">{{ w }}</span>
              </div>
              <div class="qc-dp__days">
                <button
                  v-for="cell in rightMatrix"
                  :key="cell.key"
                  type="button"
                  class="qc-dp__day"
                  :class="rangeCellClass(cell)"
                  @mouseenter="onRangeHover(cell)"
                  @click="pickRange(cell)"
                >
                  <span class="qc-dp__band" />
                  <svg
                    v-if="!cell.other && isRangeEdge(cell.key)"
                    class="qc-dp__circle qc-icon-svg"
                    viewBox="0 0 36 36"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="18" cy="18" r="14" fill="var(--qc-primary)" filter="url(#qc-wash)" />
                    <path
                      d="M 10 8 C 18 3, 31 7, 32 18 C 33 28, 22 33, 12 30 C 4 27, 4 15, 9 9"
                      fill="none"
                      stroke="var(--qc-ink)"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      filter="url(#qc-stroke)"
                    />
                  </svg>
                  <span class="qc-dp__num">{{ cell.d }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </QcSurface>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcIcon from '../../core/QcIcon.vue'
import { useFloating } from '../../core/useFloating'

export interface DateCellItem {
  y: number
  m: number
  d: number
  other: boolean
  key: string
}

const WEEKDAYS = ['一', '二', '三', '四', '五', '六', '日']
const MONTH_LABELS = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月']

const props = withDefaults(
  defineProps<{
    modelValue?: string | [string, string]
    type?: 'date' | 'daterange'
    placeholder?: string
    startPlaceholder?: string
    endPlaceholder?: string
    clearable?: boolean
    disabled?: boolean
    shortcuts?: boolean
    inlinePanel?: boolean
  }>(),
  {
    modelValue: '',
    type: 'date',
    placeholder: '请选择日期',
    startPlaceholder: '开始日期',
    endPlaceholder: '结束日期',
    clearable: true,
    disabled: false,
    shortcuts: true,
    inlinePanel: false
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string | [string, string]]
  change: [value: string | [string, string]]
}>()

const uid = useId()
const rootEl = ref<HTMLElement | null>(null)
const floatingEl = ref<HTMLElement | null>(null)
const isOpen = ref(false)
const viewMode = ref<'date' | 'month' | 'year'>('date')

const { floatingStyle } = useFloating(rootEl, floatingEl, isOpen, {
  placement: 'bottom-start',
  offset: 10
})

const now = new Date()
const todayY = now.getFullYear()
const todayM = now.getMonth()
const todayD = now.getDate()

function fmt(y: number, m: number, d: number) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}
function toTime(key: string) {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d).getTime()
}
function offsetKey(delta: number) {
  const dt = new Date(todayY, todayM, todayD + delta)
  return fmt(dt.getFullYear(), dt.getMonth(), dt.getDate())
}

const todayKey = fmt(todayY, todayM, todayD)
const viewYear = ref(todayY)
const viewMonth = ref(todayM)

const singleValue = computed(() => (typeof props.modelValue === 'string' ? props.modelValue : ''))
const rangeStart = computed(() => (Array.isArray(props.modelValue) ? props.modelValue[0] || '' : ''))
const rangeEnd = computed(() => (Array.isArray(props.modelValue) ? props.modelValue[1] || '' : ''))
const hasValue = computed(() =>
  props.type === 'daterange' ? Boolean(rangeStart.value || rangeEnd.value) : Boolean(singleValue.value)
)

const selectingRange = ref(false)
const tempStart = ref('')
const hoverKey = ref('')

const rightYM = computed(() => {
  let y = viewYear.value
  let m = viewMonth.value + 1
  if (m > 11) {
    m = 0
    y++
  }
  return { y, m }
})

const decadeStart = computed(() => Math.floor(viewYear.value / 10) * 10)
const decadeYears = computed(() => Array.from({ length: 10 }, (_, i) => decadeStart.value + i))

function buildMatrix(y: number, m: number): DateCellItem[] {
  const firstDay = new Date(y, m, 1)
  const startOffset = (firstDay.getDay() + 6) % 7
  const daysInMonth = new Date(y, m + 1, 0).getDate()
  const prevDays = new Date(y, m, 0).getDate()
  const out: DateCellItem[] = []
  for (let i = 0; i < 42; i++) {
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
    out.push({ y: cy, m: cm, d: cd, other, key: fmt(cy, cm, cd) })
  }
  return out
}

const singleMatrix = computed(() => buildMatrix(viewYear.value, viewMonth.value))
const rightMatrix = computed(() => buildMatrix(rightYM.value.y, rightYM.value.m))

const effectiveRange = computed(() => {
  let s = selectingRange.value ? tempStart.value : rangeStart.value
  let e = selectingRange.value ? hoverKey.value : rangeEnd.value
  if (s && e && toTime(s) > toTime(e)) {
    ;[s, e] = [e, s]
  }
  return { s, e }
})

function isRangeEdge(key: string) {
  const { s, e } = effectiveRange.value
  return Boolean((s && key === s) || (e && key === e))
}

function rangeCellClass(cell: DateCellItem) {
  if (cell.other) return { 'is-other': true }
  const { s, e } = effectiveRange.value
  const t = toTime(cell.key)
  const isStart = Boolean(s && cell.key === s)
  const isEnd = Boolean(e && cell.key === e)
  const inRange = Boolean(s && e && t > toTime(s) && t < toTime(e))
  return {
    'is-today': cell.key === todayKey,
    'is-range-start': isStart,
    'is-range-end': isEnd,
    'in-range': inRange
  }
}

function toggleOpen() {
  if (props.disabled || props.inlinePanel) return
  isOpen.value = !isOpen.value
}

function clearValue() {
  const next: string | [string, string] = props.type === 'daterange' ? ['', ''] : ''
  selectingRange.value = false
  tempStart.value = ''
  hoverKey.value = ''
  emit('update:modelValue', next)
  emit('change', next)
}

function stepYear(delta: number) {
  viewYear.value += viewMode.value === 'year' ? delta * 10 : delta
}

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

function stepRangeYear(delta: number) {
  viewYear.value += delta
}
function stepRangeMonth(delta: number) {
  stepMonth(delta)
}

function selectYear(y: number) {
  viewYear.value = y
  viewMode.value = 'month'
}

function selectMonth(m: number) {
  viewMonth.value = m
  viewMode.value = 'date'
}

function pickSingle(cell: DateCellItem) {
  if (cell.other) {
    viewYear.value = cell.y
    viewMonth.value = cell.m
  }
  emit('update:modelValue', cell.key)
  emit('change', cell.key)
  if (!props.inlinePanel) isOpen.value = false
}

function pickToday() {
  viewYear.value = todayY
  viewMonth.value = todayM
  viewMode.value = 'date'
  emit('update:modelValue', todayKey)
  emit('change', todayKey)
  if (!props.inlinePanel) isOpen.value = false
}

function onRangeHover(cell: DateCellItem) {
  if (!cell.other && selectingRange.value) {
    hoverKey.value = cell.key
  }
}

function pickRange(cell: DateCellItem) {
  if (cell.other) return
  if (!selectingRange.value) {
    selectingRange.value = true
    tempStart.value = cell.key
    hoverKey.value = cell.key
  } else {
    let s = tempStart.value
    let e = cell.key
    if (toTime(e) < toTime(s)) {
      ;[s, e] = [e, s]
    }
    selectingRange.value = false
    tempStart.value = ''
    hoverKey.value = ''
    const next: [string, string] = [s, e]
    emit('update:modelValue', next)
    emit('change', next)
    if (!props.inlinePanel) isOpen.value = false
  }
}

function applyShortcut(kind: 'week' | 'month' | 'quarter' | 'thisMonth') {
  let s = todayKey
  let e = todayKey
  if (kind === 'week') s = offsetKey(-6)
  else if (kind === 'month') s = offsetKey(-29)
  else if (kind === 'quarter') s = offsetKey(-89)
  else if (kind === 'thisMonth') {
    const lastD = new Date(todayY, todayM + 1, 0).getDate()
    s = fmt(todayY, todayM, 1)
    e = fmt(todayY, todayM, lastD)
  }
  selectingRange.value = false
  const [sy, sm] = s.split('-').map(Number)
  viewYear.value = sy
  viewMonth.value = sm - 1
  const next: [string, string] = [s, e]
  emit('update:modelValue', next)
  emit('change', next)
  if (!props.inlinePanel) isOpen.value = false
}

function onDocClick(e: MouseEvent) {
  const target = e.target as Node
  if (
    !props.inlinePanel &&
    rootEl.value &&
    !rootEl.value.contains(target) &&
    (!floatingEl.value || !floatingEl.value.contains(target))
  ) {
    isOpen.value = false
  }
}

onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))
</script>

<style scoped>
.qc-dp {
  position: relative;
  width: 100%;
}
.qc-dp__trigger {
  width: 100%;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  text-align: left;
}
.qc-dp__input-inner {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  min-height: 36px;
}
.qc-dp__val {
  flex: 1;
  min-width: 0;
  font-size: 13px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--qc-ink);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.qc-dp__val.is-placeholder {
  color: var(--qc-ink-muted);
  font-weight: 500;
}
.qc-dp__sep {
  font-size: 12px;
  color: var(--qc-ink-soft);
}
.qc-dp__clear {
  display: inline-flex;
  padding: 2px;
  color: var(--qc-ink-soft);
}
.qc-dp__clear:hover {
  color: var(--qc-danger);
}

.qc-dp__panel-wrap {
  position: absolute;
  top: calc(100% + 10px);
  left: 0;
  z-index: 80;
  width: min(310px, 92vw);
}
.qc-dp__panel-wrap.is-range {
  width: min(640px, 94vw);
}
.qc-dp__panel-wrap.is-inline-panel {
  position: relative;
  top: 0;
  margin-top: 10px;
  z-index: 1;
  width: 100%;
}

.qc-dp__single {
  padding: 12px 14px;
}
.qc-dp__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 8px;
  margin-bottom: 8px;
  border-bottom: 2px dashed var(--qc-line-soft);
}
.qc-dp__nav-group {
  display: inline-flex;
  align-items: center;
  gap: 2px;
}
.qc-dp__nav-spacer {
  width: 44px;
}
.qc-dp__nav-btn {
  width: 26px;
  height: 26px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 7px;
  background: transparent;
  color: var(--qc-ink);
  cursor: pointer;
}
.qc-dp__nav-btn:hover {
  background: var(--qc-primary-light);
}
.qc-dp__title-group {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.qc-dp__title-btn {
  border: none;
  background: transparent;
  padding: 3px 6px;
  border-radius: 7px;
  font-family: inherit;
  font-size: 13px;
  font-weight: 800;
  color: var(--qc-ink);
  cursor: pointer;
}
.qc-dp__title-btn:hover {
  background: var(--qc-primary-light);
}
.qc-dp__pane-title {
  font-size: 13px;
  font-weight: 800;
  color: var(--qc-ink);
}

.qc-dp__weekdays {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  text-align: center;
  font-size: 12px;
  font-weight: 800;
  color: var(--qc-ink-soft);
  padding-bottom: 4px;
}
.qc-dp__weekdays .is-weekend {
  color: var(--qc-danger);
}

.qc-dp__days {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  row-gap: 2px;
}
.qc-dp__day {
  position: relative;
  height: 36px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  padding: 0;
  background: transparent;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  color: var(--qc-ink);
  cursor: pointer;
}
.qc-dp__day.is-other {
  opacity: 0.35;
}
.qc-dp__day.is-today:not(.is-selected):not(.is-range-start):not(.is-range-end) {
  color: var(--qc-danger);
  font-weight: 800;
}
.qc-dp__day.is-selected,
.qc-dp__day.is-range-start,
.qc-dp__day.is-range-end {
  color: var(--qc-white);
}
.qc-dp__day:hover:not(.is-selected):not(.is-range-start):not(.is-range-end) .qc-dp__num {
  color: var(--qc-primary);
}
.qc-dp__band {
  position: absolute;
  top: 3px;
  bottom: 3px;
  left: 0;
  right: 0;
  background: var(--qc-primary-light);
  opacity: 0;
  pointer-events: none;
  z-index: 0;
}
.qc-dp__day.in-range .qc-dp__band {
  opacity: 0.9;
}
.qc-dp__day.is-range-start .qc-dp__band {
  opacity: 0.9;
  left: 50%;
}
.qc-dp__day.is-range-end .qc-dp__band {
  opacity: 0.9;
  right: 50%;
}
.qc-dp__day.is-range-start.is-range-end .qc-dp__band {
  opacity: 0;
}

.qc-dp__circle {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 34px;
  height: 34px;
  pointer-events: none;
  z-index: 1;
}
.qc-dp__num {
  position: relative;
  z-index: 2;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.qc-dp__ym-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
  padding: 8px 0;
}
.qc-dp__ym-cell {
  height: 40px;
  border: none;
  border-radius: 9px;
  background: transparent;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  color: var(--qc-ink);
  cursor: pointer;
}
.qc-dp__ym-cell:hover {
  background: var(--qc-primary-light);
}
.qc-dp__ym-cell.is-current {
  color: var(--qc-danger);
}
.qc-dp__ym-cell.is-active {
  background: var(--qc-primary);
  color: var(--qc-white);
}

.qc-dp__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1.5px dashed var(--qc-line-soft);
}
.qc-dp__hint {
  font-size: 12px;
  color: var(--qc-ink-soft);
}
.qc-dp__today-btn {
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 12px;
  font-weight: 800;
  color: var(--qc-primary);
  cursor: pointer;
}

.qc-dp__range-layout {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
}
@media (min-width: 640px) {
  .qc-dp__range-layout {
    flex-direction: row;
  }
}
.qc-dp__shortcuts {
  display: flex;
  flex-direction: row;
  gap: 4px;
  overflow-x: auto;
  padding-bottom: 8px;
  border-bottom: 2px dashed var(--qc-line-soft);
}
@media (min-width: 640px) {
  .qc-dp__shortcuts {
    flex-direction: column;
    width: 96px;
    flex-shrink: 0;
    padding-bottom: 0;
    padding-right: 10px;
    border-bottom: none;
    border-right: 2px dashed var(--qc-line-soft);
  }
}
.qc-dp__shortcut-btn {
  border: none;
  border-radius: 8px;
  padding: 6px 8px;
  background: transparent;
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  color: var(--qc-ink);
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
}
.qc-dp__shortcut-btn:hover {
  background: var(--qc-primary-light);
}
.qc-dp__dual {
  flex: 1;
  min-width: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}
@media (min-width: 640px) {
  .qc-dp__dual {
    grid-template-columns: 1fr 1fr;
  }
}
.qc-dp__month-pane {
  min-width: 0;
}
</style>

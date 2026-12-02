<template>
  <div class="doc-page">
    <h2 class="page-title">Date 日期选择器与日历</h2>
    <p class="page-desc">提供活页手账日历 QcJournalCalendar、标准日期选择器 QcDatePicker（单日 + 双月范围 + 快捷栏）与大日历 QcCalendar。</p>

    <DemoBlock
      title="JournalCalendar 活页手账日历（装订环 + 手绘印章 + 日程便签）"
      description="顶部带手绘铁丝装订环，支持红蜡笔圈选日期、右上角 6 枚纯 SVG 手绘印章盖章，以及右侧实时勾选/新增日程便签。"
      :code="journalCode"
    >
      <QcJournalCalendar />
    </DemoBlock>

    <DemoBlock
      title="DatePicker 单日选择器（支持年 / 月 / 日视图切换）"
      description="点击面板顶部年份或月份可直接下钻切换，日期数字与选中蜡笔圆严格居中对齐。"
      :code="singlePickerCode"
    >
      <div class="picker-pair">
        <div class="picker-col">
          <div class="sub-label">弹出式触发（点击输入框展开）</div>
          <QcDatePicker v-model="singleDate" placeholder="请选择日期" />
        </div>
        <div class="picker-col">
          <div class="sub-label">内联面板预览（inline-panel）</div>
          <QcDatePicker v-model="singleDate" inline-panel />
        </div>
      </div>
    </DemoBlock>

    <DemoBlock
      title="DatePicker 日期范围选择器（daterange + 快捷栏）"
      description="支持弹出式触发与内联展开两种模式；内置左侧快捷选项栏与左右双月联动，悬停实时预览区间水彩底色带。"
      :code="rangePickerCode"
    >
      <div class="range-demo-stack">
        <div class="range-popup-col">
          <div class="sub-label">弹出式触发（点击输入框展开双月面板）</div>
          <QcDatePicker v-model="popupDateRange" type="daterange" />
        </div>
        <div>
          <div class="sub-label">内联面板预览（inline-panel）</div>
          <QcDatePicker v-model="dateRange" type="daterange" inline-panel />
        </div>
      </div>
    </DemoBlock>

    <DemoBlock
      title="Calendar 大日历（#date-cell 自定义插槽）"
      description="头部采用 [ 上个月 | 今天 | 下个月 ] 分段按钮组，点击日期后可在下方给当日单元格添加自定义手绘标签。"
      :code="calendarCode"
    >
      <div class="cal-demo-wrap">
        <QcCalendar v-model="calDate">
          <template #date-cell="{ data }">
            <div v-if="calNotes[data.day]" class="cal-slot-tag">
              {{ calNotes[data.day] }}
            </div>
          </template>
        </QcCalendar>
        <div class="cal-bar">
          <span class="cal-bar__vmodel">当前选中：{{ calDate }}</span>
          <div class="cal-bar__add">
            <QcInput v-model="newNote" placeholder="给青雀这天加个短安排..." size="small" />
            <QcButton type="primary" size="small" @click="addCalNote">贴入单元格</QcButton>
          </div>
        </div>
      </div>
    </DemoBlock>

    <PropTable title="QcDatePicker / QcCalendar 属性" :rows="dateProps" />
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { QcButton, QcCalendar, QcDatePicker, QcInput, QcJournalCalendar, QcMessage } from '@/lib'
import DemoBlock from '../DemoBlock.vue'
import PropTable, { type PropRow } from '../PropTable.vue'

const now = new Date()
function offsetDate(delta: number) {
  const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + delta)
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`
}

const today = offsetDate(0)
const singleDate = ref<string>(today)
const popupDateRange = ref<[string, string]>([today, offsetDate(5)])
const dateRange = ref<[string, string]>([today, offsetDate(7)])
const calDate = ref<string>(today)
const newNote = ref('')

const calNotes = reactive<Record<string, string>>({
  [today]: '清点书库玉兆',
  [offsetDate(2)]: '长乐天约牌局',
  [offsetDate(5)]: '饮茶摸鱼日',
  [offsetDate(-2)]: '整理琼玉牌谱'
})

function addCalNote() {
  const txt = newNote.value.trim()
  if (!txt) return
  calNotes[calDate.value] = txt
  newNote.value = ''
  QcMessage.success(`已在 ${calDate.value} 添加「${txt}」`)
}

const journalCode = `<QcJournalCalendar />`

const singlePickerCode = `<QcDatePicker v-model="date" placeholder="请选择日期" />
<QcDatePicker v-model="date" inline-panel />`

const rangePickerCode = `<!-- 弹出式触发 -->
<QcDatePicker v-model="range" type="daterange" shortcuts />
<!-- 内联平铺展示 -->
<QcDatePicker v-model="range" type="daterange" inline-panel />`

const calendarCode = `<QcCalendar v-model="selectedDay">
  <template #date-cell="{ data }">
    <div v-if="notes[data.day]">{{ notes[data.day] }}</div>
  </template>
</QcCalendar>`

const dateProps: PropRow[] = [
  { name: 'v-model', desc: '绑定日期字符串或范围元组', type: 'string | [string, string]', defaultVal: "''" },
  { name: 'type', desc: '选择器类型（QcDatePicker）', type: "'date' | 'daterange'", defaultVal: "'date'" },
  { name: 'shortcuts', desc: '范围选择是否显示左侧快捷栏', type: 'boolean', defaultVal: 'true' },
  { name: 'inlinePanel', desc: '是否直接平铺展示面板', type: 'boolean', defaultVal: 'false' },
  { name: '#date-cell', desc: 'QcCalendar 单元格作用域插槽', type: '{ data: { day, isSelected, type } }', defaultVal: '-' }
]
</script>

<style scoped>
.page-title {
  margin: 0 0 6px;
  font-size: 22px;
  font-weight: 900;
}
.page-desc {
  margin: 0 0 18px;
  font-size: 13px;
  color: var(--qc-ink-soft);
}
.picker-pair {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
  align-items: start;
}
.sub-label {
  font-size: 12px;
  font-weight: 800;
  color: var(--qc-ink-soft);
  margin-bottom: 8px;
}
.range-demo-stack {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.range-popup-col {
  max-width: 360px;
}
.cal-demo-wrap {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.cal-slot-tag {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 5px;
  border-radius: 6px;
  background: var(--qc-warning-light);
  border: 1.5px solid var(--qc-warning);
  color: var(--qc-ink);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.cal-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.cal-bar__vmodel {
  font-size: 13px;
  font-weight: 800;
  font-family: var(--qc-font-mono);
}
.cal-bar__add {
  display: flex;
  align-items: center;
  gap: 8px;
  width: min(300px, 100%);
}
</style>

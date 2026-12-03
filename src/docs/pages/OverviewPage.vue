<template>
  <div class="doc-page">
    <div class="doc-hero">
      <h1 class="doc-h1">QueCrayon 雀绘组件库</h1>
      <p class="doc-lead">
        灵感源自《崩坏：星穹铁道》青雀与日系蜡笔涂鸦绘本画风的 Vue 3 组件库。所有边框、水彩底色、手绘图标与趣味互动组件均由实时 SVG 滤镜与确定性手绘路径生成。
      </p>
      <div class="doc-hero__cta">
        <QcButton type="primary" icon="star" @click="emit('go', 'basic')">浏览基础组件</QcButton>
        <QcButton type="default" icon="calendar" @click="emit('go', 'date')">体验日历与日期选择器</QcButton>
        <QcButton type="danger" plain @click="fireWelcome">弹出手绘消息</QcButton>
      </div>
    </div>

    <QcDivider content-position="left">核心设计原语</QcDivider>

    <div class="doc-grid-3">
      <QcCard header="1. 粗颗粒蜡笔线稿">
        <p class="card-p">
          双层 <code>feTurbulence + feDisplacementMap</code> 滤镜，低频制造轻微手绘歪斜，高频模拟干涩蜡笔/炭笔毛糙边缘，文字层完全独立保持锐利。
        </p>
      </QcCard>
      <QcCard header="2. 低饱和粉彩与纸纹">
        <p class="card-p">
          内置「青雀主题 / 符玄主题 / 藿藿主题」三套莫兰迪粉彩色盘，填色层相对线稿错位 1.2px，并叠加纸面微粒与标志性白色锯齿高光。
        </p>
      </QcCard>
      <QcCard header="3. 高性能分层架构">
        <p class="card-p">
          按钮、输入框、弹窗等组件采用 <code>&lt;QcSurface&gt;</code> 自适应手绘路径；表格长列表内部用轻量手绘虚线，保证大规模数据下流畅渲染。
        </p>
      </QcCard>
    </div>

    <QcDivider content-position="left">快速上手</QcDivider>

    <DemoBlock
      title="全局注册与使用方式"
      description="支持全局插件注册、按需导入单个组件与命令式 QcMessage 调用。"
      :code="quickCode"
    >
      <div class="quick-preview">
        <QcInput v-model="quickText" placeholder="输入一点文字试试看..." clearable />
        <QcButton type="primary" @click="QcMessage.success(`你好，${quickText || '新朋友'}！`)">
          打个招呼
        </QcButton>
      </div>
    </DemoBlock>

    <QcDivider content-position="left">组件家族一览（共 54 个）</QcDivider>

    <div class="doc-grid-2">
      <QcCard v-for="cat in categories" :key="cat.key" :header="cat.title" shadow>
        <div class="cat-tags">
          <QcTag
            v-for="name in cat.items"
            :key="name"
            type="default"
            round
            style="cursor: pointer;"
            @click="emit('go', cat.key)"
          >
            {{ name }}
          </QcTag>
        </div>
      </QcCard>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { QcButton, QcCard, QcDivider, QcInput, QcMessage, QcTag } from '@/lib'
import DemoBlock from '../DemoBlock.vue'

const emit = defineEmits<{
  go: [section: string]
}>()

const quickText = ref('QueCrayon 雀绘')

function fireWelcome() {
  QcMessage.success('欢迎来到 QueCrayon 雀绘组件库！')
}

const categories = [
  { key: 'basic', title: 'Basic 基础组件', items: ['QcButton', 'QcTag', 'QcBadge', 'QcDivider', 'QcScrollbar', 'QcIcon', 'QcSurface'] },
  { key: 'form', title: 'Form 表单组件', items: ['QcInput', 'QcSelect', 'QcCheckbox', 'QcRadioGroup', 'QcSwitch', 'QcSlider', 'QcForm', 'QcFormItem'] },
  { key: 'date', title: 'Date 日期与日历', items: ['QcJournalCalendar', 'QcDatePicker (date)', 'QcDatePicker (daterange)', 'QcCalendar'] },
  { key: 'data', title: 'Data 数据展示', items: ['QcTable', 'QcCard', 'QcPagination', 'QcProgress', 'QcEmpty'] },
  { key: 'content', title: 'Code & Markdown 代码与文档', items: ['QcCodeBlock', 'QcMarkdownViewer', 'QcMarkdownEditor'] },
  { key: 'navigation', title: 'Navigation 导航', items: ['QcTabs', 'QcMenu', 'QcBreadcrumb', 'QcDropdown', 'QcSteps'] },
  { key: 'feedback', title: 'Feedback 反馈', items: ['QcDialog', 'QcDrawer', 'QcMessage', 'QcAlert', 'QcTooltip', 'QcPopover'] },
  { key: 'fun', title: 'Fun 趣味手绘', items: ['QcWoodenFish', 'QcDice', 'QcEnvelope', 'QcTapePlayer', 'QcCheckinGrid', 'QcTileDraw', 'QcGachaWheel', 'QcPomodoro', 'QcBubbleWrap', 'QcFlipCard', 'QcPolaroid', 'QcTearCalendar', 'QcFortuneJar', 'QcDoodlePad', 'QcTicket', 'QcMoodPicker', 'QcStickyNote', 'QcScratchCard', 'QcStamp', 'QcRate', 'QcSegmented', 'QcSpeechBubble', 'QcTimeline'] }
]

const quickCode = `import { createApp } from 'vue'
import QueCrayon, { QcMessage } from './lib'
import App from './App.vue'

const app = createApp(App)
app.use(QueCrayon)
app.mount('#app')

// 组件内可直接调用命令式消息
QcMessage.success('保存成功！')`
</script>

<style scoped>
.doc-hero {
  margin-bottom: 18px;
}
.doc-h1 {
  margin: 0 0 10px;
  font-size: 26px;
  font-weight: 900;
  color: var(--qc-ink);
}
.doc-lead {
  margin: 0 0 18px;
  font-size: 14px;
  line-height: 1.7;
  color: var(--qc-ink-soft);
  max-width: 720px;
}
.doc-hero__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.doc-grid-3 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
}
.doc-grid-2 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
}
.card-p {
  margin: 0;
  font-size: 13px;
  line-height: 1.65;
  color: var(--qc-ink-soft);
}
.card-p code {
  font-family: var(--qc-font-mono);
  background: var(--qc-paper-warm);
  padding: 1px 5px;
  border-radius: 5px;
  color: var(--qc-ink);
}
.quick-preview {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  max-width: 460px;
}
.quick-preview > :first-child {
  flex: 1;
  min-width: 200px;
}
.cat-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>

<template>
  <div class="doc-page">
    <h2 class="page-title">Navigation 导航组件</h2>
    <p class="page-desc">包含手绘波浪下划线标签页、侧边/顶部菜单、面包屑、下拉菜单与步骤条。</p>

    <DemoBlock
      title="Tabs 标签页"
      description="激活项底部带有一道手绘蜡笔波浪下划线。"
      :code="tabsCode"
    >
      <QcTabs v-model="activeTab" :items="tabItems">
        <div class="tab-panel">
          <p v-if="activeTab === 'jade'">当前面板：<strong>帝垣琼玉</strong> —— 仙舟罗浮流传已久的古早牌戏，四张同花色即可暗杠胡牌！</p>
          <p v-else-if="activeTab === 'slack'">当前面板：<strong>摸鱼守则</strong> —— 工作做到刚好及格就行，剩下的时间拿来饮茶听曲才划算。</p>
          <p v-else>当前面板：<strong>太卜书库</strong> —— 清点旧玉兆虽清闲，但千万别在太卜大人巡查时被抓到打盹。</p>
        </div>
      </QcTabs>
    </DemoBlock>

    <DemoBlock
      title="Breadcrumb 面包屑 & Dropdown 下拉菜单 & Menu 菜单"
      description="组合展示常用导航与指令菜单。"
      :code="navCode"
    >
      <div class="demo-stack">
        <QcBreadcrumb :items="crumbs" @navigate="(c) => QcMessage.info(`前往：${c.label}`)" />
        <div class="demo-row">
          <QcDropdown :items="ddItems" @command="onCommand">
            <QcButton type="primary" plain icon="chevron-down">牌局操作</QcButton>
          </QcDropdown>
        </div>
        <QcMenu v-model="activeMenu" mode="horizontal" :items="menuItems" />
      </div>
    </DemoBlock>

    <DemoBlock
      title="Steps 步骤条"
      description="手绘圆圈序号与完成态对勾，支持动态切换当前步骤。"
      :code="stepsCode"
    >
      <div class="demo-stack">
        <QcSteps :active="stepActive" :items="stepItems" />
        <div class="demo-row">
          <QcButton size="small" @click="stepActive = Math.max(0, stepActive - 1)">上一步</QcButton>
          <QcButton size="small" type="primary" @click="stepActive = (stepActive + 1) % 4">下一步</QcButton>
        </div>
      </div>
    </DemoBlock>

    <PropTable title="QcTabs / QcSteps 核心属性" :rows="navProps" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  QcBreadcrumb,
  QcButton,
  QcDropdown,
  QcMenu,
  QcMessage,
  QcSteps,
  QcTabs,
  type QcDropdownItem,
  type QcMenuItem,
  type QcStepItem,
  type QcTabItem
} from '@/lib'
import DemoBlock from '../DemoBlock.vue'
import PropTable, { type PropRow } from '../PropTable.vue'

const activeTab = ref('jade')
const tabItems: QcTabItem[] = [
  { name: 'jade', label: '帝垣琼玉' },
  { name: 'slack', label: '摸鱼守则' },
  { name: 'library', label: '太卜书库' },
  { name: 'overtime', label: '主动加班', disabled: true }
]

const crumbs = [
  { label: '仙舟罗浮' },
  { label: '太卜司' },
  { label: '玉兆书库' }
]

const ddItems: QcDropdownItem[] = [
  { label: '摸一张新牌', command: '摸牌' },
  { label: '宣告暗杠！', command: '暗杠' },
  { label: '太卜来了快收摊', command: '紧急收摊', danger: true }
]

const activeMenu = ref('table')
const menuItems: QcMenuItem[] = [
  { index: 'table', label: '牌桌大厅', icon: 'tile' },
  { index: 'cal', label: '摸鱼日历', icon: 'calendar' },
  { index: 'shelf', label: '玉兆书架', icon: 'edit' }
]

const stepActive = ref(1)
const stepItems: QcStepItem[] = [
  { title: '躲进书库', description: '先确认太卜大人不在附近' },
  { title: '摸牌听牌', description: '凑齐四张同花色帝垣琼玉' },
  { title: '暗杠自摸', description: '海底捞月，准点下班饮茶' }
]

function onCommand(cmd: string) {
  QcMessage.success(`青雀执行了：${cmd}`)
}

const tabsCode = `<QcTabs v-model="activeTab" :items="tabItems">
  <div>当前标签内容...</div>
</QcTabs>`

const navCode = `<QcBreadcrumb :items="crumbs" />
<QcDropdown :items="ddItems" @command="onCommand">
  <QcButton type="primary" plain icon="chevron-down">牌局操作</QcButton>
</QcDropdown>
<QcMenu v-model="activeMenu" mode="horizontal" :items="menuItems" />`

const stepsCode = `<QcSteps :active="stepActive" :items="stepItems" />`

const navProps: PropRow[] = [
  { name: 'v-model', desc: '当前激活标签名 / 菜单项 index', type: 'string', defaultVal: "''" },
  { name: 'items', desc: '标签、菜单、面包屑或步骤数据源', type: 'Array<Item>', defaultVal: '[]' },
  { name: 'mode', desc: 'QcMenu 排列方向', type: "'vertical' | 'horizontal'", defaultVal: "'vertical'" },
  { name: 'active', desc: 'QcSteps 当前激活步骤下标（从 0 开始）', type: 'number', defaultVal: '0' }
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
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.tab-panel {
  font-size: 13px;
  line-height: 1.65;
  color: var(--qc-ink-soft);
}
.tab-panel p {
  margin: 0;
}
</style>

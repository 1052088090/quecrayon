<template>
  <div class="doc-page">
    <h2 class="page-title">Feedback 反馈组件</h2>
    <p class="page-desc">提供弹窗 Dialog、抽屉 Drawer、命令式全局消息 QcMessage、Alert 提示条、Tooltip 和 Popover。</p>

    <DemoBlock
      title="Message 全局消息提示（命令式调用）"
      description="支持命令式调用，提供 success / warning / error / info 四种快捷方法。"
      :code="msgCode"
    >
      <div class="demo-row">
        <QcButton type="success" plain @click="QcMessage.success('暗杠成功！四张同花色自摸胡牌！')">胡牌喜报</QcButton>
        <QcButton type="warning" plain @click="QcMessage.warning('注意：太卜大人正朝书库这边走来！')">查岗预警</QcButton>
        <QcButton type="danger" plain @click="QcMessage.error('战技点耗尽，还差最后一张么鱼牌！')">摸牌翻车</QcButton>
        <QcButton type="info" plain @click="QcMessage.info('长乐天茶馆今日新到一壶碧螺春')">茶馆传讯</QcButton>
      </div>
    </DemoBlock>

    <DemoBlock
      title="Dialog 弹窗 & Drawer 抽屉"
      description="支持点击遮罩关闭、按 ESC 退出与自定义 footer 操作栏。"
      :code="overlayCode"
    >
      <div class="demo-row">
        <QcButton type="primary" @click="dialogOpen = true">打开约牌弹窗</QcButton>
        <QcButton type="default" @click="drawerOpen = true">打开摸鱼百宝箱</QcButton>
      </div>

      <QcDialog v-model="dialogOpen" title="向青雀发起帝垣琼玉牌局邀请？">
        <p style="margin: 0 0 12px;">
          确认后将通过玉兆向太卜司书库发信，趁太卜大人开会前赶紧凑齐一桌！
        </p>
        <QcInput v-model="dialogNote" placeholder="可附带暗号（如：长乐天老位置三缺一）..." clearable />
        <template #footer>
          <QcButton size="small" @click="dialogOpen = false">改天再约</QcButton>
          <QcButton size="small" type="primary" @click="confirmDialog">立刻开桌</QcButton>
        </template>
      </QcDialog>

      <QcDrawer v-model="drawerOpen" title="青雀的摸鱼百宝箱">
        <div class="demo-stack">
          <QcAlert type="info" title="太卜司书库秘密清单" description="收纳了最新版帝垣琼玉牌谱、长乐天茶馆推荐与太卜巡查避坑路线。" :closable="false" />
          <QcInput v-model="drawerInput" placeholder="记一条新的摸鱼灵感..." clearable />
          <QcSwitch v-model="drawerSwitch" active-text="开启太卜靠近自动切屏" />
        </div>
        <template #footer>
          <QcButton size="small" @click="drawerOpen = false">收起</QcButton>
          <QcButton size="small" type="primary" @click="saveDrawer">保存秘籍</QcButton>
        </template>
      </QcDrawer>
    </DemoBlock>

    <DemoBlock
      title="Alert 提示条 & Tooltip 文字提示 & Popover 气泡框"
      description="覆盖页面内静态提示与悬浮/点击轻量弹层。"
      :code="alertCode"
    >
      <div class="demo-stack">
        <QcAlert type="success" title="摸鱼指标达成" description="今日太卜司书库玉兆已刚好及格归档，可以准点去长乐天喝茶了。" />
        <QcAlert type="warning" title="太卜司温馨提示" description="符玄大人刚刚经过穷观阵大厅，请及时把帝垣琼玉牌收回抽屉。" />
        <div class="demo-row" style="padding-top: 6px;">
          <QcTooltip content="青雀的暗杠小秘诀：心诚则灵！" placement="top">
            <QcButton size="small">悬停看牌运提示（上）</QcButton>
          </QcTooltip>
          <QcTooltip content="长乐天茶馆三缺一，就差你啦！" placement="bottom">
            <QcButton size="small" plain type="primary">悬停看约牌气泡（下）</QcButton>
          </QcTooltip>
          <QcPopover title="青雀的小纸条">
            <template #reference>
              <QcButton size="small" type="warning">拆开青雀小纸条</QcButton>
            </template>
            <div>“千万别告诉太卜大人我在书库后面藏了副便携帝垣琼玉，下班请你喝星芋啵啵！”</div>
          </QcPopover>
        </div>
      </div>
    </DemoBlock>

    <PropTable title="QcDialog / QcDrawer / QcAlert 属性" :rows="feedbackProps" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  QcAlert,
  QcButton,
  QcDialog,
  QcDrawer,
  QcInput,
  QcMessage,
  QcPopover,
  QcSwitch,
  QcTooltip
} from '@/lib'
import DemoBlock from '../DemoBlock.vue'
import PropTable, { type PropRow } from '../PropTable.vue'

const dialogOpen = ref(false)
const dialogNote = ref('')
const drawerOpen = ref(false)
const drawerInput = ref('')
const drawerSwitch = ref(true)

function confirmDialog() {
  dialogOpen.value = false
  QcMessage.success(dialogNote.value ? `约牌传讯已发出：${dialogNote.value}` : '已向青雀发出帝垣琼玉牌局邀请！')
  dialogNote.value = ''
}

function saveDrawer() {
  drawerOpen.value = false
  QcMessage.success('青雀摸鱼秘籍已收好')
}

const msgCode = `QcMessage.success('暗杠成功！四张同花色自摸胡牌！')
QcMessage.warning('注意：太卜大人正朝书库这边走来！')
QcMessage.error('战技点耗尽，还差最后一张么鱼牌！')`

const overlayCode = `<QcDialog v-model="dialogOpen" title="向青雀发起牌局邀请？">
  <p>趁太卜大人开会前凑齐一桌帝垣琼玉！</p>
  <template #footer>
    <QcButton size="small" @click="dialogOpen = false">改天再约</QcButton>
    <QcButton size="small" type="primary">立刻开桌</QcButton>
  </template>
</QcDialog>

<QcDrawer v-model="drawerOpen" title="青雀的摸鱼百宝箱">...</QcDrawer>`

const alertCode = `<QcAlert type="success" title="摸鱼指标达成" description="今日玉兆已归档完毕，准点下班喝茶！" />
<QcTooltip content="青雀的暗杠小秘诀"><QcButton>悬停我</QcButton></QcTooltip>
<QcPopover title="青雀的小纸条"><template #reference><QcButton>拆开纸条</QcButton></template>气泡内容</QcPopover>`

const feedbackProps: PropRow[] = [
  { name: 'v-model', desc: '控制 Dialog / Drawer 显示与隐藏', type: 'boolean', defaultVal: 'false' },
  { name: 'title', desc: '弹窗、抽屉、Alert 或 Popover 标题', type: 'string', defaultVal: "''" },
  { name: 'direction', desc: 'QcDrawer 滑出方向', type: "'rtl' | 'ltr'", defaultVal: "'rtl'" },
  { name: 'type', desc: 'QcAlert / QcMessage 语义类型', type: "'info' | 'success' | 'warning' | 'error'", defaultVal: "'info'" }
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
  gap: 12px;
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
</style>

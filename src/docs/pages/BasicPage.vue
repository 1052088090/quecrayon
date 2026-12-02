<template>
  <div class="doc-page">
    <h2 class="page-title">Basic 基础组件</h2>
    <p class="page-desc">包含按钮、标签、徽章、手绘分割线与全套纯 SVG 蜡笔图标。</p>

    <DemoBlock
      title="Button 按钮"
      description="支持 6 种语义色、朴素按钮（plain）、圆角（round）、尺寸与禁用状态，彩色主按钮自带原图同款白色锯齿高光。"
      :code="buttonCode"
    >
      <div class="demo-stack">
        <div class="demo-row">
          <QcButton>默认按钮</QcButton>
          <QcButton type="primary">主要按钮</QcButton>
          <QcButton type="success">成功按钮</QcButton>
          <QcButton type="warning">警告按钮</QcButton>
          <QcButton type="danger">危险按钮</QcButton>
          <QcButton type="info">信息按钮</QcButton>
        </div>
        <div class="demo-row">
          <QcButton plain>朴素按钮</QcButton>
          <QcButton type="primary" plain>主要朴素</QcButton>
          <QcButton type="success" plain round icon="check">完成</QcButton>
          <QcButton type="danger" round icon="trash">删除</QcButton>
          <QcButton type="primary" size="small">小号</QcButton>
          <QcButton type="primary" size="large">大号按钮</QcButton>
          <QcButton type="primary" disabled>禁用状态</QcButton>
        </div>
      </div>
    </DemoBlock>

    <DemoBlock
      title="Tag 标签 & Badge 徽章"
      description="支持可关闭标签与数字/小红点徽章。"
      :code="tagCode"
    >
      <div class="demo-stack">
        <div class="demo-row">
          <QcTag
            v-for="t in tags"
            :key="t.label"
            :type="t.type"
            closable
            @close="removeTag(t.label)"
          >
            {{ t.label }}
          </QcTag>
          <QcButton v-if="tags.length < 4" size="small" @click="resetTags">恢复标签</QcButton>
        </div>
        <div class="demo-row" style="padding-top: 10px; gap: 32px;">
          <QcBadge :value="12">
            <QcButton size="small">未读玉兆</QcButton>
          </QcBadge>
          <QcBadge :value="120" :max="99" type="primary">
            <QcButton size="small">牌局邀约</QcButton>
          </QcBadge>
          <QcBadge is-dot type="danger">
            <QcButton size="small" icon="star">太卜查岗</QcButton>
          </QcBadge>
        </div>
      </div>
    </DemoBlock>

    <DemoBlock
      title="Divider 分割线 & Icon 手绘图标集"
      description="所有图标均采用统一蜡笔笔刷滤镜绘制，不使用任何系统 Emoji。"
      :code="iconCode"
    >
      <div>
        <QcDivider content-position="left">太卜司书库分割线</QcDivider>
        <div class="icon-grid">
          <button
            v-for="name in iconNames"
            :key="name"
            type="button"
            class="icon-cell"
            @click="QcMessage.info(`图标名称：${name}`)"
          >
            <QcIcon :name="name" :size="22" />
            <span>{{ name }}</span>
          </button>
        </div>
      </div>
    </DemoBlock>

    <DemoBlock
      title="Scrollbar 手绘滚动条"
      description="彻底隐藏原生滚动条，用可拖拽的 SVG 蜡笔滑块 + 手绘虚线轨道替代，支持滚轮、拖拽滑块与点击轨道跳转。"
      :code="scrollbarCode"
    >
      <QcSurface fill="var(--qc-paper-warm)" :stroke-width="2.6" :radius="13" seed="demo-sb" style="max-width: 440px;">
        <div style="padding: 10px 8px 10px 14px;">
          <QcScrollbar height="160px">
            <div class="sb-list">
              <div v-for="i in 10" :key="i" class="sb-item">
                青雀摸鱼日记第 {{ i }} 条 —— 趁太卜大人不注意再来一局帝垣琼玉
              </div>
            </div>
          </QcScrollbar>
        </div>
      </QcSurface>
    </DemoBlock>

    <PropTable title="QcButton 属性" :rows="buttonProps" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  QcIcon,
  QcSurface,
  QcBadge,
  QcButton,
  QcDivider,
  QcMessage,
  QcScrollbar,
  QcTag,
  type QcIconName,
  type QcSemanticType
} from '@/lib'
import DemoBlock from '../DemoBlock.vue'
import PropTable, { type PropRow } from '../PropTable.vue'

interface TagData {
  label: string
  type: QcSemanticType
}

const initialTags: TagData[] = [
  { label: '帝垣琼玉', type: 'primary' },
  { label: '摸鱼达人', type: 'success' },
  { label: '太卜司卜者', type: 'warning' },
  { label: '拒绝加班', type: 'danger' }
]
const tags = ref<TagData[]>([...initialTags])

function removeTag(label: string) {
  tags.value = tags.value.filter((t) => t.label !== label)
}
function resetTags() {
  tags.value = [...initialTags]
}

const iconNames: QcIconName[] = [
  'search', 'close', 'check', 'chevron-down', 'chevron-left', 'chevron-right',
  'd-arrow-left', 'd-arrow-right', 'calendar', 'plus', 'edit', 'trash',
  'info', 'success', 'warning', 'error', 'star', 'sparkle', 'blush', 'copy', 'menu', 'tile'
]

const buttonCode = `<QcButton type="primary">主要按钮</QcButton>
<QcButton type="success" plain round icon="check">完成</QcButton>
<QcButton type="danger" round icon="trash">删除</QcButton>
<QcButton type="primary" disabled>禁用状态</QcButton>`

const tagCode = `<QcTag type="primary" closable @close="onClose">帝垣琼玉</QcTag>
<QcBadge :value="120" :max="99" type="primary">
  <QcButton size="small">牌局邀约</QcButton>
</QcBadge>`

const iconCode = `<QcDivider content-position="left">太卜司书库分割线</QcDivider>
<QcIcon name="tile" :size="22" />
<QcIcon name="sparkle" :size="22" color="var(--qc-warning)" />`

const scrollbarCode = `<QcScrollbar height="160px">
  <div v-for="i in 10" :key="i">青雀摸鱼日记第 {{ i }} 条</div>
</QcScrollbar>`

const buttonProps: PropRow[] = [
  { name: 'type', desc: '按钮语义类型', type: "'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'", defaultVal: "'default'" },
  { name: 'size', desc: '按钮尺寸', type: "'small' | 'default' | 'large'", defaultVal: "'default'" },
  { name: 'plain', desc: '是否为浅粉彩朴素按钮', type: 'boolean', defaultVal: 'false' },
  { name: 'round', desc: '是否圆角胶囊形状', type: 'boolean', defaultVal: 'false' },
  { name: 'icon', desc: '前置手绘图标名称', type: 'QcIconName', defaultVal: '-' },
  { name: 'disabled', desc: '是否禁用', type: 'boolean', defaultVal: 'false' }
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
  gap: 14px;
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.icon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
  gap: 8px;
}
.icon-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px 6px;
  border: 2px dashed var(--qc-line-soft);
  border-radius: 10px;
  background: var(--qc-paper-warm);
  color: var(--qc-ink);
  font-family: inherit;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}
.icon-cell:hover {
  background: var(--qc-primary-light);
  border-color: var(--qc-ink);
}
.sb-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.sb-item {
  padding: 8px 12px;
  border-radius: 9px;
  background: var(--qc-paper);
  border: 1.5px dashed var(--qc-line-soft);
  font-size: 12px;
  font-weight: 700;
  color: var(--qc-ink);
}
</style>

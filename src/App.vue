<template>
  <div class="docs-shell qc-paper-grain" :data-qc-palette="palette" :data-qc-boil="boil ? 'on' : 'off'">
    <!-- Global singleton SVG crayon filter definitions -->
    <QcFilters :roughness="roughness" />

    <!-- Top sticky docs header -->
    <header class="docs-header">
      <div class="docs-header__left">
        <button type="button" class="mobile-menu-btn" aria-label="打开菜单" @click="mobileNavOpen = true">
          <QcIcon name="menu" :size="18" />
        </button>
        <button type="button" class="docs-brand" @click="activeSection = 'overview'">
          <QcSurface inline fill="var(--qc-primary-light)" :stroke-width="2.6" :radius="10" seed="brand-logo">
            <span class="docs-brand__mark">
              <QcIcon name="tile" :size="18" color="var(--qc-ink)" />
            </span>
          </QcSurface>
          <span class="docs-brand__name">QueCrayon</span>
          <span class="docs-brand__cn">雀绘</span>
          <QcTag type="warning" size="small" round>v0.1.0</QcTag>
        </button>
      </div>

      <div class="docs-header__controls">
        <div class="ctrl-item">
          <span>色盘</span>
          <div class="ctrl-select-wrap">
            <QcSelect v-model="palette" size="small" :options="paletteOptions" />
          </div>
        </div>
        <div class="ctrl-item">
          <span>笔触</span>
          <div class="ctrl-select-wrap">
            <QcSelect v-model="roughness" size="small" :options="roughnessOptions" />
          </div>
        </div>
        <QcCheckbox v-model="boil" label="手绘微抖动" />
      </div>
    </header>

    <!-- Main body: Left sidebar + Right interactive doc content -->
    <div class="docs-body">
      <aside class="docs-sidebar">
        <div v-for="group in navGroups" :key="group.title" class="nav-group">
          <div class="nav-group__title">{{ group.title }}</div>
          <QcMenu v-model="activeSection" :items="group.items" />
        </div>
      </aside>

      <main class="docs-main">
        <OverviewPage v-if="activeSection === 'overview'" @go="goSection" />
        <BasicPage v-else-if="activeSection === 'basic'" />
        <FormPage v-else-if="activeSection === 'form'" />
        <DatePage v-else-if="activeSection === 'date'" />
        <DataPage v-else-if="activeSection === 'data'" />
        <NavigationPage v-else-if="activeSection === 'navigation'" />
        <FeedbackPage v-else-if="activeSection === 'feedback'" />
        <ContentPage v-else-if="activeSection === 'content'" />
        <FunPage v-else-if="activeSection === 'fun'" />
        <SkillsPage v-else-if="activeSection === 'skills'" />
      </main>
    </div>

    <!-- Mobile Navigation Drawer -->
    <QcDrawer v-model="mobileNavOpen" title="组件目录" direction="ltr" size="260px">
      <div v-for="group in navGroups" :key="group.title" class="nav-group">
        <div class="nav-group__title">{{ group.title }}</div>
        <QcMenu v-model="activeSection" :items="group.items" @select="mobileNavOpen = false" />
      </div>
    </QcDrawer>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import {
  QcFilters,
  QcIcon,
  QcSurface,
  QcCheckbox,
  QcDrawer,
  QcMenu,
  QcSelect,
  QcTag,
  type QcRoughness,
  type QcMenuItem,
  type QcSelectOption
} from '@/lib'
import OverviewPage from './docs/pages/OverviewPage.vue'
import BasicPage from './docs/pages/BasicPage.vue'
import FormPage from './docs/pages/FormPage.vue'
import DatePage from './docs/pages/DatePage.vue'
import DataPage from './docs/pages/DataPage.vue'
import NavigationPage from './docs/pages/NavigationPage.vue'
import FeedbackPage from './docs/pages/FeedbackPage.vue'
import ContentPage from './docs/pages/ContentPage.vue'
import FunPage from './docs/pages/FunPage.vue'
import SkillsPage from './docs/pages/SkillsPage.vue'

const palette = ref<'qingque' | 'fuxuan' | 'huohuo'>('qingque')
const roughness = ref<QcRoughness>('crayon')
const boil = ref(false)
const activeSection = ref('overview')
const mobileNavOpen = ref(false)

const paletteOptions: QcSelectOption[] = [
  { label: '青雀主题', value: 'qingque' },
  { label: '符玄主题', value: 'fuxuan' },
  { label: '藿藿主题', value: 'huohuo' }
]

const roughnessOptions: QcSelectOption[] = [
  { label: '细腻彩铅', value: 'pencil' },
  { label: '原图蜡笔', value: 'crayon' },
  { label: '粗粝油画棒', value: 'pastel' }
]

// Keep documentElement data attributes in sync so Teleported Dialogs/Messages inherit theme!
watch(
  palette,
  (val) => {
    document.documentElement.setAttribute('data-qc-palette', val)
  },
  { immediate: true }
)

watch(
  boil,
  (val) => {
    document.documentElement.setAttribute('data-qc-boil', val ? 'on' : 'off')
  },
  { immediate: true }
)

const navGroups: { title: string; items: QcMenuItem[] }[] = [
  {
    title: '指南',
    items: [{ index: 'overview', label: '总览与快速开始', icon: 'star' }]
  },
  {
    title: '组件目录',
    items: [
      { index: 'basic', label: 'Basic 基础组件', icon: 'sparkle' },
      { index: 'form', label: 'Form 表单组件', icon: 'edit' },
      { index: 'date', label: 'Date 日期与日历', icon: 'calendar' },
      { index: 'data', label: 'Data 数据展示', icon: 'tile' },
      { index: 'navigation', label: 'Navigation 导航', icon: 'menu' },
      { index: 'feedback', label: 'Feedback 反馈', icon: 'info' },
      { index: 'content', label: 'Code & Markdown', icon: 'edit' }
    ]
  },
  {
    title: '特色扩展',
    items: [
      { index: 'fun', label: 'Fun 趣味组件', icon: 'sparkle' },
      { index: 'skills', label: 'Skills AI 技能包', icon: 'copy' }
    ]
  }
]

function goSection(key: string) {
  activeSection.value = key
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<style scoped>
.docs-shell {
  min-height: 100vh;
  background-color: var(--qc-paper);
  color: var(--qc-ink);
}

.docs-header {
  position: sticky;
  top: 0;
  z-index: 120;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 20px;
  background: color-mix(in srgb, var(--qc-paper) 94%, transparent);
  backdrop-filter: blur(6px);
  border-bottom: 2.5px dashed var(--qc-line-soft);
}

.docs-header__left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.mobile-menu-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 2px solid var(--qc-ink);
  border-radius: 9px;
  background: var(--qc-paper-warm);
  color: var(--qc-ink);
  cursor: pointer;
}
@media (min-width: 900px) {
  .mobile-menu-btn {
    display: none;
  }
}

.docs-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border: none;
  background: transparent;
  padding: 0;
  cursor: pointer;
  font-family: inherit;
}

.docs-brand__mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
}

.docs-brand__name {
  font-size: 17px;
  font-weight: 900;
  color: var(--qc-ink);
  letter-spacing: 0.02em;
}

.docs-brand__cn {
  font-size: 13px;
  font-weight: 800;
  color: var(--qc-ink-soft);
}

.docs-header__controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}

.ctrl-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 800;
  color: var(--qc-ink-soft);
}

.ctrl-select-wrap {
  width: 124px;
}

.docs-body {
  max-width: 1240px;
  margin: 0 auto;
  display: flex;
  align-items: flex-start;
  gap: 24px;
  padding: 20px 16px 48px;
}

.docs-sidebar {
  display: none;
  width: 230px;
  flex-shrink: 0;
  position: sticky;
  top: 76px;
  padding-right: 16px;
  border-right: 2px dashed var(--qc-line-soft);
}
@media (min-width: 900px) {
  .docs-sidebar {
    display: block;
  }
}

.nav-group {
  margin-bottom: 18px;
}

.nav-group__title {
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--qc-ink-muted);
  padding: 0 10px 6px;
}

.docs-main {
  flex: 1;
  min-width: 0;
}
</style>

<template>
  <div class="doc-page">
    <h2 class="page-title">Data 数据展示组件</h2>
    <p class="page-desc">提供高性能表格、卡片、分页、进度条与空状态插画。</p>

    <DemoBlock
      title="Table 表格 + Pagination 分页"
      description="外层使用 QcSurface 蜡笔框，内部单元格使用轻量手绘虚线以保证大数据量流畅滚动；支持自定义列插槽。"
      :code="tableCode"
    >
      <div class="demo-stack">
        <QcTable :columns="columns" :data="pagedRows" row-key="id">
          <template #cell-status="{ value }">
            <QcTag :type="statusType(String(value))" size="small" round>{{ value }}</QcTag>
          </template>
          <template #cell-progress="{ value }">
            <QcProgress :percentage="Number(value)" :stroke-width="10" />
          </template>
          <template #cell-action="{ row }">
            <QcButton size="small" plain type="primary" @click="QcMessage.info(`查看太卜司事务：${row.name}`)">
              详情
            </QcButton>
          </template>
        </QcTable>
        <div class="pager-row">
          <QcPagination v-model:current-page="page" :page-size="pageSize" :total="allRows.length" />
        </div>
      </div>
    </DemoBlock>

    <DemoBlock
      title="Card 卡片 & Progress 进度条 & Empty 空状态"
      description="适用于信息面板、进度汇报和空白画纸提示。"
      :code="cardCode"
    >
      <div class="grid-2">
        <QcCard header="青雀今日摸鱼进度" shadow>
          <div class="demo-stack">
            <QcProgress :percentage="progressVal" status="primary" />
            <QcProgress :percentage="100" status="success" />
            <QcProgress :percentage="45" status="warning" />
            <QcProgress :percentage="25" status="danger" />
            <div class="btn-row">
              <QcButton size="small" @click="progressVal = Math.max(0, progressVal - 15)">- 15%</QcButton>
              <QcButton size="small" type="primary" @click="progressVal = Math.min(100, progressVal + 15)">+ 15%</QcButton>
            </div>
          </div>
        </QcCard>

        <QcCard header="牌桌空位状态" shadow>
          <QcEmpty description="三缺一，牌桌上暂时还没有牌友入座">
            <QcButton type="primary" size="small" icon="plus" @click="QcMessage.success('青雀带着帝垣琼玉赶来开桌啦！')">
              喊青雀开局
            </QcButton>
          </QcEmpty>
        </QcCard>
      </div>
    </DemoBlock>

    <PropTable title="QcTable 属性" :rows="tableProps" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  QcButton,
  QcCard,
  QcEmpty,
  QcMessage,
  QcPagination,
  QcProgress,
  QcTable,
  QcTag,
  type QcSemanticType,
  type QcTableColumn
} from '@/lib'
import DemoBlock from '../DemoBlock.vue'
import PropTable, { type PropRow } from '../PropTable.vue'

const columns: QcTableColumn[] = [
  { prop: 'name', label: '太卜司事务' },
  { prop: 'owner', label: '值班人', width: '100px' },
  { prop: 'status', label: '状态', width: '100px' },
  { prop: 'progress', label: '完成度', width: '170px' },
  { prop: 'action', label: '操作', width: '90px', align: 'center' }
]

const allRows = [
  { id: 1, name: '清点玉兆书库古籍', owner: '青雀', status: '已完成', progress: 100 },
  { id: 2, name: '穷观阵星象排期复核', owner: '符玄', status: '已完成', progress: 100 },
  { id: 3, name: '长乐天茶馆摸鱼路线勘察', owner: '青雀', status: '进行中', progress: 82 },
  { id: 4, name: '帝垣琼玉新牌谱编纂', owner: '桂乃芬', status: '排期中', progress: 35 },
  { id: 5, name: '十王司岁阳巡查回执', owner: '藿藿', status: '进行中', progress: 64 },
  { id: 6, name: '下午茶桂花糕与星芋啵啵采购', owner: '素裳', status: '已完成', progress: 100 }
]

const page = ref(1)
const pageSize = 4
const pagedRows = computed(() => {
  const start = (page.value - 1) * pageSize
  return allRows.slice(start, start + pageSize)
})

const progressVal = ref(72)

function statusType(status: string): QcSemanticType {
  if (status === '已完成') return 'success'
  if (status === '进行中') return 'primary'
  return 'warning'
}

const tableCode = `<QcTable :columns="columns" :data="pagedRows" row-key="id">
  <template #cell-status="{ value }">
    <QcTag type="success" size="small" round>{{ value }}</QcTag>
  </template>
</QcTable>
<QcPagination v-model:current-page="page" :page-size="4" :total="total" />`

const cardCode = `<QcCard header="青雀今日摸鱼进度" shadow>
  <QcProgress :percentage="72" status="primary" />
</QcCard>
<QcEmpty description="三缺一，牌桌上暂时还没有牌友入座" />`

const tableProps: PropRow[] = [
  { name: 'columns', desc: '列配置数组（prop / label / width / align）', type: 'QcTableColumn[]', defaultVal: '[]' },
  { name: 'data', desc: '表格行数据', type: 'Record<string, unknown>[]', defaultVal: '[]' },
  { name: 'stripe', desc: '是否显示斑马纹', type: 'boolean', defaultVal: 'true' },
  { name: 'border', desc: '是否显示纵向虚线边框', type: 'boolean', defaultVal: 'false' },
  { name: '#cell-[prop]', desc: '自定义单元格插槽', type: '{ row, value, index }', defaultVal: '-' }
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
.pager-row {
  display: flex;
  justify-content: flex-end;
}
.grid-2 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
}
.btn-row {
  display: flex;
  gap: 8px;
}
</style>

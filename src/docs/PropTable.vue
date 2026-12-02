<template>
  <div class="prop-table-wrap">
    <h4 class="prop-table-title">{{ title }}</h4>
    <QcTable :columns="columns" :data="rows" :stripe="true" />
  </div>
</template>

<script setup lang="ts">
import { QcTable, type QcTableColumn } from '@/lib'

export interface PropRow {
  [key: string]: unknown
  name: string
  desc: string
  type: string
  defaultVal: string
}

withDefaults(
  defineProps<{
    title?: string
    rows: PropRow[]
  }>(),
  {
    title: 'API 属性说明'
  }
)

const columns: QcTableColumn[] = [
  { prop: 'name', label: '属性名', width: '140px' },
  { prop: 'desc', label: '说明' },
  { prop: 'type', label: '类型', width: '200px' },
  { prop: 'defaultVal', label: '默认值', width: '110px' }
]
</script>

<style scoped>
.prop-table-wrap {
  margin-top: 10px;
  margin-bottom: 24px;
}
.prop-table-title {
  margin: 0 0 10px;
  font-size: 14px;
  font-weight: 800;
  color: var(--qc-ink);
}
</style>

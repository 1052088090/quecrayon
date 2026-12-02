<template>
  <QcSurface fill="var(--qc-paper)" :stroke-width="2.9" :radius="14" :seed="`tbl-${uid}`" class="qc-table-wrap">
    <div class="qc-table-scroll">
      <table class="qc-table" :class="{ 'is-stripe': stripe, 'is-border': border }">
        <thead>
          <tr>
            <th v-for="col in columns" :key="col.prop" :style="{ width: col.width, textAlign: col.align || 'left' }">
              {{ col.label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="data.length === 0">
            <td :colspan="columns.length" class="qc-table__empty">
              <slot name="empty">暂无数据</slot>
            </td>
          </tr>
          <tr v-for="(row, rowIndex) in data" :key="rowKey ? String(row[rowKey]) : rowIndex">
            <td
              v-for="col in columns"
              :key="col.prop"
              :style="{ textAlign: col.align || 'left' }"
            >
              <slot :name="`cell-${col.prop}`" :row="row" :value="row[col.prop]" :index="rowIndex">
                {{ row[col.prop] }}
              </slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </QcSurface>
</template>

<script setup lang="ts">
import { useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'

export interface QcTableColumn {
  prop: string
  label: string
  width?: string
  align?: 'left' | 'center' | 'right'
}

withDefaults(
  defineProps<{
    columns: QcTableColumn[]
    data: Record<string, unknown>[]
    rowKey?: string
    stripe?: boolean
    border?: boolean
  }>(),
  {
    stripe: true,
    border: false
  }
)

const uid = useId()
</script>

<style scoped>
.qc-table-wrap {
  width: 100%;
}
.qc-table-scroll {
  width: 100%;
  overflow-x: auto;
  border-radius: 12px;
}
.qc-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
.qc-table th {
  padding: 11px 14px;
  font-weight: 800;
  color: var(--qc-ink-soft);
  background: var(--qc-paper-warm);
  border-bottom: 2px dashed var(--qc-line-soft);
  white-space: nowrap;
}
.qc-table td {
  padding: 10px 14px;
  font-weight: 600;
  color: var(--qc-ink);
  border-bottom: 1.5px dashed var(--qc-line-soft);
}
.qc-table tbody tr:last-child td {
  border-bottom: none;
}
.qc-table.is-stripe tbody tr:nth-child(even) {
  background: rgba(247, 241, 231, 0.52);
}
.qc-table tbody tr:hover {
  background: var(--qc-primary-light);
}
.qc-table.is-border th,
.qc-table.is-border td {
  border-right: 1.5px dashed var(--qc-line-soft);
}
.qc-table.is-border th:last-child,
.qc-table.is-border td:last-child {
  border-right: none;
}
.qc-table__empty {
  text-align: center;
  padding: 28px 16px;
  color: var(--qc-ink-muted);
}
</style>

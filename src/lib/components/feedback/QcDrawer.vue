<template>
  <Teleport to="body">
    <div v-if="modelValue" class="qc-drawer-mask" :class="`is-${direction}`" @click.self="close">
      <div class="qc-drawer-panel qc-paper-grain" :style="{ width: size }">
        <div class="qc-drawer__header">
          <h3 class="qc-drawer__title">{{ title }}</h3>
          <button type="button" class="qc-drawer__close" aria-label="关闭" @click="close">
            <QcIcon name="close" :size="16" />
          </button>
        </div>
        <div class="qc-drawer__body">
          <slot />
        </div>
        <div v-if="$slots.footer" class="qc-drawer__footer">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import QcIcon from '../../core/QcIcon.vue'

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    title?: string
    size?: string
    direction?: 'rtl' | 'ltr'
  }>(),
  {
    title: '抽屉面板',
    size: 'min(380px, 90vw)',
    direction: 'rtl'
  }
)

const emit = defineEmits<{
  'update:modelValue': [val: boolean]
  close: []
}>()

function close() {
  emit('update:modelValue', false)
  emit('close')
}

function onKeydown(e: KeyboardEvent) {
  if (props.modelValue && e.key === 'Escape') close()
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
</script>

<style scoped>
.qc-drawer-mask {
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(60, 50, 44, 0.34);
  display: flex;
}
.qc-drawer-mask.is-rtl {
  justify-content: flex-end;
}
.qc-drawer-mask.is-ltr {
  justify-content: flex-start;
}
.qc-drawer-panel {
  height: 100%;
  background: var(--qc-paper);
  border-left: 3px solid var(--qc-ink);
  display: flex;
  flex-direction: column;
  box-shadow: -6px 0 0 rgba(60, 50, 44, 0.14);
}
.qc-drawer-mask.is-ltr .qc-drawer-panel {
  border-left: none;
  border-right: 3px solid var(--qc-ink);
  box-shadow: 6px 0 0 rgba(60, 50, 44, 0.14);
}
.qc-drawer__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 18px;
  border-bottom: 2px dashed var(--qc-line-soft);
}
.qc-drawer__title {
  margin: 0;
  font-size: 16px;
  font-weight: 800;
}
.qc-drawer__close {
  border: none;
  background: transparent;
  padding: 4px;
  color: var(--qc-ink-soft);
  cursor: pointer;
}
.qc-drawer__body {
  flex: 1;
  overflow-y: auto;
  padding: 18px;
  font-size: 13px;
  line-height: 1.65;
}
.qc-drawer__footer {
  padding: 12px 18px;
  border-top: 2px dashed var(--qc-line-soft);
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>

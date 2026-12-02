<template>
  <Teleport to="body">
    <div v-if="modelValue" class="qc-dialog-mask" @click.self="closeOnClickModal && close()">
      <div class="qc-dialog-wrap" :style="{ width: width }">
        <QcSurface fill="var(--qc-paper)" :stroke-width="3.2" :radius="18" :seed="`dlg-${uid}`" shadow>
          <div class="qc-dialog">
            <div class="qc-dialog__header">
              <h3 class="qc-dialog__title">{{ title }}</h3>
              <button type="button" class="qc-dialog__close" aria-label="关闭" @click="close">
                <QcIcon name="close" :size="16" />
              </button>
            </div>
            <div class="qc-dialog__body">
              <slot />
            </div>
            <div v-if="$slots.footer" class="qc-dialog__footer">
              <slot name="footer" />
            </div>
          </div>
        </QcSurface>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcIcon from '../../core/QcIcon.vue'

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    title?: string
    width?: string
    closeOnClickModal?: boolean
  }>(),
  {
    title: '提示',
    width: 'min(480px, 92vw)',
    closeOnClickModal: true
  }
)

const emit = defineEmits<{
  'update:modelValue': [val: boolean]
  close: []
}>()

const uid = useId()

function close() {
  emit('update:modelValue', false)
  emit('close')
}

function onKeydown(e: KeyboardEvent) {
  if (props.modelValue && e.key === 'Escape') {
    close()
  }
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
</script>

<style scoped>
.qc-dialog-mask {
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(60, 50, 44, 0.36);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}
.qc-dialog-wrap {
  max-width: 100%;
  animation: qc-dlg-in 0.18s cubic-bezier(0.34, 1.56, 0.64, 1);
}
@keyframes qc-dlg-in {
  from {
    opacity: 0;
    transform: scale(0.94) translateY(8px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}
.qc-dialog__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
  border-bottom: 2px dashed var(--qc-line-soft);
}
.qc-dialog__title {
  margin: 0;
  font-size: 16px;
  font-weight: 800;
  color: var(--qc-ink);
}
.qc-dialog__close {
  border: none;
  background: transparent;
  padding: 4px;
  color: var(--qc-ink-soft);
  cursor: pointer;
}
.qc-dialog__close:hover {
  color: var(--qc-danger);
}
.qc-dialog__body {
  padding: 18px;
  font-size: 13px;
  line-height: 1.65;
  color: var(--qc-ink);
}
.qc-dialog__footer {
  padding: 12px 18px;
  border-top: 2px dashed var(--qc-line-soft);
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>

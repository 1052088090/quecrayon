<template>
  <QcSurface
    tag="span"
    inline
    :fill="fillColor"
    :stroke-width="2.2"
    :radius="round ? 16 : 8"
    :seed="`tag-${uid}`"
    class="qc-tag"
    :class="`qc-tag--${size}`"
  >
    <span class="qc-tag__inner">
      <slot />
      <button
        v-if="closable"
        type="button"
        class="qc-tag__close"
        aria-label="关闭"
        @click.stop="emit('close')"
      >
        <QcIcon name="close" :size="11" />
      </button>
    </span>
  </QcSurface>
</template>

<script setup lang="ts">
import { computed, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcIcon from '../../core/QcIcon.vue'
import type { QcSemanticType, QcSize } from './QcButton.vue'

const props = withDefaults(
  defineProps<{
    type?: QcSemanticType
    size?: QcSize
    closable?: boolean
    round?: boolean
  }>(),
  {
    type: 'primary',
    size: 'default',
    closable: false,
    round: false
  }
)

const emit = defineEmits<{
  close: []
}>()

const uid = useId()

const BG_MAP: Record<QcSemanticType, string> = {
  default: 'var(--qc-paper-warm)',
  primary: 'var(--qc-primary-light)',
  success: 'var(--qc-success-light)',
  warning: 'var(--qc-warning-light)',
  danger: 'var(--qc-danger-light)',
  info: 'var(--qc-info-light)'
}

const fillColor = computed(() => BG_MAP[props.type])
</script>

<style scoped>
.qc-tag__inner {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-weight: 700;
  color: var(--qc-ink);
  line-height: 1.2;
}
.qc-tag--small .qc-tag__inner {
  padding: 2px 7px;
  font-size: 12px;
}
.qc-tag--default .qc-tag__inner {
  padding: 4px 10px;
  font-size: 12px;
}
.qc-tag--large .qc-tag__inner {
  padding: 5px 12px;
  font-size: 13px;
}
.qc-tag__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  background: transparent;
  color: var(--qc-ink-soft);
  cursor: pointer;
}
.qc-tag__close:hover {
  color: var(--qc-danger);
}
</style>

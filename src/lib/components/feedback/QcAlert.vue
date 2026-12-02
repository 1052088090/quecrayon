<template>
  <QcSurface
    v-if="visible"
    :fill="bgColor"
    :stroke-width="2.6"
    :radius="12"
    :seed="`alt-${uid}`"
    class="qc-alert"
  >
    <div class="qc-alert__inner">
      <QcIcon :name="iconName" :size="18" :color="accentColor" />
      <div class="qc-alert__text">
        <div class="qc-alert__title">{{ title }}</div>
        <div v-if="description || $slots.default" class="qc-alert__desc">
          <slot>{{ description }}</slot>
        </div>
      </div>
      <button v-if="closable" type="button" class="qc-alert__close" aria-label="关闭" @click="close">
        <QcIcon name="close" :size="13" />
      </button>
    </div>
  </QcSurface>
</template>

<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcIcon, { type QcIconName } from '../../core/QcIcon.vue'

type AlertType = 'info' | 'success' | 'warning' | 'error'

const props = withDefaults(
  defineProps<{
    title: string
    description?: string
    type?: AlertType
    closable?: boolean
  }>(),
  {
    description: '',
    type: 'info',
    closable: true
  }
)

const emit = defineEmits<{
  close: []
}>()

const uid = useId()
const visible = ref(true)

const MAP: Record<AlertType, { bg: string; accent: string; icon: QcIconName }> = {
  info: { bg: 'var(--qc-info-light)', accent: 'var(--qc-info)', icon: 'info' },
  success: { bg: 'var(--qc-success-light)', accent: 'var(--qc-success)', icon: 'success' },
  warning: { bg: 'var(--qc-warning-light)', accent: 'var(--qc-warning)', icon: 'warning' },
  error: { bg: 'var(--qc-danger-light)', accent: 'var(--qc-danger)', icon: 'error' }
}

const bgColor = computed(() => MAP[props.type].bg)
const accentColor = computed(() => MAP[props.type].accent)
const iconName = computed(() => MAP[props.type].icon)

function close() {
  visible.value = false
  emit('close')
}
</script>

<style scoped>
.qc-alert {
  width: 100%;
}
.qc-alert__inner {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 14px;
}
.qc-alert__text {
  flex: 1;
  min-width: 0;
}
.qc-alert__title {
  font-size: 13px;
  font-weight: 800;
  color: var(--qc-ink);
}
.qc-alert__desc {
  margin-top: 3px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--qc-ink-soft);
}
.qc-alert__close {
  border: none;
  background: transparent;
  padding: 2px;
  color: var(--qc-ink-soft);
  cursor: pointer;
}
</style>

<template>
  <button
    :type="nativeType"
    class="qc-button qc-interactive"
    :class="[`qc-button--${size}`, { 'is-disabled': disabled, 'is-plain': plain, 'is-round': round }]"
    :disabled="disabled"
    @click="onClick"
  >
    <QcSurface
      inline
      :fill="surfaceFill"
      :stroke="surfaceStroke"
      :stroke-width="size === 'small' ? 2.4 : 2.9"
      :radius="round ? 22 : 12"
      :seed="surfaceSeed"
      :zigzag="showZigzag"
      class="qc-button__surface"
    >
      <span class="qc-button__inner" :style="{ color: textColor }">
        <QcIcon v-if="icon" :name="icon" :size="size === 'small' ? 13 : 15" :color="textColor" />
        <slot />
      </span>
    </QcSurface>
  </button>
</template>

<script setup lang="ts">
import { computed, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcIcon, { type QcIconName } from '../../core/QcIcon.vue'

export type QcSemanticType = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
export type QcSize = 'small' | 'default' | 'large'

const props = withDefaults(
  defineProps<{
    type?: QcSemanticType
    size?: QcSize
    plain?: boolean
    round?: boolean
    disabled?: boolean
    icon?: QcIconName
    nativeType?: 'button' | 'submit' | 'reset'
  }>(),
  {
    type: 'default',
    size: 'default',
    plain: false,
    round: false,
    disabled: false,
    nativeType: 'button'
  }
)

const emit = defineEmits<{
  click: [e: MouseEvent]
}>()

const uid = useId()
const surfaceSeed = computed(() => `btn-${uid}`)

const FILL_MAP: Record<QcSemanticType, { solid: string; plain: string }> = {
  default: { solid: 'var(--qc-paper)', plain: 'var(--qc-paper-warm)' },
  primary: { solid: 'var(--qc-primary)', plain: 'var(--qc-primary-light)' },
  success: { solid: 'var(--qc-success)', plain: 'var(--qc-success-light)' },
  warning: { solid: 'var(--qc-warning)', plain: 'var(--qc-warning-light)' },
  danger: { solid: 'var(--qc-danger)', plain: 'var(--qc-danger-light)' },
  info: { solid: 'var(--qc-info)', plain: 'var(--qc-info-light)' }
}

const surfaceFill = computed(() =>
  props.plain ? FILL_MAP[props.type].plain : FILL_MAP[props.type].solid
)

const surfaceStroke = computed(() => 'var(--qc-ink)')

const textColor = computed(() => {
  if (props.plain || props.type === 'default' || props.type === 'warning') {
    return 'var(--qc-ink)'
  }
  return 'var(--qc-white)'
})

const showZigzag = computed(() => !props.plain && props.type !== 'default')

function onClick(e: MouseEvent) {
  if (props.disabled) return
  emit('click', e)
}
</script>

<style scoped>
.qc-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  background: transparent;
  font-family: inherit;
  outline: none;
}

.qc-button__inner {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-weight: 700;
  white-space: nowrap;
  line-height: 1.2;
}

.qc-button--small .qc-button__inner {
  padding: 5px 11px;
  font-size: 12px;
}

.qc-button--default .qc-button__inner {
  padding: 8px 16px;
  font-size: 13px;
}

.qc-button--large .qc-button__inner {
  padding: 10px 20px;
  font-size: 14px;
}
</style>

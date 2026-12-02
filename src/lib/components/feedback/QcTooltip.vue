<template>
  <span
    ref="triggerEl"
    class="qc-tooltip"
    @mouseenter="show = true"
    @mouseleave="show = false"
    @focusin="show = true"
    @focusout="show = false"
  >
    <slot />
    <Teleport to="body">
      <span
        v-if="show"
        ref="floatingEl"
        class="qc-tooltip__popper"
        :style="floatingStyle"
        role="tooltip"
      >
        {{ content }}
      </span>
    </Teleport>
  </span>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useFloating } from '../../core/useFloating'

const props = withDefaults(
  defineProps<{
    content: string
    placement?: 'top' | 'bottom'
  }>(),
  {
    placement: 'top'
  }
)

const triggerEl = ref<HTMLElement | null>(null)
const floatingEl = ref<HTMLElement | null>(null)
const show = ref(false)

const { floatingStyle } = useFloating(triggerEl, floatingEl, show, {
  placement: props.placement === 'bottom' ? 'bottom-center' : 'top-center',
  offset: 8
})
</script>

<style scoped>
.qc-tooltip {
  position: relative;
  display: inline-flex;
}
.qc-tooltip__popper {
  padding: 5px 10px;
  border-radius: 9px;
  background: var(--qc-ink);
  color: var(--qc-paper);
  font-family: var(--qc-font);
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  pointer-events: none;
  box-shadow: 2px 3px 0 rgba(60, 50, 44, 0.2);
}
</style>

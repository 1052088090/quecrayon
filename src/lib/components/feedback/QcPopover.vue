<template>
  <span ref="triggerEl" class="qc-popover">
    <span class="qc-popover__ref" @click="open = !open">
      <slot name="reference" />
    </span>
    <Teleport to="body">
      <div
        v-if="open"
        ref="floatingEl"
        class="qc-popover__body"
        :style="[floatingStyle, { width }]"
      >
        <QcSurface fill="var(--qc-paper)" :stroke-width="2.7" :radius="13" :seed="`pop-${uid}`" shadow>
          <div class="qc-popover__inner">
            <div v-if="title" class="qc-popover__title">{{ title }}</div>
            <div class="qc-popover__content">
              <slot />
            </div>
          </div>
        </QcSurface>
      </div>
    </Teleport>
  </span>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import { useFloating } from '../../core/useFloating'

withDefaults(
  defineProps<{
    title?: string
    width?: string
  }>(),
  {
    title: '',
    width: '240px'
  }
)

const uid = useId()
const triggerEl = ref<HTMLElement | null>(null)
const floatingEl = ref<HTMLElement | null>(null)
const open = ref(false)

const { floatingStyle } = useFloating(triggerEl, floatingEl, open, {
  placement: 'bottom-start',
  offset: 10
})

function onDocClick(e: MouseEvent) {
  const target = e.target as Node
  if (
    triggerEl.value &&
    !triggerEl.value.contains(target) &&
    (!floatingEl.value || !floatingEl.value.contains(target))
  ) {
    open.value = false
  }
}

onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))
</script>

<style scoped>
.qc-popover {
  position: relative;
  display: inline-flex;
}
.qc-popover__ref {
  display: inline-flex;
}
.qc-popover__inner {
  padding: 12px 14px;
}
.qc-popover__title {
  font-size: 13px;
  font-weight: 800;
  margin-bottom: 6px;
  color: var(--qc-ink);
}
.qc-popover__content {
  font-size: 12px;
  line-height: 1.55;
  color: var(--qc-ink-soft);
}
</style>

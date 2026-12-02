<template>
  <div ref="triggerEl" class="qc-dropdown">
    <div class="qc-dropdown__trigger" @click="open = !open">
      <slot />
    </div>
    <Teleport to="body">
      <div
        v-if="open"
        ref="floatingEl"
        class="qc-dropdown__menu-wrap"
        :style="floatingStyle"
      >
        <QcSurface fill="var(--qc-paper)" :stroke-width="2.7" :radius="12" :seed="`dd-${uid}`" shadow>
          <div class="qc-dropdown__menu">
            <button
              v-for="item in items"
              :key="item.command"
              type="button"
              class="qc-dropdown__item"
              :class="{ 'is-disabled': item.disabled, 'is-danger': item.danger }"
              :disabled="item.disabled"
              @click="choose(item)"
            >
              {{ item.label }}
            </button>
          </div>
        </QcSurface>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import { useFloating } from '../../core/useFloating'

export interface QcDropdownItem {
  label: string
  command: string
  disabled?: boolean
  danger?: boolean
}

defineProps<{
  items: QcDropdownItem[]
}>()

const emit = defineEmits<{
  command: [command: string]
}>()

const uid = useId()
const triggerEl = ref<HTMLElement | null>(null)
const floatingEl = ref<HTMLElement | null>(null)
const open = ref(false)

const { floatingStyle } = useFloating(triggerEl, floatingEl, open, {
  placement: 'bottom-start',
  offset: 8
})

function choose(item: QcDropdownItem) {
  if (item.disabled) return
  open.value = false
  emit('command', item.command)
}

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
.qc-dropdown {
  position: relative;
  display: inline-block;
}
.qc-dropdown__trigger {
  display: inline-flex;
}
.qc-dropdown__menu-wrap {
  min-width: 152px;
}
.qc-dropdown__menu {
  padding: 5px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.qc-dropdown__item {
  border: none;
  border-radius: 8px;
  padding: 7px 10px;
  background: transparent;
  font-family: var(--qc-font);
  font-size: 13px;
  font-weight: 700;
  color: var(--qc-ink);
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
}
.qc-dropdown__item:hover:not(:disabled) {
  background: var(--qc-primary-light);
}
.qc-dropdown__item.is-danger {
  color: var(--qc-danger);
}
</style>

<template>
  <div class="qc-bubble-row" :class="`is-${align}`">
    <div v-if="speaker" class="qc-bubble__avatar">
      <QcSurface inline fill="var(--qc-paper-warm)" :stroke-width="2.6" :radius="14" :seed="`av-${uid}`">
        <span class="qc-bubble__avatar-inner">{{ speaker.slice(0, 1) }}</span>
      </QcSurface>
    </div>

    <div class="qc-bubble__wrap">
      <div v-if="speaker" class="qc-bubble__speaker">
        <span>{{ speaker }}</span>
        <QcIcon v-if="blush" name="blush" :size="15" color="var(--qc-blush)" />
      </div>

      <div class="qc-bubble__box">
        <QcSurface
          :fill="align === 'right' ? 'var(--qc-primary-light)' : 'var(--qc-paper)'"
          :stroke-width="2.8"
          :radius="15"
          :seed="`bub-${uid}`"
          shadow
        >
          <div class="qc-bubble__text">
            {{ shownText }}
            <span v-if="typing && shownText.length < text.length" class="qc-bubble__caret" />
          </div>
        </QcSurface>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref, useId, watch } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcIcon from '../../core/QcIcon.vue'

const props = withDefaults(
  defineProps<{
    text: string
    speaker?: string
    align?: 'left' | 'right'
    typing?: boolean
    speed?: number
    blush?: boolean
  }>(),
  {
    speaker: '',
    align: 'left',
    typing: false,
    speed: 42,
    blush: false
  }
)

const uid = useId()
const shownText = ref(props.typing ? '' : props.text)
let timer: number | null = null

function startTyping() {
  if (timer) window.clearInterval(timer)
  if (!props.typing) {
    shownText.value = props.text
    return
  }
  shownText.value = ''
  let i = 0
  timer = window.setInterval(() => {
    i++
    shownText.value = props.text.slice(0, i)
    if (i >= props.text.length && timer) {
      window.clearInterval(timer)
      timer = null
    }
  }, props.speed)
}

watch(
  () => [props.text, props.typing],
  () => startTyping(),
  { immediate: true }
)

onBeforeUnmount(() => {
  if (timer) window.clearInterval(timer)
})

defineExpose({
  replay: startTyping
})
</script>

<style scoped>
.qc-bubble-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  max-width: 100%;
}
.qc-bubble-row.is-right {
  flex-direction: row-reverse;
}
.qc-bubble__avatar-inner {
  width: 36px;
  height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 900;
  color: var(--qc-ink);
}
.qc-bubble__wrap {
  max-width: min(440px, 82%);
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.qc-bubble-row.is-right .qc-bubble__wrap {
  align-items: flex-end;
}
.qc-bubble__speaker {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 800;
  color: var(--qc-ink-soft);
  padding: 0 4px;
}
.qc-bubble__text {
  padding: 10px 14px;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.6;
  color: var(--qc-ink);
  word-break: break-word;
}
.qc-bubble__caret {
  display: inline-block;
  width: 7px;
  height: 14px;
  margin-left: 2px;
  vertical-align: -2px;
  background: var(--qc-primary);
  border-radius: 2px;
  animation: qc-blink 0.8s steps(1) infinite;
}
@keyframes qc-blink {
  50% { opacity: 0; }
}
</style>

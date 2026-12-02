<template>
  <div class="qc-bwrap">
    <QcSurface fill="var(--qc-paper-warm)" :stroke-width="2.8" :radius="15" :seed="`bw-${uid}`" shadow>
      <div class="qc-bwrap__grid" :style="{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }">
        <button
          v-for="(isPopped, idx) in bubbles"
          :key="idx"
          type="button"
          class="qc-bwrap__cell"
          :class="{ 'is-popped': isPopped }"
          :aria-pressed="isPopped"
          :aria-label="isPopped ? '已捏破' : '捏破泡泡'"
          @click="pop(idx)"
        >
          <svg class="qc-icon-svg" width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <template v-if="!isPopped">
              <circle
                cx="20"
                cy="20"
                r="14.5"
                fill="var(--qc-primary-light)"
                stroke="var(--qc-ink)"
                stroke-width="2.5"
                filter="url(#qc-stroke)"
              />
              <!-- Chibi crayon highlight shine -->
              <path d="M13 15 Q16 11 21 12" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.88" />
            </template>
            <template v-else>
              <circle
                cx="20"
                cy="20"
                r="13"
                fill="var(--qc-paper)"
                stroke="var(--qc-ink)"
                stroke-width="1.8"
                stroke-dasharray="4 3"
                opacity="0.45"
                filter="url(#qc-stroke)"
              />
              <path
                d="M14 14 L26 26 M26 14 L14 26 M20 11 V29"
                stroke="var(--qc-danger)"
                stroke-width="2.1"
                stroke-linecap="round"
                opacity="0.7"
                filter="url(#qc-stroke)"
              />
            </template>
          </svg>
        </button>
      </div>
    </QcSurface>

    <div class="qc-bwrap__foot">
      <span class="qc-bwrap__stat">
        已捏破 <strong>{{ poppedCount }}</strong> / {{ total }} 个
      </span>
      <div class="qc-bwrap__actions">
        <QcCheckbox v-model="soundOn" label="清脆音效" />
        <QcButton size="small" @click="refill">换张新的</QcButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcButton from '../basic/QcButton.vue'
import QcCheckbox from '../form/QcCheckbox.vue'

const props = withDefaults(
  defineProps<{
    rows?: number
    cols?: number
  }>(),
  {
    rows: 3,
    cols: 7
  }
)

const emit = defineEmits<{
  allPopped: []
}>()

const uid = useId()
const total = computed(() => props.rows * props.cols)
const bubbles = ref<boolean[]>(Array.from({ length: props.rows * props.cols }, () => false))
const soundOn = ref(true)
let audioCtx: AudioContext | null = null

const poppedCount = computed(() => bubbles.value.filter(Boolean).length)

function playPopSound() {
  if (!soundOn.value || typeof window === 'undefined') return
  try {
    const AudioCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!audioCtx) audioCtx = new AudioCtor()
    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()
    osc.type = 'triangle'
    const now = audioCtx.currentTime
    osc.frequency.setValueAtTime(340 + Math.random() * 140, now)
    osc.frequency.exponentialRampToValueAtTime(90, now + 0.065)
    gain.gain.setValueAtTime(0.18, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07)
    osc.connect(gain)
    gain.connect(audioCtx.destination)
    osc.start(now)
    osc.stop(now + 0.075)
  } catch {
    // Ignore if audio context is blocked
  }
}

function pop(idx: number) {
  if (bubbles.value[idx]) return
  bubbles.value[idx] = true
  playPopSound()
  if (poppedCount.value === total.value) {
    emit('allPopped')
  }
}

function refill() {
  bubbles.value = Array.from({ length: total.value }, () => false)
}
</script>

<style scoped>
.qc-bwrap {
  display: inline-flex;
  flex-direction: column;
  gap: 10px;
  max-width: 100%;
}
.qc-bwrap__grid {
  display: grid;
  gap: 6px;
  padding: 12px;
}
.qc-bwrap__cell {
  width: 40px;
  height: 40px;
  padding: 0;
  border: none;
  background: transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.12s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.qc-bwrap__cell:hover:not(.is-popped) {
  transform: scale(1.1);
}
.qc-bwrap__cell:active:not(.is-popped) {
  transform: scale(0.82);
}
.qc-bwrap__cell.is-popped {
  cursor: default;
}
.qc-bwrap__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.qc-bwrap__stat {
  font-size: 12px;
  font-weight: 700;
  color: var(--qc-ink-soft);
}
.qc-bwrap__actions {
  display: flex;
  align-items: center;
  gap: 12px;
}
</style>

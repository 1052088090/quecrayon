<template>
  <QcSurface fill="var(--qc-paper)" :stroke-width="2.9" :radius="16" :seed="`wf-${uid}`" shadow class="qc-wfish">
    <div class="qc-wfish__inner">
      <div class="qc-wfish__stage" @click="knock">
        <!-- Rising floating merit particles -->
        <span
          v-for="p in particles"
          :key="p.id"
          class="qc-wfish__float"
          :style="{ left: `${p.x}%` }"
        >
          {{ p.text }}
        </span>

        <!-- Hand-drawn wooden fish & swinging mallet -->
        <svg class="qc-wfish__svg qc-icon-svg" width="164" height="128" viewBox="0 0 176 136" fill="none" aria-hidden="true">
          <!-- Wooden cushion -->
          <ellipse cx="84" cy="116" rx="54" ry="11" fill="var(--qc-primary-light)" stroke="var(--qc-ink)" stroke-width="2.6" filter="url(#qc-stroke)" />

          <!-- Wooden fish body (squishes on knock) -->
          <g class="qc-wfish__body" :class="{ 'is-bonked': bonked }">
            <path
              d="M34 86 C32 48, 60 32, 92 36 C122 40, 140 62, 136 86 C133 104, 114 114, 84 114 C54 114, 36 105, 34 86 Z"
              fill="var(--qc-warning-light)"
              stroke="var(--qc-ink)"
              stroke-width="3.2"
              stroke-linejoin="round"
              filter="url(#qc-stroke)"
            />
            <!-- Hollow carved mouth slit & circle -->
            <path d="M52 84 Q86 80 116 86" stroke="var(--qc-ink)" stroke-width="3.4" stroke-linecap="round" filter="url(#qc-stroke)" />
            <circle cx="52" cy="84" r="6" fill="var(--qc-ink)" filter="url(#qc-stroke)" />
            <!-- Cute scale swirl + highlight -->
            <path d="M74 52 Q88 46 104 54" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.75" />
            <path d="M98 66 Q106 60 114 67" stroke="var(--qc-ink)" stroke-width="2.4" stroke-linecap="round" filter="url(#qc-stroke)" />
            <!-- Blush marks on wooden fish -->
            <path d="M62 72 L65 67 M67 72 L70 67" stroke="var(--qc-blush)" stroke-width="2.4" stroke-linecap="round" filter="url(#qc-stroke)" />
          </g>

          <!-- Wooden mallet -->
          <g class="qc-wfish__mallet" :class="{ 'is-hitting': bonked }">
            <line x1="126" y1="36" x2="164" y2="14" stroke="var(--qc-ink)" stroke-width="4.2" stroke-linecap="round" filter="url(#qc-stroke)" />
            <circle cx="122" cy="38" r="10.5" fill="var(--qc-danger-light)" stroke="var(--qc-ink)" stroke-width="2.8" filter="url(#qc-stroke)" />
          </g>
        </svg>
      </div>

      <div class="qc-wfish__meta">
        <span class="qc-wfish__count">
          {{ label }}：<strong>{{ count }}</strong>
        </span>
        <div class="qc-wfish__ctrls">
          <QcCheckbox v-model="soundOn" label="敲击声" />
          <QcSwitch v-model="autoTap" active-text="自动敲" />
          <QcButton size="small" @click="count = 0">清零</QcButton>
        </div>
      </div>
    </div>
  </QcSurface>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref, useId, watch } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcButton from '../basic/QcButton.vue'
import QcCheckbox from '../form/QcCheckbox.vue'
import QcSwitch from '../form/QcSwitch.vue'

const props = withDefaults(
  defineProps<{
    label?: string
    phrases?: string[]
  }>(),
  {
    label: '摸鱼功德',
    phrases: () => ['摸鱼功德 +1', '避开符玄 +1', '暗杠欧气 +1', '卡点下班 +1']
  }
)

const emit = defineEmits<{
  knock: [count: number]
}>()

const uid = useId()
const count = ref(0)
const bonked = ref(false)
const soundOn = ref(true)
const autoTap = ref(false)
const particles = ref<{ id: number; text: string; x: number }[]>([])

let pid = 1
let bonkTimer: number | null = null
let autoTimer: number | null = null
let audioCtx: AudioContext | null = null

function playWoodSound() {
  if (!soundOn.value || typeof window === 'undefined') return
  try {
    const AudioCtor =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!audioCtx) audioCtx = new AudioCtor()
    const now = audioCtx.currentTime
    // Two resonant sine harmonics simulate a hollow wooden temple block
    const osc1 = audioCtx.createOscillator()
    const osc2 = audioCtx.createOscillator()
    const gain = audioCtx.createGain()

    osc1.type = 'sine'
    osc2.type = 'triangle'
    osc1.frequency.setValueAtTime(520, now)
    osc1.frequency.exponentialRampToValueAtTime(390, now + 0.09)
    osc2.frequency.setValueAtTime(860, now)
    osc2.frequency.exponentialRampToValueAtTime(640, now + 0.06)

    gain.gain.setValueAtTime(0.24, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14)

    osc1.connect(gain)
    osc2.connect(gain)
    gain.connect(audioCtx.destination)

    osc1.start(now)
    osc2.start(now)
    osc1.stop(now + 0.15)
    osc2.stop(now + 0.12)
  } catch {
    // Ignore blocked audio context
  }
}

function knock() {
  count.value++
  bonked.value = true
  playWoodSound()
  emit('knock', count.value)

  if (bonkTimer) window.clearTimeout(bonkTimer)
  bonkTimer = window.setTimeout(() => {
    bonked.value = false
  }, 140)

  const id = pid++
  const text = props.phrases[(count.value - 1) % props.phrases.length] || '功德 +1'
  const x = 36 + Math.round(Math.random() * 28)
  particles.value.push({ id, text, x })
  window.setTimeout(() => {
    particles.value = particles.value.filter((p) => p.id !== id)
  }, 850)
}

watch(autoTap, (on) => {
  if (autoTimer) {
    window.clearInterval(autoTimer)
    autoTimer = null
  }
  if (on) {
    knock()
    autoTimer = window.setInterval(knock, 720)
  }
})

onBeforeUnmount(() => {
  if (bonkTimer) window.clearTimeout(bonkTimer)
  if (autoTimer) window.clearInterval(autoTimer)
})
</script>

<style scoped>
.qc-wfish {
  width: min(320px, 100%);
}
.qc-wfish__inner {
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.qc-wfish__stage {
  position: relative;
  width: 100%;
  height: 142px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  cursor: pointer;
  user-select: none;
}
.qc-wfish__body {
  transform-origin: 84px 110px;
  transition: transform 0.12s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.qc-wfish__body.is-bonked {
  transform: scale(1.07, 0.91);
}
.qc-wfish__mallet {
  transform-origin: 164px 14px;
  transform: rotate(18deg);
  transition: transform 0.1s ease-out;
}
.qc-wfish__mallet.is-hitting {
  transform: rotate(-14deg);
}
.qc-wfish__float {
  position: absolute;
  top: 24px;
  transform: translateX(-50%);
  font-size: 13px;
  font-weight: 900;
  color: var(--qc-danger);
  white-space: nowrap;
  pointer-events: none;
  animation: qc-merit-rise 0.85s ease-out forwards;
}
@keyframes qc-merit-rise {
  0% {
    opacity: 0;
    transform: translate(-50%, 8px) scale(0.9);
  }
  20% {
    opacity: 1;
    transform: translate(-50%, 0) scale(1.04);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -32px) scale(0.96);
  }
}
.qc-wfish__meta {
  width: 100%;
  padding-top: 10px;
  border-top: 1.5px dashed var(--qc-line-soft);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.qc-wfish__count {
  font-size: 13px;
  font-weight: 800;
  color: var(--qc-ink);
}
.qc-wfish__count strong {
  font-size: 16px;
  color: var(--qc-primary);
  font-variant-numeric: tabular-nums;
}
.qc-wfish__ctrls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
</style>

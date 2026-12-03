<template>
  <QcSurface fill="var(--qc-paper-warm)" :stroke-width="3" :radius="16" :seed="`tp-${uid}`" shadow class="qc-tape">
    <div class="qc-tape__inner">
      <!-- Retro Hand-Drawn Cassette Shell -->
      <svg class="qc-tape__svg qc-icon-svg" viewBox="0 0 280 144" fill="none" aria-hidden="true">
        <!-- Outer body -->
        <rect x="8" y="8" width="264" height="128" rx="14" fill="var(--qc-paper)" stroke="var(--qc-ink)" stroke-width="3" filter="url(#qc-stroke)" />
        <!-- Pastel top label sticker -->
        <rect x="22" y="20" width="236" height="44" rx="8" fill="var(--qc-primary-light)" stroke="var(--qc-ink)" stroke-width="2.2" filter="url(#qc-stroke)" />
        <text x="34" y="38" fill="var(--qc-ink)" font-size="11" font-weight="800">SIDE A · {{ activeTrack.label }}</text>
        <text x="34" y="54" fill="var(--qc-ink-soft)" font-size="10" font-weight="700">{{ activeTrack.subtitle }}</text>

        <!-- Tape window -->
        <rect x="54" y="72" width="172" height="42" rx="10" fill="var(--qc-paper-deep)" stroke="var(--qc-ink)" stroke-width="2.4" filter="url(#qc-stroke)" />

        <!-- Left spinning reel -->
        <g class="qc-tape__reel" :class="{ 'is-spinning': playing }" style="transform-origin: 94px 93px;">
          <circle cx="94" cy="93" r="15" fill="var(--qc-paper)" stroke="var(--qc-ink)" stroke-width="2.5" filter="url(#qc-stroke)" />
          <circle cx="94" cy="93" r="4.5" fill="var(--qc-ink)" />
          <path d="M94 80 V87 M94 99 V106 M81 93 H88 M100 93 H107" stroke="var(--qc-ink)" stroke-width="2.2" stroke-linecap="round" />
        </g>

        <!-- Right spinning reel -->
        <g class="qc-tape__reel" :class="{ 'is-spinning': playing }" style="transform-origin: 186px 93px;">
          <circle cx="186" cy="93" r="15" fill="var(--qc-paper)" stroke="var(--qc-ink)" stroke-width="2.5" filter="url(#qc-stroke)" />
          <circle cx="186" cy="93" r="4.5" fill="var(--qc-ink)" />
          <path d="M186 80 V87 M186 99 V106 M173 93 H180 M192 93 H199" stroke="var(--qc-ink)" stroke-width="2.2" stroke-linecap="round" />
        </g>

        <!-- Tape bridge -->
        <line x1="112" y1="93" x2="168" y2="93" stroke="var(--qc-ink)" stroke-width="2.2" stroke-dasharray="4 4" opacity="0.5" />
      </svg>

      <!-- Track switcher + Playback Controls -->
      <QcSegmented v-model="trackId" :options="trackOptions" @change="onTrackChange" />

      <div class="qc-tape__controls">
        <QcButton size="small" :type="playing ? 'danger' : 'primary'" @click="togglePlay">
          {{ playing ? '暂停磁带' : '播放白噪音' }}
        </QcButton>
        <div class="qc-tape__vol">
          <span class="qc-tape__vol-label">音量</span>
          <QcSlider v-model="volume" :min="5" :max="100" unit="%" />
        </div>
      </div>
    </div>
  </QcSurface>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useId, watch } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcButton from '../basic/QcButton.vue'
import QcSlider from '../form/QcSlider.vue'
import QcSegmented from './QcSegmented.vue'

interface AmbientTrack {
  id: string
  label: string
  subtitle: string
  freq: number
  q: number
}

const TRACKS: AmbientTrack[] = [
  { id: 'rain', label: '茶馆细雨', subtitle: '低通暖雨声 · 适合专注画画', freq: 620, q: 0.5 },
  { id: 'wind', label: '仙舟微风', subtitle: '轻柔清风声 · 适合午后摸鱼', freq: 340, q: 1.4 },
  { id: 'library', label: '太卜书库', subtitle: '极轻纸面底噪 · 安心沉浸', freq: 1100, q: 0.35 }
]

const uid = useId()
const trackId = ref('rain')
const playing = ref(false)
const volume = ref(42)

const trackOptions = TRACKS.map((t) => ({ label: t.label, value: t.id }))
const activeTrack = computed(() => TRACKS.find((t) => t.id === trackId.value) || TRACKS[0])

let audioCtx: AudioContext | null = null
let noiseSource: AudioBufferSourceNode | null = null
let filterNode: BiquadFilterNode | null = null
let gainNode: GainNode | null = null

function startAudio() {
  if (typeof window === 'undefined') return
  try {
    const AudioCtor =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!audioCtx) audioCtx = new AudioCtor()
    if (audioCtx.state === 'suspended') audioCtx.resume()

    const bufferSize = audioCtx.sampleRate * 2
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate)
    const data = buffer.getChannelData(0)
    // Warm pink-ish noise
    let last = 0
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1
      data[i] = (last + 0.04 * white) / 1.04
      last = data[i]
      data[i] *= 2.8
    }

    noiseSource = audioCtx.createBufferSource()
    noiseSource.buffer = buffer
    noiseSource.loop = true

    filterNode = audioCtx.createBiquadFilter()
    filterNode.type = 'bandpass'
    filterNode.frequency.value = activeTrack.value.freq
    filterNode.Q.value = activeTrack.value.q

    gainNode = audioCtx.createGain()
    gainNode.gain.value = (volume.value / 100) * 0.25

    noiseSource.connect(filterNode)
    filterNode.connect(gainNode)
    gainNode.connect(audioCtx.destination)
    noiseSource.start()
  } catch {
    // Ignore blocked audio
  }
}

function stopAudio() {
  try {
    noiseSource?.stop()
    noiseSource?.disconnect()
  } catch {
    // Ignore
  }
  noiseSource = null
  filterNode = null
  gainNode = null
}

function togglePlay() {
  if (playing.value) {
    playing.value = false
    stopAudio()
  } else {
    playing.value = true
    startAudio()
  }
}

function onTrackChange() {
  if (filterNode && audioCtx) {
    filterNode.frequency.setTargetAtTime(activeTrack.value.freq, audioCtx.currentTime, 0.12)
    filterNode.Q.setTargetAtTime(activeTrack.value.q, audioCtx.currentTime, 0.12)
  }
}

watch(volume, (v) => {
  if (gainNode && audioCtx) {
    gainNode.gain.setTargetAtTime((v / 100) * 0.25, audioCtx.currentTime, 0.08)
  }
})

onBeforeUnmount(stopAudio)
</script>

<style scoped>
.qc-tape {
  width: min(350px, 100%);
}
.qc-tape__inner {
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.qc-tape__svg {
  width: 100%;
  max-width: 290px;
  height: auto;
  display: block;
}
.qc-tape__reel.is-spinning {
  animation: qc-reel-spin 2.4s linear infinite;
}
@keyframes qc-reel-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.qc-tape__controls {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
.qc-tape__vol {
  flex: 1;
  min-width: 140px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.qc-tape__vol-label {
  font-size: 12px;
  font-weight: 800;
  color: var(--qc-ink-soft);
  white-space: nowrap;
}
</style>

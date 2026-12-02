<template>
  <div class="qc-wheel">
    <div class="qc-wheel__stage">
      <!-- Top crayon pointer -->
      <svg class="qc-wheel__pointer qc-icon-svg" width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M14 25 L4 6 L24 6 Z"
          fill="var(--qc-danger)"
          stroke="var(--qc-ink)"
          stroke-width="2.5"
          stroke-linejoin="round"
          filter="url(#qc-stroke)"
        />
      </svg>

      <!-- Rotating wheel SVG -->
      <svg
        class="qc-wheel__svg"
        width="230"
        height="230"
        viewBox="0 0 240 240"
        :style="{ transform: `rotate(${angle}deg)` }"
        aria-label="手绘幸运转盘"
      >
        <g v-for="(seg, idx) in segments" :key="seg.label">
          <path
            :d="seg.path"
            :fill="seg.fill"
            stroke="var(--qc-ink)"
            stroke-width="2.6"
            stroke-linejoin="round"
            filter="url(#qc-stroke)"
          />
          <text
            :x="seg.tx"
            :y="seg.ty"
            :transform="`rotate(${seg.textAngle} ${seg.tx} ${seg.ty})`"
            text-anchor="middle"
            dominant-baseline="middle"
            fill="var(--qc-ink)"
            font-size="12"
            font-weight="800"
          >
            {{ seg.label }}
          </text>
        </g>
        <circle cx="120" cy="120" r="22" fill="var(--qc-paper)" stroke="var(--qc-ink)" stroke-width="3" filter="url(#qc-stroke)" />
        <text x="120" y="124" text-anchor="middle" fill="var(--qc-ink)" font-size="12" font-weight="900">转</text>
      </svg>
    </div>

    <div class="qc-wheel__side">
      <div class="qc-wheel__title">{{ title }}</div>
      <QcSurface fill="var(--qc-paper-warm)" :stroke-width="2.5" :radius="12" :seed="`wh-${uid}`">
        <div class="qc-wheel__result">
          <span class="qc-wheel__res-label">选中结果</span>
          <strong class="qc-wheel__res-val">{{ winner || '点击下方开始旋转' }}</strong>
        </div>
      </QcSurface>
      <QcButton type="primary" :disabled="spinning" @click="spin">
        {{ spinning ? '旋转中...' : '转动幸运转盘' }}
      </QcButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcButton from '../basic/QcButton.vue'

const props = withDefaults(
  defineProps<{
    title?: string
    items?: string[]
  }>(),
  {
    title: '今天下午茶喝什么？',
    items: () => ['乌龙拿铁', '抹茶奶盖', '桃桃乌龙', '手打柠檬', '冰美式', '热白开']
  }
)

const emit = defineEmits<{
  result: [item: string]
}>()

const uid = useId()
const angle = ref(0)
const spinning = ref(false)
const winner = ref('')

const FILLS = [
  'var(--qc-primary-light)',
  'var(--qc-warning-light)',
  'var(--qc-danger-light)',
  'var(--qc-success-light)',
  'var(--qc-info-light)',
  'var(--qc-paper-warm)'
]

const segments = computed(() => {
  const n = Math.max(2, props.items.length)
  const step = 360 / n
  const cx = 120
  const cy = 120
  const r = 104

  return props.items.map((label, i) => {
    const startDeg = i * step - 90
    const endDeg = startDeg + step
    const midDeg = startDeg + step / 2
    const rad = (deg: number) => (deg * Math.PI) / 180
    const x1 = cx + r * Math.cos(rad(startDeg))
    const y1 = cy + r * Math.sin(rad(startDeg))
    const x2 = cx + r * Math.cos(rad(endDeg))
    const y2 = cy + r * Math.sin(rad(endDeg))
    const largeArc = step > 180 ? 1 : 0
    const path = `M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`

    const tr = r * 0.64
    const tx = cx + tr * Math.cos(rad(midDeg))
    const ty = cy + tr * Math.sin(rad(midDeg))

    return {
      label,
      path,
      fill: FILLS[i % FILLS.length],
      tx: Number(tx.toFixed(1)),
      ty: Number(ty.toFixed(1)),
      textAngle: midDeg + 90
    }
  })
})

function spin() {
  if (spinning.value || props.items.length === 0) return
  spinning.value = true
  const n = props.items.length
  const pickIdx = Math.floor(Math.random() * n)
  const step = 360 / n
  // Segment i spans [i*step, (i+1)*step] clockwise from top (0deg)
  // To align segment center under top pointer (0deg), rotate clockwise by (360 - (pickIdx + 0.5)*step)
  const targetMod = (360 - (pickIdx + 0.5) * step + 360) % 360
  const currentMod = ((angle.value % 360) + 360) % 360
  const delta = ((targetMod - currentMod + 360) % 360) + 360 * 4
  angle.value += delta

  window.setTimeout(() => {
    spinning.value = false
    winner.value = props.items[pickIdx]
    emit('result', winner.value)
  }, 2650)
}
</script>

<style scoped>
.qc-wheel {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
}
.qc-wheel__stage {
  position: relative;
  width: 230px;
  height: 244px;
  padding-top: 14px;
  display: flex;
  justify-content: center;
}
.qc-wheel__pointer {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 4;
}
.qc-wheel__svg {
  display: block;
  transition: transform 2.6s cubic-bezier(0.16, 0.9, 0.22, 1);
}
.qc-wheel__side {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  min-width: 200px;
}
.qc-wheel__title {
  font-size: 15px;
  font-weight: 900;
  color: var(--qc-ink);
}
.qc-wheel__result {
  padding: 10px 14px;
  min-width: 196px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.qc-wheel__res-label {
  font-size: 11px;
  font-weight: 700;
  color: var(--qc-ink-soft);
}
.qc-wheel__res-val {
  font-size: 17px;
  font-weight: 900;
  color: var(--qc-danger);
}
</style>

<template>
  <div class="qc-doodle">
    <div class="qc-doodle__toolbar">
      <div class="qc-doodle__colors">
        <button
          v-for="c in swatches"
          :key="c.value"
          type="button"
          class="qc-doodle__swatch"
          :class="{ 'is-active': !erasing && activeColor === c.value }"
          :title="c.label"
          @click="pickColor(c.value)"
        >
          <svg class="qc-icon-svg" width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <circle
              v-if="!erasing && activeColor === c.value"
              cx="14"
              cy="14"
              r="12"
              fill="none"
              stroke="var(--qc-ink)"
              stroke-width="2"
              stroke-dasharray="4 3"
              filter="url(#qc-stroke)"
            />
            <circle
              cx="14"
              cy="14"
              r="8.5"
              :fill="c.value"
              stroke="var(--qc-ink)"
              stroke-width="2.2"
              filter="url(#qc-stroke)"
            />
          </svg>
        </button>
        <QcButton
          size="small"
          :type="erasing ? 'primary' : 'default'"
          @click="erasing = !erasing"
        >
          橡皮擦
        </QcButton>
      </div>

      <div class="qc-doodle__actions">
        <div class="qc-doodle__size-wrap">
          <QcSelect v-model="brushSize" size="small" :options="brushOptions" />
        </div>
        <QcButton size="small" :disabled="history.length === 0" @click="undo">撤销</QcButton>
        <QcButton size="small" @click="clear">清空</QcButton>
        <QcButton size="small" type="primary" @click="exportPng">导出 PNG</QcButton>
      </div>
    </div>

    <QcSurface fill="#fffdf8" :stroke-width="3" :radius="14" :seed="`pad-${uid}`" shadow>
      <canvas
        ref="canvasRef"
        :width="width"
        :height="height"
        class="qc-doodle__canvas"
        @pointerdown="onDown"
        @pointermove="onMove"
        @pointerup="onUp"
        @pointerleave="onUp"
      />
    </QcSurface>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcButton from '../basic/QcButton.vue'
import QcSelect from '../form/QcSelect.vue'

const props = withDefaults(
  defineProps<{
    width?: number
    height?: number
  }>(),
  {
    width: 560,
    height: 220
  }
)

const emit = defineEmits<{
  exported: [dataUrl: string]
}>()

const uid = useId()
const canvasRef = ref<HTMLCanvasElement | null>(null)

const swatches = [
  { label: '炭褐线稿', value: '#3c322c' },
  { label: '青雀青灰', value: '#729a95' },
  { label: '丝带绯红', value: '#c6696e' },
  { label: '流苏鹅黄', value: '#dfb359' },
  { label: '腮红樱粉', value: '#ef9e9e' }
]

const activeColor = ref('#3c322c')
const brushSize = ref(6)
const brushOptions = [
  { label: '细彩铅', value: 3 },
  { label: '标准蜡笔', value: 6 },
  { label: '粗油画棒', value: 11 }
]
const erasing = ref(false)
const drawing = ref(false)
const history = ref<ImageData[]>([])
let lastPt: { x: number; y: number } | null = null

function fillPaper() {
  const cvs = canvasRef.value
  if (!cvs) return
  const ctx = cvs.getContext('2d')
  if (!ctx) return
  ctx.fillStyle = '#fffdf8'
  ctx.fillRect(0, 0, props.width, props.height)
}

function pickColor(val: string) {
  erasing.value = false
  activeColor.value = val
}

function getPoint(e: PointerEvent) {
  const cvs = canvasRef.value!
  const rect = cvs.getBoundingClientRect()
  return {
    x: ((e.clientX - rect.left) / rect.width) * props.width,
    y: ((e.clientY - rect.top) / rect.height) * props.height
  }
}

/**
 * Stippled dry-crayon brush: scatters tiny translucent grains along each segment
 * to replicate dry wax crayon texture on toothy paper.
 */
function drawCrayonSegment(ctx: CanvasRenderingContext2D, a: { x: number; y: number }, b: { x: number; y: number }) {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const dist = Math.hypot(dx, dy)
  const steps = Math.max(1, Math.ceil(dist / 1.5))
  const r = erasing.value ? brushSize.value * 2.2 : brushSize.value

  ctx.fillStyle = erasing.value ? '#fffdf8' : activeColor.value

  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const cx = a.x + dx * t
    const cy = a.y + dy * t

    if (erasing.value) {
      ctx.globalAlpha = 1
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.fill()
    } else {
      const grains = Math.max(6, Math.round(r * 2.4))
      for (let g = 0; g < grains; g++) {
        const angle = Math.random() * Math.PI * 2
        const rad = Math.sqrt(Math.random()) * r
        const gx = cx + Math.cos(angle) * rad
        const gy = cy + Math.sin(angle) * rad
        ctx.globalAlpha = 0.25 + Math.random() * 0.48
        ctx.fillRect(gx, gy, 1.8, 1.8)
      }
    }
  }
  ctx.globalAlpha = 1
}

function onDown(e: PointerEvent) {
  const cvs = canvasRef.value
  if (!cvs) return
  const ctx = cvs.getContext('2d')
  if (!ctx) return

  // Snapshot for undo (cap at 15)
  history.value.push(ctx.getImageData(0, 0, props.width, props.height))
  if (history.value.length > 15) history.value.shift()

  drawing.value = true
  ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
  const pt = getPoint(e)
  lastPt = pt
  drawCrayonSegment(ctx, pt, pt)
}

function onMove(e: PointerEvent) {
  if (!drawing.value || !lastPt) return
  const cvs = canvasRef.value
  if (!cvs) return
  const ctx = cvs.getContext('2d')
  if (!ctx) return
  const pt = getPoint(e)
  drawCrayonSegment(ctx, lastPt, pt)
  lastPt = pt
}

function onUp() {
  drawing.value = false
  lastPt = null
}

function undo() {
  const cvs = canvasRef.value
  if (!cvs || history.value.length === 0) return
  const ctx = cvs.getContext('2d')
  if (!ctx) return
  const prev = history.value.pop()!
  ctx.putImageData(prev, 0, 0)
}

function clear() {
  const cvs = canvasRef.value
  if (!cvs) return
  const ctx = cvs.getContext('2d')
  if (!ctx) return
  history.value.push(ctx.getImageData(0, 0, props.width, props.height))
  fillPaper()
}

function exportPng() {
  const cvs = canvasRef.value
  if (!cvs) return
  const url = cvs.toDataURL('image/png')
  const a = document.createElement('a')
  a.href = url
  a.download = 'crayon-doodle.png'
  a.click()
  emit('exported', url)
}

onMounted(fillPaper)
</script>

<style scoped>
.qc-doodle {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  max-width: 580px;
}
.qc-doodle__toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.qc-doodle__colors,
.qc-doodle__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
}
.qc-doodle__swatch {
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  background: transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.14s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.qc-doodle__swatch:hover {
  transform: scale(1.12);
}
.qc-doodle__swatch.is-active {
  transform: scale(1.1);
}
.qc-doodle__size-wrap {
  width: 118px;
}
.qc-doodle__canvas {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 12px;
  cursor: crosshair;
  touch-action: none;
}
</style>

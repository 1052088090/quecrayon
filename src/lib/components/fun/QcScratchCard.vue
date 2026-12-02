<template>
  <div class="qc-scratch">
    <QcSurface fill="var(--qc-warning-light)" :stroke-width="3" :radius="15" :seed="`scr-${uid}`" shadow>
      <div class="qc-scratch__stage" :style="{ width: `${width}px`, height: `${height}px` }">
        <!-- Underneath prize layer -->
        <div class="qc-scratch__prize">
          <slot>
            <div class="qc-scratch__prize-title">{{ prize }}</div>
            <div v-if="subtitle" class="qc-scratch__prize-sub">{{ subtitle }}</div>
          </slot>
        </div>

        <!-- Interactive crayon wax scratch layer -->
        <canvas
          ref="canvasRef"
          :width="width"
          :height="height"
          class="qc-scratch__canvas"
          :class="{ 'is-revealed': revealed }"
          @pointerdown="onDown"
          @pointermove="onMove"
          @pointerup="onUp"
          @pointerleave="onUp"
        />
      </div>
    </QcSurface>

    <div class="qc-scratch__bar">
      <span class="qc-scratch__status">
        {{ revealed ? '已全部刮开' : `按住鼠标或手指刮开涂层（${progress}%）` }}
      </span>
      <button type="button" class="qc-scratch__reset" @click="reset">重新涂上蜡笔</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'

const props = withDefaults(
  defineProps<{
    prize?: string
    subtitle?: string
    coverText?: string
    width?: number
    height?: number
  }>(),
  {
    prize: '今日运势 · 大吉',
    subtitle: '手气爆棚，早点收工喝杯热茶吧',
    coverText: '按住这里刮开蜡笔涂层',
    width: 300,
    height: 126
  }
)

const emit = defineEmits<{
  revealed: []
}>()

const uid = useId()
const canvasRef = ref<HTMLCanvasElement | null>(null)
const drawing = ref(false)
const revealed = ref(false)
const progress = ref(0)
let moveCount = 0

function paintCover() {
  const cvs = canvasRef.value
  if (!cvs) return
  const ctx = cvs.getContext('2d')
  if (!ctx) return

  revealed.value = false
  progress.value = 0
  moveCount = 0

  ctx.globalCompositeOperation = 'source-over'
  ctx.clearRect(0, 0, props.width, props.height)

  // Base warm taupe crayon coating
  ctx.fillStyle = '#c8bcb3'
  ctx.fillRect(0, 0, props.width, props.height)

  // Hatching crayon strokes texture
  ctx.strokeStyle = 'rgba(60, 50, 44, 0.13)'
  ctx.lineWidth = 4
  ctx.lineCap = 'round'
  for (let x = -props.height; x < props.width + props.height; x += 12) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x + props.height * 0.75, props.height)
    ctx.stroke()
  }

  // Chalk speckles
  ctx.fillStyle = 'rgba(255, 253, 248, 0.35)'
  for (let i = 0; i < 240; i++) {
    const sx = (i * 73) % props.width
    const sy = (i * 41) % props.height
    ctx.fillRect(sx, sy, 2, 2)
  }

  // Prompt text on coating
  ctx.fillStyle = '#3c322c'
  ctx.font = 'bold 14px "PingFang SC", "Microsoft YaHei", sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(props.coverText, props.width / 2, props.height / 2)
}

function scratchAt(clientX: number, clientY: number) {
  const cvs = canvasRef.value
  if (!cvs) return
  const ctx = cvs.getContext('2d')
  if (!ctx) return
  const rect = cvs.getBoundingClientRect()
  const x = ((clientX - rect.left) / rect.width) * props.width
  const y = ((clientY - rect.top) / rect.height) * props.height

  ctx.globalCompositeOperation = 'destination-out'
  ctx.beginPath()
  ctx.arc(x, y, 20, 0, Math.PI * 2)
  ctx.fill()

  moveCount++
  if (moveCount % 6 === 0) checkProgress()
}

function checkProgress() {
  const cvs = canvasRef.value
  if (!cvs) return
  const ctx = cvs.getContext('2d')
  if (!ctx) return
  const data = ctx.getImageData(0, 0, props.width, props.height).data
  let cleared = 0
  const total = data.length / 16 // sample every 4th pixel
  for (let i = 3; i < data.length; i += 16) {
    if (data[i] < 40) cleared++
  }
  const pct = Math.min(100, Math.round((cleared / total) * 100))
  progress.value = pct
  if (pct >= 52 && !revealed.value) {
    revealed.value = true
    progress.value = 100
    emit('revealed')
  }
}

function onDown(e: PointerEvent) {
  if (revealed.value) return
  drawing.value = true
  ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
  scratchAt(e.clientX, e.clientY)
}

function onMove(e: PointerEvent) {
  if (!drawing.value || revealed.value) return
  scratchAt(e.clientX, e.clientY)
}

function onUp() {
  if (drawing.value) {
    drawing.value = false
    checkProgress()
  }
}

function reset() {
  paintCover()
}

onMounted(paintCover)
</script>

<style scoped>
.qc-scratch {
  display: inline-flex;
  flex-direction: column;
  gap: 8px;
  max-width: 100%;
}
.qc-scratch__stage {
  position: relative;
  max-width: 100%;
  border-radius: 13px;
  overflow: hidden;
  user-select: none;
  touch-action: none;
}
.qc-scratch__prize {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 14px;
  text-align: center;
  gap: 4px;
}
.qc-scratch__prize-title {
  font-size: 20px;
  font-weight: 900;
  color: var(--qc-danger);
}
.qc-scratch__prize-sub {
  font-size: 12px;
  font-weight: 700;
  color: var(--qc-ink-soft);
}
.qc-scratch__canvas {
  position: relative;
  z-index: 2;
  display: block;
  width: 100%;
  height: 100%;
  cursor: crosshair;
  transition: opacity 0.32s ease;
}
.qc-scratch__canvas.is-revealed {
  opacity: 0;
  pointer-events: none;
}
.qc-scratch__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 12px;
}
.qc-scratch__status {
  color: var(--qc-ink-soft);
  font-weight: 700;
}
.qc-scratch__reset {
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 12px;
  font-weight: 800;
  color: var(--qc-primary);
  text-decoration: underline;
  cursor: pointer;
}
</style>

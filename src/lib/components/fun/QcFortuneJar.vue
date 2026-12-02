<template>
  <div class="qc-fortune">
    <div class="qc-fortune__visual">
      <!-- Hand-drawn Fortune Cylinder + Bamboo Sticks -->
      <svg
        class="qc-fortune__jar qc-icon-svg"
        :class="{ 'is-shaking': shaking }"
        width="124"
        height="136"
        viewBox="0 0 124 136"
        fill="none"
        aria-hidden="true"
      >
        <!-- Static bamboo sticks inside -->
        <rect x="40" y="18" width="9" height="44" rx="3" transform="rotate(-11 40 18)" fill="var(--qc-warning-light)" stroke="var(--qc-ink)" stroke-width="2.2" filter="url(#qc-stroke)" />
        <rect x="74" y="16" width="9" height="44" rx="3" transform="rotate(10 74 16)" fill="var(--qc-warning-light)" stroke="var(--qc-ink)" stroke-width="2.2" filter="url(#qc-stroke)" />
        <!-- Popping lucky stick -->
        <g class="qc-fortune__pop-stick" :class="{ 'is-popped': Boolean(result) && !shaking }">
          <rect x="57" y="14" width="11" height="48" rx="3.5" fill="var(--qc-danger-light)" stroke="var(--qc-ink)" stroke-width="2.3" filter="url(#qc-stroke)" />
          <line x1="62.5" y1="20" x2="62.5" y2="34" stroke="var(--qc-danger)" stroke-width="2.5" stroke-linecap="round" />
        </g>

        <!-- Jar body -->
        <path
          d="M28 52 L96 52 L90 122 C89 128, 35 128, 34 122 Z"
          fill="var(--qc-paper-warm)"
          stroke="var(--qc-ink)"
          stroke-width="3"
          stroke-linejoin="round"
          filter="url(#qc-stroke)"
        />
        <!-- Jar rim -->
        <ellipse cx="62" cy="52" rx="34" ry="8" fill="var(--qc-paper-deep)" stroke="var(--qc-ink)" stroke-width="2.8" filter="url(#qc-stroke)" />
        <!-- Red diamond label on jar -->
        <polygon points="62,68 78,84 62,100 46,84" fill="var(--qc-danger)" stroke="var(--qc-ink)" stroke-width="2.3" stroke-linejoin="round" filter="url(#qc-stroke)" />
        <text x="62" y="89" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="900">签</text>
      </svg>

      <button type="button" class="qc-fortune__btn qc-interactive" :disabled="shaking" @click="draw">
        <QcSurface inline fill="var(--qc-danger)" :stroke-width="2.7" :radius="12" :seed="`fj-${uid}`" zigzag>
          <span class="qc-fortune__btn-text">{{ shaking ? '摇签中...' : '摇一摇抽签' }}</span>
        </QcSurface>
      </button>
    </div>

    <!-- Drawn fortune slip -->
    <div class="qc-fortune__slip">
      <QcSurface fill="var(--qc-paper)" :stroke-width="2.8" :radius="14" :seed="`fjs-${uid}`" shadow>
        <div v-if="result" class="qc-fortune__slip-body">
          <div class="qc-fortune__rank">{{ result.rank }}</div>
          <div class="qc-fortune__poem">{{ result.poem }}</div>
          <div class="qc-fortune__tip">解签：{{ result.tip }}</div>
        </div>
        <div v-else class="qc-fortune__slip-empty">
          点击左侧「摇一摇抽签」，看看今天的手气签文吧
        </div>
      </QcSurface>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'

export interface FortuneSlip {
  rank: string
  poem: string
  tip: string
}

const SLIPS: FortuneSlip[] = [
  { rank: '上上签', poem: '云开见明月，落笔自生花', tip: '灵感在线，今天写的代码与画稿一遍过。' },
  { rank: '大吉', poem: '清风徐来处，好牌自上手', tip: '适合推进搁置已久的小想法，会有意外收获。' },
  { rank: '摸鱼吉', poem: '偷得浮生半日闲，热茶一杯胜神仙', tip: '记得按时起身活动，效率反而更高。' },
  { rank: '中吉', poem: '细水长流稳步前，小步快跑乐无边', tip: '把大任务拆成三张便利贴，逐个划掉最爽快。' },
  { rank: '小吉', poem: '微雨润纸墨，静待晴光来', tip: '别急着下结论，放一放再看会有更好的方案。' }
]

const emit = defineEmits<{
  draw: [slip: FortuneSlip]
}>()

const uid = useId()
const shaking = ref(false)
const result = ref<FortuneSlip | null>(SLIPS[0])

function draw() {
  if (shaking.value) return
  shaking.value = true
  window.setTimeout(() => {
    const pick = SLIPS[Math.floor(Math.random() * SLIPS.length)]
    result.value = pick
    shaking.value = false
    emit('draw', pick)
  }, 620)
}
</script>

<style scoped>
.qc-fortune {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
}
.qc-fortune__visual {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.qc-fortune__jar {
  transform-origin: center bottom;
}
.qc-fortune__jar.is-shaking {
  animation: qc-jar-shake 0.14s ease-in-out infinite alternate;
}
@keyframes qc-jar-shake {
  from { transform: rotate(-9deg) translateY(0); }
  to { transform: rotate(9deg) translateY(-4px); }
}
.qc-fortune__pop-stick {
  transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.qc-fortune__pop-stick.is-popped {
  transform: translateY(-10px);
}
.qc-fortune__btn {
  border: none;
  padding: 0;
  background: transparent;
  font-family: inherit;
}
.qc-fortune__btn-text {
  display: inline-block;
  padding: 7px 14px;
  font-size: 13px;
  font-weight: 800;
  color: var(--qc-white);
}
.qc-fortune__slip {
  flex: 1;
  min-width: 220px;
  max-width: 360px;
}
.qc-fortune__slip-body {
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.qc-fortune__rank {
  display: inline-block;
  align-self: flex-start;
  padding: 2px 10px;
  border-radius: 9px;
  background: var(--qc-danger-light);
  border: 2px solid var(--qc-danger);
  color: var(--qc-danger);
  font-size: 15px;
  font-weight: 900;
}
.qc-fortune__poem {
  font-size: 14px;
  font-weight: 800;
  color: var(--qc-ink);
}
.qc-fortune__tip {
  font-size: 12px;
  line-height: 1.6;
  color: var(--qc-ink-soft);
}
.qc-fortune__slip-empty {
  padding: 22px 16px;
  font-size: 13px;
  font-weight: 700;
  color: var(--qc-ink-muted);
  text-align: center;
}
</style>

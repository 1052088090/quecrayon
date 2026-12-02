<template>
  <figure class="qc-polaroid" :style="{ '--pol-tilt': `${tilt}deg` }">
    <!-- Top hand-drawn pushpin -->
    <svg class="qc-polaroid__pin qc-icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="9" r="5.5" fill="var(--qc-danger)" stroke="var(--qc-ink)" stroke-width="2.2" filter="url(#qc-stroke)" />
      <path d="M12 14.5 L12 21" stroke="var(--qc-ink)" stroke-width="2.4" stroke-linecap="round" filter="url(#qc-stroke)" />
    </svg>

    <QcSurface fill="var(--qc-paper)" :stroke-width="2.9" :radius="10" :seed="`pol-${uid}`" shadow>
      <div class="qc-polaroid__frame">
        <div class="qc-polaroid__photo">
          <slot>
            <!-- Built-in original hand-drawn crayon scenes -->
            <svg class="qc-polaroid__art" viewBox="0 0 200 150" fill="none" aria-hidden="true">
              <template v-if="scene === 'moon'">
                <rect width="200" height="150" fill="var(--qc-info-light)" />
                <path d="M0 115 Q55 92 110 110 T200 104 V150 H0 Z" fill="var(--qc-primary-light)" stroke="var(--qc-ink)" stroke-width="2.4" filter="url(#qc-stroke)" />
                <circle cx="146" cy="44" r="22" fill="var(--qc-warning-light)" stroke="var(--qc-ink)" stroke-width="2.5" filter="url(#qc-stroke)" />
                <path d="M36 42 Q52 28 68 42 Q80 34 90 44" stroke="var(--qc-paper)" stroke-width="5" stroke-linecap="round" filter="url(#qc-stroke)" />
                <path d="M44 74 L48 64 M102 52 L106 44 M68 32 L71 26" stroke="var(--qc-warning)" stroke-width="2.6" stroke-linecap="round" filter="url(#qc-stroke)" />
              </template>
              <template v-else-if="scene === 'tea'">
                <rect width="200" height="150" fill="var(--qc-warning-light)" />
                <rect x="0" y="106" width="200" height="44" fill="var(--qc-paper-deep)" stroke="var(--qc-ink)" stroke-width="2.2" filter="url(#qc-stroke)" />
                <path d="M68 68 H126 L120 112 C119 118, 75 118, 74 112 Z" fill="var(--qc-primary-light)" stroke="var(--qc-ink)" stroke-width="2.8" stroke-linejoin="round" filter="url(#qc-stroke)" />
                <path d="M124 76 C142 76, 142 100, 122 100" fill="none" stroke="var(--qc-ink)" stroke-width="2.8" stroke-linecap="round" filter="url(#qc-stroke)" />
                <path d="M84 56 Q78 42 86 30 M102 54 Q96 40 104 28 M116 58 Q112 46 118 36" stroke="var(--qc-ink-soft)" stroke-width="2.4" stroke-linecap="round" filter="url(#qc-stroke)" />
              </template>
              <template v-else>
                <rect width="200" height="150" fill="var(--qc-danger-light)" />
                <circle cx="100" cy="86" r="36" fill="var(--qc-paper)" stroke="var(--qc-ink)" stroke-width="2.8" filter="url(#qc-stroke)" />
                <path d="M72 62 L66 36 L88 52 M128 62 L134 36 L112 52" fill="var(--qc-paper)" stroke="var(--qc-ink)" stroke-width="2.8" stroke-linejoin="round" filter="url(#qc-stroke)" />
                <circle cx="87" cy="82" r="3.2" fill="var(--qc-ink)" />
                <circle cx="113" cy="82" r="3.2" fill="var(--qc-ink)" />
                <path d="M95 92 Q100 97 105 92" stroke="var(--qc-ink)" stroke-width="2.4" stroke-linecap="round" />
                <path d="M72 90 L76 85 M77 90 L81 85 M119 90 L123 85 M124 90 L128 85" stroke="var(--qc-blush)" stroke-width="2.4" stroke-linecap="round" filter="url(#qc-stroke)" />
              </template>
            </svg>
          </slot>
        </div>

        <figcaption class="qc-polaroid__cap">
          <span class="qc-polaroid__title">{{ caption }}</span>
          <span v-if="date" class="qc-polaroid__date">{{ date }}</span>
        </figcaption>
      </div>
    </QcSurface>
  </figure>
</template>

<script setup lang="ts">
import { useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'

withDefaults(
  defineProps<{
    caption?: string
    date?: string
    scene?: 'tea' | 'moon' | 'cat'
    tilt?: number
  }>(),
  {
    caption: '午后热茶与手账',
    date: '2026.12',
    scene: 'tea',
    tilt: -2
  }
)

const uid = useId()
</script>

<style scoped>
.qc-polaroid {
  position: relative;
  margin: 0;
  padding-top: 10px;
  width: 212px;
  transform: rotate(var(--pol-tilt, -2deg));
  transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.qc-polaroid:hover {
  transform: rotate(0deg) translateY(-4px) scale(1.02);
  z-index: 4;
}
.qc-polaroid__pin {
  position: absolute;
  top: -2px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 4;
  pointer-events: none;
}
.qc-polaroid__frame {
  padding: 12px 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.qc-polaroid__photo {
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 6px;
  overflow: hidden;
  border: 2px solid var(--qc-ink);
}
.qc-polaroid__art {
  display: block;
  width: 100%;
  height: 100%;
}
.qc-polaroid__cap {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px;
}
.qc-polaroid__title {
  font-size: 13px;
  font-weight: 800;
  color: var(--qc-ink);
}
.qc-polaroid__date {
  font-size: 11px;
  font-weight: 700;
  font-family: var(--qc-font-mono);
  color: var(--qc-ink-muted);
}
</style>

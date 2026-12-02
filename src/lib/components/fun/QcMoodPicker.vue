<template>
  <div class="qc-mood">
    <div class="qc-mood__list" role="radiogroup" aria-label="心情选择">
      <button
        v-for="item in MOODS"
        :key="item.value"
        type="button"
        role="radio"
        class="qc-mood__item"
        :class="{ 'is-active': modelValue === item.value }"
        :aria-checked="modelValue === item.value"
        @click="choose(item.value)"
      >
        <svg class="qc-icon-svg" width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r="18.5"
            :fill="modelValue === item.value ? item.fill : 'var(--qc-paper)'"
            stroke="var(--qc-ink)"
            stroke-width="2.8"
            filter="url(#qc-stroke)"
          />
          <!-- Blush slashes when active -->
          <g v-if="modelValue === item.value" stroke="var(--qc-blush)" stroke-width="2.1" stroke-linecap="round">
            <path d="M11 27 L13 24 M14 27 L16 24 M32 27 L34 24 M35 27 L37 24" filter="url(#qc-stroke)" />
          </g>

          <!-- Original hand-drawn chibi face expressions (zero emojis) -->
          <template v-if="item.value === 'ecstatic'">
            <path d="M15 20 Q17.5 16.5 20 20 M28 20 Q30.5 16.5 33 20" stroke="var(--qc-ink)" stroke-width="2.5" stroke-linecap="round" />
            <path d="M18 26 Q24 33 30 26 Z" fill="var(--qc-danger-light)" stroke="var(--qc-ink)" stroke-width="2.2" stroke-linejoin="round" />
          </template>
          <template v-else-if="item.value === 'happy'">
            <circle cx="17.5" cy="20" r="2.2" fill="var(--qc-ink)" />
            <circle cx="30.5" cy="20" r="2.2" fill="var(--qc-ink)" />
            <path d="M18 26.5 Q24 31.5 30 26.5" stroke="var(--qc-ink)" stroke-width="2.4" stroke-linecap="round" />
          </template>
          <template v-else-if="item.value === 'chill'">
            <line x1="15" y1="20" x2="20" y2="20" stroke="var(--qc-ink)" stroke-width="2.5" stroke-linecap="round" />
            <line x1="28" y1="20" x2="33" y2="20" stroke="var(--qc-ink)" stroke-width="2.5" stroke-linecap="round" />
            <path d="M19 28 Q24 27 29 28" stroke="var(--qc-ink)" stroke-width="2.3" stroke-linecap="round" />
          </template>
          <template v-else-if="item.value === 'shy'">
            <path d="M15 19 L20 21 M33 19 L28 21" stroke="var(--qc-ink)" stroke-width="2.4" stroke-linecap="round" />
            <path d="M19 29 Q24 25 29 29" stroke="var(--qc-ink)" stroke-width="2.3" stroke-linecap="round" />
          </template>
          <template v-else>
            <path d="M15 18 L20 22 M20 18 L15 22 M28 18 L33 22 M33 18 L28 22" stroke="var(--qc-ink)" stroke-width="2.2" stroke-linecap="round" />
            <path d="M18 30 Q21 27 24 30 T30 30" stroke="var(--qc-ink)" stroke-width="2.3" stroke-linecap="round" />
          </template>
        </svg>
        <span class="qc-mood__label">{{ item.label }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
export type QcMoodValue = 'ecstatic' | 'happy' | 'chill' | 'shy' | 'drained'

const MOODS: { value: QcMoodValue; label: string; fill: string }[] = [
  { value: 'ecstatic', label: '元气满满', fill: 'var(--qc-warning-light)' },
  { value: 'happy', label: '悠闲开心', fill: 'var(--qc-primary-light)' },
  { value: 'chill', label: '平静发呆', fill: 'var(--qc-paper-warm)' },
  { value: 'shy', label: '有点委屈', fill: 'var(--qc-danger-light)' },
  { value: 'drained', label: '电量告急', fill: 'var(--qc-info-light)' }
]

withDefaults(
  defineProps<{
    modelValue?: QcMoodValue
  }>(),
  {
    modelValue: 'happy'
  }
)

const emit = defineEmits<{
  'update:modelValue': [val: QcMoodValue]
  change: [val: QcMoodValue]
}>()

function choose(val: QcMoodValue) {
  emit('update:modelValue', val)
  emit('change', val)
}
</script>

<style scoped>
.qc-mood__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
.qc-mood__item {
  border: 2px dashed transparent;
  border-radius: 14px;
  padding: 8px 10px;
  background: transparent;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  font-family: inherit;
  transition: transform 0.16s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.16s ease;
}
.qc-mood__item:hover {
  transform: translateY(-3px) rotate(-2deg);
  background: var(--qc-paper-warm);
}
.qc-mood__item.is-active {
  border-color: var(--qc-ink);
  background: var(--qc-paper-warm);
  transform: translateY(-2px) scale(1.05);
}
.qc-mood__label {
  font-size: 12px;
  font-weight: 800;
  color: var(--qc-ink);
}
</style>

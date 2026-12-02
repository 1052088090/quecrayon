<template>
  <div class="qc-tiledraw">
    <div class="qc-tiledraw__board">
      <button
        v-for="(suit, idx) in hand"
        :key="idx"
        type="button"
        class="qc-tile"
        :class="{ 'is-rolling': rolling[idx], 'is-locked': locked[idx], 'is-win': isWin }"
        @click="toggleLock(idx)"
      >
        <QcSurface
          :fill="locked[idx] ? 'var(--qc-warning-light)' : 'var(--qc-paper)'"
          :stroke-width="2.9"
          :radius="13"
          :seed="`tile-${uid}-${idx}`"
          shadow
        >
          <div class="qc-tile__face">
            <span class="qc-tile__corner">{{ SUIT_META[suit].label }}</span>
            <svg class="qc-icon-svg" width="44" height="44" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <!-- Suit 1: Sparrow (雀) -->
              <template v-if="suit === 'bird'">
                <ellipse cx="24" cy="27" rx="12" ry="9.5" fill="var(--qc-primary-light)" stroke="var(--qc-ink)" stroke-width="2.6" filter="url(#qc-stroke)" />
                <circle cx="31" cy="20" r="6.5" fill="var(--qc-primary-light)" stroke="var(--qc-ink)" stroke-width="2.5" filter="url(#qc-stroke)" />
                <path d="M37 20 L42 21.5 L37 23.5 Z" fill="var(--qc-warning)" stroke="var(--qc-ink)" stroke-width="2" stroke-linejoin="round" />
                <circle cx="33" cy="19" r="1.6" fill="var(--qc-ink)" />
                <path d="M12 26 L6 21 M12 29 L6 31 M20 27 Q24 22 28 27" stroke="var(--qc-ink)" stroke-width="2.3" stroke-linecap="round" filter="url(#qc-stroke)" />
              </template>
              <!-- Suit 2: Fish (鱼) -->
              <template v-else-if="suit === 'fish'">
                <path
                  d="M14 24 C19 14, 33 14, 38 24 C33 34, 19 34, 14 24 Z"
                  fill="var(--qc-danger-light)"
                  stroke="var(--qc-ink)"
                  stroke-width="2.6"
                  stroke-linejoin="round"
                  filter="url(#qc-stroke)"
                />
                <path d="M14 24 L6 16 L8 24 L6 32 Z" fill="var(--qc-danger)" stroke="var(--qc-ink)" stroke-width="2.3" stroke-linejoin="round" filter="url(#qc-stroke)" />
                <circle cx="31" cy="22" r="2" fill="var(--qc-ink)" />
                <path d="M23 19 Q21 24 23 29" stroke="var(--qc-danger)" stroke-width="2.2" stroke-linecap="round" />
              </template>
              <!-- Suit 3: Moon (月) -->
              <template v-else>
                <path
                  d="M31 11 C21 12, 15 19, 16 28 C17 35, 24 39, 32 37 C23 41, 11 36, 9 26 C7 16, 15 7, 26 9 C28 9.4, 29.8 10.1, 31 11 Z"
                  fill="var(--qc-warning-light)"
                  stroke="var(--qc-ink)"
                  stroke-width="2.6"
                  stroke-linejoin="round"
                  filter="url(#qc-stroke)"
                />
                <path d="M32 16 L33.5 19.5 L37 21 L33.5 22.5 L32 26 L30.5 22.5 L27 21 L30.5 19.5 Z" fill="var(--qc-warning)" stroke="var(--qc-ink)" stroke-width="1.6" stroke-linejoin="round" />
              </template>
            </svg>
            <span class="qc-tile__lock">{{ locked[idx] ? '已锁定' : '点此锁定' }}</span>
          </div>
        </QcSurface>
      </button>
    </div>

    <div class="qc-tiledraw__bar">
      <div class="qc-tiledraw__status">
        <span v-if="isWin" class="qc-tiledraw__win-badge">暗杠！四张「{{ SUIT_META[hand[0]].label }}」达成</span>
        <span v-else class="qc-tiledraw__hint">点击单张玉牌可锁定，再点「摸牌」凑齐四张同花色（已摸 {{ draws }} 次）</span>
      </div>
      <div class="qc-tiledraw__btns">
        <QcButton size="small" type="primary" @click="drawTiles">摸牌换张</QcButton>
        <QcButton size="small" @click="resetAll">重开一局</QcButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import QcSurface from '../../core/QcSurface.vue'
import QcButton from '../basic/QcButton.vue'

type TileSuit = 'bird' | 'fish' | 'moon'

const SUITS: TileSuit[] = ['bird', 'fish', 'moon']
const SUIT_META: Record<TileSuit, { label: string }> = {
  bird: { label: '雀' },
  fish: { label: '鱼' },
  moon: { label: '月' }
}

const emit = defineEmits<{
  win: [suit: TileSuit, draws: number]
}>()

const uid = useId()
const hand = ref<TileSuit[]>(['bird', 'fish', 'bird', 'moon'])
const locked = ref<boolean[]>([false, false, false, false])
const rolling = ref<boolean[]>([false, false, false, false])
const draws = ref(0)

const isWin = computed(() => hand.value.every((s) => s === hand.value[0]))

function randomSuit(): TileSuit {
  return SUITS[Math.floor(Math.random() * SUITS.length)]
}

function toggleLock(idx: number) {
  locked.value[idx] = !locked.value[idx]
}

function drawTiles() {
  const anyUnlocked = locked.value.some((l) => !l)
  if (!anyUnlocked) {
    locked.value = [false, false, false, false]
  }
  draws.value++
  hand.value.forEach((_, idx) => {
    if (!locked.value[idx]) {
      rolling.value[idx] = true
      window.setTimeout(() => {
        hand.value[idx] = randomSuit()
        rolling.value[idx] = false
        if (idx === 3 && isWin.value) {
          emit('win', hand.value[0], draws.value)
        }
      }, 140 + idx * 55)
    }
  })
}

function resetAll() {
  locked.value = [false, false, false, false]
  draws.value = 0
  hand.value = [randomSuit(), randomSuit(), randomSuit(), randomSuit()]
}
</script>

<style scoped>
.qc-tiledraw {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.qc-tiledraw__board {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}
.qc-tile {
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  transition: transform 0.16s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.qc-tile:hover {
  transform: translateY(-4px) rotate(-1.2deg);
}
.qc-tile.is-locked {
  transform: translateY(-3px);
}
.qc-tile.is-rolling {
  transform: translateY(-8px) scale(0.92) rotate(6deg);
}
.qc-tile.is-win {
  animation: qc-tile-bounce 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
}
@keyframes qc-tile-bounce {
  0% { transform: scale(0.92); }
  50% { transform: translateY(-8px) scale(1.06); }
  100% { transform: translateY(0) scale(1); }
}
.qc-tile__face {
  width: 82px;
  height: 108px;
  padding: 8px 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
}
.qc-tile__corner {
  align-self: flex-start;
  font-size: 12px;
  font-weight: 900;
  color: var(--qc-ink-soft);
  padding-left: 4px;
}
.qc-tile__lock {
  font-size: 11px;
  font-weight: 700;
  color: var(--qc-ink-muted);
}
.qc-tile.is-locked .qc-tile__lock {
  color: var(--qc-danger);
  font-weight: 800;
}
.qc-tiledraw__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.qc-tiledraw__hint {
  font-size: 12px;
  font-weight: 700;
  color: var(--qc-ink-soft);
}
.qc-tiledraw__win-badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 9px;
  background: var(--qc-danger-light);
  border: 2px solid var(--qc-danger);
  color: var(--qc-danger);
  font-size: 13px;
  font-weight: 900;
}
.qc-tiledraw__btns {
  display: flex;
  gap: 8px;
}
</style>

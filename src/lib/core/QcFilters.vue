<template>
  <svg width="0" height="0" style="position: fixed; pointer-events: none; z-index: -1;" aria-hidden="true">
    <defs>
      <!-- Primary rough crayon / charcoal outline filter -->
      <filter id="qc-stroke" x="-14%" y="-14%" width="128%" height="128%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.032" numOctaves="2" seed="7" result="wobble" />
        <feDisplacementMap
          in="SourceGraphic"
          in2="wobble"
          :scale="wobbleScale"
          xChannelSelector="R"
          yChannelSelector="G"
          result="wobbled"
        />
        <feTurbulence
          type="fractalNoise"
          :baseFrequency="grainFreq"
          numOctaves="3"
          seed="19"
          result="grain"
        />
        <feDisplacementMap
          in="wobbled"
          in2="grain"
          :scale="grainScale"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>

      <!-- Soft pastel watercolor / chalk fill filter -->
      <filter id="qc-wash" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="11" result="washNoise" />
        <feDisplacementMap in="SourceGraphic" in2="washNoise" scale="3.0" xChannelSelector="R" yChannelSelector="G" result="softShape" />
        <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" seed="5" result="speckle" />
        <feColorMatrix
          in="speckle"
          type="matrix"
          values="0 0 0 0 1
                  0 0 0 0 1
                  0 0 0 0 1
                  0 0 0 0.16 0"
          result="whiteGrain"
        />
        <feComposite in="whiteGrain" in2="softShape" operator="in" result="clippedGrain" />
        <feMerge>
          <feMergeNode in="softShape" />
          <feMergeNode in="clippedGrain" />
        </feMerge>
      </filter>
    </defs>
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue'

export type QcRoughness = 'pencil' | 'crayon' | 'pastel'

const props = withDefaults(
  defineProps<{
    roughness?: QcRoughness
  }>(),
  {
    roughness: 'crayon'
  }
)

const wobbleScale = computed(() => {
  if (props.roughness === 'pencil') return 1.3
  if (props.roughness === 'pastel') return 3.3
  return 2.1
})

const grainScale = computed(() => {
  if (props.roughness === 'pencil') return 1.4
  if (props.roughness === 'pastel') return 4.2
  return 2.5
})

const grainFreq = computed(() => {
  if (props.roughness === 'pencil') return 0.78
  if (props.roughness === 'pastel') return 0.42
  return 0.58
})
</script>

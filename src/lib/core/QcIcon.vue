<template>
  <svg
    class="qc-icon-svg"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <template v-if="name === 'search'">
      <circle cx="10.5" cy="10.5" r="6.2" :stroke="color" stroke-width="2.4" filter="url(#qc-stroke)" />
      <path d="M15.4 15.4 L20.2 20.2" :stroke="color" stroke-width="2.6" stroke-linecap="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'close'">
      <path d="M6.5 6.5 L17.5 17.5 M17.5 6.5 L6.5 17.5" :stroke="color" stroke-width="2.5" stroke-linecap="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'check'">
      <path d="M5 12.5 L10 17.5 L19 7" :stroke="color" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'chevron-down'">
      <path d="M5.5 9 L12 15.5 L18.5 9" :stroke="color" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'chevron-left'">
      <path d="M14.5 5.5 L8 12 L14.5 18.5" :stroke="color" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'chevron-right'">
      <path d="M9.5 5.5 L16 12 L9.5 18.5" :stroke="color" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'd-arrow-left'">
      <path d="M12.5 5.5 L6.5 12 L12.5 18.5 M17.5 5.5 L11.5 12 L17.5 18.5" :stroke="color" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'd-arrow-right'">
      <path d="M6.5 5.5 L12.5 12 L6.5 18.5 M11.5 5.5 L17.5 12 L11.5 18.5" :stroke="color" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'calendar'">
      <rect x="3.5" y="5.5" width="17" height="15" rx="3" :stroke="color" stroke-width="2.3" filter="url(#qc-stroke)" />
      <path d="M8 3.5 V7.5 M16 3.5 V7.5 M3.5 10.5 H20.5" :stroke="color" stroke-width="2.3" stroke-linecap="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'plus'">
      <path d="M12 5 V19 M5 12 H19" :stroke="color" stroke-width="2.6" stroke-linecap="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'edit'">
      <path d="M4.5 19.5 L8.5 18.5 L19 8 L16 5 L5.5 15.5 Z" :stroke="color" stroke-width="2.2" stroke-linejoin="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'trash'">
      <path d="M5 7 H19 M9 7 V4.8 H15 V7 M7 7 L8 19.5 H16 L17 7" :stroke="color" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'info'">
      <circle cx="12" cy="12" r="8.5" :stroke="color" stroke-width="2.3" filter="url(#qc-stroke)" />
      <path d="M12 11 V16.2 M12 7.8 V8.2" :stroke="color" stroke-width="2.6" stroke-linecap="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'success'">
      <circle cx="12" cy="12" r="8.5" :stroke="color" stroke-width="2.3" filter="url(#qc-stroke)" />
      <path d="M8.2 12.2 L10.8 14.8 L16 9.2" :stroke="color" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'warning'">
      <path d="M12 4 L20.5 19 H3.5 Z" :stroke="color" stroke-width="2.3" stroke-linejoin="round" filter="url(#qc-stroke)" />
      <path d="M12 10 V14 M12 16.5 V16.8" :stroke="color" stroke-width="2.4" stroke-linecap="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'error'">
      <circle cx="12" cy="12" r="8.5" :stroke="color" stroke-width="2.3" filter="url(#qc-stroke)" />
      <path d="M9 9 L15 15 M15 9 L9 15" :stroke="color" stroke-width="2.4" stroke-linecap="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'star'">
      <path d="M12 3.5 L14.6 9 L20.5 9.6 L16 13.7 L17.3 19.6 L12 16.6 L6.7 19.6 L8 13.7 L3.5 9.6 L9.4 9 Z" :stroke="color" stroke-width="2.2" stroke-linejoin="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'sparkle'">
      <path d="M6 15 L11 4.5 M13 18.5 L20.5 12" :stroke="color" stroke-width="2.8" stroke-linecap="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'blush'">
      <path d="M5 16 L8.5 8 M11 16 L14.5 8 M17 16 L20.5 8" :stroke="color" stroke-width="2.5" stroke-linecap="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'copy'">
      <rect x="8.5" y="8.5" width="11" height="11" rx="2.5" :stroke="color" stroke-width="2.2" filter="url(#qc-stroke)" />
      <path d="M15.5 8.5 V6 C15.5 5.2 14.8 4.5 14 4.5 H6 C5.2 4.5 4.5 5.2 4.5 6 V14 C4.5 14.8 5.2 15.5 6 15.5 H8.5" :stroke="color" stroke-width="2.2" stroke-linecap="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'menu'">
      <path d="M4.5 7 H19.5 M4.5 12 H19.5 M4.5 17 H19.5" :stroke="color" stroke-width="2.5" stroke-linecap="round" filter="url(#qc-stroke)" />
    </template>

    <template v-else-if="name === 'tile'">
      <rect x="5.5" y="3.5" width="13" height="17" rx="3" :stroke="color" stroke-width="2.2" filter="url(#qc-stroke)" />
      <path d="M9 10 H15 M12 8 V16 M9.5 14 H14.5" :stroke="color" stroke-width="2.1" stroke-linecap="round" filter="url(#qc-stroke)" />
    </template>
  </svg>
</template>

<script setup lang="ts">
export type QcIconName =
  | 'search'
  | 'close'
  | 'check'
  | 'chevron-down'
  | 'chevron-left'
  | 'chevron-right'
  | 'd-arrow-left'
  | 'd-arrow-right'
  | 'calendar'
  | 'plus'
  | 'edit'
  | 'trash'
  | 'info'
  | 'success'
  | 'warning'
  | 'error'
  | 'star'
  | 'sparkle'
  | 'blush'
  | 'copy'
  | 'menu'
  | 'tile'

withDefaults(
  defineProps<{
    name: QcIconName
    size?: number | string
    color?: string
  }>(),
  {
    size: 16,
    color: 'currentColor'
  }
)
</script>

<style scoped>
.qc-icon-svg {
  display: inline-block;
  flex-shrink: 0;
  vertical-align: middle;
}
</style>

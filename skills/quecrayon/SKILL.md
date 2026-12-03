---
name: quecrayon
description: Build Vue 3 + TypeScript interfaces with the QueCrayon (`quecrayon`) hand-drawn crayon and pastel storybook UI component library. Use when installing or configuring `quecrayon`, importing `Qc*` components, fixing missing SVG crayon borders (`QcFilters`), switching palettes (`qingque`, `fuxuan`, `huohuo`), or building forms, calendars, tables, modals, and playful hand-drawn widgets with `quecrayon`.
---

# QueCrayon (`quecrayon`)

QueCrayon (雀绘) is a Vue 3 + TypeScript UI component library rendered with live SVG crayon displacement filters (`#qc-stroke`, `#qc-wash`), offset pastel fills, and hand-drawn SVG icons (zero system emojis).

## Quick Setup

Install the package (Vue `>=3.4.0` peer dependency):

```bash
npm install quecrayon
```

Import the stylesheet once in `src/main.ts` and register either globally or per-component:

```ts
import { createApp } from 'vue'
import QueCrayon from 'quecrayon'
import 'quecrayon/style.css'
import App from './App.vue'

createApp(App).use(QueCrayon).mount('#app')
```

Or import individual components and types:

```ts
import { QcButton, QcFilters, QcMessage, type QcFormRules } from 'quecrayon'
import 'quecrayon/style.css'
```

## Mandatory Root Setup

Mount `<QcFilters />` **exactly once** near the root of `App.vue`. All `Qc*` borders, icons, and watercolor washes reference SVG filter IDs `#qc-stroke` and `#qc-wash` injected by `<QcFilters />`. Without it, hand-drawn strokes and icons will lose their crayon texture or fail to render.

```vue
<template>
  <div class="qc-paper-grain" :data-qc-palette="palette" :data-qc-boil="boil ? 'on' : 'off'">
    <QcFilters :roughness="roughness" />
    <RouterView />
  </div>
</template>
```

Set `data-qc-palette` and `data-qc-boil` on `document.documentElement` as well whenever you use Teleported overlays (`QcDialog`, `QcDrawer`, `QcMessage`, `QcSelect`, `QcDatePicker`, `QcPopover`, `QcTooltip`) so portals inherit the active palette and boil state:

```ts
document.documentElement.setAttribute('data-qc-palette', palette) // 'qingque' | 'fuxuan' | 'huohuo'
document.documentElement.setAttribute('data-qc-boil', boil ? 'on' : 'off')
```

## Theme Tokens & Presets

- **Palettes** (`data-qc-palette`):
  - `qingque` (default): warm paper `#fffdf8`, teal-jade primary `#729a95`, deep brown ink `#3c322c`
  - `fuxuan`: lavender paper `#fefbff`, dusty rose primary `#c87fa4`, plum ink `#3f2d3e`
  - `huohuo`: mint paper `#fbfffc`, pine-mint primary `#6aa68c`, forest ink `#2f3b36`
- **Brush roughness** (`<QcFilters roughness="..." />`): `'pencil' | 'crayon' | 'pastel'` (default `'crayon'`)
- **Hand-drawn boil** (`data-qc-boil="on"`): enables 2-frame subtle wiggle on `.qc-surface-frame` and `.qc-icon-svg` using CSS `translate`/`rotate` (safe alongside `transform`).
- **Paper grain utility**: add class `.qc-paper-grain` on page containers for subtle dot-grain paper texture.
- **Core CSS variables**: `--qc-ink`, `--qc-ink-soft`, `--qc-ink-muted`, `--qc-line-soft`, `--qc-paper`, `--qc-paper-warm`, `--qc-paper-deep`, `--qc-primary`, `--qc-primary-light`, `--qc-success`, `--qc-warning`, `--qc-danger`, `--qc-info`, `--qc-blush`, `--qc-white`, `--qc-font`, `--qc-font-mono`, `--qc-shadow-float`.

## Component Catalog (57 Exports)

Read the matching reference file before writing non-trivial props, slots, or TypeScript types for a category:

- **Core, Basic & Form (18 components)** → read [`references/core-basic-form.md`](references/core-basic-form.md)
  - Core: `QcFilters`, `QcSurface`, `QcIcon`
  - Basic: `QcButton`, `QcTag`, `QcBadge`, `QcDivider`, `QcScrollbar`
  - Form: `QcInput`, `QcSelect`, `QcCheckbox`, `QcRadioGroup`, `QcSwitch`, `QcSlider`, `QcDatePicker`, `QcForm`, `QcFormItem`, `QcMarkdownEditor`
- **Data, Navigation & Feedback (21 exports)** → read [`references/data-nav-feedback.md`](references/data-nav-feedback.md)
  - Data & Code/Markdown: `QcCard`, `QcTable`, `QcPagination`, `QcProgress`, `QcCalendar`, `QcJournalCalendar`, `QcEmpty`, `QcCodeBlock`, `QcMarkdownViewer`
  - Navigation: `QcTabs`, `QcMenu`, `QcBreadcrumb`, `QcDropdown`, `QcSteps`
  - Feedback: `QcDialog`, `QcDrawer`, `QcAlert`, `QcTooltip`, `QcPopover`, `QcMessage`
- **Fun Interactive Widgets (18 components)** → read [`references/fun-components.md`](references/fun-components.md)
  - `QcTileDraw`, `QcGachaWheel`, `QcPomodoro`, `QcBubbleWrap`, `QcFlipCard`, `QcPolaroid`, `QcTearCalendar`, `QcFortuneJar`, `QcDoodlePad`, `QcTicket`, `QcMoodPicker`, `QcStickyNote`, `QcScratchCard`, `QcStamp`, `QcRate`, `QcSegmented`, `QcSpeechBubble`, `QcTimeline`

## Authoring Rules

1. **Always include `import 'quecrayon/style.css'` and one `<QcFilters />`** at app root.
2. **Use `QcSurface` for custom hand-drawn boxes** rather than applying `filter: url(#qc-stroke)` directly to containers with text — `QcSurface` isolates the filtered SVG frame from crisp text content.
3. **Pass a stable `seed` prop** when rendering `QcSurface` inside loops or SSR-sensitive views for deterministic border wobble.
4. **Use `QcIcon` names instead of emojis** — 22 built-in icons are available (`search`, `close`, `check`, `chevron-down`, `chevron-left`, `chevron-right`, `d-arrow-left`, `d-arrow-right`, `calendar`, `plus`, `edit`, `trash`, `info`, `success`, `warning`, `error`, `star`, `sparkle`, `blush`, `copy`, `menu`, `tile`).
5. **For form validation**, bind `:model` and `:rules` (`QcFormRules`) on `<QcForm>`, match `prop` on `<QcFormItem>`, and call `formRef.value?.validate()` (returns `boolean`) on submit.

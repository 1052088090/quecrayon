# QueCrayon Reference: Fun Interactive Widgets (18 Components)

All widgets below are pure Vue + SVG/Canvas/Web Audio with zero external dependencies and inherit active QueCrayon palettes automatically.

### `QcTileDraw`
Qingque-inspired 4-tile Celestial Jade draw machine (lock matching suits and draw until 4-of-a-kind Kong).
- **Emits**: `win(suit: 'bird' | 'fish' | 'moon', draws: number)`.

### `QcGachaWheel`
Smooth spinning hand-drawn decision wheel.
- **Props**: `title?: string`, `items?: string[]`.
- **Emits**: `result(item: string)`.

### `QcPomodoro`
Hand-drawn circular progress Pomodoro/break timer (includes a 15-second demo preset).
- **Emits**: `finish(mode: string)`.

### `QcBubbleWrap`
Poppable crayon bubble sheet with synthesized Web Audio pop sound and reset button.
- **Props**: `rows?: number`, `cols?: number`.
- **Emits**: `allPopped()`.

### `QcFlipCard`
3D flip card with custom front/back titles, text, fill colors, or custom slots.
- **Props**: `width?: string`, `height?: string`, `frontTitle?: string`, `frontText?: string`, `backTitle?: string`, `backText?: string`, `frontFill?: string`, `backFill?: string`.
- **Emits**: `flip(flipped: boolean)`.
- **Slots**: `front`, `back`.

### `QcPolaroid`
Pinned Polaroid photo frame with built-in crayon illustrations or custom slot content.
- **Props**: `caption?: string`, `date?: string`, `scene?: 'tea' | 'moon' | 'cat'`, `tilt?: number`.
- **Slots**: `default` (replaces built-in scene with custom image/content).

### `QcTearCalendar`
Daily tear-off desk calendar with page-flip animation and daily fortune/quote.
- **Emits**: `tear(dateStr: string)`.

### `QcFortuneJar`
Shakeable bamboo fortune stick jar.
- **Emits**: `draw(slip: FortuneSlip)` where `FortuneSlip = { rank: string; poem: string; tip: string }`.

### `QcDoodlePad`
HTML5 Canvas crayon drawing board with dry-grain brush, 5 pastel colors, brush size, eraser, undo, and PNG export.
- **Props**: `width?: number` (default `560`), `height?: number` (default `220`).
- **Emits**: `exported(dataUrl: string)`.

### `QcTicket`
Tearable stub voucher card.
- **Props**: `title: string`, `description?: string`, `code?: string`, `actionText?: string`, `tone?: QcTicketTone` (`'primary' | 'warning' | 'danger'`).
- **Emits**: `redeem(redeemed: boolean)`.

### `QcMoodPicker`
5 original hand-drawn chibi mood faces (zero emojis).
- **Props**: `modelValue?: QcMoodValue` (`'ecstatic' | 'happy' | 'chill' | 'shy' | 'drained'`).
- **Emits**: `update:modelValue(val: QcMoodValue)`, `change(val: QcMoodValue)`.

### `QcStickyNote`
Washi-taped tilted sticky note with inline editing.
- **Props**: `modelValue?: string`, `title?: string`, `tone?: StickyTone` (`'yellow' | 'teal' | 'rose' | 'cream'`), `tilt?: number`, `editable?: boolean`, `rows?: number`, `placeholder?: string`.
- **Emits**: `update:modelValue(value: string)`.
- **Slots**: `default`, `footer`.

### `QcScratchCard`
Canvas crayon scratch-off card; auto-reveals past 52% scratched and supports recoating.
- **Props**: `prize?: string`, `subtitle?: string`, `coverText?: string`, `width?: number`, `height?: number`.
- **Emits**: `revealed()`.
- **Slots**: `default`.

### `QcStamp`
Clickable rubber stamp with slam-down animation.
- **Props**: `label: string`, `subtext?: string`, `type?: QcStampType` (`'primary' | 'success' | 'warning' | 'danger'`), `rotate?: number`.
- **Emits**: `stamp()`.

### `QcRate`
Sparkle-pop rating widget in star or heart shape.
- **Props**: `modelValue?: number`, `max?: number`, `shape?: 'star' | 'heart'`, `texts?: string[]`, `showText?: boolean`, `disabled?: boolean`.
- **Emits**: `update:modelValue(val: number)`, `change(val: number)`.

### `QcSegmented`
Spring-animated sliding segmented control.
- **Props**: `modelValue: string | number`, `options: QcSegmentedOption[]` (`{ label: string; value: string | number }`).
- **Emits**: `update:modelValue`, `change`.

### `QcSpeechBubble`
Comic dialogue bubble with optional typewriter animation and blush marks.
- **Props**: `text: string`, `speaker?: string`, `align?: 'left' | 'right'`, `typing?: boolean`, `speed?: number`, `blush?: boolean`.
- **Expose**: `replay()` (restarts typewriter effect).

### `QcTimeline`
Hand-drawn vertical dashed timeline.
- **Props**: `items: QcTimelineItem[]` (`{ timestamp: string; title: string; description?: string; type?: 'primary' | 'success' | 'warning' | 'danger' | 'info' }`).

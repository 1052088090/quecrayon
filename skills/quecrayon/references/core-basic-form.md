# QueCrayon Reference: Core, Basic & Form

## Core Primitives

### `QcFilters`
Mount once at app root to define `#qc-stroke` and `#qc-wash` SVG filters.
- **Props**: `roughness?: 'pencil' | 'crayon' | 'pastel'` (default `'crayon'`).
- **Type**: `QcRoughness`.

### `QcSurface`
Adaptive hand-drawn crayon box that keeps inner text sharp while filtering only its SVG border/fill layer.
- **Props**:
  - `tag?: string` (default `'div'`)
  - `fill?: string` (CSS color/variable)
  - `stroke?: string` (default `'var(--qc-ink)'`)
  - `strokeWidth?: number`
  - `radius?: number`
  - `seed?: number | string` (deterministic jitter seed)
  - `zigzag?: boolean` (storybook white zigzag highlight at top-left)
  - `dashed?: boolean`
  - `shadow?: boolean`
  - `inline?: boolean`
  - `focusRing?: boolean`
  - `focusColor?: string`
- **Slots**: `default`.

### `QcIcon`
Pure SVG crayon-filtered icon (22 icons).
- **Props**: `name: QcIconName`, `size?: number | string`, `color?: string`.
- **Valid `QcIconName` values**: `'search' | 'close' | 'check' | 'chevron-down' | 'chevron-left' | 'chevron-right' | 'd-arrow-left' | 'd-arrow-right' | 'calendar' | 'plus' | 'edit' | 'trash' | 'info' | 'success' | 'warning' | 'error' | 'star' | 'sparkle' | 'blush' | 'copy' | 'menu' | 'tile'`.

---

## Basic Components

### `QcButton`
- **Props**:
  - `type?: QcSemanticType` (`'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'`, default `'default'`)
  - `size?: QcSize` (`'small' | 'default' | 'large'`, default `'default'`)
  - `plain?: boolean`
  - `round?: boolean`
  - `disabled?: boolean`
  - `icon?: QcIconName`
  - `nativeType?: 'button' | 'submit' | 'reset'` (default `'button'`)
- **Emits**: `click(e: MouseEvent)`.
- **Slots**: `default`.

### `QcTag`
- **Props**: `type?: QcSemanticType`, `size?: QcSize`, `closable?: boolean`, `round?: boolean`.
- **Emits**: `close()`.
- **Slots**: `default`.

### `QcBadge`
Wraps any child (including `QcButton`; interactive hover/active transforms stay synchronized).
- **Props**:
  - `value?: string | number`
  - `max?: number` (default `99`)
  - `isDot?: boolean`
  - `hidden?: boolean`
  - `type?: Exclude<QcSemanticType, 'default'>` (default `'danger'`)
- **Slots**: `default`.

### `QcDivider`
- **Props**: `dashed?: boolean`, `contentPosition?: 'left' | 'center' | 'right'`.
- **Slots**: `default`.

### `QcScrollbar`
Custom draggable crayon thumb + dashed track scrollbar.
- **Props**: `height?: string`, `maxHeight?: string`, `always?: boolean`.
- **Expose**: `update()` (recalculates thumb geometry after dynamic content changes).
- **Slots**: `default`.

---

## Form Components

### `QcInput`
- **Props**:
  - `modelValue?: string | number`
  - `type?: 'text' | 'password' | 'textarea' | 'number'` (default `'text'`)
  - `size?: QcSize`
  - `placeholder?: string`
  - `clearable?: boolean`
  - `disabled?: boolean`
  - `prefixIcon?: QcIconName`
  - `rows?: number` (for `textarea`)
  - `maxlength?: number`
  - `showWordLimit?: boolean`
  - `showBlush?: boolean` (default `true`; renders hand-drawn blush marks on focus)
- **Emits**: `update:modelValue(value: string)`, `input(value: string)`, `clear()`, `focus(e: FocusEvent)`, `blur(e: FocusEvent)`.

### `QcSelect`
- **Props**:
  - `modelValue?: string | number | null`
  - `options: QcSelectOption[]` (`{ label: string; value: string | number; disabled?: boolean }`)
  - `size?: 'small' | 'default'`
  - `placeholder?: string`
  - `clearable?: boolean`
  - `disabled?: boolean`
- **Emits**: `update:modelValue`, `change`.

### `QcCheckbox`
- **Props**: `modelValue?: boolean`, `label?: string`, `disabled?: boolean`.
- **Emits**: `update:modelValue(value: boolean)`, `change(value: boolean)`.
- **Slots**: `default` (overrides `label`).

### `QcRadioGroup`
- **Props**: `modelValue?: string | number`, `options: QcRadioOption[]` (`{ label: string; value: string | number; disabled?: boolean }`), `disabled?: boolean`.
- **Emits**: `update:modelValue`, `change`.

### `QcSwitch`
- **Props**: `modelValue?: boolean`, `activeText?: string`, `inactiveText?: string`, `disabled?: boolean`.
- **Emits**: `update:modelValue`, `change`.

### `QcSlider`
- **Props**: `modelValue?: number`, `min?: number`, `max?: number`, `step?: number`, `showValue?: boolean`, `unit?: string`, `disabled?: boolean`.
- **Emits**: `update:modelValue`, `change`.

### `QcDatePicker`
Supports single date (with year/month/date drill-down) and dual-month date range with shortcuts. Date format is `'YYYY-MM-DD'`.
- **Props**:
  - `modelValue?: string | [string, string]`
  - `type?: 'date' | 'daterange'` (default `'date'`)
  - `placeholder?: string`
  - `startPlaceholder?: string`, `endPlaceholder?: string`
  - `clearable?: boolean` (default `true`)
  - `disabled?: boolean`
  - `shortcuts?: boolean` (default `true`, for `daterange`)
  - `inlinePanel?: boolean` (default `false`; renders the calendar panel inline instead of a teleported popover)
- **Emits**: `update:modelValue`, `change`.

### `QcForm` & `QcFormItem`
- **`QcForm` Props**: `model: Record<string, unknown>`, `rules?: QcFormRules`, `labelWidth?: string`.
- **`QcForm` Emits**: `submit()`.
- **`QcForm` Expose**: `validate(): boolean`, `clearValidate(): void`.
- **`QcFormItem` Props**: `label?: string`, `prop?: string`, `required?: boolean`.
- **Rule shape (`QcFormRule`)**: `{ required?: boolean; min?: number; max?: number; message: string; trigger?: 'blur' | 'change'; validator?: (value: unknown) => boolean | string }`.

```vue
<script setup lang="ts">
import { reactive, ref } from 'vue'
import { QcButton, QcForm, QcFormItem, QcInput, type QcFormRules } from 'quecrayon'

const formRef = ref<InstanceType<typeof QcForm> | null>(null)
const model = reactive({ title: '' })
const rules: QcFormRules = {
  title: [
    { required: true, message: 'Title is required', trigger: 'blur' },
    { min: 2, message: 'At least 2 characters', trigger: 'blur' }
  ]
}
function onSubmit() {
  if (formRef.value?.validate()) { /* valid */ }
}
</script>
<template>
  <QcForm ref="formRef" :model="model" :rules="rules" label-width="96px" @submit="onSubmit">
    <QcFormItem label="Title" prop="title">
      <QcInput v-model="model.title" clearable />
    </QcFormItem>
    <QcFormItem>
      <QcButton type="primary" native-type="submit">Submit</QcButton>
    </QcFormItem>
  </QcForm>
</template>
```

### `QcMarkdownEditor`
Zero-dependency split-view Markdown editor with formatting toolbar, live preview, `Tab` indentation, `Ctrl+S` save event, copy, and `.md` export.
- **Props**:
  - `modelValue?: string`
  - `placeholder?: string`
  - `height?: string` (default `'380px'`)
  - `mode?: QcMarkdownEditorMode` (`'split' | 'edit' | 'preview'`, default `'split'`)
  - `readonly?: boolean`
  - `showToolbar?: boolean` (default `true`)
  - `showStatusBar?: boolean` (default `true`)
  - `filename?: string` (default `'quecrayon-note.md'`, used for `.md` download)
- **Emits**: `update:modelValue(value: string)`, `change(value: string)`, `save(value: string)`.

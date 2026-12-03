# QueCrayon Reference: Data, Navigation & Feedback

## Data Components

### `QcCard`
- **Props**: `header?: string`, `fill?: string`, `shadow?: boolean`.
- **Slots**: `header`, `default`, `footer`.

### `QcTable`
Outer crayon frame with lightweight inner dashed gridlines for smooth scrolling.
- **Props**:
  - `columns: QcTableColumn[]` (`{ prop: string; label: string; width?: string; align?: 'left' | 'center' | 'right' }`)
  - `data: Record<string, unknown>[]`
  - `rowKey?: string`
  - `stripe?: boolean` (default `true`)
  - `border?: boolean` (default `false`)
- **Slots**:
  - `cell-[prop]` with slot props `{ row, value, index }`
  - `empty`

```vue
<QcTable :columns="columns" :data="rows" row-key="id">
  <template #cell-status="{ value }">
    <QcTag type="success" size="small" round>{{ value }}</QcTag>
  </template>
</QcTable>
```

### `QcPagination`
- **Props**: `currentPage?: number`, `pageSize?: number`, `total: number`, `showTotal?: boolean`.
- **Emits**: `update:currentPage(page: number)`, `change(page: number)`.

### `QcProgress`
- **Props**: `percentage: number`, `status?: Exclude<QcSemanticType, 'default'>`, `strokeWidth?: number`, `showText?: boolean`.

### `QcCalendar`
Full monthly calendar with `[ Prev | Today | Next ]` header and custom day cell slot.
- **Props**: `modelValue?: string` (`'YYYY-MM-DD'`).
- **Emits**: `update:modelValue(day: string)`, `select(day: string)`.
- **Slots**: `date-cell` with `{ data: { day: string, isSelected: boolean, type: 'prev-month' | 'current-month' | 'next-month' } }`.

### `QcJournalCalendar`
Complete self-contained spiral-bound storybook journal calendar featuring 5 top wire rings, red crayon date circling, 6 hand-drawn SVG date stamps, and an interactive side panel for daily colored checklist todos.
- **Props / Emits**: Self-contained interactive widget (`<QcJournalCalendar />`). Exported item type: `QcJournalTodo` (`{ id: number; text: string; color: 'primary' | 'danger' | 'warning'; done: boolean }`).

### `QcEmpty`
- **Props**: `description?: string`.
- **Slots**: `default` (action area below description).

### `QcCodeBlock`
Zero-dependency hand-drawn syntax highlighter supporting `vue`, `html`, `ts`, `js`, `css`, `json`, `bash`, `python`, `markdown`, and `text`.
- **Props**:
  - `code: string`
  - `language?: QcCodeLanguage` (default `'ts'`)
  - `filename?: string`
  - `showLineNumbers?: boolean` (default `true`)
  - `highlightLines?: number[]` (1-based line numbers highlighted with warm crayon wash)
  - `copyable?: boolean` (default `true`)
  - `showHeader?: boolean` (default `true`)
  - `wrap?: boolean` (default `false`)
  - `maxHeight?: string`
- **Emits**: `copy(code: string)`.
- **Helper utilities**: `highlightCode(code, language)`, `highlightLinesHtml(code, language)`.

### `QcMarkdownViewer`
Zero-dependency XSS-safe GFM Markdown viewer with syntax-highlighted fenced code blocks, tables, task lists, blockquotes, and optional clickable TOC.
- **Props**:
  - `content: string`
  - `bordered?: boolean` (default `true`)
  - `title?: string`
  - `maxHeight?: string`
  - `showToc?: boolean` (default `false`)
- **Helper utilities**: `renderMarkdown(markdown)`, `extractMarkdownHeadings(markdown)`.

---

## Navigation Components

### `QcTabs`
Active tab displays an animated hand-drawn wavy crayon underline.
- **Props**: `modelValue: string`, `items: QcTabItem[]` (`{ name: string; label: string; disabled?: boolean }`).
- **Emits**: `update:modelValue(name: string)`, `change(name: string)`.
- **Slots**: `default` (panel body).

### `QcMenu`
- **Props**: `modelValue: string`, `items: QcMenuItem[]` (`{ index: string; label: string; icon?: QcIconName; disabled?: boolean }`), `mode?: 'vertical' | 'horizontal'` (default `'vertical'`).
- **Emits**: `update:modelValue(index: string)`, `select(index: string)`.

### `QcBreadcrumb`
- **Props**: `items: QcBreadcrumbItem[]` (`{ label: string; to?: string }`).
- **Emits**: `navigate(item: QcBreadcrumbItem)`.

### `QcDropdown`
- **Props**: `items: QcDropdownItem[]` (`{ label: string; command: string; danger?: boolean; disabled?: boolean }`).
- **Emits**: `command(command: string)`.
- **Slots**: `default` (trigger element).

### `QcSteps`
- **Props**: `active: number` (0-based), `items: QcStepItem[]` (`{ title: string; description?: string }`).

---

## Feedback Components

### `QcMessage` (Imperative Toast API)
Mounts a floating crayon toast into `document.body` without needing a template tag.
```ts
import { QcMessage } from 'quecrayon'

QcMessage.success('Saved!')
QcMessage.warning('Check required fields')
QcMessage.error('Request failed')
QcMessage.info('New note added')
const handle = QcMessage({ message: 'Custom', type: 'info', duration: 4000 })
handle.close()
```

### `QcDialog`
Teleported modal with ESC & backdrop close support.
- **Props**: `modelValue: boolean`, `title?: string`, `width?: string`, `closeOnClickModal?: boolean`.
- **Emits**: `update:modelValue(val: boolean)`, `close()`.
- **Slots**: `default`, `footer`.

### `QcDrawer`
Teleported slide-over panel.
- **Props**: `modelValue: boolean`, `title?: string`, `size?: string`, `direction?: 'rtl' | 'ltr'` (default `'rtl'`).
- **Emits**: `update:modelValue(val: boolean)`, `close()`.
- **Slots**: `default`, `footer`.

### `QcAlert`
- **Props**: `title: string`, `description?: string`, `type?: 'info' | 'success' | 'warning' | 'error'`, `closable?: boolean`.
- **Emits**: `close()`.
- **Slots**: `default`.

### `QcTooltip`
- **Props**: `content: string`, `placement?: 'top' | 'bottom'` (default `'top'`).
- **Slots**: `default` (trigger element).

### `QcPopover`
- **Props**: `title?: string`, `width?: string`.
- **Slots**: `reference` (trigger button/element), `default` (popover content).

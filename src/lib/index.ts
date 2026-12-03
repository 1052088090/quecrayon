import type { App, Component } from 'vue'
import './styles/theme.css'

import QcFilters from './core/QcFilters.vue'
import QcSurface from './core/QcSurface.vue'
import QcIcon from './core/QcIcon.vue'

import QcButton from './components/basic/QcButton.vue'
import QcTag from './components/basic/QcTag.vue'
import QcBadge from './components/basic/QcBadge.vue'
import QcDivider from './components/basic/QcDivider.vue'
import QcScrollbar from './components/basic/QcScrollbar.vue'

import QcInput from './components/form/QcInput.vue'
import QcSelect from './components/form/QcSelect.vue'
import QcCheckbox from './components/form/QcCheckbox.vue'
import QcRadioGroup from './components/form/QcRadioGroup.vue'
import QcSwitch from './components/form/QcSwitch.vue'
import QcSlider from './components/form/QcSlider.vue'
import QcDatePicker from './components/form/QcDatePicker.vue'
import QcForm from './components/form/QcForm.vue'
import QcFormItem from './components/form/QcFormItem.vue'
import QcMarkdownEditor from './components/form/QcMarkdownEditor.vue'

import QcCard from './components/data/QcCard.vue'
import QcTable from './components/data/QcTable.vue'
import QcPagination from './components/data/QcPagination.vue'
import QcProgress from './components/data/QcProgress.vue'
import QcCalendar from './components/data/QcCalendar.vue'
import QcJournalCalendar from './components/data/QcJournalCalendar.vue'
import QcEmpty from './components/data/QcEmpty.vue'
import QcCodeBlock from './components/data/QcCodeBlock.vue'
import QcMarkdownViewer from './components/data/QcMarkdownViewer.vue'

import QcTabs from './components/navigation/QcTabs.vue'
import QcMenu from './components/navigation/QcMenu.vue'
import QcBreadcrumb from './components/navigation/QcBreadcrumb.vue'
import QcDropdown from './components/navigation/QcDropdown.vue'
import QcSteps from './components/navigation/QcSteps.vue'

import QcDialog from './components/feedback/QcDialog.vue'
import QcDrawer from './components/feedback/QcDrawer.vue'
import QcAlert from './components/feedback/QcAlert.vue'
import QcTooltip from './components/feedback/QcTooltip.vue'
import QcPopover from './components/feedback/QcPopover.vue'
import { QcMessage } from './components/feedback/QcMessage'

import QcStickyNote from './components/fun/QcStickyNote.vue'
import QcRate from './components/fun/QcRate.vue'
import QcStamp from './components/fun/QcStamp.vue'
import QcSpeechBubble from './components/fun/QcSpeechBubble.vue'
import QcSegmented from './components/fun/QcSegmented.vue'
import QcScratchCard from './components/fun/QcScratchCard.vue'
import QcTimeline from './components/fun/QcTimeline.vue'
import QcTearCalendar from './components/fun/QcTearCalendar.vue'
import QcFortuneJar from './components/fun/QcFortuneJar.vue'
import QcDoodlePad from './components/fun/QcDoodlePad.vue'
import QcTicket from './components/fun/QcTicket.vue'
import QcMoodPicker from './components/fun/QcMoodPicker.vue'
import QcTileDraw from './components/fun/QcTileDraw.vue'
import QcGachaWheel from './components/fun/QcGachaWheel.vue'
import QcPomodoro from './components/fun/QcPomodoro.vue'
import QcFlipCard from './components/fun/QcFlipCard.vue'
import QcPolaroid from './components/fun/QcPolaroid.vue'
import QcBubbleWrap from './components/fun/QcBubbleWrap.vue'
import QcWoodenFish from './components/fun/QcWoodenFish.vue'
import QcDice from './components/fun/QcDice.vue'
import QcEnvelope from './components/fun/QcEnvelope.vue'
import QcTapePlayer from './components/fun/QcTapePlayer.vue'
import QcCheckinGrid from './components/fun/QcCheckinGrid.vue'

const components: Record<string, Component> = {
  QcFilters,
  QcSurface,
  QcIcon,
  QcButton,
  QcTag,
  QcBadge,
  QcDivider,
  QcScrollbar,
  QcInput,
  QcSelect,
  QcCheckbox,
  QcRadioGroup,
  QcSwitch,
  QcSlider,
  QcDatePicker,
  QcForm,
  QcFormItem,
  QcMarkdownEditor,
  QcCard,
  QcTable,
  QcPagination,
  QcProgress,
  QcCalendar,
  QcJournalCalendar,
  QcEmpty,
  QcCodeBlock,
  QcMarkdownViewer,
  QcTabs,
  QcMenu,
  QcBreadcrumb,
  QcDropdown,
  QcSteps,
  QcDialog,
  QcDrawer,
  QcAlert,
  QcTooltip,
  QcPopover,
  QcStickyNote,
  QcRate,
  QcStamp,
  QcSpeechBubble,
  QcSegmented,
  QcScratchCard,
  QcTimeline,
  QcTearCalendar,
  QcFortuneJar,
  QcDoodlePad,
  QcTicket,
  QcMoodPicker,
  QcTileDraw,
  QcGachaWheel,
  QcPomodoro,
  QcFlipCard,
  QcPolaroid,
  QcBubbleWrap,
  QcWoodenFish,
  QcDice,
  QcEnvelope,
  QcTapePlayer,
  QcCheckinGrid
}

export const QueCrayon = {
  install(app: App) {
    Object.entries(components).forEach(([name, comp]) => {
      app.component(name, comp)
    })
  }
}

export {
  QcFilters,
  QcSurface,
  QcIcon,
  QcButton,
  QcTag,
  QcBadge,
  QcDivider,
  QcScrollbar,
  QcInput,
  QcSelect,
  QcCheckbox,
  QcRadioGroup,
  QcSwitch,
  QcSlider,
  QcDatePicker,
  QcForm,
  QcFormItem,
  QcMarkdownEditor,
  QcCard,
  QcTable,
  QcPagination,
  QcProgress,
  QcCalendar,
  QcJournalCalendar,
  QcEmpty,
  QcCodeBlock,
  QcMarkdownViewer,
  QcTabs,
  QcMenu,
  QcBreadcrumb,
  QcDropdown,
  QcSteps,
  QcDialog,
  QcDrawer,
  QcAlert,
  QcTooltip,
  QcPopover,
  QcMessage,
  QcStickyNote,
  QcRate,
  QcStamp,
  QcSpeechBubble,
  QcSegmented,
  QcScratchCard,
  QcTimeline,
  QcTearCalendar,
  QcFortuneJar,
  QcDoodlePad,
  QcTicket,
  QcMoodPicker,
  QcTileDraw,
  QcGachaWheel,
  QcPomodoro,
  QcFlipCard,
  QcPolaroid,
  QcBubbleWrap,
  QcWoodenFish,
  QcDice,
  QcEnvelope,
  QcTapePlayer,
  QcCheckinGrid
}

export type { QcRoughness } from './core/QcFilters.vue'
export type { QcIconName } from './core/QcIcon.vue'
export type { QcSemanticType, QcSize } from './components/basic/QcButton.vue'
export type { QcSelectOption } from './components/form/QcSelect.vue'
export type { QcRadioOption } from './components/form/QcRadioGroup.vue'
export type { QcFormRule, QcFormRules } from './components/form/formContext'
export type { QcTableColumn } from './components/data/QcTable.vue'
export type { QcTabItem } from './components/navigation/QcTabs.vue'
export type { QcMenuItem } from './components/navigation/QcMenu.vue'
export type { QcBreadcrumbItem } from './components/navigation/QcBreadcrumb.vue'
export type { QcDropdownItem } from './components/navigation/QcDropdown.vue'
export type { QcStepItem } from './components/navigation/QcSteps.vue'
export type { StickyTone } from './components/fun/QcStickyNote.vue'
export type { QcStampType } from './components/fun/QcStamp.vue'
export type { QcSegmentedOption } from './components/fun/QcSegmented.vue'
export type { QcTimelineItem } from './components/fun/QcTimeline.vue'
export type { FortuneSlip } from './components/fun/QcFortuneJar.vue'
export type { QcTicketTone } from './components/fun/QcTicket.vue'
export type { QcMoodValue } from './components/fun/QcMoodPicker.vue'
export type { QcJournalTodo } from './components/data/QcJournalCalendar.vue'
export type { QcCodeLanguage } from './core/highlight'
export type { QcMarkdownHeading } from './core/markdown'
export type { QcMarkdownEditorMode } from './components/form/QcMarkdownEditor.vue'
export { highlightCode, highlightLinesHtml } from './core/highlight'
export { renderMarkdown, extractMarkdownHeadings } from './core/markdown'

export default QueCrayon

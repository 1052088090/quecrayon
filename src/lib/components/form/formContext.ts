import type { InjectionKey, Ref } from 'vue'

export interface QcFormRule {
  required?: boolean
  min?: number
  max?: number
  message: string
  trigger?: 'blur' | 'change'
  validator?: (value: unknown) => boolean | string
}

export type QcFormRules = Record<string, QcFormRule[]>

export interface QcFormItemContext {
  prop: string
  hasError: Ref<boolean>
  validate: (trigger?: 'blur' | 'change') => boolean
  clearValidate: () => void
}

export interface QcFormContext {
  model: Record<string, unknown>
  rules?: QcFormRules
  labelWidth: string
  registerItem: (item: QcFormItemContext) => void
  unregisterItem: (item: QcFormItemContext) => void
}

export const FORM_KEY: InjectionKey<QcFormContext> = Symbol('qc-form')
export const FORM_ITEM_KEY: InjectionKey<QcFormItemContext> = Symbol('qc-form-item')

<template>
  <div class="doc-page">
    <h2 class="page-title">Form 表单组件</h2>
    <p class="page-desc">提供输入框、下拉选择、复选、单选、开关、滑块，以及支持 rules 校验的 QcForm 容器。</p>

    <DemoBlock
      title="Input 输入框 & Select 下拉选择"
      description="输入框聚焦时浮现原图同款斜杠腮红；支持清空、前置图标与多行文本域字数统计。"
      :code="inputCode"
    >
      <div class="form-grid-2">
        <div class="field-box">
          <div class="field-label">基础输入框（可清空）</div>
          <QcInput v-model="demoName" placeholder="输入卜者花名..." clearable />
        </div>
        <div class="field-box">
          <div class="field-label">搜索输入框</div>
          <QcInput v-model="demoSearch" prefix-icon="search" placeholder="搜索书库玉兆或牌谱..." clearable />
        </div>
        <div class="field-box">
          <div class="field-label">下拉选择框</div>
          <QcSelect v-model="demoRole" :options="roleOptions" placeholder="选择今日去处" clearable />
        </div>
        <div class="field-box">
          <div class="field-label">多行文本域</div>
          <QcInput v-model="demoNote" type="textarea" :rows="2" :maxlength="50" show-word-limit placeholder="写点摸鱼心得..." />
        </div>
      </div>
    </DemoBlock>

    <DemoBlock
      title="Checkbox / Radio / Switch / Slider"
      description="全部使用手绘蜡笔 SVG 图形与 Q 弹过渡动效。"
      :code="controlsCode"
    >
      <div class="controls-stack">
        <div class="demo-row">
          <QcCheckbox v-model="chk1" label="自动藏好帝垣琼玉" />
          <QcCheckbox v-model="chk2" label="开启太卜查岗预警" />
          <QcCheckbox v-model="chk3" label="主动加班（禁用）" disabled />
        </div>
        <div class="demo-row">
          <QcRadioGroup v-model="radioVal" :options="paceOptions" />
        </div>
        <div class="demo-row">
          <QcSwitch v-model="switchVal" inactive-text="认真值班" active-text="已开启摸鱼模式" />
        </div>
        <div style="max-width: 380px;">
          <QcSlider v-model="sliderVal" unit="%" />
        </div>
      </div>
    </DemoBlock>

    <DemoBlock
      title="Form 表单校验（rules）"
      description="点击提交按钮可触发必填与长度校验，校验失败时蜡笔边框自动切换为绯红告警色。"
      :code="formCode"
    >
      <QcForm ref="formRef" :model="formModel" :rules="formRules" label-width="96px" @submit="submitForm">
        <QcFormItem label="牌局名称" prop="projectName">
          <QcInput v-model="formModel.projectName" placeholder="如：长乐天下午茶牌局（至少 2 字）" clearable />
        </QcFormItem>
        <QcFormItem label="牌桌主题" prop="theme">
          <QcSelect v-model="formModel.theme" :options="themeOptions" placeholder="请选择牌桌阵营色盘" />
        </QcFormItem>
        <QcFormItem label="约局备注" prop="remark">
          <QcInput v-model="formModel.remark" type="textarea" :rows="2" placeholder="可选填写，如：三缺一，带点桂花糕" />
        </QcFormItem>
        <QcFormItem label="立即开局">
          <QcSwitch v-model="formModel.publishNow" active-text="马上凑齐一桌" />
        </QcFormItem>
        <QcFormItem>
          <div class="demo-row">
            <QcButton type="primary" native-type="submit">校验并开局</QcButton>
            <QcButton @click="resetForm">重置校验</QcButton>
          </div>
        </QcFormItem>
      </QcForm>
    </DemoBlock>

    <PropTable title="QcInput / QcSelect 核心属性" :rows="inputProps" />
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import {
  QcButton,
  QcCheckbox,
  QcForm,
  QcFormItem,
  QcInput,
  QcMessage,
  QcRadioGroup,
  QcSelect,
  QcSlider,
  QcSwitch,
  type QcFormRules
} from '@/lib'
import DemoBlock from '../DemoBlock.vue'
import PropTable, { type PropRow } from '../PropTable.vue'

const demoName = ref('太卜司青雀')
const demoSearch = ref('')
const demoRole = ref('library')
const demoNote = ref('今天在书库清点完三卷玉兆，剩下的时间留给一壶热茶和帝垣琼玉。')

const roleOptions = [
  { label: '太卜司书库管理员', value: 'library' },
  { label: '长乐天茶馆常客', value: 'teahouse' },
  { label: '帝垣琼玉牌友', value: 'mahjong' },
  { label: '太卜大人贴身助理（已满员）', value: 'fuxuan', disabled: true }
]

const chk1 = ref(true)
const chk2 = ref(false)
const chk3 = ref(true)
const radioVal = ref('slack')
const paceOptions = [
  { label: '佛系摸鱼', value: 'slack' },
  { label: '稳步清卷', value: 'steady' },
  { label: '暗杠冲刺', value: 'kong' }
]
const switchVal = ref(true)
const sliderVal = ref(68)

const formRef = ref<InstanceType<typeof QcForm> | null>(null)
const formModel = reactive({
  projectName: '',
  theme: '',
  remark: '',
  publishNow: true
})

const themeOptions = [
  { label: '青雀 · 帝垣琼玉', value: 'qingque' },
  { label: '符玄 · 法眼穷观', value: 'fuxuan' },
  { label: '藿藿 · 十王判官', value: 'huohuo' }
]

const formRules: QcFormRules = {
  projectName: [
    { required: true, message: '请先填写牌局名称', trigger: 'blur' },
    { min: 2, message: '牌局名称至少需要 2 个字', trigger: 'blur' }
  ],
  theme: [{ required: true, message: '请选择一个牌桌主题色盘', trigger: 'change' }]
}

function submitForm() {
  if (formRef.value?.validate()) {
    QcMessage.success(`牌局已成立：${formModel.projectName}（${formModel.theme}）`)
  } else {
    QcMessage.warning('请先补全表单中的红框提示项，再喊牌友入座')
  }
}

function resetForm() {
  formModel.projectName = ''
  formModel.theme = ''
  formModel.remark = ''
  formRef.value?.clearValidate()
}

const inputCode = `<QcInput v-model="name" placeholder="输入卜者花名..." clearable />
<QcInput v-model="keyword" prefix-icon="search" clearable />
<QcSelect v-model="place" :options="roleOptions" clearable />`

const controlsCode = `<QcCheckbox v-model="hideTiles" label="自动藏好帝垣琼玉" />
<QcRadioGroup v-model="pace" :options="paceOptions" />
<QcSwitch v-model="slackMode" active-text="已开启摸鱼模式" />
<QcSlider v-model="progress" unit="%" />`

const formCode = `<QcForm ref="formRef" :model="formModel" :rules="formRules" @submit="submitForm">
  <QcFormItem label="牌局名称" prop="projectName">
    <QcInput v-model="formModel.projectName" clearable />
  </QcFormItem>
  <QcFormItem label="牌桌主题" prop="theme">
    <QcSelect v-model="formModel.theme" :options="themeOptions" />
  </QcFormItem>
</QcForm>`

const inputProps: PropRow[] = [
  { name: 'v-model', desc: '绑定值', type: 'string | number', defaultVal: "''" },
  { name: 'type', desc: '输入类型（QcInput）', type: "'text' | 'password' | 'textarea' | 'number'", defaultVal: "'text'" },
  { name: 'clearable', desc: '是否可一键清空', type: 'boolean', defaultVal: 'false' },
  { name: 'showBlush', desc: '聚焦时是否显示斜杠腮红', type: 'boolean', defaultVal: 'true' },
  { name: 'options', desc: '下拉选项数组（QcSelect）', type: 'QcSelectOption[]', defaultVal: '[]' }
]
</script>

<style scoped>
.page-title {
  margin: 0 0 6px;
  font-size: 22px;
  font-weight: 900;
}
.page-desc {
  margin: 0 0 18px;
  font-size: 13px;
  color: var(--qc-ink-soft);
}
.form-grid-2 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}
.field-label {
  font-size: 12px;
  font-weight: 800;
  color: var(--qc-ink-soft);
  margin-bottom: 6px;
}
.controls-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}
</style>

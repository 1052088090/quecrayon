<template>
  <div class="doc-page">
    <h2 class="page-title">Fun 趣味手绘组件（23 个）</h2>
    <p class="page-desc">
      充分发挥蜡笔涂鸦与手账风格魅力的特色交互组件：电子木鱼、手绘麻将骰子、火漆信封、复古白噪音磁带机、蜡笔打卡热力墙、青雀四连摸牌机、幸运转盘、圆环番茄钟等。
    </p>

    <DemoBlock
      title="WoodenFish 电子木鱼 & Dice 中式红点手绘骰子"
      description="点击木鱼敲击带真实 Web Audio 合成木鱼声与漂浮「摸鱼功德 +1」（支持自动敲）；右侧支持 1–3 颗中式麻将红点骰子翻滚掷点。"
      :code="fishDiceCode"
    >
      <div class="fun-pair">
        <QcWoodenFish />
        <QcDice @roll="(_, total) => QcMessage.info(`掷出总点数：${total}`)" />
      </div>
    </DemoBlock>

    <DemoBlock
      title="Envelope 火漆印手绘信封 & TapePlayer 复古白噪音磁带机"
      description="点击红色「雀」字火漆印可拆开信封并滑出青雀密信；右侧磁带机播放时双卷轴旋转，用纯 Web Audio 实时合成茶馆细雨、仙舟微风与太卜书库白噪音。"
      :code="envTapeCode"
    >
      <div class="fun-pair">
        <QcEnvelope />
        <QcTapePlayer />
      </div>
    </DemoBlock>

    <DemoBlock
      title="CheckinGrid 蜡笔打卡热力墙"
      description="点击任意手绘小方格即可逐级涂色加深（4 档深浅），自动统计总打卡天数与近期连签天数，并随青雀 / 符玄 / 藿藿三套色盘实时换色。"
      :code="checkinCode"
    >
      <QcCheckinGrid />
    </DemoBlock>

    <DemoBlock
      title="TileDraw 雀绘四连摸牌机（专属彩蛋）"
      description="灵感来自青雀的帝垣琼玉：点击单张手绘玉牌可锁定花色（雀 / 鱼 / 月），再点「摸牌换张」凑齐四张同花色即可暗杠！"
      :code="tileDrawCode"
    >
      <QcTileDraw @win="(_, count) => QcMessage.success(`暗杠成功！共摸牌 ${count} 次，手气爆棚！`)" />
    </DemoBlock>

    <DemoBlock
      title="GachaWheel 手绘幸运转盘 & Pomodoro 摸鱼/专注倒计时"
      description="左侧支持任意选项平滑旋转抽选；右侧手绘圆环计时器内置 15 秒快速体验档，可立即观察蜡笔进度圈消耗。"
      :code="wheelPomoCode"
    >
      <div class="fun-pair">
        <QcGachaWheel @result="(item) => QcMessage.success(`转盘结果：${item}`)" />
        <QcPomodoro @finish="() => QcMessage.success('计时完成！起身伸个懒腰喝口水吧')" />
      </div>
    </DemoBlock>

    <DemoBlock
      title="BubbleWrap 解压泡泡纸 & FlipCard 3D 手账翻翻卡"
      description="点按手绘泡泡可捏破并播放柔和的 Web Audio 合成清脆声；右侧卡片点击可 3D 翻转查看背面内容。"
      :code="bubbleFlipCode"
    >
      <div class="fun-pair">
        <QcBubbleWrap @all-popped="QcMessage.success('一整张泡泡纸都被你捏完啦！')" />
        <div class="flip-col">
          <QcFlipCard
            front-title="摸鱼小问答"
            front-text="点击翻到背面，看看今天最适合做什么"
            back-title="今日建议"
            back-text="先把最难的一件事搞定，剩下半天就能安心喝茶画画啦！"
          />
          <QcFlipCard
            front-title="QueCrayon 彩蛋"
            front-text="你知道顶部可以切换哪三位仙舟角色的色盘吗？"
            back-title="三套仙舟主题"
            back-text="青雀主题（青灰）、符玄主题（粉雾黛紫）、藿藿主题（薄荷松烟）。"
            back-fill="var(--qc-warning-light)"
          />
        </div>
      </div>
    </DemoBlock>

    <DemoBlock
      title="Polaroid 手绘拍立得相框"
      description="顶部带手绘大头针与厚底白边相框，内置原创 SVG 蜡笔小插画，也支持通过默认插槽放进任意自定义图片。"
      :code="polaroidCode"
    >
      <div class="polaroid-row">
        <QcPolaroid scene="tea" caption="午后热乌龙" date="2026.12" :tilt="-2.4" />
        <QcPolaroid scene="moon" caption="仙舟夜色" date="2026.12" :tilt="1.8" />
        <QcPolaroid scene="cat" caption="窗边小猫" date="2026.12" :tilt="-1.2" />
      </div>
    </DemoBlock>

    <DemoBlock
      title="TearCalendar 可手撕日历 & FortuneJar 摇一摇抽签筒"
      description="点击「撕掉这一页」带翻页动效切换到明天并更新宜忌；点击「摇一摇抽签」摇晃签筒弹出今日签文。"
      :code="tearFortuneCode"
    >
      <div class="fun-pair">
        <QcTearCalendar @tear="(d) => QcMessage.info(`已撕开新的一页：${d}`)" />
        <QcFortuneJar @draw="(s) => QcMessage.success(`抽到：${s.rank}`)" />
      </div>
    </DemoBlock>

    <DemoBlock
      title="DoodlePad 真实蜡笔颗粒涂鸦板"
      description="模拟干涩蜡笔在粗糙纸面上的颗粒笔触，支持 5 色粉彩切换、粗细调节、橡皮擦、撤销与导出 PNG。"
      :code="doodleCode"
    >
      <QcDoodlePad @exported="QcMessage.success('涂鸦画稿已导出为 PNG')" />
    </DemoBlock>

    <DemoBlock
      title="Ticket 手绘撕票券 & MoodPicker 原创 Q 版心情选择器"
      description="点击右侧虚线副券即可撕下核销；心情选择器全部为纯 SVG 原创手绘 Q 版表情，零系统 Emoji。"
      :code="ticketMoodCode"
    >
      <div class="demo-stack">
        <div class="ticket-row">
          <QcTicket
            title="长乐天摸鱼通行券"
            description="凭此券可理直气壮歇息一炷香"
            code="NO. QINGQUE-088"
            tone="warning"
            @redeem="(v) => QcMessage.info(v ? '已撕下摸鱼副券核销' : '副券已复原')"
          />
          <QcTicket
            title="太卜司早退许可"
            description="书库玉兆提前归档专属奖励"
            code="NO. TAIBU-102"
            tone="primary"
          />
        </div>
        <div>
          <QcMoodPicker v-model="moodVal" @change="(v) => QcMessage.info(`青雀当前心情：${v}`)" />
        </div>
      </div>
    </DemoBlock>

    <DemoBlock
      title="StickyNote 和纸胶带便利贴"
      description="顶部带有半透明手绘和纸胶带，支持直接点击输入文字，悬停或聚焦时自动回正。"
      :code="stickyCode"
    >
      <div class="sticky-grid">
        <QcStickyNote v-model="note1" title="摸鱼心得" tone="yellow" :tilt="-1.8" />
        <QcStickyNote v-model="note2" title="饮茶备忘" tone="teal" :tilt="1.5" />
        <QcStickyNote v-model="note3" title="防查岗提醒" tone="rose" :tilt="-1.1" />
      </div>
    </DemoBlock>

    <DemoBlock
      title="ScratchCard 手绘蜡笔刮刮卡"
      description="基于 Canvas 实现的真实刮涂交互，涂层模仿蜡笔斜线与粉笔颗粒，刮开超过 52% 后自动全部显现。"
      :code="scratchCode"
    >
      <div class="scratch-row">
        <QcScratchCard
          prize="今日牌运 · 四幺暗刻"
          subtitle="手气爆棚，宜泡壶热茶连胡三把帝垣琼玉"
          @revealed="QcMessage.success('刮出四幺暗刻自摸啦！')"
        />
        <QcScratchCard
          prize="隐藏彩蛋 · 星芋啵啵免单券"
          subtitle="可点击右下角重新涂上蜡笔再刮一次"
          cover-text="刮开看看青雀的隐藏福利"
          @revealed="QcMessage.info('已刮开星芋啵啵免单券')"
        />
      </div>
    </DemoBlock>

    <DemoBlock
      title="Stamp 手绘盖章印章"
      description="点击任意印章触发「啪嗒」盖章砸落动效，非常适合审核状态、打卡完成和推荐徽章。"
      :code="stampCode"
    >
      <div class="stamp-row">
        <QcStamp label="暗杠胡牌" subtext="BINGO" type="success" :rotate="-12" @stamp="QcMessage.success('盖章：暗杠胡牌')" />
        <QcStamp label="摸鱼大吉" subtext="LUCKY DAY" type="danger" :rotate="9" @stamp="QcMessage.info('盖章：摸鱼大吉')" />
        <QcStamp label="准点下班" subtext="OFF DUTY" type="primary" :rotate="-7" @stamp="QcMessage.info('盖章：准点下班')" />
        <QcStamp label="太卜查岗" subtext="ALERT" type="warning" :rotate="13" @stamp="QcMessage.warning('盖章：太卜查岗')" />
      </div>
    </DemoBlock>

    <DemoBlock
      title="Rate 蜡笔闪光评分 & Segmented 滑动分段器"
      description="评分点击时弹出手绘放射闪光线；分段器滑块带弹簧阻尼过渡。"
      :code="rateCode"
    >
      <div class="demo-stack">
        <div class="demo-row">
          <QcRate v-model="starScore" shape="star" :texts="['流局', '听牌中', '小胡一把', '暗杠加持', '四幺暗刻']" />
          <QcRate v-model="heartScore" shape="heart" :texts="['苦差事', '凑合值班', '自在饮茶', '开心摸鱼', '绝世好牌']" />
        </div>
        <div>
          <QcSegmented v-model="segVal" :options="segOptions" />
        </div>
      </div>
    </DemoBlock>

    <DemoBlock
      title="SpeechBubble 漫画涂鸦对话气泡（含打字机效果）"
      description="支持左右阵营对话、角色首字头像、斜杠腮红与逐字打字机重播。"
      :code="bubbleCode"
    >
      <div class="demo-stack">
        <QcSpeechBubble
          ref="bubbleRef"
          speaker="青雀"
          text="这套蜡笔组件库用起来真顺手，今天的工作五分钟就能画完，剩下时间不如来一局？"
          typing
          blush
        />
        <QcSpeechBubble
          speaker="符玄"
          align="right"
          text="太卜司的排期日历我已经看过了，先把这批新组件通过测试再说。"
        />
        <div>
          <QcButton size="small" plain type="primary" @click="bubbleRef?.replay()">重播打字机动画</QcButton>
        </div>
      </div>
    </DemoBlock>

    <DemoBlock
      title="Timeline 手账时间轴"
      description="用虚线手绘竖轨和粉彩圆点串联事件进度。"
      :code="timelineCode"
    >
      <QcTimeline :items="timelineItems" />
    </DemoBlock>

    <PropTable title="趣味组件核心属性" :rows="funProps" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  QcBubbleWrap,
  QcButton,
  QcCheckinGrid,
  QcDice,
  QcDoodlePad,
  QcEnvelope,
  QcFlipCard,
  QcFortuneJar,
  QcGachaWheel,
  QcMessage,
  QcMoodPicker,
  QcPolaroid,
  QcPomodoro,
  QcRate,
  QcScratchCard,
  QcSegmented,
  QcSpeechBubble,
  QcStamp,
  QcStickyNote,
  QcTapePlayer,
  QcTearCalendar,
  QcTicket,
  QcTileDraw,
  QcTimeline,
  QcWoodenFish,
  type QcMoodValue,
  type QcTimelineItem
} from '@/lib'
import DemoBlock from '../DemoBlock.vue'
import PropTable, { type PropRow } from '../PropTable.vue'

const moodVal = ref<QcMoodValue>('ecstatic')

const note1 = ref('工作做到刚好及格，剩下的精力留给帝垣琼玉才划算！')
const note2 = ref('下午三点去长乐天泡一壶热茶，顺便买两块桂花糕。')
const note3 = ref('听到符玄大人的脚步声，三秒内切回《太卜司玉兆索引》。')

const starScore = ref(4)
const heartScore = ref(5)

const segVal = ref('slack')
const segOptions = [
  { label: '饮茶', value: 'tea' },
  { label: '摸鱼', value: 'slack' },
  { label: '摸牌', value: 'draw' },
  { label: '暗杠', value: 'kong' }
]

const bubbleRef = ref<InstanceType<typeof QcSpeechBubble> | null>(null)

const timelineItems: QcTimelineItem[] = [
  { timestamp: '09:30', title: '太卜司书库打卡', description: '慢悠悠泡上一壶乌龙茶，摆开今日待整理的旧玉兆。', type: 'success' },
  { timestamp: '13:15', title: '躲过太卜大人巡查', description: '三秒收好帝垣琼玉，精准交上刚好及格的排班记录。', type: 'primary' },
  { timestamp: '16:40', title: '长乐天准点开桌', description: '约齐牌友连摸四张同花色，暗杠自摸大获全胜！', type: 'warning' }
]

const fishDiceCode = `<QcWoodenFish label="摸鱼功德" />
<QcDice @roll="(vals, total) => QcMessage.info(\`总点数：\${total}\`)" />`
const envTapeCode = `<QcEnvelope title="太卜司摸鱼密信" sender="青雀 留" seal-text="雀" />
<QcTapePlayer />`
const checkinCode = `<QcCheckinGrid title="太卜司摸鱼打卡热力墙" :weeks="16" />`

const tileDrawCode = `<QcTileDraw @win="(suit, count) => QcMessage.success(\`暗杠成功！共摸 \${count} 次\`)" />`
const wheelPomoCode = `<QcGachaWheel :items="['乌龙拿铁', '抹茶奶盖', '冰美式', '柠檬茶']" @result="onResult" />
<QcPomodoro @finish="onFinish" />`
const bubbleFlipCode = `<QcBubbleWrap :rows="3" :cols="7" @all-popped="onDone" />
<QcFlipCard front-title="摸鱼小问答" back-title="今日建议" back-text="喝杯热茶吧！" />`
const polaroidCode = `<QcPolaroid scene="tea" caption="午后热乌龙" date="2026.12" :tilt="-2.4" />
<QcPolaroid scene="moon" caption="仙舟夜色" date="2026.12" :tilt="1.8" />`

const tearFortuneCode = `<QcTearCalendar @tear="onTear" />
<QcFortuneJar @draw="onDraw" />`
const doodleCode = `<QcDoodlePad :width="560" :height="220" @exported="onExport" />`
const ticketMoodCode = `<QcTicket title="长乐天摸鱼通行券" code="NO. QINGQUE-088" tone="warning" />
<QcMoodPicker v-model="mood" />`
const stickyCode = `<QcStickyNote v-model="note" title="摸鱼心得" tone="yellow" :tilt="-1.8" />`
const scratchCode = `<QcScratchCard prize="今日牌运 · 四幺暗刻" subtitle="宜泡壶热茶连胡三把帝垣琼玉" @revealed="onReveal" />`
const stampCode = `<QcStamp label="暗杠胡牌" subtext="BINGO" type="success" :rotate="-12" />`
const rateCode = `<QcRate v-model="score" shape="star" />
<QcSegmented v-model="mode" :options="segOptions" />`
const bubbleCode = `<QcSpeechBubble speaker="青雀" text="今天的工作五分钟就能画完..." typing blush />`
const timelineCode = `<QcTimeline :items="timelineItems" />`

const funProps: PropRow[] = [
  { name: '@tear / @draw', desc: 'QcTearCalendar 撕页事件 / QcFortuneJar 抽签结果事件', type: '(dateStr) / (slip)', defaultVal: '-' },
  { name: 'width / height', desc: 'QcDoodlePad / QcScratchCard 画布像素宽高', type: 'number', defaultVal: '560×220 / 300×126' },
  { name: 'title / code / tone', desc: 'QcTicket 票券标题、编号与纸张色调', type: 'string / primary | warning | danger', defaultVal: 'warning' },
  { name: 'v-model', desc: 'QcMoodPicker 当前心情值', type: "'ecstatic' | 'happy' | 'chill' | 'shy' | 'drained'", defaultVal: "'happy'" },
  { name: 'tone / tilt', desc: 'QcStickyNote 纸张色调与倾斜角度', type: "'yellow' | 'teal' | 'rose' | 'cream' / number", defaultVal: "'yellow' / -1.6" },
  { name: 'label / subtext / rotate', desc: 'QcStamp 印章主副文案与偏转角', type: 'string / number', defaultVal: '- / -12' }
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
.fun-pair {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 28px;
}
.flip-col {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.polaroid-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  padding: 8px 4px;
}
.ticket-row {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  align-items: stretch;
}
.sticky-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  padding: 6px 4px;
}
.scratch-row {
  display: flex;
  flex-wrap: wrap;
  gap: 22px;
  align-items: flex-start;
}
.stamp-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 22px;
  padding: 10px 6px;
}
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 22px;
}
</style>

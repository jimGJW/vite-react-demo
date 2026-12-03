<script setup>
/**
 * ContextDemo.vue · 上下文窗口裁剪（Vue 3 版）
 * ===============================================================
 * 演示八：同一份 18 条会话历史（480 字预算），三种主流裁剪策略并排：
 *   ① 保留最近：从最新往回装，装不下即止（最常见，实现最简单）
 *   ② 首尾保留 · 中段截断：系统提示 + 开场消息必留，中段让位（middle-out 思路）
 *   ③ 中段摘要压缩：中段先压成一张摘要卡再进窗口，信息保真度最高
 * 纯静态切分（无定时器），色带直观展示每条消息的去留。
 * 对应 React 端 AgentLab/components/demos/ContextDemo.jsx。
 */
import { computed, ref } from 'vue'
import DemoLog from './DemoLog.vue'
import DemoPanel from './DemoPanel.vue'
import SkillPicker from './SkillPicker.vue'

const STRATS = ['recent', 'middle', 'summary']
const BUDGET = 480
const SUMMARY_COST = 80
const HEAD_KEEP = 2
const MSG_COUNT = 18
const COLORS = { recent: '#409eff', middle: '#722ed1', summary: '#13c2c2' }
const TITLES = {
  recent: '保留最近消息',
  middle: '首尾保留 · 中段截断',
  summary: '中段摘要压缩',
}
const HINT =
  '同一份 18 条会话历史、480 字预算，三种主流上下文裁剪策略并排：保留最近 / 首尾保留中段截断（middle-out）/ 中段摘要压缩；色带直观展示每条消息的去留。'

/** 技能勾选（取消勾选即卸载对应面板） */
const picked = ref([...STRATS])
const pickOptions = STRATS.map((s) => ({ label: TITLES[s], value: s }))
const active = computed(() => STRATS.filter((s) => picked.value.includes(s)))

/** 生成 18 条确定性会话（模板轮转，长度由文案本身决定） */
function buildThread() {
  const tpl = [
    (n) => `问题 ${n}：上下文窗口快满了，怎么裁？`,
    (n) => `回答 ${n}：优先保住与当前任务相关的段落，其余让位。`,
    (n) => `系统 ${n}：会话偏好已更新。`,
  ]
  return Array.from({ length: MSG_COUNT }, (_, i) => {
    const kind = i % 3
    const text = tpl[kind](Math.floor(i / 3) + 1)
    return { i, kind, text, len: text.length }
  })
}

/** ① 从最新往回装，装不下即止 */
function sliceRecent(msgs) {
  const kept = []
  let used = 0
  for (let i = msgs.length - 1; i >= 0; i--) {
    if (used + msgs[i].len > BUDGET) break
    used += msgs[i].len
    kept.unshift(i)
  }
  return { kept: new Set(kept), summaryAt: -1, used }
}

/** ② 首尾保留：开场 HEAD_KEEP 条必留 + 从最新往回装 */
function sliceMiddle(msgs) {
  const kept = new Set([0, 1])
  let used = msgs[0].len + msgs[1].len
  for (let i = msgs.length - 1; i >= HEAD_KEEP; i--) {
    if (used + msgs[i].len > BUDGET) break
    used += msgs[i].len
    kept.add(i)
  }
  return { kept, summaryAt: -1, used }
}

/** ③ 中段摘要：开场必留 + 中段压成摘要卡 + 从最新往回装 */
function sliceSummary(msgs) {
  const kept = new Set([0, 1])
  let used = msgs[0].len + msgs[1].len + SUMMARY_COST
  for (let i = msgs.length - 1; i >= HEAD_KEEP; i--) {
    if (used + msgs[i].len > BUDGET) break
    used += msgs[i].len
    kept.add(i)
  }
  const summaryAt = Math.min(...Array.from({ length: MSG_COUNT }, (_, i) => i).filter((i) => !kept.has(i)))
  return { kept, summaryAt, used }
}

const SLICERS = { recent: sliceRecent, middle: sliceMiddle, summary: sliceSummary }

/* 线程只建一次，三个面板共享 */
const msgs = buildThread()

/** 每个策略的裁剪结果 + 色带 + 日志（切分纯静态，无定时器） */
const panels = computed(() =>
  active.value.map((mode) => {
    const plan = SLICERS[mode](msgs)
    const dropped = MSG_COUNT - plan.kept.size - (plan.summaryAt >= 0 ? 1 : 0)
    const segs = msgs.map((m) => ({
      ...m,
      state: plan.kept.has(m.i) ? 'kept' : m.i === plan.summaryAt ? 'sum' : 'drop',
    }))
    const logItems = [
      { text: `占用 ${plan.used} / ${BUDGET} 字`, tone: 'payload' },
      { text: `保留 ${plan.kept.size} 条`, tone: 'ok' },
      { text: `丢弃 ${dropped} 条`, tone: 'fail' },
    ]
    if (plan.summaryAt >= 0) {
      logItems.push({
        text: '📌 摘要卡 · （摘要）此前对话的要点已压缩为一张记忆卡，随上下文一起携带。',
        tone: 'payload',
      })
    }
    return { mode, color: COLORS[mode], title: TITLES[mode], segs, logItems }
  }),
)
</script>

<template>
  <div class="lab-demo">
    <p class="lab-hint">{{ HINT }}</p>
    <SkillPicker v-model:value="picked" :options="pickOptions" />
    <div class="lab-demo-row">
      <DemoPanel
        v-for="p in panels"
        :key="p.mode"
        :color="p.color"
        :title="p.title"
      >
        <div class="lab-ctx-strip">
          <span
            v-for="m in p.segs"
            :key="m.i"
            class="lab-ctx-seg"
            :class="`is-${m.state}`"
            :style="{ flexGrow: Math.max(m.len, 8) }"
            :title="`#${m.i + 1} · ${m.text}`"
          />
        </div>
        <DemoLog :items="p.logItems" />
        <div class="lab-ctx-legend">
          <span><i class="lab-ctx-seg is-kept" />保留</span>
          <span><i class="lab-ctx-seg is-drop" />截断</span>
          <span><i class="lab-ctx-seg is-sum" />摘要</span>
        </div>
      </DemoPanel>
    </div>
  </div>
</template>

<style scoped>
.lab-demo {
  display: grid;
  gap: 12px;
}
.lab-hint {
  margin: 0;
  color: var(--c-text-2, #606266);
  font-size: 12px;
  line-height: 1.7;
}
.lab-demo-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  align-items: stretch;
}
@media (max-width: 900px) {
  .lab-demo-row {
    grid-template-columns: 1fr;
  }
}

/* —— 消息去留色带 —— */
.lab-ctx-strip {
  display: flex;
  gap: 3px;
  height: 18px;
  margin-bottom: 8px;
}
.lab-ctx-seg {
  display: inline-block;
  min-width: 10px;
  height: 18px;
  border-radius: 3px;
}
.lab-ctx-seg.is-kept {
  background: var(--c-primary, #409eff);
  opacity: 0.75;
}
.lab-ctx-seg.is-drop {
  background: var(--c-text-3, #909399);
  opacity: 0.5;
}
.lab-ctx-seg.is-sum {
  background: repeating-linear-gradient(
    45deg,
    var(--c-success, #52c41a),
    var(--c-success, #52c41a) 4px,
    transparent 4px,
    transparent 8px
  );
  border: 1px solid var(--c-success, #52c41a);
}

/* —— 图例 —— */
.lab-ctx-legend {
  display: flex;
  gap: 14px;
  font-size: 11.5px;
  color: var(--c-text-2, #606266);
}
.lab-ctx-legend span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.lab-ctx-legend i.lab-ctx-seg {
  min-width: 14px;
  height: 10px;
}
</style>

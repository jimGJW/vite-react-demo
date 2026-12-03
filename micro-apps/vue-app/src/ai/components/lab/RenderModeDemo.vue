<script setup>
/**
 * RenderModeDemo.vue · 演示二：回答渲染形态对比（Vue 3 版）
 * ===============================================================
 * 同一份回答、同一速度档位，并排看三种主流渲染策略的观感差异：
 * 整段渲染 / 逐字打字机 / 逐词打字机（中文逐字、英文逐词）。
 * 对应 React 端 AgentLab/components/demos/RenderModeDemo.jsx。
 */
import { computed, reactive, ref, watch } from 'vue'
import DemoPanel from './DemoPanel.vue'
import SkillPicker from './SkillPicker.vue'
import { useSimulatedStream } from './useSimulatedStream.js'

const MODES = ['instant', 'char', 'word']
const MODE_LABEL = { instant: '整段渲染', char: '逐字打字机', word: '逐词打字机' }
const SPEEDS = [30, 55, 90]
const SPEED_LABEL = ['慢速', '中速', '快速']
const HINT =
  '同一份回答的三种渲染策略：整段一次给出、逐字打字机、按词打字机（中文逐字、英文逐词）。'

const props = defineProps({
  /** 演示文案（labCatalog 已拍平为中文） */
  streamText: { type: [String, Object], default: '' },
})

const pick = (v) => (v && typeof v === 'object' ? (v['zh-CN'] ?? '') : (v ?? ''))
const text = computed(() => pick(props.streamText))
const textLen = computed(() => text.value.length)

const speedIdx = ref(1)
const speed = computed(() => SPEEDS[speedIdx.value] ?? SPEEDS[1])
const speedOptions = SPEEDS.map((_, i) => ({ label: SPEED_LABEL[i], value: i }))

/** 技能勾选：取消勾选的渲染形态整块移除（卸载即停内部定时器） */
const picked = ref([...MODES])
const pickOptions = MODES.map((m) => ({ label: MODE_LABEL[m], value: m }))
const activeModes = computed(() => MODES.filter((m) => picked.value.includes(m)))

/** 三种形态各自持有一个模拟流实例（instant 面板仅用其 running/done 表达完成时刻） */
const streams = reactive({})
for (const m of MODES) {
  streams[m] = useSimulatedStream({
    text: () => text.value,
    mode: m,
    speed: () => speed.value,
  })
}

/* 取消勾选 → 等价 React 面板卸载：停定时器、清状态 */
watch(activeModes, (now) => {
  for (const m of MODES) {
    if (!now.includes(m)) streams[m].reset()
  }
})
</script>

<template>
  <div class="lab-demo">
    <p class="lab-hint">{{ HINT }}</p>
    <SkillPicker v-model:value="picked" :options="pickOptions" />
    <el-radio-group v-model="speedIdx" size="small">
      <el-radio-button v-for="o in speedOptions" :key="o.value" :value="o.value">
        {{ o.label }}
      </el-radio-button>
    </el-radio-group>
    <div class="lab-demo-row">
      <DemoPanel
        v-for="m in activeModes"
        :key="m"
        :title="MODE_LABEL[m]"
      >
        <pre class="lab-out">{{ m === 'instant' ? text : streams[m].out }}<span
          v-if="streams[m].running"
          class="lab-cursor"
        /></pre>
        <div class="lab-bar">
          <span
            :style="{
              width: `${(m === 'instant'
                ? (streams[m].done ? 1 : streams[m].running ? 1 : 0)
                : streams[m].out.length / (textLen || 1)) * 100}%`,
            }"
          />
        </div>
        <div class="lab-meter--center">
          <span v-if="streams[m].done" class="lab-done">完成</span>
          <span v-else class="lab-meter">
            {{
              Math.round(
                ((m === 'instant'
                  ? streams[m].running || streams[m].done
                    ? textLen
                    : 0
                  : streams[m].out.length) /
                  (textLen || 1)) *
                  100,
              )
            }}%
          </span>
        </div>
        <div class="lab-actions">
          <el-button
            v-if="!streams[m].running"
            size="small"
            type="primary"
            @click="streams[m].start()"
          >
            开始
          </el-button>
          <el-button v-else size="small" type="danger" @click="streams[m].stop()">
            停止
          </el-button>
          <el-button size="small" plain @click="streams[m].reset()">重置</el-button>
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
  font-size: 13px;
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
.lab-meter {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--c-text-3, #909399);
  font-variant-numeric: tabular-nums;
}
.lab-meter--center {
  text-align: center;
  font-size: 11.5px;
  color: var(--c-text-3, #909399);
}
.lab-done {
  color: var(--c-danger, #e64545);
  font-weight: 600;
}
.lab-out {
  margin: 0;
  flex: 1;
  min-height: 96px;
  max-height: 150px;
  overflow: auto;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--c-bg-soft, #fafafa);
  color: var(--c-text-1, #303133);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-word;
}
.lab-cursor {
  display: inline-block;
  width: 2px;
  height: 1em;
  margin-left: 1px;
  vertical-align: -0.15em;
  background: var(--c-primary, #409eff);
  animation: lab-blink 0.8s steps(1) infinite;
}
@keyframes lab-blink {
  50% {
    opacity: 0;
  }
}
.lab-bar {
  height: 4px;
  border-radius: 2px;
  overflow: hidden;
  background: var(--c-border-soft, #f0f0f0);
}
.lab-bar > span {
  display: block;
  height: 100%;
  border-radius: 2px;
  transition: width 0.12s linear;
}
.lab-actions {
  display: flex;
  gap: 8px;
}
</style>

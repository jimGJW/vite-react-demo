<script setup>
/**
 * StreamChannelDemo.vue · 演示一：流式通道对比（Vue 3 版）
 * ===============================================================
 * SSE / fetch ReadableStream / WebSocket（本地模拟）三条通道跑同一份文案，
 * 并排观察输出节奏；下方为特性矩阵表（列随勾选联动增减）。
 * 面板各自持有 useSimulatedStream 实例（状态内聚，父组件不感知）。
 * 对应 React 端 AgentLab/components/demos/StreamChannelDemo.jsx。
 */
import { computed, reactive, ref, watch } from 'vue'
import DemoPanel from './DemoPanel.vue'
import SkillPicker from './SkillPicker.vue'
import { useSimulatedStream } from './useSimulatedStream.js'

const SPEEDS = [40, 70, 110]
const SPEED_LABEL = ['慢速', '中速', '快速']
const HINT =
  '三条主流流式通道跑同一份文案：并排观察输出节奏，随时开始 / 停止 / 重置；下方矩阵对比各自取舍。'

const props = defineProps({
  /** { channels, matrix, text }，来自 labCatalog（已拍平为中文） */
  stream: { type: Object, default: () => ({ channels: [], matrix: [], text: '' }) },
})

/** 兜底取中文：labCatalog 已拍平，此处仅防调用方直接传双语字典 */
const pick = (v) => (v && typeof v === 'object' ? (v['zh-CN'] ?? '') : (v ?? ''))

const text = computed(() => pick(props.stream.text))

const speedIdx = ref(1)
const speed = computed(() => SPEEDS[speedIdx.value] ?? SPEEDS[1])
const speedOptions = SPEEDS.map((_, i) => ({ label: SPEED_LABEL[i], value: i }))

/** React 既有怪行为复刻：selected 为空时兜底回退成全选（取消全选会弹回全选，不修） */
const selected = ref([])
const allIds = computed(() => props.stream.channels.map((c) => c.id))
const picked = computed(() => (selected.value.length ? selected.value : allIds.value))
const pickOptions = computed(() =>
  props.stream.channels.map((c) => ({ label: pick(c.name), value: c.id })),
)
const activeChannels = computed(() =>
  props.stream.channels.filter((c) => picked.value.includes(c.id)),
)

/** 三条通道各自持有一个模拟流实例（char 模式） */
const streams = reactive({})
for (const c of props.stream.channels) {
  streams[c.id] = useSimulatedStream({
    text: () => text.value,
    mode: 'char',
    speed: () => speed.value,
  })
}

/* 取消勾选的通道整块移除：React 面板卸载即停内部定时器并丢状态，这里等价于 reset */
watch(activeChannels, (now) => {
  for (const id of Object.keys(streams)) {
    if (!now.some((c) => c.id === id)) streams[id].reset()
  }
})
</script>

<template>
  <div class="lab-demo">
    <p class="lab-hint">{{ HINT }}</p>
    <SkillPicker v-model:value="selected" :options="pickOptions" />
    <el-radio-group v-model="speedIdx" size="small">
      <el-radio-button v-for="o in speedOptions" :key="o.value" :value="o.value">
        {{ o.label }}
      </el-radio-button>
    </el-radio-group>
    <div class="lab-demo-row">
      <DemoPanel
        v-for="c in activeChannels"
        :key="c.id"
        :color="c.color"
        :title="pick(c.name)"
        :sub="pick(c.sub)"
      >
        <template #badge>
          <span class="lab-meter">
            <span v-if="streams[c.id].done" class="lab-done">完成</span>
            <span>
              已输出 {{ streams[c.id].out.length }} · {{ streams[c.id].cps }}/s ·
              {{ Math.round(streams[c.id].elapsed / 100) / 10 }}s
            </span>
          </span>
        </template>
        <pre class="lab-out">{{ streams[c.id].out }}<span
          v-if="streams[c.id].running"
          class="lab-cursor"
        /></pre>
        <div class="lab-bar">
          <span
            :style="{ width: `${streams[c.id].progress * 100}%`, background: c.color }"
          />
        </div>
        <div class="lab-actions">
          <el-button
            v-if="!streams[c.id].running"
            size="small"
            type="primary"
            @click="streams[c.id].start()"
          >
            开始
          </el-button>
          <el-button v-else size="small" type="danger" @click="streams[c.id].stop()">
            停止
          </el-button>
          <el-button size="small" plain @click="streams[c.id].reset()">重置</el-button>
        </div>
      </DemoPanel>
    </div>
    <el-table :data="props.stream.matrix" size="small" row-key="feature" class="lab-matrix">
      <el-table-column label="特性" width="130">
        <template #default="{ row }">
          <b>{{ pick(row.feature) }}</b>
        </template>
      </el-table-column>
      <el-table-column
        v-for="c in activeChannels"
        :key="c.id"
        :label="pick(c.name)"
        :prop="c.id"
      />
    </el-table>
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
  white-space: nowrap;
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
.lab-matrix {
  font-size: 12px;
}
</style>

<script setup>
/**
 * A2uiDemo.vue · A2UI 声明式界面协议演示页（Vue 3 版）
 * ===============================================================
 * 演示一条完整的「Agent 生成界面」闭环：
 *   1. Agent 流式下发 JSON（beginRendering → surfaceUpdate → dataModelUpdate → 增量更新）；
 *   2. 前端用白名单 catalog 渲染成真实组件（这里用 Element Plus）；
 *   3. 用户操作（输入 / 点按钮）只回传「动作名 + 上下文」，Agent 再回增量消息。
 *
 * 页面职责：只讲知识体系与消息流回放 —— 标题下方置顶「官网详解」独立卡片，
 * 接着是左「渲染结果 + 客户端→Agent 日志」、右「消息流（逐帧可跳转）+ 当前 JSON + 组件目录」，
 * 最后是文档页签（协议模型 / 上手顺序 / 渲染器配置 / 图表与图文 / 实战案例 / 组件复用 / 安全边界 / Vue 端实现注意点）。
 *
 * Vue 端实现注意事项：
 * 1. 使用 Element Plus 组件：el-card、el-table、el-input、el-button 等
 * 2. 无 ErrorBoundary，Vue 3 Composition API 用 try/catch 或 onErrorCaptured
 * 3. qiankun 子应用：路由使用 Vue Router，状态隔离由子应用的独立 bundle 保证
 * 4. 表单控件使用 v-model 或 @input 事件，数据通过 ref/computed 与 dataModel 绑定
 * 5. 组件白名单在 catalogList() 中定义，未登记组件渲染为空或占位块
 *
 * 数据来源：场景脚本由 data/a2uiScenarios.js 提供，页面不内置内容数据。
 */
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
  ArrowLeft, ArrowRight, CaretRight, Refresh, RefreshRight, VideoPause, VideoPlay,
} from '@element-plus/icons-vue'
import A2uiSurface from '../components/A2uiSurface.vue'
import A2uiDocs from './A2uiDocs.vue'
import { useFramePlayback } from '../composables/useFramePlayback.js'
import { applyA2uiMessage, createSurfaceStore, describeA2uiMessage } from '../protocol/a2uiMessages.js'
import { catalogList } from '../protocol/a2uiCatalog.js'
import { A2UI_SCENARIOS } from '../data/a2uiScenarios.js'
import { copyText } from '../../utils/index.js'
import '../components/ai-common.scss'

const route = useRoute()
const router = useRouter()

/* 案例对话页「回放协议过程」带 ?case=<id> 过来：首帧前就决定播哪条脚本 */
const linkedCaseId = computed(() => route.query.case || '')
const scenarioId = ref(linkedCaseId.value || A2UI_SCENARIOS[0]?.id || '')

const scenario = computed(() => A2UI_SCENARIOS.find((s) => s.id === scenarioId.value) || A2UI_SCENARIOS[0])
const frames = computed(() => scenario.value?.messages || [])

const { index, total, playing, speed, setSpeed, play, pause, next, reset, toEnd, jump } = useFramePlayback(frames)

/* 本地的字段变更（等价于浏览器直接改 dataModel，不发消息给后端） */
const local = ref([])
/* Agent 对用户动作的回复消息（会追加到消息流列表里） */
const extra = ref([])
/* 客户端 → Agent 的动作日志 */
const clientLog = ref([])

/* 单调递增序号：本地字段变更与动作日志的 key 都从它取，避免同一毫秒连点撞值 */
let seq = 0
const nextSeq = () => {
  seq += 1
  return seq
}

const store = computed(() => {
  const visible = [
    ...frames.value.slice(0, index.value).map((f) => f.msg),
    ...local.value,
    ...extra.value.map((e) => e.msg),
  ]
  return visible.reduce((acc, m) => applyA2uiMessage(acc, m), createSurfaceStore())
})

const surface = computed(() => Object.values(store.value.surfaces)[0] || null)
const surfaceId = computed(() => surface.value?.id || frames.value[0]?.msg?.beginRendering?.surfaceId || '—')
const currentFrame = computed(() => (index.value > 0 ? frames.value[index.value - 1] : null))

/** 一轮演示的三份本地状态（编辑 / 增量消息 / 动作日志）一起归零，播放进度回到第 0 帧 */
function clearSession() {
  reset()
  local.value = []
  extra.value = []
  clientLog.value = []
}

/** 切场景：播放进度、本地编辑、动作日志一起清空 */
function handleScenario(id) {
  scenarioId.value = id
  clearSession()
}

const resetSession = () => clearSession()

/** 字段变更：本地 dataModel 更新 + 记一条 client 日志 */
function handleFieldChange(path, value) {
  if (!path) return
  const key = `${nextSeq()}-${path}`
  local.value = [...local.value, { updateDataModel: { surfaceId: surfaceId.value, path, value } }]
  clientLog.value = [{ key, name: 'dataModelChange', path, value }, ...clientLog.value].slice(0, 12)
}

/** 按钮动作：回传 name + context，然后把 Agent 的回复（预录）接上 */
async function handleAction({ name, context }) {
  const key = `${nextSeq()}-${name}`
  clientLog.value = [{ key, name, context }, ...clientLog.value].slice(0, 12)

  /* 「复制文案」是纯客户端动作：不走后端，也不产生 Agent 回复 */
  if (name === 'copy_text') {
    const ok = await copyText(context?.text || '')
    if (ok) ElMessage.success('文案已复制到剪贴板')
    else ElMessage.warning('复制失败，请手动选择文本')
    return
  }

  const replies = scenario.value?.replies?.[name] || []
  if (replies.length === 0) {
    ElMessage.info('该动作没有预录回复（真机上由后端实时返回）')
    return
  }
  extra.value = [...extra.value, ...replies]
  ElMessage.success(`动作「${name}」已回传，Agent 返回 ${replies.length} 条增量消息`)
}

const CATALOG_ROWS = catalogList()
const currentJson = computed(() => (
  currentFrame.value ? JSON.stringify(currentFrame.value.msg, null, 2) : '尚未播放任何帧'
))

/* 文档页签激活状态 */
const activeTab = ref('protocol')
</script>

<template>
  <div class="a2ui-demo-page">
    <!-- 文档页签区域（置顶） -->
    <el-card shadow="never" class="a2ui-demo__card a2ui-demo__docs">
      <template #header>
        <div class="a2ui-demo__card-head">
          <span>文档页签</span>
          <el-tag type="primary" effect="plain" size="small">7 个协议文档 + 1 个 Vue 注意点</el-tag>
        </div>
      </template>
      <el-tabs v-model="activeTab" type="card" class="a2ui-demo__tab-content">
        <el-tab-pane lazy name="protocol" label="协议模型">
          <A2uiDocs type="protocol" :catalog="{}"></A2uiDocs>
        </el-tab-pane>
        <el-tab-pane lazy name="start" label="上手顺序">
          <A2uiDocs type="start" />
        </el-tab-pane>
        <el-tab-pane lazy name="config" label="渲染器配置">
          <A2uiDocs type="config" />
        </el-tab-pane>
        <el-tab-pane lazy name="rich" label="图表与图文">
          <A2uiDocs type="rich" />
        </el-tab-pane>
        <el-tab-pane lazy name="cases" label="实战案例">
          <A2uiDocs type="cases" />
        </el-tab-pane>
        <el-tab-pane lazy name="reuse" label="组件复用">
          <A2uiDocs type="reuse" />
        </el-tab-pane>
        <el-tab-pane lazy name="security" label="安全边界">
          <A2uiDocs type="security" />
        </el-tab-pane>
        <el-tab-pane lazy name="vue-notes" label="Vue 端实现注意点">
          <A2uiDocs type="vue-notes" />
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <header class="page-header-vue">
      <div>
        <h1>A2UI 声明式界面协议</h1>
        <p>
          A2UI 传的不是 HTML，而是<strong>一串声明式组件消息</strong>。
          本页把每一条消息摊开给你看：surface 怎么建、组件怎么拼、数据怎么绑、用户动作怎么回传。
        </p>
      </div>
      <el-button type="primary" plain :icon="ArrowRight" @click="router.push('/ai/a2ui-cases')">
        去案例对话页
      </el-button>
    </header>

    <div class="agui-demo__tags a2ui-demo__tags">
      <el-tag type="primary" effect="plain">声明式组件</el-tag>
      <el-tag type="info" effect="plain">扁平邻接表</el-tag>
      <el-tag type="warning" effect="plain">数据绑定</el-tag>
      <el-tag type="danger" effect="plain">组件白名单</el-tag>
      <el-tag type="success" effect="plain">动作回传</el-tag>
    </div>

    <!-- 主演示区域 -->
    <div class="a2ui-demo__main">
      <el-row :gutter="16" class="a2ui-demo__row">
        <!-- 左：渲染结果 -->
        <el-col :xs="24" :xl="13">
          <el-card shadow="never" class="a2ui-demo__card">
            <template #header>
              <div class="a2ui-demo__card-head">
                <span>渲染结果</span>
                <el-tag type="primary" effect="plain" size="small">{{ `surface · ${surfaceId}` }}</el-tag>
              </div>
            </template>

            <div class="a2ui-demo__toolbar">
              <div class="a2ui-demo__btns">
                <el-button type="primary" size="small" :icon="playing ? VideoPause : VideoPlay" @click="playing ? pause() : play()">
                  {{ playing ? '暂停' : '播放' }}
                </el-button>
                <el-button size="small" :icon="RefreshRight" :disabled="index === 0" @click="jump(index - 1)">上一帧</el-button>
                <el-button size="small" :icon="ArrowRight" :disabled="index >= total" @click="next">下一帧</el-button>
                <el-button size="small" :disabled="index >= total" @click="toEnd">到末尾</el-button>
                <el-button size="small" :icon="Refresh" @click="resetSession">重置</el-button>
              </div>
              <el-radio-group :model-value="speed" size="small" @update:model-value="setSpeed">
                <el-radio-button :value="0.5">0.5×</el-radio-button>
                <el-radio-button :value="1">1×</el-radio-button>
                <el-radio-button :value="2">2×</el-radio-button>
              </el-radio-group>
            </div>

            <el-empty v-if="index === 0" description="点击「播放」开始逐帧回放消息流" :image-size="80">
              <el-button type="primary" size="small" @click="play">播放</el-button>
            </el-empty>
            <A2uiSurface
              v-else
              :store="store"
              :on-action="handleAction"
              :on-field-change="handleFieldChange"
              empty-hint="等待 Agent 下发 surface…"
            />

            <p class="a2ui-demo__hint">
              表单输入与按钮点击只回传「动作名 + 上下文」，前端不替后端决定业务含义。
            </p>
          </el-card>

          <el-card shadow="never" class="a2ui-demo__card">
            <template #header><span>客户端 → Agent 日志</span></template>
            <p v-if="clientLog.length === 0" class="a2ui-demo__hint">还没有动作记录，试试上面的表单与按钮。</p>
            <div v-else class="a2ui-clientlog">
              <div v-for="item in clientLog" :key="item.key" class="a2ui-clientlog__row">
                <el-tag size="small" effect="plain">{{ item.name }}</el-tag>
                <code>
                  {{ item.path ? `${item.path} = ${JSON.stringify(item.value)}` : JSON.stringify(item.context || {}) }}
                </code>
              </div>
            </div>
          </el-card>
        </el-col>

        <!-- 右：消息流 / 当前 JSON / 组件目录 -->
        <el-col :xs="24" :xl="11">
          <el-card shadow="never" class="a2ui-demo__card">
            <template #header>
              <div class="a2ui-demo__card-head">
                <span>消息流</span>
                <el-tag size="small" effect="plain">{{ `${index} / ${total}` }}</el-tag>
              </div>
            </template>

            <el-radio-group
              :model-value="scenarioId"
              class="a2ui-demo__scenario"
              size="small"
              @update:model-value="handleScenario"
            >
              <el-radio-button v-for="s in A2UI_SCENARIOS" :key="s.id" :value="s.id">{{ s.zh }}</el-radio-button>
            </el-radio-group>

            <el-radio-group
              :model-value="index"
              class="a2ui-msglist"
              size="small"
              @update:model-value="(v) => jump(v)"
            >
              <el-radio-button
                v-for="(f, i) in frames"
                :key="`${i}-${f.note}`"
                :value="i + 1"
                class="a2ui-msglist__row"
              >
                <span class="a2ui-msglist__no">{{ i + 1 }}</span>
                <span class="a2ui-msglist__op">{{ describeA2uiMessage(f.msg, i + 1).op }}</span>
                <span class="a2ui-msglist__note">{{ f.note }}</span>
              </el-radio-button>
            </el-radio-group>
            <div v-if="extra.length > 0" class="a2ui-msglist__extra">另有 {{ extra.length }} 条动作回复</div>
          </el-card>

          <el-card shadow="never" class="a2ui-demo__card">
            <template #header><span>当前帧 JSON</span></template>
            <pre class="ai-code-block a2ui-code">{{ currentJson }}</pre>
          </el-card>

          <el-card shadow="never" class="a2ui-demo__card">
            <template #header>
              <div class="a2ui-demo__card-head">
                <span>组件目录（运行时白名单）</span>
                <el-tag size="small" effect="plain">{{ CATALOG_ROWS.length }}</el-tag>
              </div>
            </template>
            <el-table :data="CATALOG_ROWS" size="small" border max-height="280">
              <el-table-column prop="type" label="类型" width="130">
                <template #default="{ row }">
                  <code>{{ row.type }}</code>
                  <el-tag v-if="row.custom" size="small" type="warning" effect="plain">自定义</el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="zh" label="说明" width="140" />
              <el-table-column prop="antd" label="宿主实现" />
            </el-table>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<style scoped>
.a2ui-demo-page {
  display: flex;
  flex-direction: column;
  height: 100%;
}
.a2ui-demo__docs {
  flex-shrink: 0;
}
.a2ui-demo__tab-content {
  min-height: 300px;
}
.a2ui-demo__main {
  flex: 1;
  overflow-y: auto;
}
.a2ui-demo__cards {
  margin-bottom: 16px;
}
.a2ui-demo__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}
.a2ui-demo__row {
  margin-bottom: 16px;
}
.a2ui-demo__card {
  margin-bottom: 16px;
  min-width: 0;
}
.a2ui-demo__card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.a2ui-demo__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.a2ui-demo__btns {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.a2ui-demo__hint {
  margin: 10px 0 0;
  font-size: 12px;
  color: var(--c-text-3, #909399);
  line-height: 1.7;
}
.a2ui-demo__scenario {
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 10px;
}
.a2ui-code {
  max-height: 230px;
  white-space: pre-wrap;
  word-break: break-all;
}
@media (max-width: 720px) {
  .a2ui-demo__toolbar { flex-direction: column; align-items: flex-start; }
  .a2ui-demo__card-head { flex-wrap: wrap; }
  .a2ui-demo__scenario { max-width: 100%; }
}
</style>

<style>
/* 消息流与客户端日志（跨 A2uiSurface 层级，用非 scoped 样式） */
.a2ui-msglist {
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-height: 320px;
  overflow-y: auto;
  scrollbar-width: thin;
}
.a2ui-msglist .el-radio-button { display: block; }
.a2ui-msglist .el-radio-button__inner {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  padding: 6px 8px;
  text-align: left;
  white-space: normal;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
  box-shadow: none;
}
.a2ui-msglist .el-radio-button.is-active .el-radio-button__inner {
  border-color: var(--el-color-primary);
}
.a2ui-msglist__no {
  flex: 0 0 auto;
  width: 18px;
  height: 18px;
  border: 1px solid currentColor;
  border-radius: 4px;
  font-size: 11px;
  line-height: 16px;
  text-align: center;
}
.a2ui-msglist__op {
  flex: 0 0 auto;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
}
.a2ui-msglist__note {
  flex: 1;
  min-width: 0;
  line-height: 1.6;
  word-break: break-word;
}
.a2ui-msglist__extra {
  margin-top: 4px;
  font-size: 11px;
  color: var(--c-text-3, #909399);
}
.a2ui-clientlog {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.a2ui-clientlog__row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}
.a2ui-clientlog__row code {
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--c-bg-soft, #fafafa);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px;
  word-break: break-all;
}
</style>
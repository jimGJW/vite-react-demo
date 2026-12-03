<template>
  <!--
    A2UI 案例对话页（/ai/a2ui-cases）· 对标 React /a2ui-cases
    对话式生成置顶 → 业务场景 / 实战案例 / 原语图谱三块案例卡。
    点案例的问句送进对话；点「回放协议过程」跳回 /ai/a2ui?case=<id> 逐帧看消息流。
  -->
  <div class="cases-page">
    <header class="page-header-vue cases-page__hero">
      <div>
        <h1>A2UI 案例对话</h1>
        <p>
          知识库 / 问数两类业务场景、实战案例与 20 种原语图谱集中在这里：点一句问句现场生成界面，
          想看消息协议本身则跳回流程页逐帧回放。
        </p>
        <div class="cases-page__tags">
          <el-tag size="small" type="primary" effect="plain">A2UI 声明式界面</el-tag>
          <el-tag size="small" effect="plain">知识库 Agent</el-tag>
          <el-tag size="small" effect="plain">问数 Agent</el-tag>
          <el-tag size="small" effect="plain">原语图谱</el-tag>
        </div>
      </div>
      <el-button :icon="ArrowLeft" @click="router.push('/ai/a2ui')">回知识与流程页</el-button>
    </header>

    <el-card shadow="never" class="cases-page__chat">
      <A2uiChatPanel :chat-request="chatRequest" />
    </el-card>

    <el-card shadow="never">
      <CaseGallery
        mode="business"
        title="业务场景演示 · 知识库 / 问数"
        desc="同一协议页内完成两类真实工作：先回放过程看清协议，再把示例问句送进对话栏看真实闭环。"
        :cases="catalog.businessCases"
        :visible-count="0"
        @ask="handleAsk"
        @pick="handleReplay"
      />
    </el-card>

    <el-card shadow="never">
      <CaseGallery
        :cases="catalog.workCases"
        title="实战案例库"
        desc="按岗位挑一个场景：看协议过程，或直接把问句送进对话。"
        @ask="handleAsk"
        @pick="handleReplay"
      />
    </el-card>

    <el-card shadow="never">
      <CaseGallery
        mode="primitive"
        :cases="catalog.primitiveCases"
        title="原语图谱 · 20 种单原语 + 3 种混合"
        desc="零件教学脚本：每一种原语单独演示一次，再看多种原语怎么拼成一整块界面。"
        @pick="handleReplay"
      />
    </el-card>
  </div>
</template>

<script setup>
/**
 * A2uiCases · A2UI 案例与对话页（Vue 3 版，与 React A2uiCasesDemo 同构）
 * 数据全部来自本地目录 agentCatalog（等价 React 的 GET /api/catalog），
 * 页面只负责把案例问句投递给对话面板 / 跳回流程页，不内置任何案例文案。
 */
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft } from '@element-plus/icons-vue'
import A2uiChatPanel from '../components/A2uiChatPanel.vue'
import CaseGallery from '../components/workbench/CaseGallery.vue'
import { getCatalog } from '../data/agentCatalog.js'
import '../components/ai-common.scss'

const router = useRouter()
const catalog = getCatalog('a2ui')
const chatRequest = ref(null)
let seq = 0

/** 案例卡「在对话中提问」：id 递增保证同一请求只被消费一次 */
function handleAsk(item) {
  seq += 1
  chatRequest.value = { id: seq, text: item.userText }
  document.querySelector('.cases-page__chat')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}
/** 回协议流程页看这条消息流逐帧怎么长出来 */
function handleReplay(item) {
  router.push(`/ai/a2ui?case=${encodeURIComponent(item.id)}`)
}
</script>

<style scoped>
.cases-page { display: grid; gap: 14px; }
.cases-page__hero { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.cases-page__hero p { max-width: 780px; margin: 4px 0 0; font-size: 12.5px; line-height: 1.7; color: var(--c-text-2, #606266); }
.cases-page__tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.cases-page__chat { padding: 0; overflow: visible; }
</style>

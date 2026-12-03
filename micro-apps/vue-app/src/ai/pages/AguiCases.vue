<template>
  <!--
    AG-UI 案例对话页（/ai/ag-ui-cases）· 对标 React /ag-ui-cases
    与 A2UI 案例页对称：对话式问答置顶，业务场景与实战案例卡在下，
    案例卡可「在对话中提问」或「回放协议过程」跳回流程页。
  -->
  <div class="cases-page">
    <header class="page-header-vue cases-page__hero">
      <div>
        <h1>AG-UI 案例对话</h1>
        <p>
          知识库 / 问数两类业务场景与全部实战案例集中在这里：点一句问句直接走对话闭环，
          想看协议本身则跳回流程页逐帧回放。
        </p>
        <div class="cases-page__tags">
          <el-tag size="small" type="primary" effect="plain">AG-UI 事件流</el-tag>
          <el-tag size="small" effect="plain">知识库 Agent</el-tag>
          <el-tag size="small" effect="plain">问数 Agent</el-tag>
          <el-tag size="small" effect="plain">实战案例库</el-tag>
        </div>
      </div>
      <el-button :icon="ArrowLeft" @click="router.push('/ai/ag-ui')">回知识与流程页</el-button>
    </header>

    <el-card shadow="never" class="cases-page__chat">
      <AguiChatPanel :chat-request="chatRequest" />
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
  </div>
</template>

<script setup>
/** AG-UI 案例与对话页（Vue 3 版，与 React AguiCasesDemo 同构） */
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft } from '@element-plus/icons-vue'
import AguiChatPanel from '../components/AguiChatPanel.vue'
import CaseGallery from '../components/workbench/CaseGallery.vue'
import { getCatalog } from '../data/agentCatalog.js'
import '../components/ai-common.scss'

const router = useRouter()
const catalog = getCatalog('agui')
const chatRequest = ref(null)
let seq = 0

function handleAsk(item) {
  seq += 1
  chatRequest.value = { id: seq, text: item.userText }
  document.querySelector('.cases-page__chat')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}
function handleReplay(item) {
  router.push(`/ai/ag-ui?case=${encodeURIComponent(item.id)}`)
}
</script>

<style scoped>
.cases-page { display: grid; gap: 14px; }
.cases-page__hero { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.cases-page__hero p { max-width: 780px; margin: 4px 0 0; font-size: 12.5px; line-height: 1.7; color: var(--c-text-2, #606266); }
.cases-page__tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.cases-page__chat { padding: 0; overflow: visible; }
</style>

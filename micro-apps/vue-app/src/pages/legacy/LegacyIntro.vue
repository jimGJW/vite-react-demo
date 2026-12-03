<template>
  <!--
    LegacyIntro · 存量项目统一入口
    菜单里只保留这一个入口（不再把 16 个项目逐个铺开），
    项目切换用顶部 tabbar 横滑完成，点卡片才进入完整工作台。
    与 React 主站 /legacy/intro 同一口径。
  -->
  <div class="legacy-intro">
    <header class="page-header-vue legacy-intro__head">
      <h1>
        <el-icon><FolderOpened /></el-icon>
        存量项目工作台
      </h1>
      <p>
        收录 {{ LEGACY_PROJECTS.length }} 个脱敏重实现的存量项目。用下方 tabbar 切换项目，
        点「进入工作台」查看该项目的完整功能页面。
      </p>
    </header>

    <div class="legacy-intro__kpi">
      <el-card class="legacy-intro__kpi-item" shadow="never">
        <span class="legacy-intro__kpi-num">{{ LEGACY_PROJECTS.length }}</span>
        <span class="legacy-intro__kpi-label">存量项目</span>
      </el-card>
      <el-card class="legacy-intro__kpi-item" shadow="never">
        <span class="legacy-intro__kpi-num">{{ handmadeCount }}</span>
        <span class="legacy-intro__kpi-label">手工精修</span>
      </el-card>
      <el-card class="legacy-intro__kpi-item" shadow="never">
        <span class="legacy-intro__kpi-num">{{ generatedCount }}</span>
        <span class="legacy-intro__kpi-label">生成器产出</span>
      </el-card>
    </div>

    <legacy-page-nav
      v-model="activeSlug"
      label="项目"
      :options="tabs"
      wheel-scroll
    />

    <el-card v-if="current" shadow="never" class="legacy-intro__card">
      <template #header>
        <div class="legacy-intro__card-head">
          <span>
            <el-icon><Collection /></el-icon>
            {{ current.title }}
          </span>
          <el-tag size="small" :type="current.handmade ? 'success' : 'info'">
            {{ current.handmade ? '手工精修' : '生成器产出' }}
          </el-tag>
        </div>
      </template>

      <div class="legacy-intro__body">
        <div class="legacy-intro__meta">
          <div><span>项目 slug</span><b>{{ current.slug }}</b></div>
          <div><span>路由路径</span><b>/legacy/{{ current.route }}</b></div>
          <div><span>页面目录</span><b>{{ current.dir }}</b></div>
          <div v-if="current.features"><span>抽取功能</span><b>{{ current.features }}</b></div>
        </div>
        <div class="legacy-intro__actions">
          <el-button type="primary" :icon="ArrowRight" @click="enter">进入工作台</el-button>
          <el-button :icon="Document" @click="openSource">查看数据来源</el-button>
        </div>
      </div>
    </el-card>

    <el-alert
      v-else
      type="info"
      show-icon
      :closable="false"
      title="没有匹配的存量项目"
    />
  </div>
</template>

<script setup>
/**
 * LegacyIntro · 存量项目统一入口（Vue 子应用）
 * ================================================================
 * 为什么有这页：原来的左侧菜单把 16 个项目逐个铺开，
 * 用户要求「不要铺展开，用 tabbar 切换」。于是菜单只留这一个入口，
 * 项目清单收敛成本页顶部 tabbar，点卡片才跳进各自的完整工作台。
 *
 * 数据来源：pages/legacy/registry.js（生成器产物，勿手改）。
 * 文案直给中文，不新增 i18n 键（用户 11/17 约定）。
 */
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import { ArrowRight, Collection, Document, FolderOpened } from '@element-plus/icons-vue'
import LegacyPageNav from '../../components/legacy-page-nav.vue'
import { LEGACY_PROJECTS } from './registry.js'

const router = useRouter()

/** tabbar 选项直接由注册表派生，不写死 */
const tabs = computed(() => LEGACY_PROJECTS.map((p) => ({
  label: p.title,
  value: p.slug,
})))

const activeSlug = ref(LEGACY_PROJECTS[0]?.slug || '')
const current = computed(() => LEGACY_PROJECTS.find((p) => p.slug === activeSlug.value))
const handmadeCount = computed(() => LEGACY_PROJECTS.filter((p) => p.handmade).length)
const generatedCount = computed(() => LEGACY_PROJECTS.filter((p) => !p.handmade).length)

/** 进入对应项目的完整工作台 */
const enter = () => {
  if (current.value) router.push(`/legacy/${current.value.route}`)
}

/** 查看脱敏数据来源
 * Vue 子应用数据文件位于 micro-apps/vue-app/src/data/legacy/ 目录下
 * 显示文件的实际保存位置，供用户在项目中查看
 */
const openSource = () => {
  if (!current.value) return
  const filePath = `micro-apps/vue-app/src/data/legacy/${current.value.slug}.js`
  ElMessageBox.alert(`
    <div style="text-align: left; line-height: 1.6;">
      <p>项目 <strong>${current.value.title}</strong> 的脱敏数据来源文件位于：</p>
      <div style="background: #f5f5f5; padding: 12px; border-radius: 4px; margin: 8px 0; font-family: monospace; word-break: break-all; overflow-x: auto;">
        ${filePath}
      </div>
      <p style="color: #666; font-size: 13px;">
        在项目根目录下运行以下命令查看：<br/>
        <code style="background: #e8f4fd; padding: 2px 6px; border-radius: 2px;">cat ${filePath}</code>
      </p>
      <p style="color: #666; font-size: 13px; margin-top: 12px;">
        <strong>注意：</strong>此文件由脚本生成，修改后请重新运行生成器。
      </p>
    </div>
  `, {
    title: '数据来源文件路径',
    width: '500px',
    confirmButtonText: '确定',
    showCancelButton: false
  })
}
</script>

<style scoped>
.legacy-intro { display: grid; gap: 14px; }
.legacy-intro__head h1 {
  display: flex;
  align-items: center;
  gap: 8px;
}
.legacy-intro__head h1 .el-icon { color: var(--c-primary); }

.legacy-intro__kpi {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.legacy-intro__kpi-item {
  display: grid;
  justify-items: center;
  gap: 2px;
  min-width: 0;
}
.legacy-intro__kpi-item :deep(.el-card__body) { padding: 12px; text-align: center; }
.legacy-intro__kpi-num { font-size: 20px; font-weight: 700; color: var(--c-primary); }
.legacy-intro__kpi-label { font-size: 12px; color: var(--c-text-3); }

.legacy-intro__card-head {
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.legacy-intro__card-head > span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
}
.legacy-intro__body {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}
.legacy-intro__meta {
  min-width: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(160px, 1fr));
  gap: 8px 20px;
  font-size: 13px;
}
.legacy-intro__meta > div { display: flex; gap: 8px; }
.legacy-intro__meta span { color: var(--c-text-3); white-space: nowrap; }
.legacy-intro__meta b { color: var(--c-text-1); font-weight: 500; word-break: break-all; }
.legacy-intro__actions { display: flex; gap: 8px; flex-wrap: wrap; }

@media (max-width: 720px) {
  .legacy-intro__kpi, .legacy-intro__meta {
  min-width: 0; grid-template-columns: 1fr; }
}
</style>

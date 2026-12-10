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
import { ElMessage, ElMessageBox } from 'element-plus'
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

/**
 * 数据文件真源：eager 模式在模块加载时一次性装配全部原始文本。
 * 必须放在模块顶层而不是点击回调里 —— Vite 会把它编译成内联字面量对象，
 * 放回调里每次点击都要重建包含全部文件内容的对象。
 */
const dataFiles = import.meta.glob('../../data/legacy/*.js', { eager: true, as: 'raw' })

/** 进入对应项目的完整工作台 */
const enter = () => {
  if (current.value) router.push(`/legacy/${current.value.route}`)
}

/** 查看脱敏数据来源
 * Vue 子应用数据文件位于 micro-apps/vue-app/src/data/legacy/ 目录下
 * 读取数据文件并以结构化方式展示给用户
 */
const openSource = async () => {
  if (!current.value) return
  const slug = current.value.slug
  // 根据 slug 匹配文件（支持 slug.js、去 vue- 前缀、volks- 前缀等命名）
  let fileContent = null
  let foundFile = null
  const possibleNames = [
    `${slug}.js`,
    `${slug.replace(/vue-/gi, '')}.js`,
    `volks-${slug}.js`
  ]
  for (const name of possibleNames) {
    if (dataFiles[`../../data/legacy/${name}`] !== undefined) {
      fileContent = dataFiles[`../../data/legacy/${name}`]
      foundFile = name
      break
    }
  }
  if (!fileContent) {
    ElMessageBox.alert(`
      <div style="text-align: left; line-height: 1.6;">
        <p style="color: #ff4d4f; margin-bottom: 12px;">⚠️ 未找到数据文件</p>
        <p>项目 <strong>${current.value.title}</strong> 的数据文件不存在。</p>
        <p style="color: #666; font-size: 13px; margin-top: 8px;">
          数据文件位于：<br/>
          <code style="background: #e8f4fd; padding: 2px 6px; border-radius: 2px;">
            micro-apps/vue-app/src/data/legacy/
          </code>
        </p>
      </div>
    `, '数据来源', {
      width: '480px',
      confirmButtonText: '知道了',
      showCancelButton: false
    })
    return
  }
  // 提取文件中包含的项目信息（从注释中解析）
  const commentMatch = fileContent.match(/\/\*\*\s*\n\s*\*\s*data\/legacy\/[^.]+\.js\s*·\s*([^]+?)\s*\n\s*\*\s*[^\n]+/)
  const projectTitle = commentMatch ? commentMatch[1].trim() : current.value.title
  // 计算行数和字符数；前 30 行预览只切一次，弹窗渲染与「复制预览」共用
  const allLines = fileContent.split('\n')
  const lines = allLines.length
  const previewLines = allLines.slice(0, 30)
  const chars = fileContent.length
  // 构建前端友好的展示页面
  const htmlContent = `
<div style="text-align: left; font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; font-size: 13px;">
  <div style="background: #f0f2f5; border-radius: 8px; padding: 16px; margin-bottom: 16px;">
    <div style="font-size: 14px; font-weight: 600; color: #262626; margin-bottom: 12px;">📄 数据文件信息</div>
    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; font-size: 13px;">
      <div><span style="color: #8c8c8c;">项目名称：</span><span style="color: #262626; font-weight: 500;">${projectTitle}</span></div>
      <div><span style="color: #8c8c8c;">文件名：</span><span style="color: #262626; font-family: monospace; word-break: break-all;">${foundFile}</span></div>
      <div><span style="color: #8c8c8c;">代码行数：</span><span style="color: #262626;">${lines} 行</span></div>
      <div><span style="color: #8c8c8c;">字符数：</span><span style="color: #262626;">${chars.toLocaleString()}</span></div>
    </div>
  </div>
  <div style="background: #fff; border: 1px solid #f0f0f0; border-radius: 8px; padding: 12px; margin-bottom: 16px;">
    <div style="font-size: 12px; color: #8c8c8c; margin-bottom: 8px;">📋 文件内容（前 30 行）</div>
    <pre style="background: #2d2d2d; color: #f8f8f2; padding: 12px; border-radius: 4px; overflow-x: auto; font-size: 11px; font-family: 'JetBrains Mono', 'Fira Code', 'Source Code Pro', monospace; line-height: 1.5;">
${previewLines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')).join('\n')}
${lines > 30 ? '\n... 剩余 ' + (lines - 30) + ' 行已省略' : ''}
    </pre>
  </div>
  <div style="text-align: center; color: #8c8c8c; font-size: 12px;">
    💡 在终端运行 <code style="background: #e8f4fd; padding: 2px 6px; border-radius: 2px; font-family: monospace;">cat micro-apps/vue-app/src/data/legacy/${foundFile}</code> 查看完整文件
  </div>
</div>
`
  ElMessageBox.alert(htmlContent, {
    title: `数据来源 - ${current.value.title}`,
    width: '700px',
    height: '560px',
    showCancelButton: true,
    confirmButtonText: '关闭',
    cancelButtonText: '复制预览',
    beforeClose: (action, done) => {
      if (action === 'confirm') {
        // 「关闭」按钮：必须显式调 done() —— element-plus 一旦提供 beforeClose，
        // 关闭动作完全由本回调接管，不调 done() 弹窗就永远关不掉
        done()
        return
      }
      if (action === 'cancel') {
        const preview = previewLines.join('\n')
        navigator.clipboard.writeText(preview).then(() => {
          ElMessage.success('预览内容已复制到剪贴板')
        }).catch(() => {
          const ta = document.createElement('textarea')
          ta.value = preview
          document.body.appendChild(ta)
          ta.select()
          document.execCommand('copy')
          document.body.removeChild(ta)
          ElMessage.success('预览内容已复制到剪贴板')
        })
      }
    }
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

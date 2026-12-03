<template>
  <div class="nested">
    <header class="page-header-vue">
      <h1>嵌套路由 / Nested Routes</h1>
      <p>
        父路由 <code>/nested</code> 自带一个 <code>&lt;router-view /&gt;</code>，
        子路由渲染在父组件内部 —— 这正是 qiankun 里「主应用套子应用」的微观版。
      </p>
    </header>

    <el-card class="nested-card" shadow="never">
      <div class="nested-bar">
        <span class="nested-bar__crumb">
          /nested<template v-if="route.path !== '/nested'">{{ route.path.replace('/nested', '') }}</template>
        </span>
        <!-- Element 横向菜单：router 模式自动跳转，选中态由 Element 主色高亮 -->
        <el-menu
          class="nested-menu"
          mode="horizontal"
          router
          :default-active="activeTab"
          :ellipsis="true"
        >
          <el-menu-item index="/nested">概览</el-menu-item>
          <el-menu-item index="/nested/detail/101">详情 #101</el-menu-item>
          <el-menu-item index="/nested/detail/102">详情 #102</el-menu-item>
        </el-menu>
      </div>

      <!-- 子路由出口：父组件持有，子页面在这里渲染 -->
      <div class="nested-outlet">
        <router-view />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
/** 详情路由可能超出 tab 列表（如下一条到 #103），此时不强行高亮某一项 */
const activeTab = computed(() => route.path)
</script>

<style scoped>
.nested { padding: 20px 24px 44px; }
.nested-card :deep(.el-card__body) { padding: 14px 16px; }
.nested-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding-bottom: 10px;
  margin-bottom: 12px;
  border-bottom: 1px dashed var(--el-border-color-lighter);
}
.nested-bar__crumb {
  flex: 0 0 auto;
  font-family: 'SF Mono', Monaco, monospace;
  font-size: 12px;
  color: var(--el-color-primary);
  background: var(--el-color-primary-light-9);
  padding: 3px 8px;
  border-radius: 4px;
}
.nested-menu {
  flex: 1;
  min-width: 0;
  height: 38px;
  border-bottom: 0 !important;
}
.nested-menu :deep(.el-menu-item) {
  height: 38px;
  line-height: 38px;
  font-size: 12.5px;
}
.nested-menu :deep(.el-menu-item.is-active) {
  color: var(--el-color-primary) !important;
  font-weight: 700;
  background: var(--el-color-primary-light-9) !important;
}
.nested-outlet { min-height: 120px; min-width: 0; }

@media (max-width: 720px) {
  .nested { padding: 12px 12px 32px; }
  .nested-bar { flex-direction: column; align-items: stretch; }
  .nested-menu { width: 100%; }
}
</style>

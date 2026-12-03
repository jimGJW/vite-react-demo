<template>
  <!--
    ★ 两套布局，按运行方式自动切换（判定依据：qiankunWindow.__POWERED_BY_QIANKUN__）

    ① 独立打开（vite dev :7101 / 部署后直接访问）：vue-element-admin 标准后台布局
       el-container > el-aside(el-menu) + el-container > el-header + el-main。
       侧栏可收成 64px 图标轨，顶栏按钮或搜索图标都能展开。

    ② 被 React 主应用以 qiankun 内嵌：保留紧凑顶栏导航，但控件统一用 Element Plus
       （el-input / el-button / el-tag / el-link / el-menu mode="horizontal"），
       同时提供收起/点击展开，避免子应用自己的导航长期占据正文上方空间。
  -->
  <el-container v-if="standalone" class="admin-shell">
    <!-- ============ 独立模式：左侧菜单 ============ -->
    <el-aside
      class="admin-sidebar"
      :class="{ 'is-collapsed': sidebarCollapsed }"
      :width="sidebarCollapsed ? '64px' : '240px'"
    >
      <div class="admin-sidebar__brand">
        <el-avatar shape="square" :size="26" class="admin-sidebar__logo">V</el-avatar>
        <span v-if="!sidebarCollapsed" class="admin-sidebar__brand-text">Vue 3 子应用</span>
      </div>

      <div class="admin-sidebar__search">
        <el-button
          v-if="sidebarCollapsed"
          class="admin-sidebar__search-btn"
          text
          circle
          aria-label="展开并搜索菜单"
          @click="expandForSearch"
        >
          <el-icon><Search /></el-icon>
        </el-button>
        <el-input
          v-else
          ref="filterInput"
          v-model="keyword"
          class="admin-sidebar__filter"
          size="small"
          clearable
          placeholder="过滤菜单（按 / 聚焦）"
          @keydown.enter.prevent="gotoFirstMatch"
          @keydown.esc="keyword = ''"
        >
          <template #prefix><el-icon><Search /></el-icon></template>
        </el-input>
      </div>

      <!-- vue-element-admin 风格菜单：el-menu + el-sub-menu 分组可展开 + 图标 + 整体折叠 -->
      <el-menu
        class="admin-sidebar__menu"
        :collapse="sidebarCollapsed"
        :default-active="activeMenuPath"
        :unique-opened="false"
        :collapse-transition="false"
        router
      >
        <el-sub-menu v-for="g in visibleGroups" :key="g.name" :index="`grp-${g.name}`">
          <template #title>
            <el-icon><component :is="groupIconOf(g.name)" /></el-icon>
            <span>{{ g.name }}</span>
          </template>
          <el-menu-item v-for="item in g.items" :key="item.path" :index="item.path" :title="item.label">
            <el-icon><component :is="iconOf(item)" /></el-icon>
            <template #title>{{ item.label }}</template>
          </el-menu-item>
        </el-sub-menu>
      </el-menu>

      <el-empty
        v-if="!visibleGroups.length"
        class="admin-sidebar__empty"
        description="没有匹配的菜单"
        :image-size="36"
      />

      <div class="admin-sidebar__foot">
        <el-button
          class="admin-sidebar__collapse"
          text
          :aria-label="sidebarCollapsed ? '展开侧栏' : '收起侧栏'"
          @click="sidebarCollapsed = !sidebarCollapsed"
        >
          <el-icon><component :is="sidebarCollapsed ? 'Expand' : 'Fold'" /></el-icon>
          <span v-if="!sidebarCollapsed">收起侧栏</span>
        </el-button>
      </div>
    </el-aside>

    <el-container class="admin-main" direction="vertical">
      <el-header class="admin-header" height="56px">
        <el-button
          class="admin-header__toggle"
          text
          circle
          :aria-label="sidebarCollapsed ? '展开菜单' : '收起菜单'"
          @click="sidebarCollapsed = !sidebarCollapsed"
        >
          <el-icon><component :is="sidebarCollapsed ? 'Expand' : 'Fold'" /></el-icon>
        </el-button>
        <el-breadcrumb separator="/" class="admin-header__crumb">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item v-if="activeGroup">{{ activeGroup }}</el-breadcrumb-item>
          <el-breadcrumb-item>{{ currentTitle }}</el-breadcrumb-item>
        </el-breadcrumb>
        <div class="admin-header__spacer" />
        <el-tag class="admin-header__mode" size="small" effect="plain" type="success">独立运行</el-tag>
        <el-link class="admin-header__link" type="info" underline="never" @click="go404">404 演示</el-link>
      </el-header>

      <el-main class="admin-content">
        <router-view v-slot="{ Component, route: current }">
          <transition name="view-fade" mode="out-in">
            <component :is="Component" :key="current.path" />
          </transition>
        </router-view>
      </el-main>
    </el-container>
  </el-container>

  <!-- ============ qiankun 内嵌模式：Element 化顶栏导航 + 可收起 ============ -->
  <div v-else class="vue-app-shell">
    <nav class="app-nav" :class="{ 'is-collapsed': embeddedCollapsed }">
      <div class="app-nav__bar">
        <span class="app-nav__brand">
          <el-avatar shape="square" :size="20" class="app-nav__logo">V</el-avatar>
          <span>Vue 3 子应用</span>
        </span>

        <!-- 当前页醒目标识：菜单点完一眼能看到"我现在在哪" -->
        <el-tag class="app-nav__current" type="primary" effect="light" size="small">
          <em>当前页</em><b>{{ currentTitle }}</b>
        </el-tag>

        <div class="app-nav__spacer" />

        <!-- 菜单过滤：链接变多后，按名字/路径定位比肉眼扫更快 -->
        <el-input
          v-model="keyword"
          class="app-nav__filter"
          size="small"
          clearable
          placeholder="过滤菜单（按 / 聚焦）"
          @keydown.enter.prevent="gotoFirstMatch"
          @keydown.esc="keyword = ''"
        >
          <template #prefix><el-icon><Search /></el-icon></template>
        </el-input>

        <!-- ★ 收起/展开：宿主侧边栏已有菜单时，把子应用导航让出正文空间 -->
        <el-button
          class="app-nav__toggle"
          size="small"
          type="primary"
          plain
          @click="embeddedCollapsed = !embeddedCollapsed"
        >
          <el-icon><component :is="embeddedCollapsed ? 'Expand' : 'Fold'" /></el-icon>
          <span>{{ embeddedCollapsed ? '展开菜单' : '收起菜单' }}</span>
        </el-button>

        <el-tag class="app-nav__mode is-embedded" size="small" effect="plain" type="info">qiankun 融合中</el-tag>
        <el-link class="app-nav__link--muted" type="info" underline="never" @click="go404">404 演示</el-link>
      </div>

      <template v-if="!embeddedCollapsed">
        <el-menu
          v-if="visibleGroups.length"
          class="app-nav__menu"
          mode="horizontal"
          :default-active="activeMenuPath"
          :unique-opened="true"
          :collapse-transition="false"
          ellipsis
          router
        >
          <el-sub-menu v-for="g in visibleGroups" :key="g.name" :index="`grp-${g.name}`">
            <template #title>
              <el-icon><component :is="groupIconOf(g.name)" /></el-icon>
              <span>{{ g.name }}</span>
            </template>
            <el-menu-item v-for="item in g.items" :key="item.path" :index="item.path">
              <el-icon><component :is="iconOf(item)" /></el-icon>
              <template #title>{{ item.label }}</template>
            </el-menu-item>
          </el-sub-menu>
        </el-menu>
        <el-empty v-else class="app-nav__empty" description="没有匹配的菜单" :image-size="36" />
      </template>
    </nav>

    <!-- 收起后的悬浮入口：点一下重新弹出完整菜单 -->
    <el-button
      v-if="embeddedCollapsed"
      class="app-nav__reopen"
      type="primary"
      plain
      size="small"
      @click="embeddedCollapsed = false"
    >
      <el-icon><Menu /></el-icon>
      <span>点击展开子应用菜单</span>
    </el-button>

    <el-main class="app-view">
      <router-view v-slot="{ Component, route: current }">
        <transition name="view-fade" mode="out-in">
          <component :is="Component" :key="current.path" />
        </transition>
      </router-view>
    </el-main>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Search, Menu } from '@element-plus/icons-vue'
import { qiankunWindow } from 'vite-plugin-qiankun/es/helper'
import { MENU_GROUP_ORDER, MENU_ITEMS, NAV_GROUP_ICONS } from './router.js'
import { buildNavGroups, filterNavGroups } from './utils'

/** 是否独立运行（未被 qiankun 加载） */
const standalone = computed(() => !qiankunWindow.__POWERED_BY_QIANKUN__)

/** 独立模式：左侧栏收起（64px 图标轨） */
const sidebarCollapsed = ref(false)
/** 内嵌模式：顶栏分组行收起（隐藏，点击重新弹出） */
const embeddedCollapsed = ref(false)

const router = useRouter()
const route = useRoute()

/** 当前页标题（直接读路由 meta，保证和菜单文案一致） */
const currentTitle = computed(() => route.meta?.title || '页面')

/** 旧入口别名 → 真实菜单项，避免 /ai/chat 这类隐藏路由导致菜单不高亮 */
const MENU_ALIASES = {
  '/ai/chat': '/ai/ag-ui-cases',
}

/**
 * 把当前 path 归到最近的菜单项。
 * 嵌套子路由（/nested/detail/3）按最长前缀归属到父级菜单项，
 * 与 vue-element-admin 的 activeMenu 处理口径一致。
 */
const resolveMenuPath = (path) => {
  if (MENU_ALIASES[path]) return MENU_ALIASES[path]
  const direct = MENU_ITEMS.find((item) => item.path === path)
  if (direct) return direct.path
  const prefix = MENU_ITEMS
    .filter((item) => item.path !== '/' && path.startsWith(item.path))
    .sort((a, b) => b.path.length - a.path.length)[0]
  return prefix?.path || path
}

/** el-menu 的 default-active：用真实菜单 path，子路由/别名也能正确高亮并展开父级 */
const activeMenuPath = computed(() => resolveMenuPath(route.path))

/** 当前路由落在哪个分组 —— 独立模式面包屑 / 内嵌模式分组行高亮 */
const activeGroup = computed(
  () => MENU_ITEMS.find((item) => item.path === activeMenuPath.value)?.group || '',
)

/** 分组渲染：排序口径与主应用侧边栏、Angular 端共用同一份纯函数 */
const groups = computed(() => buildNavGroups(MENU_ITEMS, { order: MENU_GROUP_ORDER }))

/** 图标真源在 router.js（MENU_ITEMS.icon），这里只保留分组兜底 */
const groupIconOf = (name) => NAV_GROUP_ICONS[name] || 'Grid'
const iconOf = (item) => item.icon || groupIconOf(item.group)

/* —— 菜单过滤（两套布局共用同一份状态） —— */
const keyword = ref('')
const filterInput = ref(null)
const visibleGroups = computed(() => filterNavGroups(groups.value, keyword.value))
const firstMatch = computed(() => visibleGroups.value[0]?.items[0])

/** 回车 → 直接跳到第一条匹配项（省掉鼠标移动） */
const gotoFirstMatch = () => {
  if (firstMatch.value) router.push(firstMatch.value.path)
}

/** 侧栏收起时点搜索图标：先展开再聚焦（nextTick 等 DOM 挂上） */
const expandForSearch = async () => {
  sidebarCollapsed.value = false
  await nextTick()
  filterInput.value?.focus?.()
}

/** 聚焦过滤框；侧栏收起时自动展开 */
const focusFilter = async () => {
  if (standalone.value && sidebarCollapsed.value) sidebarCollapsed.value = false
  await nextTick()
  filterInput.value?.focus?.()
}

/**
 * 按 `/` 聚焦过滤框（不在输入态时）。
 * 用 window keydown 是因为过滤框本身可能还没被聚焦 —— 命令面板式快捷键。
 */
const onKeydown = (e) => {
  const tag = document.activeElement?.tagName
  const typing = tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable
  if (e.key === '/' && !typing) {
    e.preventDefault()
    focusFilter()
  }
}

onMounted(() => {
  // 窄屏默认收成图标轨，避免 240px 侧栏挤压正文；用户仍可手动展开为浮层
  if (window.matchMedia?.('(max-width: 900px)').matches) sidebarCollapsed.value = true
  window.addEventListener('keydown', onKeydown)
})
onUnmounted(() => window.removeEventListener('keydown', onKeydown))

/** 用一个不存在的 path 演示 404 兜底路由 */
const go404 = () => { router.push('/not-exist-demo') }
</script>

<style scoped>
/* ==========================================================================
   ① 独立模式：vue-element-admin 标准后台布局
   ========================================================================== */
.admin-shell {
  display: flex;
  min-height: 100vh;
  background: var(--el-bg-color-page);
  color: var(--el-text-color-primary);
}

.admin-sidebar {
  height: 100vh;
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  flex-direction: column;
  background: var(--el-bg-color);
  border-right: 1px solid var(--el-border-color-light);
  box-shadow: var(--el-box-shadow-lighter);
  transition: width 0.2s ease, flex-basis 0.2s ease;
  overflow: hidden;
}
.admin-sidebar.is-collapsed {
  width: 64px;
  flex-basis: 64px;
}

.admin-sidebar__brand {
  height: 56px;
  flex: 0 0 56px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 16px;
  border-bottom: 1px solid var(--el-border-color-lighter);
  font-size: 14px;
  font-weight: 700;
  color: var(--el-color-primary);
  white-space: nowrap;
}
.admin-sidebar.is-collapsed .admin-sidebar__brand { padding: 0 17px; }
.admin-sidebar__logo {
  flex: 0 0 26px;
  background: var(--el-color-primary);
  color: #fff;
  font-size: 13px;
  font-weight: 800;
}

.admin-sidebar__search {
  padding: 10px 12px 8px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}
.admin-sidebar__search-btn { width: 32px; height: 32px; }
.admin-sidebar__filter { width: 100%; }
.admin-sidebar__filter :deep(.el-input__wrapper) { border-radius: 8px; }

/* —— el-menu 标准菜单（vue-element-admin 口径）——
   分组用 el-sub-menu 可点开/收起；侧栏整体 collapse 由 :collapse 控制，
   收起后 Element Plus 自动把 sub-menu 变成 hover 弹出，不用自己写图标轨。 */
.admin-sidebar__menu {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  border-right: 0 !important;
  padding: 6px 0 12px;
  scrollbar-width: thin;
}
.admin-sidebar__menu :deep(.el-sub-menu__title) {
  height: 38px;
  line-height: 38px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--el-text-color-regular);
}
.admin-sidebar__menu :deep(.el-sub-menu__title:hover) {
  background: var(--el-color-primary-light-9);
}
.admin-sidebar__menu :deep(.el-menu-item) {
  height: 34px;
  line-height: 34px;
  margin: 2px 8px 2px 14px;
  padding-left: 12px !important;
  border-radius: 6px;
  font-size: 12.5px;
}
.admin-sidebar__menu :deep(.el-menu-item:hover) {
  background: var(--el-color-primary-light-9) !important;
}
.admin-sidebar__menu :deep(.el-menu-item.is-active) {
  color: var(--el-color-primary) !important;
  font-weight: 700;
  background: var(--el-color-primary-light-9) !important;
}
/* 收起态：图标居中，sub-menu hover 弹层宽度自适应 */
.admin-sidebar.is-collapsed .admin-sidebar__menu :deep(.el-menu-item) {
  margin: 2px 6px;
  padding-left: 0 !important;
  justify-content: center;
}
.admin-sidebar.is-collapsed .admin-sidebar__menu :deep(.el-sub-menu__title) {
  justify-content: center;
  padding-left: 0 !important;
}

.admin-sidebar__empty { padding: 8px; }
.admin-sidebar__empty :deep(.el-empty__description p) {
  font-size: 11px;
  color: var(--el-text-color-placeholder);
  line-height: 1.6;
}
.admin-sidebar__foot {
  flex: 0 0 auto;
  border-top: 1px solid var(--el-border-color-lighter);
  padding: 8px 10px;
}
.admin-sidebar__collapse { width: 100%; height: 34px; justify-content: center; gap: 8px; }
.admin-sidebar.is-collapsed .admin-sidebar__collapse { padding: 0; }

.admin-main {
  flex: 1;
  min-width: 0;
}
.admin-header {
  height: 56px;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 0 20px;
  background: var(--el-bg-color);
  border-bottom: 1px solid var(--el-border-color-light);
  position: sticky;
  top: 0;
  z-index: 10;
}
.admin-header__toggle { flex: 0 0 auto; }
.admin-header__crumb { font-size: 13px; min-width: 0; }
.admin-header__crumb :deep(.el-breadcrumb__inner) {
  color: var(--el-text-color-secondary);
  font-weight: 400;
}
.admin-header__crumb :deep(.el-breadcrumb__item:last-child .el-breadcrumb__inner) {
  color: var(--el-text-color-primary);
  font-weight: 600;
}
.admin-header__spacer { flex: 1; min-width: 8px; }
.admin-header__mode { flex: 0 0 auto; }
.admin-header__link { flex: 0 0 auto; font-size: 12px; }
.admin-content {
  height: calc(100vh - 56px);
  padding: 16px 18px 24px;
  overflow-y: auto;
  overflow-x: hidden;
  background: var(--el-bg-color-page);
}

/* ==========================================================================
   ② qiankun 内嵌模式：Element 化紧凑顶栏导航（可收起/展开）
   ========================================================================== */
.vue-app-shell {
  min-height: 100%;
  color: var(--el-text-color-primary);
}

.app-nav {
  border-bottom: 1px solid var(--el-border-color-light);
  border-left: 3px solid var(--el-color-primary);
  background: var(--el-bg-color);
  box-shadow: var(--el-box-shadow-lighter);
  position: sticky;
  top: 0;
  z-index: 10;
}
.app-nav.is-collapsed .app-nav__bar { border-bottom-color: transparent; }

.app-nav__bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding: 8px 16px 8px 14px;
}
.app-nav__brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  font-size: 14px;
  white-space: nowrap;
}
.app-nav__logo {
  flex: 0 0 20px;
  background: var(--el-color-primary);
  color: #fff;
  font-size: 11px;
  font-weight: 800;
}
.app-nav__current {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}
.app-nav__current em {
  font-style: normal;
  font-size: 10px;
  letter-spacing: 0.5px;
  color: var(--el-color-primary);
  padding-right: 6px;
  border-right: 1px solid var(--el-color-primary-light-5);
}
.app-nav__current b {
  max-width: 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: 800;
}
.app-nav__spacer { flex: 1; min-width: 8px; }

.app-nav__filter { width: 180px; }
.app-nav__filter :deep(.el-input__wrapper) { border-radius: 999px; }
.app-nav__toggle { flex: 0 0 auto; }
.app-nav__mode { flex: 0 0 auto; }
.app-nav__link--muted { flex: 0 0 auto; font-size: 12px; }

.app-nav__menu {
  padding: 0 12px 4px;
  border-bottom: 0 !important;
  background: transparent;
}
.app-nav__menu :deep(.el-sub-menu__title) {
  height: 30px;
  line-height: 30px;
  font-size: 12px;
  font-weight: 600;
}
.app-nav__menu :deep(.el-menu-item) {
  height: 30px;
  line-height: 30px;
  font-size: 12px;
}
.app-nav__menu :deep(.el-menu-item.is-active) {
  color: var(--el-color-primary) !important;
  font-weight: 700;
  background: var(--el-color-primary-light-9) !important;
}
.app-nav__menu :deep(.el-sub-menu.is-active > .el-sub-menu__title) {
  color: var(--el-color-primary);
}
.app-nav__empty { padding: 4px 12px; }
.app-nav__empty :deep(.el-empty__description p) {
  font-size: 12px;
  color: var(--el-text-color-placeholder);
}

/* 收起态的悬浮重开入口 */
.app-nav__reopen {
  position: sticky;
  top: 48px;
  z-index: 9;
  margin: 8px 0 0 14px;
}

.app-view {
  padding: 0;
}

/* 路由切换动画：新页面从下方 6px 处淡入 */
.view-fade-enter-active { transition: opacity 0.22s ease, transform 0.22s ease; }
.view-fade-leave-active { transition: opacity 0.12s ease; }
.view-fade-enter-from { opacity: 0; transform: translateY(6px); }
.view-fade-leave-to { opacity: 0; }

@media (max-width: 900px) {
  .app-nav__filter { width: 140px; }
  .app-nav__mode { display: none; }
}

@media (max-width: 720px) {
  .admin-sidebar { position: fixed; left: 0; top: 0; height: 100vh; }
  .admin-sidebar:not(.is-collapsed) { width: 240px; box-shadow: var(--el-box-shadow-light); }
  .admin-main { margin-left: 64px; }
  .admin-header { padding: 0 12px; gap: 8px; }
  .admin-header__crumb :deep(.el-breadcrumb__item:first-child) { display: none; }
  .admin-content { padding: 12px; }

  .app-nav__bar { gap: 6px; padding: 6px 10px; }
  .app-nav__brand span:last-child { display: none; }
  .app-nav__filter { width: 120px; }
  .app-nav__current b { max-width: 110px; }
  .app-nav__menu { padding: 0 6px 4px; }
}

@media (prefers-reduced-motion: reduce) {
  .view-fade-enter-active,
  .view-fade-leave-active,
  .admin-sidebar { transition: none; }
  .view-fade-enter-from { transform: none; }
}
</style>

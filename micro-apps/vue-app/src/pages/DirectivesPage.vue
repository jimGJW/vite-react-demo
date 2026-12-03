<template>
  <div class="dir-page">
    <header class="page-header-vue">
      <h1>自定义指令 · Directives</h1>
      <p>{{ DIRECTIVE_REGISTRY.length }} 个指令（src/directives/index.js），把「操作 DOM 但不值得写组件」的能力下沉</p>
    </header>

    <!-- 指令目录：Element 表格 -->
    <el-card class="dir-card" shadow="never">
      <template #header><span class="dir-card__title">指令目录</span></template>
      <el-table :data="DIRECTIVE_REGISTRY" size="small" border stripe class="dir-table">
        <el-table-column label="指令" width="130">
          <template #default="{ row }"><code>{{ row.name }}</code></template>
        </el-table-column>
        <el-table-column label="用法" min-width="200">
          <template #default="{ row }"><code class="dir-usage">{{ row.usage }}</code></template>
        </el-table-column>
        <el-table-column prop="desc" label="说明" min-width="220" />
      </el-table>
    </el-card>

    <!-- v-focus -->
    <el-card class="dir-card" shadow="never">
      <template #header><span class="dir-card__title">v-focus / v-longpress</span></template>
      <p class="dir-desc">v-focus 挂载即聚焦；v-longpress 长按 600ms 触发（移动端长按菜单）。</p>
      <div class="dir-row">
        <el-input v-focus v-model="focusText" placeholder="页面加载后我会自动聚焦" style="max-width: 280px" />
        <el-button v-longpress="onLongpress" @click="shortClick">长按我 600ms（点击则短按）</el-button>
        <span class="m-chip m-chip--info">{{ longpressTip }}</span>
      </div>
    </el-card>

    <!-- v-copy -->
    <el-card class="dir-card" shadow="never">
      <template #header><span class="dir-card__title">v-copy 点击复制</span></template>
      <p class="dir-desc">复制成功后元素加上 is-copied 类，可用 CSS 做「已复制」气泡反馈。</p>
      <div class="dir-row">
        <span v-copy="inviteCode" class="dir-code">{{ inviteCode }}</span>
        <span v-copy="'https://example.com/docs?token=abc123'" class="dir-code">复制链接（指令值直接写死）</span>
        <el-button size="small" @click="inviteCode = randomId('INV')">换一个邀请码</el-button>
      </div>
    </el-card>

    <!-- v-debounce / v-throttle -->
    <el-card class="dir-card" shadow="never">
      <template #header><span class="dir-card__title">v-debounce:click / v-throttle:scroll</span></template>
      <p class="dir-desc">指令参数指定事件名，回调自动包防抖/节流 —— 比每次手写 debounce() 更省事。</p>
      <div class="dir-row">
        <el-button
          v-debounce:click="{ handler: onDebouncedClick, wait: 500 }"
          @click="debounceClicks += 1"
        >
          防抖按钮（连点只算一次，{{ debounceHits }} 次生效 / {{ debounceClicks }} 次点击）
        </el-button>
      </div>
      <div v-throttle:scroll="{ handler: onScrolled, wait: 200 }" class="dir-scroll">
        <div v-for="i in 40" :key="i" class="dir-scroll__row">滚动行 {{ i }} · 节流回调已触发 {{ throttleHits }} 次</div>
      </div>
    </el-card>

    <!-- v-lazy -->
    <el-card class="dir-card" shadow="never">
      <template #header><span class="dir-card__title">v-lazy 进场加载</span></template>
      <p class="dir-desc">IntersectionObserver 监听：元素真正进入视口才加 is-visible 类（这里用于渐显 + 换背景）。</p>
      <div class="dir-lazywrap">
        <div v-for="i in 6" :key="i" v-lazy class="dir-lazybox">
          <span class="dir-lazybox__no">{{ i }}</span>
          <span class="dir-lazybox__txt">滚动到此处才渐显</span>
        </div>
      </div>
      <span class="m-chip m-chip--ok">已进入视口 {{ lazyVisibleCount }} / 6（请在上方区块内滚动）</span>
    </el-card>

    <!-- v-draggable -->
    <el-card class="dir-card" shadow="never">
      <template #header><span class="dir-card__title">v-draggable 拖拽（限制在父容器内）</span></template>
      <p class="dir-desc">指针事件 + transform 位移，opts.bounds !== false 时限制在父容器范围内。</p>
      <div class="dir-dragstage">
        <div v-draggable="{ bounds: true }" class="dir-dragbox">拖我 🖱️</div>
        <div v-draggable class="dir-dragbox dir-dragbox--free">我也可以拖</div>
      </div>
    </el-card>

    <!-- v-permission -->
    <el-card class="dir-card" shadow="never">
      <template #header><span class="dir-card__title">v-permission 权限裁剪</span></template>
      <p class="dir-desc">无权限的元素在 mounted 阶段直接从 DOM 移除（不是 display:none，抓不到残留节点）。</p>
      <div class="dir-row">
        <el-radio-group v-model="role">
          <el-radio-button label="admin">admin</el-radio-button>
          <el-radio-button label="editor">editor</el-radio-button>
          <el-radio-button label="guest">guest</el-radio-button>
        </el-radio-group>
      </div>
      <div :key="role" class="dir-row">
        <el-button v-permission="['admin', 'editor']" type="primary">编辑（admin/editor 可见）</el-button>
        <el-button v-permission="'admin'" type="danger">删除（仅 admin 可见）</el-button>
        <el-button v-permission="['admin', 'editor', 'guest']">查看（所有人可见）</el-button>
      </div>
      <p class="dir-desc" style="margin-top: 8px">
        当前角色 <b>{{ role }}</b>：被裁掉的按钮不会出现在 DOM 中（可打开 DevTools 验证）。
      </p>
    </el-card>
  </div>
</template>

<script setup>
import { onUnmounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { DIRECTIVE_REGISTRY } from '../directives'
import { randomId } from '../utils'

/* —— v-focus / v-longpress —— */
const focusText = ref('')
const longpressTip = ref('等待操作…')
const onLongpress = () => {
  longpressTip.value = '触发长按！'
  ElMessage.success('长按生效')
}
const shortClick = () => {
  longpressTip.value = '触发短按'
  ElMessage.info('短按：执行普通点击逻辑')
}

/* —— v-copy —— */
const inviteCode = ref(randomId('INV'))

/* —— v-debounce —— */
const debounceClicks = ref(0)
const debounceHits = ref(0)
const onDebouncedClick = () => { debounceHits.value += 1 }

/* —— v-throttle —— */
const throttleHits = ref(0)
const onScrolled = () => { throttleHits.value += 1 }

/* —— v-lazy：轮询统计已显形元素数量（纯演示，卸载时清理） —— */
const lazyVisibleCount = ref(0)
const lazyTimer = setInterval(() => {
  lazyVisibleCount.value = document.querySelectorAll('.dir-lazybox.is-visible').length
}, 500)
onUnmounted(() => clearInterval(lazyTimer))

/* —— v-permission —— */
const role = ref('editor')
</script>

<style scoped>
.dir-page { padding: 20px 24px 44px; }
.dir-card { margin-bottom: 14px; }
.dir-card :deep(.el-card__header) {
  padding: 12px 18px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}
.dir-card :deep(.el-card__body) { padding: 16px 18px; }
.dir-card__title {
  font-size: 15px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}
.dir-desc {
  margin: 0 0 12px;
  font-size: 12.5px;
  color: var(--el-text-color-secondary);
  line-height: 1.7;
}
.dir-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; min-width: 0; }

.dir-table { width: 100%; }
.dir-table code { font-family: 'SF Mono', Monaco, monospace; font-size: 12px; color: var(--el-color-primary); }
.dir-table .dir-usage { color: var(--el-color-primary-dark-2); }

.dir-code {
  display: inline-block;
  padding: 6px 12px;
  border-radius: 6px;
  border: 1px dashed var(--el-color-primary-light-7);
  background: var(--el-color-primary-light-9);
  color: var(--el-color-primary);
  font-family: 'SF Mono', Monaco, monospace;
  font-size: 12.5px;
  transition: all 0.2s;
}
.dir-code.is-copied {
  border-style: solid;
  border-color: var(--el-color-success);
  background: var(--el-color-success-light-9);
  color: var(--el-color-success-dark-2);
}
.dir-code.is-copied::after { content: ' ✓ ' attr(data-copy-tip); font-size: 11px; }

.dir-scroll {
  margin-top: 12px;
  height: 150px;
  min-width: 0;
  overflow-y: auto;
  border: 1px solid var(--el-border-color);
  border-radius: 8px;
  background: var(--el-fill-color-lighter);
  scrollbar-width: thin;
}
.dir-scroll__row {
  padding: 6px 12px;
  font-size: 12.5px;
  color: var(--el-text-color-regular);
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.dir-lazywrap { display: grid; gap: 8px; margin-bottom: 10px; min-width: 0; }
.dir-lazybox {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 14px;
  border-radius: 8px;
  border: 1px dashed var(--el-border-color);
  background: var(--el-fill-color-blank);
  opacity: 0;
  transform: translateY(10px);
  transition: all 0.5s ease;
}
.dir-lazybox.is-visible {
  opacity: 1;
  transform: none;
  border-style: solid;
  border-color: var(--el-color-primary-light-7);
  background: var(--el-color-primary-light-9);
}
.dir-lazybox__no {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--el-color-primary);
  color: #fff;
  font-size: 11px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.dir-lazybox__txt { font-size: 12.5px; color: var(--el-text-color-regular); }

.dir-dragstage {
  position: relative;
  height: 190px;
  min-width: 0;
  border-radius: 10px;
  border: 1px dashed var(--el-color-primary-light-7);
  background: repeating-linear-gradient(
    45deg,
    var(--el-fill-color-lighter),
    var(--el-fill-color-lighter) 10px,
    var(--el-color-primary-light-9) 10px,
    var(--el-color-primary-light-9) 20px
  );
  overflow: hidden;
}
.dir-dragbox {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 14px 20px;
  border-radius: 10px;
  cursor: grab;
  background: var(--el-color-primary);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(var(--el-color-primary-rgb), 0.35);
  touch-action: none;
}
.dir-dragbox--free {
  background: var(--el-color-primary-dark-2);
  box-shadow: 0 4px 12px rgba(var(--el-color-primary-rgb), 0.25);
}

@media (max-width: 720px) {
  .dir-page { padding: 12px 12px 32px; }
  .dir-card :deep(.el-card__body) { padding: 12px; }
}
</style>

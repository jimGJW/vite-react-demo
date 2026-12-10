/**
 * 进阶案例分组（/perf-lab · /error-boundary · /state-machine · /web-api）新案例守卫。
 *
 * 这批案例是「每个模块都加一个」的批量改动，最容易漏的失败方式是：
 * 组件写好了但页面忘了挂、或者挂的时候顺手加了 i18n 键。
 * 这里用源码级断言把这两件事钉死。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ok } from './harness.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const CASES = []

/** 页面 → 新增案例组件 → 页面上必须出现的中文标签 */
const ADDED = [
  {
    page: 'src/pages/PerfLabDemo/index.jsx',
    component: 'src/pages/PerfLabDemo/SliceCase.jsx',
    name: 'SliceCase',
    label: '时间切片',
  },
  {
    page: 'src/pages/ErrorBoundaryDemo/index.jsx',
    component: 'src/pages/ErrorBoundaryDemo/components/LazyCase.jsx',
    name: 'LazyCase',
    label: '案例 5：懒加载模块失败',
  },
  {
    page: 'src/pages/StateMachineDemo/index.jsx',
    component: 'src/pages/StateMachineDemo/components/DownloadCase.jsx',
    name: 'DownloadCase',
    label: '案例 2：下载任务状态机',
  },
  {
    page: 'src/pages/WebApiDemo/index.jsx',
    component: 'src/pages/WebApiDemo/components/VisibilityCase.jsx',
    name: 'VisibilityCase',
    label: '页面可见性与设备资源',
  },
]

CASES.push(['四个进阶案例模块都接入了新增案例', () => {
  for (const item of ADDED) {
    const page = fs.readFileSync(path.join(ROOT, item.page), 'utf8')
    ok(fs.existsSync(path.join(ROOT, item.component)), `${item.component} 不存在`)
    ok(page.includes(`import ${item.name}`), `${item.page} 没有 import ${item.name}`)
    ok(new RegExp(`<${item.name}[\\s/>]`).test(page), `${item.page} 没有挂载 ${item.name}`)
    ok(page.includes(item.label), `${item.page} 没有「${item.label}」标签`)
  }
}])

CASES.push(['新增案例不新增 i18n 键（文案直给中文）', () => {
  for (const item of ADDED) {
    const code = fs.readFileSync(path.join(ROOT, item.component), 'utf8')
    ok(!/\bt\(\s*['"`]/.test(code), `${item.component} 用了 t() 键，违反「不做 i18n」约定`)
  }
}])

CASES.push(['懒加载失败案例的错误模块确实会在 import 时抛错', () => {
  const code = fs.readFileSync(path.join(ROOT, 'src/pages/ErrorBoundaryDemo/components/brokenLazy.jsx'), 'utf8')
  ok(/throw new Error\(/.test(code), 'brokenLazy.jsx 没有主动抛错，案例会失去意义')
}])

/** 浏览器原生实验室：自检 → 开关 → 操作 → 日志 → 复位的闭环必须接齐 */
const WEB_API_FILES = [
  'src/pages/WebApiDemo/components/labModel.js',
  'src/pages/WebApiDemo/components/LabConsole.jsx',
  'src/pages/WebApiDemo/components/LabCard.jsx',
  'src/pages/WebApiDemo/components/LabLog.jsx',
  'src/pages/WebApiDemo/components/NativeExtrasCase.jsx',
]

CASES.push(['浏览器原生实验室闭环结构已接入', () => {
  for (const file of WEB_API_FILES) {
    ok(fs.existsSync(path.join(ROOT, file)), `${file} 不存在`)
  }
  const page = fs.readFileSync(path.join(ROOT, 'src/pages/WebApiDemo/index.jsx'), 'utf8')
  for (const token of ['<LabConsole', '<LabLog', '<NativeExtrasCase', 'onCheck={runCheck}', 'onMaster={onMaster}', 'onToggle={onToggle}', 'onSelect={onSelect}']) {
    ok(page.includes(token), `页面缺少闭环接线 ${token}`)
  }
  const model = fs.readFileSync(path.join(ROOT, WEB_API_FILES[0]), 'utf8')
  for (const token of ['preflight', 'labReducer', 'summarizeCheck', 'LAB_EVENT_LIMIT']) {
    ok(model.includes(token), `状态机缺少 ${token}`)
  }
}])

CASES.push(['实验室自检组件不新增 i18n 键（文案直给中文）', () => {
  for (const file of WEB_API_FILES.slice(1)) {
    const code = fs.readFileSync(path.join(ROOT, file), 'utf8')
    ok(!/\bt\(\s*['"`]/.test(code), `${file} 用了 t() 键，违反「不做 i18n」约定`)
  }
}])

export default CASES

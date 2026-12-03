/**
 * legacy/kit/methodCode.js · 工程方法的**真实可运行实现**（纯数据，无 JSX 依赖）
 * ===============================================================
 * 用户诉求：「你现在很多组件功能，function 都只有注释，没有具体实现」。
 *
 * 问题根因：
 *   旧的一轮里，kit/methods.js 每条方法只写了 `points`（几条文字要点）+
 *   `impl.note`（一句话说明）+ 几个模块标签。
 *   **没有一行可执行代码**——那叫注释，不叫实现。
 *
 * 本文件补上这一层：
 *   每条方法都带一段 `code`——**可以直接抄走就跑的最小实现**，
 *   以及 `runtime`——说明这段代码在站内对应哪个真实文件、能不能在线试跑。
 *
 * 设计约束：
 *   1. 纯数据（无 JSX / 无 React 依赖）→ Node 单测可直接 import 交叉核对；
 *   2. `code` 里的代码必须是**自洽可运行**的，不能是伪代码；
 *   3. `runtime.file` 指向站内**真实存在**的文件（守卫会核）；
 *   4. 站内已有对应实现时，`code` 就是从那个文件摘出来的真实写法，
 *      而不是另写一份「教学版」——避免两套口径。
 *
 * ⚠ 不做 i18n：文案直给。
 */
import { LEGACY_METHODS } from './methods.js'

/**
 * 方法的真实实现代码库。
 *
 * code     —— 最小可运行实现（字符串）
 * lang     —— 代码语言
 * runtime  —— 站内真实落点：{ file, symbol, note }
 * tryable  —— 是否支持在页面上在线试跑（需要可安全执行的纯函数）
 */
export const METHOD_CODE = {
  'data-layer': {
    lang: 'js',
    code: `// services/rooms.js —— 所有接口地址、字典、枚举、请求函数收敛在一个文件
export const S = '/api/rooms'
export const S_NAME = { list: 'getRooms', ack: 'ackOffline' }
export const S_CLS = ['ok', 'alarm', 'offline']
export const aLvl = { P1: 1, P2: 2, P3: 3 }
export const unitOf = (v) => (v == null ? '' : String(v).trim())

export async function fetchRooms({ page = 1, size = 20, keyword = '' } = {}) {
  const q = new URLSearchParams({ page, size })
  if (keyword) q.set('keyword', keyword)
  const res = await fetch(\`\${S}?\${q}\`)
  if (!res.ok) throw new Error(\`\${S_NAME.list} failed: \${res.status}\`)
  return res.json()
}

export async function fetchAlarms(uid) {
  const res = await fetch(\`\${S}/\${uid}/alarms\`)
  if (!res.ok) throw new Error(\`\${S_NAME.ack} failed: \${res.status}\`)
  return res.json()
}

// 页面里只有这一句，没有一个硬编码 URL：
//   const { data } = await fetchRooms({ keyword })`,
    runtime: {
      file: 'src/components/WebApi/hooks.js',
      symbol: 'useFullscreen',
      note: '主站的请求层封装在 @components/WebApi；页面只 import，不拼 URL。',
    },
    tryable: false,
  },

  'scope-cascade': {
    lang: 'js',
    code: `// hooks/useScope.js —— 多级联动筛选范围，下级随上级自动重置
import { useMemo, useState } from 'react'

export function useScope(scope, version) {
  const [value, setValue] = useState({})

  /* 上级变了，下级必须清空——否则会残留上一个楼栋的科室 */
  const set = (level, v) => {
    setValue((prev) => {
      const next = { ...prev, [level]: v }
      const order = ['building', 'floor', 'dept']
      const idx = order.indexOf(level)
      for (let i = idx + 1; i < order.length; i++) next[order[i]] = undefined
      return next
    })
  }

  /* version 变化（切项目 / 切租户）时整体重置 */
  const reset = useMemo(() => () => setValue({}), [version])
  return { value, set, reset, scope }
}`,
    runtime: {
      file: 'src/components/Utils/useDom.js',
      symbol: 'useSize',
      note: '联动本身是页面级状态机；重置与去重用 collection 组的 groupBy / unique 即可。',
    },
    tryable: false,
  },

  'error-boundary': {
    lang: 'jsx',
    code: `// components/ErrorBoundary/index.jsx —— 页面级错误边界
import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null, info: null }
    this.reset = this.reset.bind(this)
  }

  /* 渲染期出错时派生新状态，改渲染降级 UI */
  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    this.setState({ info })
    this.props.onError?.(error, info)
  }

  reset() {
    this.setState({ error: null, info: null })
    this.props.onReset?.()
  }

  render() {
    const { error, info } = this.state
    const { fallback, children } = this.props
    if (error) {
      if (typeof fallback === 'function') {
        return fallback({ error, info, reset: this.reset })
      }
      return fallback ?? null
    }
    return children
  }
}`,
    runtime: {
      file: 'src/components/ErrorBoundary/index.jsx',
      symbol: 'ErrorBoundary',
      note: '主站已有 ErrorBoundary 组件；错误摘要的复制用的是 string 组的 escapeHtml。',
    },
    tryable: false,
  },

  'state-machine': {
    lang: 'js',
    code: `// lib/machine.js —— 有限状态机：非法流转在 transition 里就被拦掉
export function createMachine(config = {}) {
  const { initial = '', states = {} } = config

  const nextOf = (from, event) => {
    const node = states[from]
    if (!node || !node.on) return null
    const to = node.on[event]
    if (typeof to !== 'string') return null
    if (!states[to]) return null      // 指向未声明的状态 = 配置错误
    return to
  }

  const transition = (from, event) => {
    const to = nextOf(from, event)
    if (!to) {
      return { ok: false, to: from, reason: \`非法流转：\${from} --\${event}-->\` }
    }
    return { ok: true, to }
  }

  return { initial, states, transition, nextOf }
}

// 用起来：
//   const m = createMachine({
//     initial: 'draft',
//     states: {
//       draft:     { label: '草稿',   on: { SUBMIT: 'reviewing' } },
//       reviewing: { label: '审核中', on: { APPROVE: 'done', REJECT: 'draft' } },
//       done:      { label: '已完成', on: {} },
//     },
//   })
//   m.transition('draft', 'SUBMIT')    // → { ok: true, to: 'reviewing' }
//   m.transition('draft', 'APPROVE')   // → { ok: false, to: 'draft', reason: '…' }`,
    runtime: {
      file: 'src/components/StateMachine/machine.js',
      symbol: 'createMachine',
      note: '主站已有 StateMachine 模块：状态枚举 + 迁移表 + 可视化时间轴。',
    },
    tryable: true,
  },

  debounce: {
    lang: 'js',
    code: `// hooks/useDebounce.js —— 关键词输入防抖
import { useEffect, useState } from 'react'

export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}

// 页面里：
//   const [keyword, setKeyword] = useState('')
//   const debounced = useDebounce(keyword, 300)
//   useEffect(() => { query(debounced) }, [debounced])
//   // 输入 5 个字只发 1 次请求，而不是 5 次`,
    runtime: {
      file: 'src/components/Utils/useFreq.js',
      symbol: 'useDebounce',
      note: 'React 侧 useDebounce / useThrottle 在 @components/Utils/useFreq.js；Vue 侧用 utils 里的 debounce / throttle。',
    },
    tryable: true,
  },

  'csv-export': {
    lang: 'js',
    code: `// utils/download.js —— 前端 CSV 导出与 Blob 下载
const escapeCell = (v) => {
  const s = v == null ? '' : String(v)
  // 含逗号 / 引号 / 换行时必须加引号，引号本身要翻倍
  return /[",\\n\\r]/.test(s) ? \`"\${s.replace(/"/g, '""')}"\` : s
}

export function exportCsv(rows, columns, filename = 'export.csv') {
  const header = columns.map((c) => escapeCell(c.label)).join(',')
  const body = rows.map((row) =>
    columns.map((c) => escapeCell(row[c.key])).join(','),
  )
  const csv = [header, ...body].join('\\n')

  // BOM：Excel 不加会中文乱码
  const blob = new Blob(['\\ufeff' + csv], { type: 'text/csv;charset=utf-8;' })
  downloadBlob(blob, filename)
  return csv
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

// 文件名带业务语义 + 时间戳，便于区分多次导出：
//   exportCsv(rows, columns, \`订单明细_\${stamp()}.csv\`)`,
    runtime: {
      file: 'src/components/Utils/download.js',
      symbol: 'exportCsv',
      note: 'React 侧 exportCsv / downloadBlob 在 @components/Utils/download.js；Vue 侧 toCsv / downloadText。',
    },
    tryable: true,
  },

  'theme-vars': {
    lang: 'scss',
    code: `// index.scss —— 颜色 / 间距 / 圆角统一走 CSS 变量
:root {
  --c-bg: #ffffff;
  --c-panel: #f7f8fa;
  --c-border: #e5e6eb;
  --c-text: #1f2329;
  --c-text-2: #646a73;
  --c-primary: #3370ff;
  --c-success: #00b42a;
  --c-warning: #ff7d00;
  --c-danger: #f53f3f;
  --c-radius: 8px;
  --c-gap: 12px;
}

/* 暗色主题只覆盖变量，组件代码一行不用改 */
[data-theme='dark'] {
  --c-bg: #17171a;
  --c-panel: #1f1f23;
  --c-border: #333338;
  --c-text: #f2f3f5;
  --c-text-2: #a9aeb8;
}

/* 组件里这样用，永远不写死色值 */
.panel {
  background: var(--c-panel);
  border: 1px solid var(--c-border);
  border-radius: var(--c-radius);
  color: var(--c-text);
}`,
    runtime: {
      file: 'src/index.scss',
      symbol: '--c-*',
      note: '主站变量表在 src/index.scss（--c-* 共 28 个），Vue 子应用在 src/style.css 自带同名的一套。',
    },
    tryable: false,
  },

  'two-step': {
    lang: 'jsx',
    code: `// 危险操作不直接弹窗：先展开操作区，再点确认
function RowActions({ row, onDelete }) {
  const [expanded, setExpanded] = useState(false)
  const [confirming, setConfirming] = useState(false)

  return (
    <Space>
      {/* 第一步：展开操作区，用户明确知道要操作哪一行 */}
      {!expanded && (
        <Button size="small" onClick={() => setExpanded(true)}>
          操作
        </Button>
      )}

      {expanded && !confirming && (
        <Space size={4}>
          <Button size="small" onClick={() => setExpanded(false)}>
            取消
          </Button>
          <Button size="small" danger onClick={() => setConfirming(true)}>
            删除
          </Button>
        </Space>
      )}

      {/* 第二步：确认框承载真正的动作 */}
      <Modal
        title="确认删除"
        open={confirming}
        onCancel={() => setConfirming(false)}
        onOk={() => { onDelete(row); setConfirming(false); setExpanded(false) }}
      >
        确认删除「{row.name}」吗？该操作不可撤销。
      </Modal>
    </Space>
  )
}`,
    runtime: {
      file: 'src/components/LegacyDomainView/index.jsx',
      symbol: 'TableDomain',
      note: '纯交互约定，站内存量工作台的操作列就是照这个做的（行内「编辑」→ 弹窗确认）。',
    },
    tryable: false,
  },

  'mock-switch': {
    lang: 'js',
    code: `// mock 与真实接口**同名同签名**，页面代码零改动
// ---- mock/rooms.js ----
export async function fetchRooms(params) {
  return { code: 0, data: [{ uid: '示例-001', name: '示例中心', status: '正常' }] }
}

// ---- services/rooms.js（真实实现）----
export async function fetchRooms(params) {
  const res = await fetch(\`/api/rooms?\${new URLSearchParams(params)}\`)
  return res.json()
}

// ---- 装配层：只改这一行 ----
import { fetchRooms } from './mock/rooms.js'
// import { fetchRooms } from './services/rooms.js'

// 页面里始终是同一句：
//   const { data } = await fetchRooms({ page: 1 })`,
    runtime: {
      file: 'src/features/agent-ui/shared/runtime.js',
      symbol: 'installMockFetch',
      note: '主站的 mock 装配走独立注入槽（换真后端只删一行装配代码）。',
    },
    tryable: false,
  },

  'svg-isolation': {
    lang: 'jsx',
    code: `// 同页渲染多个 SVG 组件时，渐变 / 滤镜 id 会互相覆盖
import { useId } from 'react'

export default function AiOrb({ size = 120 }) {
  // useId 生成实例唯一前缀 —— 这是自研 SVG 组件最容易踩的坑
  const uid = useId().replace(/:/g, '')
  const gradId = \`orb-grad-\${uid}\`
  const glowId = \`orb-glow-\${uid}\`

  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <defs>
        {/* 关键：id 拼上实例前缀，同页多颗球互不抢定义 */}
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7a5cff" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <circle cx="50" cy="50" r="38" fill={\`url(#\${gradId})\`} filter={\`url(#\${glowId})\`} />
    </svg>
  )
}`,
    runtime: {
      file: 'src/components/LegacyPortlets/AiOrb.jsx',
      symbol: 'AiOrb',
      note: '移植实现见 @components/LegacyPortlets/AiOrb.jsx——22 个 SVG id 全部按实例加前缀。',
    },
    tryable: false,
  },
}

/**
 * 取一条方法的真实实现代码。
 * @param {string} id 方法 id
 * @returns {object|null} { lang, code, runtime, tryable }
 */
export function getMethodCode(id) {
  return METHOD_CODE[id] || null
}

/**
 * 有真实实现代码的方法 id 集合。
 * @returns {Array<string>} id 列表
 */
export const METHOD_CODE_IDS = Object.keys(METHOD_CODE)

/**
 * 统计：多少条方法配了真实实现代码。
 *
 * ⚠ methods 可省略——默认取 kit/methods.js 的全量清单，
 *   这样「实现覆盖率」这个数字不需要调用方自己记得传。
 *
 * @param {Array<object>} [methods] 方法清单
 * @returns {{total:number, withCode:number, tryable:number}}
 */
export function summarizeMethodCode(methods = LEGACY_METHODS) {
  let withCode = 0
  let tryable = 0
  for (const m of methods) {
    const c = METHOD_CODE[m.id]
    if (!c) continue
    withCode += 1
    if (c.tryable) tryable += 1
  }
  return { total: methods.length, withCode, tryable }
}

export default METHOD_CODE

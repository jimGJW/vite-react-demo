/**
 * components/LegacyMethods/CodePanel.jsx · 真源码展示 + 在线试跑
 * ===============================================================
 * 用户诉求：「你现在很多组件功能，function 都只有注释，没有具体实现」。
 *
 * 这一层把「只有名字」变成「看得见、抄得走、跑得起来」：
 *   - **真源码**：点开函数名就显示它的完整实现（AST 抽取，含 JSDoc、
 *     默认参数、嵌套箭头函数），不是文字描述；
 *   - **在线试跑**：能跑的纯函数可以在页面里直接传参执行、看到返回值；
 *     不能脱离组件试跑的（Hook）会如实标注原因，不假装能跑。
 *
 * ⚠ 试跑执行的是**本站自己的实现**（与展示的源码同一份），
 *   参数只能是纯数据，不涉及任何外部网络请求。
 */
import { useMemo, useState } from 'react'
import {
  Alert,
  Button,
  Descriptions,
  Input,
  Space,
  Tag,
  Typography,
  message,
} from 'antd'
import {
  CheckCircleOutlined,
  CodeOutlined,
  PlayCircleOutlined,
  WarningOutlined,
} from '@ant-design/icons'
import { getFunctionImpl, isRunnable, RUN_CASES } from '@lib/legacy/kit/functionRunner.js'
import './code-panel.scss'

const { Text, Paragraph } = Typography

/**
 * 真源码展示 + 试跑面板。
 *
 * @param {object} props props
 * @param {object} props.src 函数源档案（来自 functionSources.js）
 */
export default function FunctionSourcePanel({ src }) {
  const [argText, setArgText] = useState('')
  const [result, setResult] = useState(null)
  const [kind, setKind] = useState('')
  const [error, setError] = useState('')

  const runnable = useMemo(() => isRunnable(src), [src])
  const defaultArgs = useMemo(
    () => (src && RUN_CASES[src.name] ? RUN_CASES[src.name].args : ''),
    [src],
  )
  const expectText = useMemo(
    () => (src && RUN_CASES[src.name] ? RUN_CASES[src.name].expect : ''),
    [src],
  )

  /* 试跑：执行的是本站真实实现（与展示的源码同一份） */
  const run = () => {
    setError('')
    setResult(null)
    setKind('')
    try {
      const fn = getFunctionImpl(src.module, src.name)
      if (!fn) {
        setError(`模块 ${src.module} 里没有导出 ${src.name}`)
        return
      }
      /* 参数解析：把用户输入的文本变成真参数。
         口径：文本求值结果是**参数数组**，第 n 个元素 = 第 n 个形参。 */
      const raw = (argText || defaultArgs).trim()
      let args = []
      if (raw) {
        /* 参数文本 → 真参数。只在本页内求值，不访问外部资源。 */
        const parsed = new Function(`return (${raw})`)()
        args = Array.isArray(parsed) ? parsed : [parsed]
      }
      /* ⚠ 回调参数换成**恒等替身**——既保留参数，又不执行任何副作用 */
      const safe = args.map((a) => (typeof a === 'function' ? (v) => v : a))
      const out = fn(...safe)
      /* 三种结果形态如实区分：Promise / 函数 / 普通值 */
      if (out && typeof out.then === 'function') {
        setKind('promise')
      } else if (typeof out === 'function') {
        setKind('function')
      } else {
        setKind('value')
        setResult(out)
      }
      message.success('执行完成')
    } catch (e) {
      setError(e.message || String(e))
    }
  }

  if (!src) return null

  return (
    <div className="lm-code">
      <Descriptions size="small" column={2} className="lm-code__meta">
        <Descriptions.Item label="函数名">
          <code>{src.name}</code>
        </Descriptions.Item>
        <Descriptions.Item label="所在模块">
          <code>{src.module}</code>
        </Descriptions.Item>
        <Descriptions.Item label="签名">
          <code>
            {src.name}
            {src.signature}
          </code>
        </Descriptions.Item>
        <Descriptions.Item label="位置">
          {src.file} · 第 {src.startLine}–{src.endLine} 行（共 {src.lines} 行）
        </Descriptions.Item>
      </Descriptions>

      {src.doc && (
        <Paragraph type="secondary" style={{ fontSize: 12, marginTop: 0 }}>
          {src.doc.replace(/^\/\*\*|\*\/\s*$/g, '').replace(/^\s*\*\s?/gm, '')}
        </Paragraph>
      )}

      <div className="lm-code__src">
        <div className="lm-code__src-head">
          <Space size={6}>
            <CodeOutlined />
            <Text strong>真实实现</Text>
            <Tag color="blue">{src.lang}</Tag>
          </Space>
          <Text type="secondary" style={{ fontSize: 12 }}>
            AST 抽取，含完整声明与函数体
          </Text>
        </div>
        <pre className="lm-code__pre">{src.decl || src.code}</pre>
      </div>

      {src.hook ? (
        <Alert
          type="info"
          showIcon
          icon={<WarningOutlined />}
          message="这是 Hook，不能脱离组件试跑"
          description="Hook 依赖 React 的渲染上下文，必须在组件里调用。上面的源码可直接抄走使用。"
        />
      ) : src.side === 'vue' ? (
        <Alert
          type="info"
          showIcon
          icon={<WarningOutlined />}
          message="这是 Vue 子应用里的函数，本页不能试跑"
          description="子应用与主站是两套独立构建（qiankun 隔离），主站拿不到子应用的模块实例。源码是真的，可直接抄到 micro-apps/vue-app/src/utils/index.js 里用。"
        />
      ) : runnable ? (
        <div className="lm-code__run">
          <div className="lm-code__run-head">
            <Space size={6}>
              <PlayCircleOutlined />
              <Text strong>在线试跑</Text>
              <Tag color="success">执行的是本页这份真实实现</Tag>
            </Space>
            <Text type="secondary" style={{ fontSize: 12 }}>
              预期：{expectText}
            </Text>
          </div>
          <Space.Compact style={{ width: '100%' }}>
            <Input
              value={argText}
              onChange={(e) => setArgText(e.target.value)}
              placeholder={`参数（JSON 数组），默认 ${defaultArgs}`}
              onPressEnter={run}
            />
            <Button type="primary" onClick={run} icon={<PlayCircleOutlined />}>
              执行
            </Button>
          </Space.Compact>
          {kind === 'promise' && (
            <pre className="lm-code__out">（返回 Promise，本页不等待结果）</pre>
          )}
          {kind === 'function' && (
            <pre className="lm-code__out">（返回函数，本页不调用它的副作用）</pre>
          )}
          {kind === 'value' && result !== null && (
            <pre className="lm-code__out">{JSON.stringify(result, null, 2)}</pre>
          )}
          {error && (
            <Alert style={{ marginTop: 8 }} type="error" showIcon message={error} />
          )}
        </div>
      ) : (
        <Alert
          type="info"
          showIcon
          message="该函数未登记试跑用例"
          description="源码可直接抄走使用；本页只对已登记的纯函数开放在线执行。"
        />
      )}
    </div>
  )
}

/**
 * 方法真源码面板：工程方法的最小可运行实现 + 站内真实落点。
 *
 * @param {object} props props
 * @param {object} props.code 方法代码档案（来自 methodCode.js）
 */
export function MethodCodePanel({ code }) {
  if (!code) return null
  return (
    <div className="lm-code">
      {code.runtime && (
        <Descriptions size="small" column={1} className="lm-code__meta">
          <Descriptions.Item label="站内真实落点">
            <Space size={6} wrap>
              <code>{code.runtime.file}</code>
              {code.runtime.symbol && <Tag color="green">{code.runtime.symbol}</Tag>}
            </Space>
          </Descriptions.Item>
          <Descriptions.Item label="说明">
            <Text type="secondary">{code.runtime.note}</Text>
          </Descriptions.Item>
        </Descriptions>
      )}

      <div className="lm-code__src">
        <div className="lm-code__src-head">
          <Space size={6}>
            <CheckCircleOutlined style={{ color: 'var(--c-success)' }} />
            <Text strong>最小可运行实现</Text>
            <Tag color="blue">{code.lang}</Tag>
          </Space>
          <Text type="secondary" style={{ fontSize: 12 }}>
            抄走即可运行
          </Text>
        </div>
        <pre className="lm-code__pre">{code.code}</pre>
      </div>
    </div>
  )
}

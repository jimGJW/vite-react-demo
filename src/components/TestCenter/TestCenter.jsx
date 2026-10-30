/**
 * TestCenter · 测试中心（页面内置通用测试运行器）
 * ===============================================================
 * 谁在用它：需要「页面自检」的演示页（传入 cases 用例数组即可复用）。
 * 改坏影响：页面自检跑不起来、结果统计/进度条失效。
 * 数据来源：props.cases（run() 为异步断言，返回 { pass, detail? }）；
 *   pythonScript/runCommand 为配套脚本展示。
 * 关键约定：用例串行执行避免互相干扰；分组标题与用例名走 @i18n（t(group)/t(nameKey)）。
 * 依赖/插件：react（Hooks）、@i18n；零第三方依赖，样式消费项目 CSS 变量。
 */
import { useCallback, useMemo, useState } from 'react'
import './TestCenter.scss'
import { useI18n } from '@i18n/index.js'

/**
 * @typedef {Object} TestCase
 * @property {string} id      用例唯一 id
 * @property {string} name     用例名
 * @property {string} group    分组名
 * @property {() => Promise<{pass: boolean, detail?: string}>} run 执行函数，返回是否通过与详情
 */

/**
 * 测试中心 · 通用测试运行器组件
 *
 * - 接收一组测试用例，点击「运行全部」逐个异步执行，实时显示状态与结果
 * - 同时展示配套的 Python 脚本（可复制 / 下载）与终端运行命令
 * - 零外部依赖，仅 React；样式消费项目 CSS 变量保持 Indigo 玻璃态统一
 *
 * @param {Object} props
 * @param {TestCase[]} props.cases      测试用例数组
 * @param {string}    [props.pythonScript]  配套 Python 脚本原文（展示/复制/下载）
 * @param {string}    [props.runCommand]    终端运行命令
 * @param {string}    [props.className]     额外类名
 */
function TestCenter({ cases = [], pythonScript = '', runCommand = '', className = '' }) {
  const { t } = useI18n()
  // results: { [id]: { status: 'idle'|'running'|'pass'|'fail', detail?: string } }
  const [results, setResults] = useState(() =>
    Object.fromEntries(cases.map((c) => [c.id, { status: 'idle' }])),
  )
  const [running, setRunning] = useState(false)
  const [copied, setCopied] = useState('')

  // 局部更新某用例的结果状态
  const update = (id, patch) =>
    setResults((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } }))

  // 执行单个用例：置 running，按 run() 返回置 pass/fail 并记录详情
  const runOne = useCallback(async (tc) => {
    update(tc.id, { status: 'running', detail: undefined })
    try {
      const r = await tc.run()
      update(tc.id, {
        status: r.pass ? 'pass' : 'fail',
        detail: r.detail ?? (r.pass ? t('testCenter.component.passDefault') : t('testCenter.component.failDefault')),
      })
      return !!r.pass
    } catch (e) {
      update(tc.id, { status: 'fail', detail: String(e?.message || e) })
      return false
    }
  }, [t])

  // 串行执行全部用例，避免用例间状态互相干扰
  const runAll = useCallback(async () => {
    setRunning(true)
    // 串行执行，避免用例间状态互相干扰
    for (const tc of cases) {
      await runOne(tc)
    }
    setRunning(false)
  }, [cases, runOne])

  // 统计通过/失败/已完成用例数量
  const stats = useMemo(() => {
    let pass = 0
    let fail = 0
    let done = 0
    for (const c of cases) {
      const s = results[c.id]?.status
      if (s === 'pass') { pass++; done++ }
      else if (s === 'fail') { fail++; done++ }
    }
    return { pass, fail, done, total: cases.length }
  }, [cases, results])

  // 按 groupKey 将用例分组，供分区渲染
  const groups = useMemo(() => {
    const m = new Map()
    for (const c of cases) {
      if (!m.has(c.groupKey)) m.set(c.groupKey, [])
      m.get(c.groupKey).push(c)
    }
    return [...m.entries()]
  }, [cases])

  // 复制文本到剪贴板，并短暂标记「已复制」
  const copyText = async (text, tag) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(tag)
      setTimeout(() => setCopied(''), 1500)
    } catch {
      // 忽略剪贴板权限失败
    }
  }

  // 将 Python 脚本导出为 .py 文件并触发下载
  const downloadScript = () => {
    if (!pythonScript) return
    const blob = new Blob([pythonScript], { type: 'text/x-python' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'test_pages.py'
    a.click()
    URL.revokeObjectURL(url)
  }

  const progress = stats.total ? (stats.done / stats.total) * 100 : 0

  return (
    <div className={`tc ${className}`}>
      {/* 控制条 + 统计 */}
      <div className="tc-toolbar">
        <button
          type="button"
          className="btn tc-run-all"
          onClick={runAll}
          disabled={running}
        >
          {running ? t('testCenter.component.running', { done: stats.done, total: stats.total }) : t('testCenter.component.runAll')}
        </button>
        <div className="tc-stats">
          <span className="tc-stat tc-stat-pass">{t('testCenter.component.passStat', { count: stats.pass })}</span>
          <span className="tc-stat tc-stat-fail">{t('testCenter.component.failStat', { count: stats.fail })}</span>
          <span className="tc-stat tc-stat-total">{t('testCenter.component.totalStat', { count: stats.total })}</span>
        </div>
        <div className="tc-progress" aria-hidden="true">
          <div className="tc-progress-bar" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* 用例列表 */}
      <div className="tc-groups">
        {groups.map(([group, list]) => (
          <section className="tc-group" key={group}>
            <h3 className="tc-group-title">{t(group)}</h3>
            <ul className="tc-list">
              {list.map((tc) => {
                const st = results[tc.id]?.status || 'idle'
                return (
                  <li className={`tc-item tc-${st}`} key={tc.id}>
                    <span className="tc-mark" aria-hidden="true">
                      {st === 'pass' ? '✓' : st === 'fail' ? '✗' : st === 'running' ? '⟳' : '•'}
                    </span>
                    <span className="tc-name">{t(tc.nameKey)}</span>
                    {(results[tc.id]?.detail) && (
                      <span className="tc-detail">{results[tc.id].detail}</span>
                    )}
                    <button
                      type="button"
                      className="tc-run-one"
                      onClick={() => runOne(tc)}
                        disabled={running}
                      >
                        {t('testCenter.component.runOne')}
                      </button>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>

      {/* Python 脚本区 */}
      {pythonScript && (
        <section className="tc-script">
          <div className="tc-script-head">
            <h3 className="tc-script-title">{t('testCenter.component.scriptTitle')}</h3>
            <div className="tc-script-actions">
              <button type="button" className="tc-action" onClick={() => copyText(pythonScript, 'script')}>
                {copied === 'script' ? t('testCenter.component.copiedScript') : t('testCenter.component.copyScript')}
              </button>
          <button type="button" className="tc-action" onClick={downloadScript}>
            {t('testCenter.component.download')}
          </button>
            </div>
          </div>
          {runCommand && (
            <div className="tc-cmd">
              <code>{runCommand}</code>
              <button type="button" className="tc-action" onClick={() => copyText(runCommand, 'cmd')}>
                {copied === 'cmd' ? t('testCenter.component.copied') : t('testCenter.component.copy')}
              </button>
            </div>
          )}
          <pre className="tc-code"><code>{pythonScript}</code></pre>
          <p className="tc-tip">{t('testCenter.component.tip')}</p>
        </section>
      )}
    </div>
  )
}

export default TestCenter

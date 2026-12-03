/**
 * pages/LegacyMethods/index.jsx · 存量项目里的好方法与好组件（/legacy/methods）
 * ===============================================================
 * 用户诉求：「也包括一些好用的使用的方法」「最后再把好用可用的 function
 * 也解析独立出来」「优化补充你整理的具体功能模块，function 等等」。
 *
 * 本页只是这些资产的**展示位**，不是数据持有者：
 *   1. **自研组件**——从旧项目移植成 React 的高价值组件（AI 光球 / 手风琴 / 满意度滑杆），
 *      在本站真实渲染；注册表在 @components/LegacyPortlets/registry.js；
 *   2. **工程方法**——从旧项目代码里归纳出的通用做法（数据层收敛、错误边界、
 *      状态机、级联选择、防抖、导出 CSV、主题变量…），每条给出出处与落地要点；
 *      清单本体在 @lib/legacy/kit/methods.js，**任何页面都能 import**；
 *   3. **可复用函数**——两侧站点里真实存在、可直接 import 的纯函数清单，
 *      按能力分组，抄走即用；清单本体在 @lib/legacy/kit/functions.js。
 *
 * 关键：组件是**移植后在本页真实渲染**，不是截图；方法与函数条目全部能回溯到扫描结果。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：文案一律中文直给。
 */

import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Collapse, Input, Space, Tag, Typography } from 'antd'
import {
  BulbOutlined,
  CodeOutlined,
  ExperimentOutlined,
  FunctionOutlined,
  SearchOutlined,
  ToolOutlined,
} from '@ant-design/icons'
import ColorIcon from '@components/ColorIcon/index.jsx'
import { PORTLETS } from '@components/LegacyPortlets/registry.js'
import FunctionSourcePanel, { MethodCodePanel } from '@components/LegacyMethods/CodePanel.jsx'
import {
  LEGACY_METHOD_GROUPS as METHOD_GROUPS,
  searchLegacyMethods,
} from '@lib/legacy/kit/methods.js'
import {
  LEGACY_FUNCTION_TOTAL,
  summarizeLegacyFunctions,
} from '@lib/legacy/kit/functions.js'
import { getFunctionSource } from '@lib/legacy/kit/functionSources.js'
import { getMethodCode } from '@lib/legacy/kit/methodCode.js'
import './index.scss'

const { Title, Paragraph, Text } = Typography

/**
 * 存量方法与组件展廊页。
 * @returns {JSX.Element} 页面
 */
export default function LegacyMethods() {
  const navigate = useNavigate()
  const [keyword, setKeyword] = useState('')
  const [fnKeyword, setFnKeyword] = useState('')
  /* 展开查看真源码的条目（方法 id / 函数源码档案） */
  /* ⚠ 默认展开**第一条有实现的方法**——
     方法条目原本只有文字要点，摊开源码才知道它长什么样。 */
  const [openMethod, setOpenMethod] = useState(() => {
    const list = searchLegacyMethods('')
    for (const m of list) {
      if (getMethodCode(m.id)) return m.id
    }
    return null
  })
  /* ⚠ 默认展开**第一个有真源码的函数**：
     用户的原话是「function 都只有注释，没有具体实现」——
     一进页面就看到一段真代码，才算把问题解决到位；
     全折叠着等于让人自己去找。 */
  const [openFn, setOpenFn] = useState(() => {
    const groups = summarizeLegacyFunctions()
    /* ⚠ 只在**第一个分组**里找——因为折叠面板默认只展开第一组，
       挑到别组的函数，源码面板会渲染在折叠区里，看不见。 */
    const first = groups[0]
    if (!first || !first.react) return null
    for (const fn of first.react.fns) {
      const src = getFunctionSource('react', first.react.module, fn)
      if (src) return src
    }
    return null
  })

  const filtered = useMemo(() => searchLegacyMethods(keyword), [keyword])

  const grouped = useMemo(() => {
    const map = new Map()
    for (const m of filtered) {
      if (!map.has(m.group)) map.set(m.group, [])
      map.get(m.group).push(m)
    }
    return [...map.entries()]
  }, [filtered])

  /* 函数速查：按关键词过滤分组，命中任一函数名即算命中 */
  const fnGroups = useMemo(() => {
    const list = summarizeLegacyFunctions()
    const kw = fnKeyword.trim().toLowerCase()
    if (!kw) return list
    return list.filter((g) =>
      [
        g.name,
        g.why,
        g.react?.module || '',
        g.vue?.module || '',
        ...(g.react?.fns || []),
        ...(g.vue?.fns || []),
      ]
        .join(' ')
        .toLowerCase()
        .includes(kw),
    )
  }, [fnKeyword])

  const fnTotal = useMemo(
    () => fnGroups.reduce((s, g) => s + g.reactCount + g.vueCount, 0),
    [fnGroups],
  )

  return (
    <div className="legacy-methods">
      <div className="legacy-methods__head">
        <Title level={3} style={{ margin: 0 }}>
          <ColorIcon name="Bulb" size={20} /> 存量项目里的好方法与好函数
        </Title>
        <Paragraph type="secondary" style={{ margin: '6px 0 0' }}>
          除了逐个功能复刻，旧项目里还有一批「值得直接抄」的工程做法与自研组件。
          组件已移植成 React 并在本页真实渲染；方法条目给出出处与落地要点；
          函数清单指向两侧站点里「真实存在、可直接 import」的实现。
        </Paragraph>
      </div>

      <div className="legacy-methods__stats">
        <Card size="small">
          <b>{PORTLETS.length}</b>
          <span>移植组件</span>
        </Card>
        <Card size="small">
          <b>{METHOD_GROUPS.length}</b>
          <span>方法分组</span>
        </Card>
        <Card size="small">
          <b>{LEGACY_FUNCTION_TOTAL}</b>
          <span>可复用函数</span>
        </Card>
      </div>

      <Card size="small" title={
        <Space><ToolOutlined />自研组件移植（{PORTLETS.length}）</Space>
      }>
        <div className="legacy-methods__portlets">
          {PORTLETS.map((p) => {
            const C = p.Component
            return (
              <Card
                key={p.id}
                size="small"
                title={p.name}
                extra={<Tag color="blue">{p.project}</Tag>}
                className="legacy-methods__portlet"
              >
                <div className="legacy-methods__portlet-stage">
                  {C ? <C /> : <Text type="secondary">组件未加载</Text>}
                </div>
                <Paragraph type="secondary" style={{ marginTop: 10, marginBottom: 6 }}>
                  {p.desc}
                </Paragraph>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  <CodeOutlined /> {p.source} · {p.lines} 行
                </Text>
              </Card>
            )
          })}
        </div>
      </Card>

      <Card
        size="small"
        title={<Space><BulbOutlined />工程方法（{filtered.length}）</Space>}
        extra={
          <Input
            allowClear
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            prefix={<SearchOutlined />}
            placeholder="搜索方法"
            style={{ width: 220 }}
          />
        }
      >
        <Collapse
          defaultActiveKey={METHOD_GROUPS.slice(0, 1)}
          items={grouped.map(([group, items]) => ({
            key: group,
            label: `${group}（${items.length}）`,
            children: (
              <div className="legacy-methods__list">
                {items.map((m) => {
                  const code = getMethodCode(m.id)
                  return (
                    <div key={m.id} className="legacy-methods__item">
                      <div className="legacy-methods__item-head">
                        <Text strong>{m.name}</Text>
                        <Tag color="cyan">{m.from}</Tag>
                        {code && (
                          <a
                            className="legacy-methods__toggle"
                            onClick={() => setOpenMethod(openMethod === m.id ? null : m.id)}
                          >
                            {openMethod === m.id ? '收起实现' : '查看真实实现'}
                          </a>
                        )}
                      </div>
                      <Paragraph type="secondary" style={{ margin: '4px 0 8px' }}>
                        {m.summary}
                      </Paragraph>
                      <ul className="legacy-methods__points">
                        {m.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                      {m.impl && (m.impl.fns?.length || m.impl.modules?.length) && (
                        <div className="legacy-methods__impl">
                          <Text type="secondary" style={{ fontSize: 12 }}>
                            <FunctionOutlined /> 可复用实现：
                          </Text>
                          {(m.impl.modules || []).map((mod) => (
                            <Tag key={mod} color="geekblue">{mod}</Tag>
                          ))}
                          {(m.impl.fns || []).map((fid) => (
                            <Tag key={fid} color="purple">函数速查 · {fid}</Tag>
                          ))}
                          {m.impl.note && (
                            <Text type="secondary" style={{ fontSize: 12 }}>
                              {m.impl.note}
                            </Text>
                          )}
                        </div>
                      )}
                      {openMethod === m.id && code && (
                        <div className="legacy-methods__code">
                          <MethodCodePanel code={code} />
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            ),
          }))}
        />
      </Card>

      <Card
        size="small"
        title={<Space><FunctionOutlined />可复用函数速查（{fnGroups.length} 组 / {fnTotal} 个）</Space>}
        extra={
          <Input
            allowClear
            value={fnKeyword}
            onChange={(e) => setFnKeyword(e.target.value)}
            prefix={<SearchOutlined />}
            placeholder="按能力 / 函数名检索"
            style={{ width: 240 }}
          />
        }
      >
        <Paragraph type="secondary" style={{ marginTop: 0 }}>
          左侧是 React 主站（@components/Utils/），右侧是 qiankun Vue 子应用
          （src/utils/index.js）。两边都是「已经跑在本站」的真实函数，函数名可逐个核对。
        </Paragraph>
        <Collapse
          defaultActiveKey={fnGroups.slice(0, 1).map((g) => g.id)}
          items={fnGroups.map((g) => ({
            key: g.id,
            label: `${g.name}（React ${g.reactCount} · Vue ${g.vueCount}）`,
            children: (
              <div className="legacy-methods__fngroup">
                <Paragraph type="secondary" style={{ margin: '0 0 10px' }}>
                  {g.why}
                </Paragraph>
                <div className="legacy-methods__fnside">
                  {g.react ? (
                    <div className="legacy-methods__fnbox">
                      <div className="legacy-methods__fnhead">
                        <Tag color="blue">React 主站</Tag>
                        <code>{g.react.module}</code>
                      </div>
                      <div className="legacy-methods__fns">
                        {g.react.fns.map((fn) => {
                          const src = getFunctionSource('react', g.react.module, fn)
                          return (
                            <button
                              type="button"
                              key={fn}
                              className="legacy-methods__fn"
                              onClick={() => setOpenFn(openFn === src ? null : src)}
                            >
                              {fn}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="legacy-methods__fnbox is-empty">React 主站暂无同类封装</div>
                  )}
                  {g.vue ? (
                    <div className="legacy-methods__fnbox">
                      <div className="legacy-methods__fnhead">
                        <Tag color="green">Vue 子应用</Tag>
                        <code>{g.vue.module}</code>
                      </div>
                      <div className="legacy-methods__fns">
                        {g.vue.fns.map((fn) => {
                          const src = getFunctionSource('vue', g.vue.module, fn)
                          return (
                            <button
                              type="button"
                              key={fn}
                              className="legacy-methods__fn"
                              onClick={() => setOpenFn(openFn === src ? null : src)}
                            >
                              {fn}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="legacy-methods__fnbox is-empty">Vue 子应用暂无同类封装</div>
                  )}
                </div>
                {/* 真源码面板：点函数名就显示它的完整实现 + 在线试跑。
                    直接把源码档案存进 state——不用再按 key 反查，
                    也就没有「key 怎么切」的问题了。 */}
                {openFn && <FunctionSourcePanel src={openFn} />}
              </div>
            ),
          }))}
        />
      </Card>

      <Card size="small" title={<Space><ExperimentOutlined />下一步</Space>}>
        <Space wrap>
          <a onClick={() => navigate('/legacy')}>→ 回到存量项目总览，看全部项目的统计</a>
          <a onClick={() => navigate('/legacy/modules')}>→ 打开功能模块总览，逐个模块看归属与形态</a>
          <a onClick={() => navigate('/legacy/e-commerce-wap')}>→ 看书目完整的样板项目：电商工作台（含车型列表）</a>
        </Space>
      </Card>
    </div>
  )
}

/**
 * components/LegacyDomainView/DomainFacts.jsx · 空白业务域的「真实档案」兜底
 * ===============================================================
 * 解决一个真问题（12/02 用户反馈「很多进入存量工作台都是空白的」）：
 *
 *   12/01 去重把每个域都重复的示例指标 / 假动作 / 内容列表删掉后，
 *   约 160 个 other 域与数十个空形态域只剩一个页头，正文纯留白。
 *   但探针却报 364/364 全绿——因为它只数 HTML 字符串长度，
 *   页头外壳就超过阈值。
 *
 * 这里不用那些被删掉的假内容回填（用户明确要求剔除），而是展示
 * **从真实源码抽出来的事实**：这个域由哪些模块构成、有哪些源码文件、
 * 依赖了什么库、导出了什么符号、源码处于什么状态。这些都是
 * src/lib/legacy/spec.js 的 extractProfile 从源项目真实抽取的，不是凑数文案。
 *
 * 只在「页面原型判定没有真实业务内容」时才渲染，绝不无条件挂在每个域上，
 * 避免又变成一轮「每个域都一样」的公共噪音。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：文案中文直给。
 */

import { Alert, Card, Collapse, Empty, Space, Tag, Typography } from 'antd'

const { Text, Paragraph } = Typography

/** 源码状态：源项目客观事实，如实标注，不编造 */
const EMPTY_LABEL = {
  missing: '未定位到源文件',
  'no-source': '目录内只有说明 / 配置类文件',
  'empty-file': '源文件为 0 字节空文件',
}

/**
 * 从一个模块抽真实事实：源码文件、依赖库、导出符号、源码状态。
 * @param {object} mod 模块
 * @returns {{file:string, dirFiles:Array, imports:string[], exports:string[], empty:string}}
 */
function collectModuleFacts(mod) {
  const profile = mod.profile || {}
  return {
    file: mod.file || '',
    dirFiles: Array.isArray(profile.dirFiles) ? profile.dirFiles : [],
    imports: Array.isArray(profile.imports) ? profile.imports : [],
    exports: Array.isArray(profile.exports) ? profile.exports : [],
    empty: mod.empty || '',
  }
}

/**
 * 真实档案兜底：当页面原型没有真实业务内容时，展示该域从源码抽取的事实。
 * @param {object} props props
 * @param {object} props.domain 业务域
 * @returns {JSX.Element}
 */
export default function DomainFacts({ domain }) {
  /* 「源码档案」是项目级的合并域：几十个原本只渲染同构兜底卡的源码目录 /
     文档域收敛到这里，模块与原域名全留在 aliases 里。用专门文案说明来源，
     不再说「该页面未抽取到」——它本来就不是页面，而是真实源码事实汇总。 */
  const isArchive = Boolean(domain?.archive)
  const modules = (domain?.modules || []).filter(Boolean)
  const facts = modules.map((m) => ({ mod: m, ...collectModuleFacts(m) }))
  /* 源项目真实 UI 文案（messages.js / 页面里抽到的字符串），不是补的示例 */
  const labels = (domain?.page?.content?.labels || []).filter(
    (s) => s && s.length >= 2 && !/^This is /i.test(s),
  )

  if (!facts.length && !labels.length) {
    return (
      <Card size="small" title={isArchive ? '源码档案' : '页面档案'}>
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            isArchive
              ? '该项目没有抽取到可展示的源码模块'
              : '该业务域没有抽取到可展示的模块或页面内容'
          }
        />
      </Card>
    )
  }

  /* 汇总：只列真实抽到的，空数组不出现 */
  const allImports = [...new Set(facts.flatMap((f) => f.imports))]
  const allFiles = facts.flatMap((f) => f.dirFiles)
  const allExports = [...new Set(facts.flatMap((f) => f.exports))]
  const allEmpty = facts.length > 0 && facts.every((f) => Boolean(f.empty))
  const totalLines = allFiles.reduce((s, x) => s + (x.lines || 0), 0)

  const items = []
  if (allFiles.length) items.push({ key: 'files', children: `${allFiles.length} 个 · ${totalLines} 行` })
  if (allImports.length) items.push({ key: 'deps', children: `${allImports.length} 个依赖` })
  if (allExports.length) items.push({ key: 'exports', children: `${allExports.length} 个导出符号` })

  return (
    <Card size="small" title={isArchive ? '源码档案' : '页面档案'} className="lp-facts">
      <Paragraph type="secondary" style={{ fontSize: 12, marginBottom: 10 }}>
        {isArchive
          ? '以下是源项目中未构成独立业务页面的目录与文档，已合并展示；模块、文件与依赖均为源码真实抽取。'
          : '该页面未抽取到可交互的业务内容，以下为从源项目源码真实抽取的信息。'}
      </Paragraph>

      {isArchive && Boolean(domain?.aliases?.length) && (
        <div className="lp-facts__aliases" style={{ marginBottom: 10 }}>
          <Text strong style={{ fontSize: 12 }}>
            合并自 {domain.aliases.length} 个源码目录 / 文档
          </Text>
          <Space size={[6, 6]} wrap style={{ marginTop: 6 }}>
            {domain.aliases.slice(0, 30).map((a) => (
              <Tag key={a.key || a.label}>{a.label}</Tag>
            ))}
            {domain.aliases.length > 30 && (
              <Text type="secondary" style={{ fontSize: 12 }}>
                另有 {domain.aliases.length - 30} 项
              </Text>
            )}
          </Space>
        </div>
      )}

      {labels.length > 0 && (
        <div className="lp-facts__labels" style={{ marginBottom: 10 }}>
          <Text strong style={{ fontSize: 12 }}>源项目界面文案（{labels.length}）</Text>
          <Space size={[6, 6]} wrap style={{ marginTop: 6 }}>
            {labels.slice(0, 40).map((s, i) => (
              <Tag key={`${s}-${i}`} color="green">{s}</Tag>
            ))}
            {labels.length > 40 && (
              <Text type="secondary" style={{ fontSize: 12 }}>另有 {labels.length - 40} 条</Text>
            )}
          </Space>
        </div>
      )}

      {allEmpty && (
        <Alert
          type="info"
          showIcon
          style={{ marginBottom: 10 }}
          message="该域的模块在原项目里没有可采集的有效源码"
          description={
            <Text type="secondary" style={{ fontSize: 12 }}>
              这是源项目的客观状态（空文件 / 目录内仅配置说明文件），不是整理遗漏。
            </Text>
          }
        />
      )}

      <div className="lp-facts__modules">
        <Text strong style={{ fontSize: 12 }}>模块构成（{facts.length}）</Text>
        <Space size={[6, 6]} wrap style={{ marginTop: 6 }}>
          {facts.map((f) => (
            <Tag key={f.mod.name || f.mod.dir} color={f.empty ? 'default' : 'blue'}>
              {f.mod.label || f.mod.name}
              {f.empty ? ` · ${EMPTY_LABEL[f.empty] || '无可采集源码'}` : ''}
            </Tag>
          ))}
        </Space>
      </div>

      {items.length > 0 && (
        <div className="lp-facts__summary" style={{ marginTop: 10 }}>
          {items.map((it) => (
            <Text key={it.key} type="secondary" style={{ fontSize: 12, marginRight: 14 }}>
              {it.key === 'files' ? '源码' : it.key === 'deps' ? '依赖' : '导出'}
              ：{it.children}
            </Text>
          ))}
        </div>
      )}

      {(allFiles.length > 0 || allImports.length > 0 || allExports.length > 0) && (
        <Collapse
          size="small"
          ghost
          style={{ marginTop: 8 }}
          items={[
            {
              key: 'detail',
              label: <Text style={{ fontSize: 12 }}>查看源码构成明细</Text>,
              children: (
                <div className="lp-facts__detail">
                  {allFiles.length > 0 && (
                    <div>
                      <Text strong style={{ fontSize: 12 }}>源码文件</Text>
                      {allFiles.slice(0, 20).map((f) => (
                        <div key={f.file} style={{ fontSize: 12 }}>
                          <Text code>{f.file}</Text>
                          <Text type="secondary"> · {f.lines || 0} 行</Text>
                        </div>
                      ))}
                      {allFiles.length > 20 && (
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          另有 {allFiles.length - 20} 个文件
                        </Text>
                      )}
                    </div>
                  )}
                  {allImports.length > 0 && (
                    <div style={{ marginTop: 8 }}>
                      <Text strong style={{ fontSize: 12 }}>依赖库</Text>
                      <div>
                        {allImports.slice(0, 30).map((x) => (
                          <Tag key={x} style={{ marginTop: 4 }}>{x}</Tag>
                        ))}
                      </div>
                    </div>
                  )}
                  {allExports.length > 0 && (
                    <div style={{ marginTop: 8 }}>
                      <Text strong style={{ fontSize: 12 }}>导出符号</Text>
                      <div>
                        {allExports.slice(0, 30).map((x) => (
                          <Tag key={x} color="purple" style={{ marginTop: 4 }}>{x}</Tag>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ),
            },
          ]}
        />
      )}
    </Card>
  )
}

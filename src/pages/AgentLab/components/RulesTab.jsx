/**
 * RulesTab · 通用规则页签
 * ===============================================================
 * AG-UI / A2UI 的 18 条通用规则（硬规则清单）对照墙：共用 7 条 + A2UI 6 条 + AG-UI 5 条。
 * 规则文本、验证方式、演示入口全部由 GET /api/catalog 下发（rules18）；
 * 本组件只做两件事：渲染 + 把「演示入口」翻译成跳转动作（onNavigate 交给页面编排层）。
 * 规则正文不在此文件出现 —— 换一批规则 / 加一条规则，这里一行都不用改。
 */
import { Button, Tag, Typography } from 'antd'
import { memo, useCallback, useMemo } from 'react'
import { ArrowRightOutlined, ReadOutlined } from '@ant-design/icons'
import { useI18n, pickText } from '@i18n/index.js'

const { Paragraph, Text } = Typography

/** 分组元信息：顺序与颜色（只认 group id，不认识规则内容） */
const GROUP_META = {
  shared: { i18n: 'agent.ruleGroupShared', color: 'geekblue' },
  a2ui: { i18n: 'agent.ruleGroupA2ui', color: 'green' },
  agui: { i18n: 'agent.ruleGroupAgui', color: 'purple' },
}

/** 验证方式徽章：verifyKind → 文案 + 颜色（通用映射，不含规则文本） */
const VERIFY_META = {
  static: { i18n: 'agent.ruleVerifyStatic', color: 'geekblue' },
  unit: { i18n: 'agent.ruleVerifyUnit', color: 'purple' },
  live: { i18n: 'agent.ruleVerifyLive', color: 'green' },
  browser: { i18n: 'agent.ruleVerifyBrowser', color: 'cyan' },
  process: { i18n: 'agent.ruleVerifyProcess', color: 'orange' },
}

/** 实验室页签 key → i18n（入口标签映射，带命名空间前缀，供 t() 静态扫描） */
const LAB_LABELS = {
  knowledge: 'agent.tabKnowledge',
  frameworks: 'agent.tabFrameworks',
  prompts: 'agent.tabPrompts',
  protocol: 'agent.tabProtocol',
}

/** 对比实验室页签 key → i18n */
const DEMO_LABELS = {
  stream: 'agent.demoStream',
  render: 'agent.demoRender',
  smooth: 'agent.demoSmooth',
  thinking: 'agent.demoThinking',
  retry: 'agent.demoRetry',
  longlist: 'agent.demoLongList',
  erriso: 'agent.demoErrIso',
  context: 'agent.demoContext',
  abort: 'agent.demoAbort',
  optimistic: 'agent.demoOptimistic',
  toolcall: 'agent.demoToolCall',
  debounce: 'agent.demoDebounce',
  cache: 'agent.demoCache',
}

/** 入口解析：entry → { label, kind }；kind 决定可跳转（lab/demo/page）还是仅说明（doc） */
function entryInfo(entry, t) {
  if (!entry) return null
  if (entry.type === 'lab') return { label: t(LAB_LABELS[entry.key] || 'agent.tabCompare'), kind: 'lab' }
  if (entry.type === 'demo') return { label: t(DEMO_LABELS[entry.key] || 'agent.tabCompare'), kind: 'demo' }
  if (entry.type === 'page') {
    return { label: t(entry.key === 'agui' ? 'agent.ruleEntryAgui' : 'agent.ruleEntryA2ui'), kind: 'page' }
  }
  return { label: t('agent.ruleGoDoc'), kind: 'doc' }
}

/** 单条规则行（memo：切换分组筛选时未变化的行不重渲染） */
const RuleRow = memo(function RuleRow({ rule, lang, onGo }) {
  const { t } = useI18n()
  const vm = VERIFY_META[rule.verifyKind] || VERIFY_META.process
  const ei = entryInfo(rule.entry, t)
  const clickable = ei && ei.kind !== 'doc'
  return (
    <li className="agent-lab__rule">
      <div className="agent-lab__rule-main">
        <div className="agent-lab__rule-head">
          <Text code className="agent-lab__rule-id">{rule.id}</Text>
          <span className="agent-lab__rule-name">{pickText(rule.name, lang)}</span>
          {rule.hot ? <Tag className="agent-lab__hot" color="volcano">{t('agent.hot')}</Tag> : null}
        </div>
        <Paragraph type="secondary" className="agent-lab__rule-text">
          {pickText(rule.rule, lang)}
        </Paragraph>
        <div className="agent-lab__rule-verify">
          <Tag color={vm.color}>{pickText(rule.verify, lang)}</Tag>
          <Tag>{t(vm.i18n)}</Tag>
        </div>
      </div>
      <div className="agent-lab__rule-entry">
        {clickable ? (
          <Button size="small" onClick={() => onGo(rule.entry)}>
            {ei.label} <ArrowRightOutlined />
          </Button>
        ) : (
          <Tag icon={<ReadOutlined />} color="default">{ei ? ei.label : ''}</Tag>
        )}
      </div>
    </li>
  )
})

/**
 * 通用规则页签：18 条硬规则按组分区展示，每条带验证方式与演示入口。
 * @param {{ rules: Array, onNavigate: (entry: object) => void }} props
 */
function RulesTab({ rules = [], onNavigate }) {
  const { lang, t } = useI18n()

  /* 按组分区：保持 RULE_GROUPS 顺序，空组不渲染（纯分组，零业务判断） */
  const groups = useMemo(() => (
    ['shared', 'a2ui', 'agui']
      .map((g) => ({ group: g, items: rules.filter((r) => r.group === g) }))
      .filter((g) => g.items.length > 0)
  ), [rules])

  const onGo = useCallback((entry) => onNavigate?.(entry), [onNavigate])

  return (
    <div className="agent-lab__rules">
      <Paragraph type="secondary" className="agent-lab__rules-intro">
        {t('agent.ruleIntro')}
      </Paragraph>
      {groups.map(({ group, items }) => (
        <section key={group} className="agent-lab__rule-group">
          <div className="agent-lab__rule-group-head">
            <Tag color={GROUP_META[group].color}>{t(GROUP_META[group].i18n)}</Tag>
            <Text type="secondary">{t('agent.ruleCount', { n: items.length })}</Text>
          </div>
          <ul className="agent-lab__rule-list">
            {items.map((r) => (
              <RuleRow key={r.id} rule={r} lang={lang} onGo={onGo} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

export default memo(RulesTab)

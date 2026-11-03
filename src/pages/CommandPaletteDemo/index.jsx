/**
 * CommandPaletteDemo/index.jsx · 命令面板演示页
 * ===============================================================
 * 展示 @components/CommandPalette 的接入方式与示例命令（导航/操作/帮助三组）。
 * 数据来源：组件内 commands 数组（依赖 setLast 等 state，故不放模块级），
 * 文案走 i18n palette.* 键（新增键走 scripts/i18n-set.mjs）。
 * 改坏影响：演示页命令执行记录/关闭计数失效（面板本体在 @components）。
 */
import { useCallback, useMemo, useState } from 'react'
import { Card, Statistic, Table } from 'antd'
import CommandPalette from '@components/CommandPalette'
import { useI18n } from '@i18n/index.js'
import { Reveal } from '@/motion/index.jsx'
import './index.scss'

/**
 * 命令面板演示页
 * 展示 CommandPalette 的接入方式与若干示例命令（导航 / 操作 / 帮助）。
 * 命令表在组件内定义（依赖 setLast 等 state），模块级不留副本。
 */

/** 命令面板演示页：注册导航 / 操作 / 帮助三组示例命令，并回显最近执行项与关闭次数 */
export default function CommandPaletteDemo() {
  const { t } = useI18n()
  const [last, setLast] = useState(null)
  const [closeCount, setCloseCount] = useState(0)

  const commands = [
    {
      id: 'nav-home',
      label: t('palette.cmd.navHome'),
      group: t('palette.group.nav'),
      icon: '🏠',
      keywords: ['home', '首页', '主页'],
      action: () => setLast({ label: t('palette.cmd.navHome') }),
    },
    {
      id: 'nav-dashboard',
      label: t('palette.cmd.navDashboard'),
      group: t('palette.group.nav'),
      icon: '📊',
      keywords: ['dashboard', '控制台', '仪表盘', '数据'],
      action: () => setLast({ label: t('palette.cmd.navDashboard') }),
    },
    {
      id: 'nav-about',
      label: t('palette.cmd.navAbout'),
      group: t('palette.group.nav'),
      icon: 'ℹ️',
      keywords: ['about', '关于'],
      action: () => setLast({ label: t('palette.cmd.navAbout') }),
    },
    {
      id: 'act-new',
      label: t('palette.cmd.actNew'),
      group: t('palette.group.action'),
      icon: '📄',
      keywords: ['new', 'create', '新建', '创建'],
      action: () => setLast({ label: t('palette.cmd.actNew') }),
    },
    {
      id: 'act-save',
      label: t('palette.cmd.actSave'),
      group: t('palette.group.action'),
      icon: '💾',
      keywords: ['save', '保存', '存储'],
      action: () => setLast({ label: t('palette.cmd.actSave') }),
    },
    {
      id: 'act-export',
      label: t('palette.cmd.actExport'),
      group: t('palette.group.action'),
      icon: '📦',
      keywords: ['export', '导出', 'download', '下载'],
      action: () => setLast({ label: t('palette.cmd.actExport') }),
    },
    {
      id: 'act-theme',
      label: t('palette.cmd.actTheme'),
      group: t('palette.group.action'),
      icon: '🎨',
      keywords: ['theme', '主题', 'dark', '夜间', '外观'],
      action: () => setLast({ label: t('palette.cmd.actTheme') }),
    },
    {
      id: 'help-shortcut',
      label: t('palette.cmd.helpShortcut'),
      group: t('palette.group.help'),
      icon: '⌨️',
      keywords: ['shortcut', '快捷键', 'keyboard'],
      action: () => setLast({ label: t('palette.cmd.helpShortcut') }),
    },
    {
      id: 'help-doc',
      label: t('palette.cmd.helpDoc'),
      group: t('palette.group.help'),
      icon: '📚',
      keywords: ['doc', '文档', 'document', '帮助'],
      action: () => setLast({ label: t('palette.cmd.helpDoc') }),
    },
    {
      id: 'help-feedback',
      label: t('palette.cmd.helpFeedback'),
      group: t('palette.group.help'),
      icon: '💬',
      keywords: ['feedback', '反馈', 'bug', '问题'],
      action: () => setLast({ label: t('palette.cmd.helpFeedback') }),
    },
  ]

  const handleClose = useCallback(() => {
    setCloseCount((c) => c + 1)
  }, [])

  /* 两处参数表改用 antd Table，数据驱动、排序/响应式由 antd 接管（不再手写 <table>） */
  const { propColumns, propData, fieldColumns, fieldData } = useMemo(() => {
    // 单元格渲染器：把字段值包成等宽 code 标签
    const code = (v) => <code>{v}</code>
    const propColumns = [
      { title: t('palette.demo.thProp'), dataIndex: 'prop', key: 'prop', width: 140, render: code },
      { title: t('palette.demo.thType'), dataIndex: 'type', key: 'type', width: 130, render: code },
      { title: t('palette.demo.thDesc'), dataIndex: 'desc', key: 'desc' },
    ]
    const propData = [
      {
        key: 'commands',
        prop: 'commands',
        type: 'array',
        desc: (
          <>
            {t('palette.demo.propCommands')}
            <code>id</code> / <code>label</code> / <code>group</code> /{' '}
            <code>icon</code> / <code>keywords</code> / <code>action</code>
          </>
        ),
      },
      { key: 'placeholder', prop: 'placeholder', type: 'string', desc: t('palette.demo.propPlaceholder') },
      { key: 'onClose', prop: 'onClose', type: 'function', desc: t('palette.demo.propOnClose') },
    ]
    const fieldColumns = [
      { title: t('palette.demo.thField'), dataIndex: 'field', key: 'field', width: 140, render: code },
      { title: t('palette.demo.thType'), dataIndex: 'type', key: 'type', width: 150, render: code },
      { title: t('palette.demo.thDesc'), dataIndex: 'desc', key: 'desc' },
    ]
    const fieldData = [
      { key: 'id', field: 'id', type: 'string', desc: t('palette.demo.fieldId') },
      { key: 'label', field: 'label', type: 'string', desc: t('palette.demo.fieldLabel') },
      { key: 'group', field: 'group', type: 'string', desc: t('palette.demo.fieldGroup') },
      { key: 'icon', field: 'icon', type: 'any', desc: t('palette.demo.fieldIcon') },
      { key: 'keywords', field: 'keywords', type: 'string | string[]', desc: t('palette.demo.fieldKeywords') },
      { key: 'action', field: 'action', type: '(cmd) => void', desc: t('palette.demo.fieldAction') },
    ]
    return { propColumns, propData, fieldColumns, fieldData }
  }, [t])

  return (
    <div className="page-card command-palette-demo">
      <Reveal type="fade-up">
        <h1>{t('palette.demo.title')}</h1>
        <p className="demo-lead">
          {t('palette.demo.leadBefore')}
          <kbd>⌘K</kbd>
          {t('palette.demo.leadMac')}
          <kbd>Ctrl K</kbd>
          {t('palette.demo.leadWin')}
          <kbd>↑</kbd>
          <kbd>↓</kbd>
          {t('palette.demo.leadSelect')}
          <kbd>↵</kbd>
          {t('palette.demo.leadRun')}
          <kbd>ESC</kbd>
          {t('palette.demo.leadClose')}
        </p>

        <div className="demo-hint-box">
          <span className="demo-hint-keys">
            <kbd>⌘</kbd>
            <kbd>K</kbd>
          </span>
          <span className="demo-hint-text">{t('palette.demo.hintText')}</span>
        </div>

        <CommandPalette
          commands={commands}
          placeholder={t('palette.demo.placeholder')}
          onClose={handleClose}
        />
      </Reveal>

      <Reveal type="fade-up" delay={0.04}>
        <h2>{t('palette.demo.feedbackTitle')}</h2>
        <div className="demo-state" style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <Card size="small" className="demo-state-card" style={{ flex: '1 1 200px' }}>
            <div className="demo-state-label">{t('palette.demo.lastCommand')}</div>
            <div className="demo-state-value">
              {last ? last.label : t('palette.demo.none')}
            </div>
          </Card>
          <Card size="small" className="demo-state-card" style={{ flex: '1 1 200px' }}>
            <Statistic title={t('palette.demo.closeCount')} value={closeCount} />
          </Card>
        </div>
      </Reveal>

      <Reveal type="fade-up" delay={0.08}>
        <h2>{t('palette.demo.usageTitle')}</h2>
        <Card size="small" className="demo-code-card">
          <pre className="demo-code">{`import CommandPalette from '../components/CommandPalette'


<CommandPalette
  commands={commands}
  placeholder="搜索命令…"
  onClose={() => console.log('closed')}
/>`}</pre>
        </Card>
      </Reveal>

      <Reveal type="fade-up" delay={0.12}>
        <h2>{t('palette.demo.propsTitle')}</h2>
        <Table
          size="small"
          columns={propColumns}
          dataSource={propData}
          pagination={false}
          bordered
        />
      </Reveal>

      <Reveal type="fade-up" delay={0.16}>
        <h2>{t('palette.demo.cmdFieldsTitle')}</h2>
        <Table
          size="small"
          columns={fieldColumns}
          dataSource={fieldData}
          pagination={false}
          bordered
        />
      </Reveal>
    </div>
  )
}

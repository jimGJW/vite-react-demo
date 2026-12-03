/**
 * GalaxyGuide/index.jsx · Uiverse Galaxy 使用指南（/galaxy）
 * ===============================================================
 * 一页讲清楚「这个仓库怎么用、哪里会踩坑」：
 *   1. 它是什么 —— Uiverse.io 官方归档，3802 个 HTML 文件 / 11 类，不是 npm 组件库；
 *   2. 怎么拿 —— 网站挑 → 复制 HTML + CSS → 隔离落地 → 自己补语义与状态；
 *   3. 坑在哪 —— 全局裸选择器、body 强居中、未定义变量、拼写错误、Tailwind 无样式文件。
 *
 * 所有数字来自 src/lib/galaxy/samples.js 的仓库统计真源（clone @ adbd2ad 逐类计数），
 * 所有「真实踩坑」都能在 src/lib/galaxy/raw/ 对应原文件里逐行找到，不写编造指标。
 * 具体可交互展品在 /galaxy-demo，本页只讲方法，不放组件舞台。
 */
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Button, Space, Table, Tag, Typography } from 'antd'
import { ArrowRightOutlined, LinkOutlined } from '@ant-design/icons'
import ColorIcon from '@components/ColorIcon/index.jsx'
import { copyText } from '@components/Utils/download.js'
import { GALAXY_REPO, GALAXY_SAMPLES } from '@/lib/galaxy/samples.js'
import './index.scss'

const { Title, Paragraph, Text } = Typography

/** 分类目录 → 彩色图标名（只取本地图标库里已有的名字，不依赖外网 CDN） */
const CATEGORY_ICON = {
  Buttons: 'Thunderbolt', Cards: 'Appstore', Checkboxes: 'CheckCircle',
  Forms: 'Form', Inputs: 'Edit', Notifications: 'Bell', Patterns: 'BgColors',
  'Radio-buttons': 'Aim', 'Toggle-switches': 'Interaction', Tooltips: 'InfoCircle',
  loaders: 'Reload',
}

/** 代码片段：标题 + 语言 + 原文，点击可复制 */
function CodeSnippet({ title, lang, code }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    await copyText(code)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className="gx-code">
      <div className="gx-code__bar">
        <span className="gx-code__title">{title}</span>
        <Tag className="gx-code__lang">{lang}</Tag>
        <Button type="link" size="small" onClick={handleCopy}>
          {copied ? '已复制' : '复制'}
        </Button>
      </div>
      <pre><code>{code}</code></pre>
    </div>
  )
}

/** 上手四步，序号与标题直接给，不绕术语 */
const STEPS = [
  {
    no: '01', icon: 'Compass', title: '先在 uiverse.io 挑，不要先 clone',
    body: 'Galaxy 只是归档仓库，3802 个文件平铺在 11 个目录里，没有预览页。挑样式、看动效、点 Copy HTML / Copy CSS 都在 Uiverse 网站上完成；仓库用来按文件名找回源码或离线取用。',
  },
  {
    no: '02', icon: 'Copy', title: '把 HTML 与 CSS 一起带走',
    body: '每个 .html 文件就是一份完整素材：标签结构在 <style> 之前，样式内联在 <style> 里，注释写明作者与 Tags。只拷 CSS 没有结构，只拷结构没有样式，两者缺一不可。',
  },
  {
    no: '03', icon: 'SafetyCertificate', title: '落地时先隔离，再改类名',
    body: '作者写的是裸标签和通用类名（button、.container、.form…），直接粘进业务页面会命中一堆无关元素。优先 iframe / Shadow DOM；要直接内联就必须给选择器加业务前缀。',
  },
  {
    no: '04', icon: 'CheckCircle', title: '补齐业务项目该有的东西',
    body: '素材只负责好看：表单没有校验与提交、开关没有状态回传、饼图标也没语义。自己补 v-model / value 绑定、aria-label、键盘焦点、禁用态和 prefers-reduced-motion。',
  },
]

/** 真实踩坑：每一条都能在本地 raw/ 原文件里对照 */
const PITFALLS = [
  {
    level: '必看', file: 'Buttons/Shoh2008_hungry-treefrog-88.html',
    problem: '裸标签选择器 `button { … }`',
    impact: '粘进页面会命中全站所有按钮，antd 按钮也一起变样。',
    fix: '给每段样式加稳定前缀，或改用 iframe / Shadow DOM。',
  },
  {
    level: '必看', file: 'Toggle-switches/Nawsome_green-turkey-32.html',
    problem: 'transition 引用了未定义的 `--duration`',
    impact: '变量为空，过渡动画在多数浏览器里直接失效。',
    fix: '在容器上补 `--duration: .3s`，或把变量替换成固定时长。',
  },
  {
    level: '必看', file: 'Forms/Admin12121_shy-gecko-42.html',
    problem: '`appaerance: none` 拼写错误（应为 appearance）',
    impact: '浏览器忽略该声明，按钮保留原生外观。',
    fix: '复制时顺手改成 `appearance: none`，别照单全收。',
  },
  {
    level: '注意', file: 'Forms/Shamaun-Nabi_sour-fireant-94.html',
    problem: '整份是 Tailwind 类名，没有内联 <style>',
    impact: '没有 Tailwind 的项目粘过去就是一堆没样式的 div。',
    fix: '先确认自己项目装了 Tailwind，或换一份带 <style> 的纯 CSS 素材。',
  },
  {
    level: '注意', file: 'Toggle-switches/Nawsome_green-turkey-32.html',
    problem: '`body { display:flex; height:100%; }` 强行居中',
    impact: '内联进业务页面会把 body 改成全屏居中布局。',
    fix: '把 body 规则换成自己的容器类，只保留组件本体的样式。',
  },
  {
    level: '注意', file: 'Tooltips/original-lotfy_jolly-turkey-16.html',
    problem: '提示层只写了 `:hover`',
    impact: '触屏设备点不到、键盘聚焦也不弹，无障碍检查会挂。',
    fix: '补 `:focus-visible` 与 `aria-describedby`，或直接换成组件库的 Tooltip。',
  },
]

/** 统计表数据：数量与占比都从真源派生 */
const categoryRows = GALAXY_REPO.categories.map((item) => ({
  key: item.dir,
  ...item,
  percent: Math.round((item.count / GALAXY_REPO.total) * 1000) / 10,
}))

const columns = [
  {
    title: '分类', dataIndex: 'dir', key: 'dir',
    render: (dir, row) => (
      <span className="gx-cat">
        <ColorIcon name={CATEGORY_ICON[dir] || 'Appstore'} />
        <span className="gx-cat__name">{row.label}</span>
        <code>{dir}</code>
      </span>
    ),
  },
  {
    title: '文件数', dataIndex: 'count', key: 'count',
    sorter: (a, b) => a.count - b.count,
    defaultSortOrder: 'descend',
    render: (count) => <Text strong>{count.toLocaleString('zh-CN')}</Text>,
  },
  {
    title: '占比', dataIndex: 'percent', key: 'percent',
    render: (percent) => (
      <span className="gx-bar">
        <span className="gx-bar__track"><span className="gx-bar__fill" style={{ width: `${Math.min(100, percent * 3)}%` }} /></span>
        <span className="gx-bar__num">{percent}%</span>
      </span>
    ),
  },
]

const IFRAME_CODE = `const srcDoc = \`<!doctype html>
  <html><head><style>\${css}</style></head>
  <body>\${html}</body></html>\`

<iframe
  title="Uiverse 组件预览"
  srcDoc={srcDoc}
  sandbox="allow-scripts"
  style={{ width: '100%', height: 240, border: 0 }}
/>`

const SHADOW_CODE = `const host = document.createElement('div')
document.body.append(host)

const shadow = host.attachShadow({ mode: 'open' })
shadow.innerHTML = \`\${html}<style>\${css}</style>\`

// 样式只在这个 shadow tree 内生效，不影响页面其他元素`

const PREFIX_CODE = `/* 原文件：button { background: #1e1e1e; } */
/* 内联到项目：换成业务前缀，别留下裸标签 */
.gx-jelly-button {
  background: #1e1e1e;
  color: greenyellow;
  /* ……其余样式原样粘贴 */
}`

export default function GalaxyGuide() {
  return (
    <div className="gx-guide">
      <header className="gx-hero">
        <div className="gx-hero__eyebrow">
          <ColorIcon name="Appstore" />
          <span>开源 UI 素材库专题</span>
          <Tag color="blue">clone @ {GALAXY_REPO.commit}</Tag>
          <Tag>{GALAXY_REPO.countedAt} 统计</Tag>
        </div>
        <Title level={1}>Uiverse Galaxy：把 3802 个 CSS 组件搬进你的项目</Title>
        <Paragraph className="gx-hero__lead">
          Galaxy 是 <Text code>uiverse-io/galaxy</Text> 的中文使用手册 —— 它收录了 Uiverse.io 社区共享的
          {' '}{GALAXY_REPO.total.toLocaleString('zh-CN')} 份 UI 元素，按钮、卡片、表单、加载动画一应俱全。
          这里讲清楚怎么取、怎么隔离、哪里会踩坑；想直接看能点的东西，去
          {' '}<Link to="/galaxy-demo">组件展厅</Link>。
        </Paragraph>
        <Space wrap className="gx-hero__actions">
          <Button type="primary" icon={<ArrowRightOutlined />}>
            <Link to="/galaxy-demo">打开 12 个真实展品</Link>
          </Button>
          <Button icon={<LinkOutlined />} href={GALAXY_REPO.url} target="_blank" rel="noreferrer">
            GitHub 仓库
          </Button>
          <Button href={GALAXY_REPO.site} target="_blank" rel="noreferrer">
            去 Uiverse 挑组件
          </Button>
        </Space>
        <div className="gx-hero__stats">
          <div><strong>{GALAXY_REPO.total.toLocaleString('zh-CN')}</strong><span>HTML 文件</span></div>
          <div><strong>{GALAXY_REPO.categories.length}</strong><span>分类</span></div>
          <div><strong>{GALAXY_SAMPLES.length}</strong><span>本地真实展品</span></div>
          <div><strong>{GALAXY_REPO.license}</strong><span>许可证</span></div>
        </div>
      </header>

      <section className="gx-section">
        <Title level={2}>先搞清楚：它不是一个组件库</Title>
        <div className="gx-facts">
          <div className="gx-fact gx-fact--yes">
            <ColorIcon name="CheckCircle" />
            <div>
              <h4>它是什么</h4>
              <p>按组件类型分目录的静态 HTML 归档。每份文件 = 一段标签结构 + 一段内联 CSS + 一行作者注释。
                 纯 CSS 为主，不需要构建工具，复制即用。</p>
            </div>
          </div>
          <div className="gx-fact gx-fact--no">
            <ColorIcon name="CloseCircle" />
            <div>
              <h4>它不是什么</h4>
              <p>没有 npm 包、没有版本语义、没有 Props / API、没有统一主题变量，也没有在线预览。
                 组件之间彼此独立，作者不同、写法不同、质量也不同。</p>
            </div>
          </div>
        </div>
        <Alert
          className="gx-alert"
          type="info"
          showIcon
          message="投稿入口不在仓库"
          description="README 明确写了：直接给 galaxy 提 PR 会被忽略。作品要先提交到 Uiverse.io，审核通过后由平台自动同步进仓库。"
        />
      </section>

      <section className="gx-section">
        <Title level={2}>上手四步</Title>
        <div className="gx-steps">
          {STEPS.map((step) => (
            <article className="gx-step" key={step.no}>
              <div className="gx-step__top">
                <span className="gx-step__no">{step.no}</span>
                <ColorIcon name={step.icon} />
              </div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="gx-section">
        <Title level={2}>把组件安全落地：三种隔离方式</Title>
        <Paragraph type="secondary">
          组件样式大多是全局选择器。下面的写法按「隔离强度从高到低」排列，展厅用的是第一种。
        </Paragraph>
        <div className="gx-codes">
          <CodeSnippet title="iframe srcdoc · 最省心，展厅同款" lang="jsx" code={IFRAME_CODE} />
          <CodeSnippet title="Shadow DOM · 不额外开文档" lang="js" code={SHADOW_CODE} />
          <CodeSnippet title="直接内联 · 必须手动加前缀" lang="css" code={PREFIX_CODE} />
        </div>
      </section>

      <section className="gx-section">
        <Title level={2}>目录统计（{GALAXY_REPO.total.toLocaleString('zh-CN')} 份）</Title>
        <Paragraph type="secondary">
          对 clone 目录逐类计数得到；占比按总数计算，条形长度按最高分类放大显示，方便扫一眼看出分布。
        </Paragraph>
        <Table
          className="gx-table"
          columns={columns}
          dataSource={categoryRows}
          pagination={false}
          size="small"
          summary={() => (
            <Table.Summary.Row>
              <Table.Summary.Cell index={0}><Text strong>合计</Text></Table.Summary.Cell>
              <Table.Summary.Cell index={1}><Text strong>{GALAXY_REPO.total.toLocaleString('zh-CN')}</Text></Table.Summary.Cell>
              <Table.Summary.Cell index={2}><Text strong>100%</Text></Table.Summary.Cell>
            </Table.Summary.Row>
          )}
        />
      </section>

      <section className="gx-section">
        <Title level={2}>真实踩坑清单</Title>
        <Paragraph type="secondary">
          下面每一条都对应本地 <Text code>src/lib/galaxy/raw/</Text> 里的原文件，不是模板套话。
        </Paragraph>
        <div className="gx-pitfalls">
          {PITFALLS.map((item) => (
            <article className="gx-pitfall" key={`${item.file}-${item.problem}`}>
              <div className="gx-pitfall__head">
                <Tag color={item.level === '必看' ? 'red' : 'gold'}>{item.level}</Tag>
                <code>{item.file}</code>
              </div>
              <p className="gx-pitfall__problem">{item.problem}</p>
              <div className="gx-pitfall__meta">
                <span><b>影响：</b>{item.impact}</span>
                <span><b>处理：</b>{item.fix}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="gx-section gx-section--last">
        <Title level={2}>授权与署名</Title>
        <div className="gx-license">
          <ColorIcon name="SafetyCertificate" />
          <div>
            <p>仓库 LICENSE 是 MIT：可以自由使用、修改、分发，商用也没问题。</p>
            <p>README 同时说明，署名不是强制要求，但社区希望你标注原作者与 Uiverse.io —— 展厅每张卡片都放了作者署名和原页面链接，照这个做即可。</p>
            <p className="gx-license__tip">
              提醒：MIT 覆盖的是这份归档里的代码；组件作者 Comments 里引用的外部站点（例如 Dev UI）有各自的条款，商用前顺手确认一下。
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

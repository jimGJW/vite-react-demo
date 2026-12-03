/**
 * 四个 Demo 页共用的内容区块渲染器。
 * 普通区块仍走 ReactMarkdown；type 为 frameworkCompare 的区块单独渲染成高亮对照组件，
 * 两者按原顺序交错输出，避免把组件塞进 markdown 字符串里。
 */
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import FrameworkCompare from './index.jsx'
import InfoCards from '../InfoCards/index.jsx'
import SectionBlocks from '../SectionBlocks/index.jsx'
import OfficialGuide from '../OfficialGuide/index.jsx'

function sectionToMarkdown(s) {
  const head = `## ${s.title}\n\n`
  if (s.type === 'code') {
    return `${head}\`\`\`\n${s.content}\n\`\`\`\n\n`
  }
  if (s.type === 'table') {
    // 显式指定列顺序，避免不同行字段顺序不一致导致列错位
    const keys = s.columnOrder || Object.keys(s.content[0] || {})
    const header = `| ${keys.join(' | ')} |\n| ${'--- | '.repeat(keys.length)} |\n`
    const rows = s.content.map((r) => `| ${keys.map((k) => r[k] || '').join(' | ')} |`).join('\n')
    return `${head}${header}${rows}\n\n`
  }
  if (s.type === 'list') {
    return `${head}${s.content.map((i) => `- ${i}`).join('\n')}\n\n`
  }
  return `${head}${s.content}\n\n`
}

export default function RichSections({ sections, className }) {
  const blocks = []
  let pendingMd = ''

  sections.forEach((s) => {
    if (s.type === 'frameworkCompare' || s.type === 'infoCards' || s.type === 'steps' || s.type === 'layers' || s.type === 'officialGuide') {
      pendingMd += `## ${s.title}\n\n`
      blocks.push({ key: `md-${blocks.length}`, md: pendingMd })
      pendingMd = ''
      if (s.type === 'infoCards') {
        blocks.push({ key: `cards-${blocks.length}`, rows: s.content, columnOrder: s.columnOrder })
      } else if (s.type === 'frameworkCompare') {
        blocks.push({ key: `cmp-${blocks.length}`, current: s.current, variant: s.variant })
      } else if (s.type === 'officialGuide') {
        blocks.push({ key: `og-${blocks.length}`, tech: s.tech })
      } else {
        blocks.push({ key: `blocks-${blocks.length}`, section: s })
      }
      return
    }
    pendingMd += sectionToMarkdown(s)
  })
  if (pendingMd) blocks.push({ key: `md-${blocks.length}`, md: pendingMd })

  return (
    <div className={className}>
      {blocks.map((b) => {
        if (b.md !== undefined) {
          return <ReactMarkdown key={b.key} remarkPlugins={[remarkGfm]}>{b.md}</ReactMarkdown>
        }
        if (b.rows) {
          return <InfoCards key={b.key} rows={b.rows} columnOrder={b.columnOrder} />
        }
        if (b.section) {
          return <SectionBlocks key={b.key} section={b.section} />
        }
        if (b.tech) {
          return <OfficialGuide key={b.key} tech={b.tech} />
        }
        return <FrameworkCompare key={b.key} current={b.current} variant={b.variant} />
      })}
    </div>
  )
}

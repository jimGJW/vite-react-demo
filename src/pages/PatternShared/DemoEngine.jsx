/**
 * DemoEngine.jsx · 六种工作台的统一分发器
 * ===============================================================
 * switch 只认 demo.kind，和 A2uiSurface 认 node.type、DemoRunner 认 kind 同一条思路。
 * 本文件不含任何业务文案或数值，所有可运行数据来自后端下发的 demo.workbench。
 */
import { Typography } from 'antd'
import { useI18n } from '@i18n/index.js'
import ContractEngine from './engines/ContractEngine.jsx'
import BffEngine from './engines/BffEngine.jsx'
import StreamEngine from './engines/StreamEngine.jsx'
import ReplayEngine from './engines/ReplayEngine.jsx'
import CrdtEngine from './engines/CrdtEngine.jsx'
import SduiEngine from './engines/SduiEngine.jsx'

const { Paragraph } = Typography

export default function DemoEngine({ demo }) {
  const { t } = useI18n()
  if (!demo || !demo.kind) return null
  switch (demo.kind) {
    case 'split': return <ContractEngine demo={demo} />
    case 'fanin': return <BffEngine demo={demo} />
    case 'stream': return <StreamEngine demo={demo} />
    case 'replay': return <ReplayEngine demo={demo} />
    case 'merge': return <CrdtEngine demo={demo} />
    case 'tree': return <SduiEngine demo={demo} />
    default: return <Paragraph type="warning">{`${t('backendPatterns.wbUnknownEngine')}: ${demo.kind}`}</Paragraph>
  }
}

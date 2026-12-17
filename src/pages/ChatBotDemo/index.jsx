/**
 * ChatBotDemo/index.jsx · ChatBot 组件演示页
 * ===============================================================
 * 左侧渲染完整 ChatBot（流式输出/markdown/卡片/历史/反馈），右侧展示
 * 能力清单、接入示例（USAGE）与流式协议说明（PROTOCOL）。
 * 数据来源：@components/ChatBot 内置模拟后端（mock），无需真实网关。
 * 使用方式：路由 /chatbot；文案走 i18n chatbot.* 键（新增键走 scripts/i18n-set.mjs）。
 * 依赖/插件：antd（布局/排版）。
 */
import { Alert, Card, Col, Row, Space, Tag, Typography } from 'antd'
import { Link } from 'react-router-dom'
import { ChatBot } from '@components/ChatBot/index.js'
import { NewMark } from '@components/Changelog/NewMark.jsx'
import { UpgradeTab } from '@/features/agent-ui/frontend/views/UpgradeTab.jsx'
import MobileOldUpdatesPanel from './components/MobileOldUpdatesPanel.jsx'
import FeatureList from './components/FeatureList.jsx'
import AiAtlas from './components/AiAtlas.jsx'
import { useI18n } from '@i18n/index.js'
import { useCatalog } from '@/features/agent-ui/frontend/hooks/useCatalog.js'
import './index.scss'
import './components/MobileOldUpdates.scss'

const { Title, Paragraph, Text } = Typography

/**
 * 推荐问三池演示数据（移植自 mobile-old 的三池机制）：
 * 查数（query）/ 操作（action）/ 知识（knowledge）三类，每批三类各取一条轮换。
 * 文案是演示数据不走 i18n（i18n 的 t() 仅返回字符串，数组文案随组件内联维护）。
 */
const DEMO_POOLS = {
  query: [
    '用表格汇总最近 7 天的监测数据',
    '统计一下本月异常次数最多的采集点',
    '哪些资源离线超过 1 小时？',
    '对比上周期温度均值的变化',
  ],
  action: [
    '打开资源清单页',
    '把监测数据导出成 CSV',
    '批量导出待处理的任务',
    '切换到图表视图看看趋势',
  ],
  knowledge: [
    '折线图和柱状图分别适合什么场景？',
    '导出的 CSV 里时间字段是什么格式？',
    '批量导出打包的一般是什么格式？',
    '表格视图里可以同时看几个数值列？',
  ],
}

/**
 * 四块「移植更新」内容的统一标题：版本徽标 + 标题一行，更新时间/项数第二行。
 * 两行式结构在窄屏也不会乱换行，四块卡完全一致、可快速扫读。
 * 顺序：清单总览 → v1 首批说明 → v2 本批逐项演示 → AI 能力全景。
 * @param {object} props
 * @param {string} props.version 版本徽标文案（v1 / v2 / 清单 / 全景）
 * @param {string} props.color 徽标色
 * @param {string} props.title 区块标题
 * @param {string} props.meta 更新时间与项数说明
 * @returns {JSX.Element} 统一头
 */
function UpdateHead({ version, color, title, meta }) {
  return (
    <span className="update-head">
      <span className="update-head__line">
        <Tag color={color} className="update-head__tag">{version}</Tag>
        <span className="update-head__title">{title}</span>
      </span>
      <span className="update-head__meta">{meta}</span>
    </span>
  )
}

/**
 * ChatBot 演示页组件：真机演示 + 能力/协议说明双栏布局。
 * 右侧两段展示文本由 GET /api/catalog 下发，页面不内置内容常量。
 * @returns {JSX.Element} 演示页内容
 */
export default function ChatBotDemo() {
  const { t } = useI18n()
  const { catalog } = useCatalog('chatbot')
  return (
    <div className="chatbot-demo">
      <div className="chatbot-demo__head page-hero">
        <Title level={3} style={{ marginBottom: 6 }}>
          {t('chatbot.demo.title')} <NewMark route="/chatbot" />
        </Title>
        <Paragraph type="secondary" style={{ marginBottom: 10 }}>
          {t('chatbot.demo.desc')}
        </Paragraph>
        <Space wrap size={6}>
          <Tag color="blue">{t('chatbot.demo.tagStream')}</Tag>
          <Tag color="purple">{t('chatbot.demo.tagMarkdown')}</Tag>
          <Tag color="cyan">{t('chatbot.demo.tagCards')}</Tag>
          <Tag color="green">{t('chatbot.demo.tagHistory')}</Tag>
          <Tag color="orange">{t('chatbot.demo.tagFeedback')}</Tag>
          <Tag color="gold">{t('chatbot.demo.tagStop')}</Tag>
        </Space>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} xl={15}>
          <ChatBot
            title={t('chatbot.header.title')}
            subtitle={t('chatbot.header.subtitle')}
            height={640}
            recommendPools={DEMO_POOLS}
            inputEnhancements
            agentCaps
          />
        </Col>

        <Col xs={24} xl={9}>
          <Space direction="vertical" size={16} style={{ width: '100%' }}>
            <Alert
              type="info"
              showIcon
              message={t('chatbot.demo.mockTitle')}
              description={t('chatbot.demo.mockDesc')}
            />

            <Card size="small" title={t('chatbot.demo.capsTitle')}>
              <ul className="chatbot-demo__list">
                <li>{t('chatbot.demo.capsStream')}</li>
                <li>{t('chatbot.demo.capsResetPre')}<Text code>body-reset</Text>{t('chatbot.demo.capsResetPost')}</li>
                <li>{t('chatbot.demo.capsCards')}</li>
                <li>{t('chatbot.demo.capsCsv')}</li>
                <li>{t('chatbot.demo.capsBatch')}</li>
                <li>{t('chatbot.demo.capsHistory')}</li>
                <li>{t('chatbot.demo.capsFeedback')}</li>
                <li>{t('chatbot.demo.capsStick')}</li>
                <li>{t('chatbot.demo.capsRender')}</li>
              </ul>
            </Card>

            <Card size="small" title={t('chatbot.demo.usageTitle')}>
              <pre className="chatbot-demo__code">{catalog.usage}</pre>
            </Card>

            <Card size="small" title={t('chatbot.demo.protocolTitle')}>
              <pre className="chatbot-demo__code">{catalog.protocol}</pre>
            </Card>
          </Space>
        </Col>
      </Row>

      {/* 移植更新区：四块卡共用同一容器与标题格式，间距由 CSS gap 统一控制 */}
      <div className="chatbot-demo__updates">
        {/* ① 两批已实现功能清单：可搜索，先给全局视图 */}
        <Card
          size="small"
          title={<UpdateHead version="清单" color="gold" title="已实现功能清单" meta="v1 2026-12-04 · v2 2026-12-14 · 共 28 项 · 可搜索" />}
          extra={<Link to="/ai-guide?doc=chatbot-features">完整移植说明 →</Link>}
        >
          <FeatureList />
        </Card>

        {/* ② v1 首批 8 项：动机与落点，与 /ag-ui、/a2ui 文档页签共用同一份内容组件 */}
        <Card
          size="small"
          title={<UpdateHead version="v1" color="purple" title="聊天体验升级" meta="2026-12-04 · 8 项 · 已落地" />}
        >
          <UpgradeTab source="chatbot" />
        </Card>

        {/* ③ v2 本批 20 项：逐项交互演示，默认折叠不与上方对话争首屏 */}
        <Card
          size="small"
          title={<UpdateHead version="v2" color="blue" title="旧版更新逐项演示" meta="2026-12-08 → 12-14 · 20 项" />}
        >
          <MobileOldUpdatesPanel />
        </Card>

        {/* ④ AI 能力全景：mobile-old 整套 AI 助手体系 8 域 62 项，可搜索、按域折叠 */}
        <Card
          size="small"
          title={<UpdateHead version="全景" color="cyan" title="AI 能力全景" meta="mobile-old 整套 AI 体系 · 8 大域 62 项 · 可搜索" />}
        >
          <AiAtlas />
        </Card>
      </div>
    </div>
  )
}

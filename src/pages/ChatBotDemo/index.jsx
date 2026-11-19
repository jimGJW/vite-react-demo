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
import { ChatBot } from '@components/ChatBot/index.js'
import { NewMark } from '@components/Changelog/NewMark.jsx'
import { useI18n } from '@i18n/index.js'
import { useCatalog } from '@/features/agent-ui/frontend/hooks/useCatalog.js'
import './index.scss'

const { Title, Paragraph, Text } = Typography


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
            recommend={[
              t('chatbot.demo.recommendTable'),
              t('chatbot.demo.recommendChart'),
              t('chatbot.demo.recommendList'),
              t('chatbot.demo.recommendTask'),
            ]}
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
    </div>
  )
}

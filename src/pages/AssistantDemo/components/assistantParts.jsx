/**
 * assistantParts.jsx · 助手演示页的公共部件
 * ===============================================================
 * 导出 CodeBlock（代码展示块）与 Method（带编号标题/说明/操作区/代码的小节容器），
 * 由 AssistantDemo/index.jsx 的各「接入方式」小节复用。
 * 文案走 i18n assistantDemo.* 键（新增键走 scripts/i18n-set.mjs）。
 * 依赖/插件：antd（排版与布局组件）。
 */
import {  Space, Tag, Typography } from 'antd'
import { useI18n } from '@i18n/index.js'
import {
  
  
  
  
} from '@components/Assistants/index.jsx'

const { Paragraph, Title } = Typography


/**
 * 代码展示块：等宽 <pre> 容器。
 * @param {{children: React.ReactNode}} props 代码内容
 * @returns {JSX.Element} 代码块
 */
export function CodeBlock({ children }) {
  return <pre className="ad-code">{children}</pre>
}

/**
 * 接入方式小节容器：编号标题 + 说明 + 操作按钮区（children）+ 示例代码。
 * @param {{index: number|string, title: React.ReactNode, desc: React.ReactNode, code: React.ReactNode, children: React.ReactNode}} props 小节内容
 * @returns {JSX.Element} 小节区块
 */
export function Method({ index, title, desc, code, children }) {
  const { t } = useI18n()
  return (
    <section className="ad-method">
      <Title level={4} className="ad-method-title">
        <Tag color="blue">{t('assistantDemo.method.tag')} {index}</Tag>
        {title}
      </Title>
      <Paragraph className="ad-method-desc">{desc}</Paragraph>
      <Space wrap className="ad-method-actions">
        {children}
      </Space>
      <CodeBlock>{code}</CodeBlock>
    </section>
  )
}

/**
 * 快捷助手 Demo —— 演示「在其他页面调用语音助手 / AI Agent 弹窗」的三种方式。
 */

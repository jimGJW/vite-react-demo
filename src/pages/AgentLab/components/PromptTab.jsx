/**
 * PromptTab · 提示词模板页签
 * ===============================================================
 * 展示 agentData 的 PROMPTS 模板卡（场景说明 + 可复制正文，双语取词），
 * 点击复制走 navigator.clipboard，成败均以 antd message 全局提示反馈。
 * 依赖/插件：antd（Card/Button/message 静态方法）、@ant-design/icons（CopyOutlined）。
 */
import { Button, Card, Typography, message } from 'antd'
import { memo, useCallback, useMemo } from 'react'
import { CopyOutlined } from '@ant-design/icons'
import { useI18n, pickText } from '@i18n/index.js'
import { PROMPTS } from '../agentData.js'

const { Paragraph } = Typography

/** 提示词模板页签：一键复制（message 用法与全站一致，走 antd 静态方法） */
function PromptTab() {
  const { lang, t } = useI18n()

  /** 复制文本到剪贴板；非 https 等场景会抛错，统一走 catch 的失败提示 */
  const copyText = useCallback(async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      message.success(t('agent.copied'))
    } catch {
      message.error(t('agent.copyFail'))
    }
  }, [t])

  // 把 PROMPTS 渲染成可一键复制的提示词模板卡
  const items = useMemo(() => PROMPTS.map((p) => (
    <Card
      key={p.id}
      size="small"
      title={pickText(p.name, lang)}
      extra={(
        <Button
          size="small"
          type="text"
          icon={<CopyOutlined />}
          onClick={() => copyText(pickText(p.text, lang))}
        >
          {t('agent.copy')}
        </Button>
      )}
    >
      <Paragraph type="secondary" style={{ marginBottom: 8 }}>{pickText(p.scene, lang)}</Paragraph>
      <pre className="agent-lab__prompt-text">{pickText(p.text, lang)}</pre>
    </Card>
  )), [lang, t, copyText])

  return (
    <div className="agent-lab__prompts">{items}</div>
  )
}

export default memo(PromptTab)

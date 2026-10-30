import { Button, Modal, Tag } from 'antd'
import { memo, useCallback, useMemo, useState } from 'react'
import { useI18n } from '@i18n/index.js'

/**
 * 前端 AI 指南弹窗 —— 页面侧的「学习 · 使用 · 归档」入口。
 * 弹窗只放速查：怎么用 → 六层能力地图 → 选型速查 → 归档信息；
 * 完整正文在 docs/FRONTEND-AI-GUIDE.md（与本页演示一一对应）。
 */

/** 六层能力地图（自上而下：越靠上越贴近业务结果） */
const LAYERS = ['guideL1', 'guideL2', 'guideL3', 'guideL4', 'guideL5', 'guideL6']

/** 选型速查：场景 → 方案 */
const PICKS = [
  { scene: 'guidePickS1', plan: 'SSE + 逐字/逐词渲染 + 吸底滚动' },
  { scene: 'guidePickS2', plan: 'function calling（服务端执行，前端只渲染）' },
  { scene: 'guidePickS3', plan: 'middle-out 中段截断 + 摘要卡' },
  { scene: 'guidePickS4', plan: 'AbortController（中断保留已输出）' },
  { scene: 'guidePickS5', plan: '乐观上屏 + 失败回滚 + 重试' },
  { scene: 'guidePickS6', plan: '400ms 防抖（省请求）/ 节流（保反馈）' },
  { scene: 'guidePickS7', plan: 'in-flight 去重 + TTL 缓存' },
  { scene: 'guidePickS8', plan: '窗口化虚拟滚动' },
]

/** 指南弹窗组件：页面入口按钮 + antd Modal，弹层内四段速查内容全部经 i18n 取词 */
function GuideModal() {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  // 打开指南弹窗
  const onOpen = useCallback(() => setOpen(true), [])
  // 关闭指南弹窗
  const onClose = useCallback(() => setOpen(false), [])

  // 速查入口文案：学习 / 使用 / 归档 三段
  const how = useMemo(() => [t('agent.guideLearn'), t('agent.guideUse'), t('agent.guideArchive')], [t])

  return (
    <>
      <Button size="small" onClick={onOpen}>{t('agent.guideBtn')}</Button>
      <Modal
        open={open}
        onCancel={onClose}
        footer={<Button type="primary" onClick={onClose}>{t('agent.guideClose')}</Button>}
        title={(
          <span>
            {t('agent.guideTitle')}
            <Tag color="geekblue" style={{ marginLeft: 8 }}>{t('agent.guideSub')}</Tag>
          </span>
        )}
        width={720}
      >
        <section className="agent-lab__guide-sec">
          <h4>{t('agent.guideHow')}</h4>
          <ul className="agent-lab__guide-list">
            {how.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </section>

        <section className="agent-lab__guide-sec">
          <h4>{t('agent.guideMapTitle')}</h4>
          <ul className="agent-lab__guide-layers">
            {LAYERS.map((k) => <li key={k}>{t(`agent.${k}`)}</li>)}
          </ul>
        </section>

        <section className="agent-lab__guide-sec">
          <h4>{t('agent.guidePickTitle')}</h4>
          <ul className="agent-lab__guide-picks">
            {PICKS.map((p) => (
              <li key={p.scene}>
                <span className="agent-lab__guide-scene">{t(`agent.${p.scene}`)}</span>
                <span className="agent-lab__guide-arrow">→</span>
                <span className="agent-lab__guide-plan">{p.plan}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="agent-lab__guide-sec">
          <h4>{t('agent.guideDocTitle')}</h4>
          <p className="agent-lab__guide-meta">{t('agent.guideDocPath')}</p>
          <p className="agent-lab__guide-meta">{t('agent.guideDocMeta')}</p>
          <p className="agent-lab__guide-meta">{t('agent.guideDocNote')}</p>
        </section>
      </Modal>
    </>
  )
}

export default memo(GuideModal)

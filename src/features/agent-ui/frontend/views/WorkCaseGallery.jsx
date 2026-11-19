/**
 * WorkCaseGallery.jsx · 实战案例库（AG-UI / A2UI 两个演示页共用）
 * ===============================================================
 * 为什么单独做一块：协议页顶部的 Segmented 只放得下 5 个内置演示，
 * 而「实际工作里怎么用」需要十几个例子才说得清。于是把案例做成**卡片库**：
 *   · 每张卡交代「哪个岗位 / 什么痛点 / 用了哪几个能力 / 一句话怎么问」；
 *   · 「载入播放」→ 塞进上方运行台（讲这条流长什么样）；
 *   · 「在对话中提问」→ 把这句话丢进对话输入框（讲真实用法怎么开口）。
 * 两条入口刻意都留：同一份数据，一个看协议细节，一个看交互闭环。
 *
 * 边界：案例数据由页面从 GET /api/catalog 取回后以 props 传入，本组件只负责
 * 展示与回调 —— 不 import backend/、不认识协议、正文里也没有一条案例文案。
 */
import { useMemo, useState } from 'react'
import { Button, Segmented, Space, Tag, Tooltip, Typography } from 'antd'
import { CheckCircleFilled, MessageOutlined, PlayCircleOutlined } from '@ant-design/icons'
import { useI18n } from '@i18n/index.js'
import './agent-ui.scss'

const { Text, Paragraph } = Typography

/**
 * 实战案例库。
 * @param {object} props
 * @param {Array<object>} props.cases 案例数组（含 id / zh / group / pain / capability / userText）
 * @param {string} [props.activeId] 当前已载入的案例 id
 * @param {Function} props.onPick 点击「载入播放」的回调 (item)
 * @param {Function} [props.onAsk] 点击「在对话中提问」的回调 (item)
 * @param {string} [props.titleKey] 标题 i18n 键（缺省用「实战案例库」；原语图谱等第二组案例传自己的）
 * @param {string} [props.descKey] 说明 i18n 键（同上）
 * @returns {JSX.Element} 案例库
 */
export function WorkCaseGallery({ cases, activeId, onPick, onAsk, titleKey = 'agentUi.work.title', descKey = 'agentUi.work.desc' }) {
  const { t } = useI18n()
  const [group, setGroup] = useState('all')

  /* 分组从数据里派生，加案例不用改这里的分组表 */
  const groups = useMemo(() => ['all', ...new Set((cases || []).map((c) => c.group).filter(Boolean))], [cases])
  const list = useMemo(
    () => (group === 'all' ? (cases || []) : (cases || []).filter((c) => c.group === group)),
    [cases, group],
  )

  return (
    <div className="work-cases">
      <div className="work-cases__head">
        <div>
          <Text strong className="work-cases__title">{t(titleKey)}</Text>
          <Paragraph type="secondary" className="agui-demo__hint" style={{ margin: '2px 0 0' }}>
            {t(descKey)}
          </Paragraph>
        </div>
        <Segmented
          size="small"
          value={group}
          onChange={setGroup}
          options={groups.map((g) => ({ value: g, label: g === 'all' ? t('agentUi.work.all') : g }))}
        />
      </div>

      <div className="work-cases__grid">
        {list.map((c) => {
          const active = c.id === activeId
          return (
            <div key={c.id} className={`work-case${active ? ' is-active' : ''}`}>
              <div className="work-case__head">
                <Text strong className="work-case__title">{c.zh}</Text>
                <Tag color={active ? 'green' : 'blue'}>{c.group}</Tag>
              </div>

              <div className="work-case__pain">
                <span className="work-case__label">{t('agentUi.work.pain')}</span>
                <span>{c.pain}</span>
              </div>

              <div className="work-case__caps">
                <span className="work-case__label">{t('agentUi.work.capability')}</span>
                <Space size={4} wrap>
                  {(c.capability || []).map((cap) => <Tag key={cap} color="geekblue">{cap}</Tag>)}
                </Space>
              </div>

              <code className="work-case__input">{c.userText}</code>

              <div className="work-case__foot">
                <Text type="secondary" className="agui-demo__hint">{c.endpoint || ''}</Text>
                <Space size={6}>
                  {onAsk ? (
                    <Tooltip title={t('agentUi.work.askTip')}>
                      <Button
                        size="small"
                        icon={<MessageOutlined />}
                        onClick={() => onAsk(c)}
                      >
                        {t('agentUi.work.ask')}
                      </Button>
                    </Tooltip>
                  ) : null}
                  <Button
                    size="small"
                    type={active ? 'default' : 'primary'}
                    icon={active ? <CheckCircleFilled /> : <PlayCircleOutlined />}
                    onClick={() => onPick?.(c)}
                  >
                    {active ? t('agentUi.work.loaded') : t('agentUi.work.load')}
                  </Button>
                </Space>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

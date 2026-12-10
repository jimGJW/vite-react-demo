/**
 * 状态机 · 案例 2：下载任务 —— 带失败重试与暂停恢复的第二台机器
 *
 * 与工单案例共用 machine.js 的 transition / history，只换一张状态表：
 * idle → fetching → paused / error / done，非法事件按钮同样置灰。
 */
import { useReducer } from 'react'
import { Button, Space, Tag, Timeline, Typography } from 'antd'
import {
  createMachine, createHistory, commit, undo, redo, jumpTo,
  current, canUndo, canRedo,
} from '@components/StateMachine/machine.js'

const { Text, Paragraph } = Typography

/** 下载任务状态表 */
const DOWNLOAD = createMachine({
  initial: 'idle',
  states: {
    idle: { label: '空闲', on: { START: 'fetching' } },
    fetching: { label: '下载中', on: { PAUSE: 'paused', FINISH: 'done', FAIL: 'error' } },
    paused: { label: '已暂停', on: { RESUME: 'fetching', CANCEL: 'idle' } },
    error: { label: '失败', on: { RETRY: 'fetching', CANCEL: 'idle' } },
    done: { label: '已完成', on: { RESET: 'idle' } },
  },
})
const EVENTS = ['START', 'PAUSE', 'RESUME', 'FINISH', 'FAIL', 'RETRY', 'RESET', 'CANCEL']
const COLOR = { idle: 'default', fetching: 'blue', paused: 'orange', error: 'red', done: 'green' }

/** 时间旅行 reducer：非法流转原样返回历史栈 */
function reducer(history, action) {
  if (action.type === 'UNDO') return undo(history)
  if (action.type === 'REDO') return redo(history)
  if (action.type === 'JUMP') return jumpTo(history, action.index)
  const result = DOWNLOAD.transition(current(history), action.type)
  if (!result.ok) return history
  return commit(history, result.to)
}

/** 下载任务状态机案例 */
export default function DownloadCase() {
  const [history, dispatch] = useReducer(reducer, undefined, () => createHistory(DOWNLOAD.initial))
  const state = current(history)

  return (
    <div className="smd__stage">
      <Paragraph type="secondary">
        换一张状态表就是另一台机器：下载任务允许暂停恢复、失败重试，但「空闲」状态下不能直接点「完成」。
      </Paragraph>
      <Space wrap style={{ marginBottom: 10 }}>
        <Tag color={COLOR[state]}>当前：{DOWNLOAD.metaOf(state).label}</Tag>
        <Tag>第 {history.cursor + 1} / {history.entries.length} 步</Tag>
        <Button size="small" disabled={!canUndo(history)} onClick={() => dispatch({ type: 'UNDO' })}>撤销</Button>
        <Button size="small" disabled={!canRedo(history)} onClick={() => dispatch({ type: 'REDO' })}>重做</Button>
      </Space>
      <Space wrap>
        {EVENTS.map((ev) => (
          <Button
            key={ev}
            size="small"
            type={DOWNLOAD.can(state, ev) ? 'primary' : 'default'}
            disabled={!DOWNLOAD.can(state, ev)}
            onClick={() => dispatch({ type: ev })}
          >
            {ev}
          </Button>
        ))}
      </Space>
      <div className="smd__zone" style={{ marginTop: 12 }}>
        <Timeline
          items={history.entries.map((s, i) => ({
            color: COLOR[s] || 'gray',
            children: (
              <Text
                style={{ fontSize: '0.78rem', cursor: 'pointer', fontWeight: i === history.cursor ? 700 : 400 }}
                onClick={() => dispatch({ type: 'JUMP', index: i })}
              >
                {i + 1}. {DOWNLOAD.metaOf(s).label}
              </Text>
            ),
          }))}
        />
      </div>
    </div>
  )
}

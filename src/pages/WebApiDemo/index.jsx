/**
 * WebApiDemo · 浏览器原生能力实验室主页
 * ===============================================================
 * 做什么：自检 → 总开关/逐项开关 → 九组能力操作 → 统一日志 → 关闭复位，
 *   形成完整闭环。能力探测表 + 九张卡片按开关状态启用/禁用。
 * 数据来源：探测与 Hook 来自 @components/WebApi（device.js / hooks.js），
 *   状态机与自检纯函数见 components/labModel.js。
 * 依赖/插件：antd（React 19 需 v5-patch-for-react-19 补丁）。
 * 约定：新增文案直给中文，不新增 i18n 键；时间只在事件回调里取。
 */

import { useCallback, useMemo, useReducer, useRef, useState } from 'react'
import { Button, Card, Input, Space, Table, Tag, Typography } from 'antd'
import { ApiOutlined } from '@ant-design/icons'
import { useCopy } from '@components/Utils/index.js'
import {
  useFullscreen, useWakeLock, useGeolocation,
  useNotification, useShare, useNetworkInfo, useVibrate,
} from '@components/WebApi/hooks.js'
import {
  detectCapabilities, networkTier, formatCoords, describePermission,
} from '@components/WebApi/device.js'
import './index.scss'
import { useI18n } from '@i18n/index.js'

const { Title, Paragraph, Text } = Typography

import { makeCapabilityColumns, readEnv } from './components/webApiUtils.jsx'
import LabCard from './components/LabCard.jsx'
import LabConsole from './components/LabConsole.jsx'
import LabLog from './components/LabLog.jsx'
import NativeExtrasCase from './components/NativeExtrasCase.jsx'
import VisibilityCase from './components/VisibilityCase.jsx'
import {
  LAB_ITEMS, createLabState, labReducer, preflight, summarizeLab, itemStatus, STATUS_LABEL,
} from './components/labModel.js'

/** 只在事件回调里调用，避免渲染期读时钟破坏 SSR/hydration 一致性 */
const stamp = () => new Date().toLocaleTimeString('zh-CN', { hour12: false })

/** 自检需要的浏览器上下文，SSR 下安全回落 */
function browserContext() {
  const secureContext = typeof window === 'undefined' || window.isSecureContext !== false
  const permission = typeof Notification === 'undefined' ? 'unsupported' : Notification.permission
  return { secureContext, permission }
}

/**
 * 能力实验室主页：控制台 + 能力探测表 + 九张操作卡 + 日志。
 * @returns {JSX.Element} Web API 演示页
 */
export default function WebApiDemo() {
  const { t } = useI18n()
  const [env, setEnv] = useState(readEnv)
  const capabilities = useMemo(() => detectCapabilities(env), [env])
  const capabilityMap = useMemo(() => {
    const base = Object.fromEntries(capabilities.map((api) => [api.key, api.supported]))
    return { ...base, visibility: true }
  }, [capabilities])
  const [lab, dispatch] = useReducer(labReducer, undefined, () => createLabState(preflight(env, browserContext())))
  const summary = useMemo(() => summarizeLab(lab, capabilityMap), [lab, capabilityMap])
  const capColumns = useMemo(() => makeCapabilityColumns(t), [t])

  const stageRef = useRef(null)
  const [copyTextValue, setCopyTextValue] = useState(t('webApi.copyDemo'))

  const fullscreen = useFullscreen(stageRef)
  const wake = useWakeLock()
  const { request: requestWake, release: releaseWake, active: wakeActive, supported: wakeSupported } = wake
  const record = useCallback((item, level, message) => {
    dispatch({ type: 'record', item, level, message, at: stamp() })
  }, [])
  const recordGeo = useCallback((level, message) => record('geolocation', level, message), [record])
  const geo = useGeolocation(recordGeo)
  const notify = useNotification()
  const share = useShare()
  const net = useNetworkInfo(Boolean(lab.master && lab.items.connection.enabled))
  const vibrate = useVibrate()
  const { copied, copy } = useCopy()

  const on = (id) => Boolean(lab.master && lab.items[id].enabled)
  const selectedItem = LAB_ITEMS.find((item) => item.id === lab.selected) || LAB_ITEMS[0]
  const selectedStatus = itemStatus(lab, selectedItem.id, capabilityMap)

  /** 重新自检：刷新能力表，并把结果写进实验室状态与日志 */
  const runCheck = useCallback(() => {
    const nextEnv = readEnv()
    setEnv(nextEnv)
    dispatch({ type: 'check', report: preflight(nextEnv, browserContext()), at: stamp() })
  }, [])

  /** 总开关：关闭时主动退出全屏、释放常亮锁，所有项复位 */
  const onMaster = useCallback((value) => {
    if (!value && typeof document !== 'undefined' && document.fullscreenElement) {
      document.exitFullscreen?.()
    }
    if (!value) releaseWake()
    dispatch({ type: 'master', value, capabilityMap, at: stamp() })
  }, [capabilityMap, releaseWake])

  /** 逐项开关：关闭持续型能力时同样做资源清理 */
  const onToggle = useCallback((id, value) => {
    if (!value && id === 'fullscreen' && typeof document !== 'undefined' && document.fullscreenElement) {
      document.exitFullscreen?.()
    }
    if (!value && id === 'wakeLock') releaseWake()
    dispatch({ type: 'item', id, value, at: stamp() })
  }, [releaseWake])

  const onFullscreen = () => {
    fullscreen.toggle()
    record('fullscreen', 'info', fullscreen.isFullscreen ? '请求退出全屏' : '请求进入全屏')
  }

  const onWakeRequest = async () => {
    const ok = await requestWake()
    record('wakeLock', ok ? 'success' : 'error', ok ? '常亮锁已获取' : '常亮锁申请失败')
  }

  const onWakeRelease = () => {
    releaseWake()
    record('wakeLock', 'info', '常亮锁已释放')
  }

  const onLocate = () => {
    record('geolocation', 'info', '正在获取当前位置…')
    geo.locate()
  }

  const onNotifyRequest = async () => {
    const result = await notify.request()
    record('notification', result === 'granted' ? 'success' : 'error', `授权结果：${describePermission(result)}`)
  }

  const onNotifySend = () => {
    const sent = notify.notify(t('webApi.notifyTitle2'), { body: t('webApi.notifyBody') })
    record('notification', sent ? 'success' : 'error', sent ? '通知已发送' : '未授权，无法发送')
  }

  const onShare = async () => {
    const done = await share.share({ title: t('webApi.shareTitle2'), text: t('webApi.shareText'), url: window.location.href })
    record('share', done ? 'success' : 'info', done ? '已调起系统分享' : '分享被取消或不可用')
  }

  const onVibrate = () => {
    const done = vibrate.vibrate([80, 40, 80])
    record('vibrate', done ? 'success' : 'error', done ? '震动已触发' : '设备不支持震动')
  }

  const onCopy = async () => {
    const done = await copy(copyTextValue)
    record('clipboard', done ? 'success' : 'error', done ? '内容已复制到剪贴板' : '复制失败或被拒绝')
  }

  const onVisibility = useCallback((level, message) => record('visibility', level, message), [record])

  /** 点击控制台行或卡片标题选中实验，并把它滚进视野 */
  const onSelect = useCallback((id) => {
    dispatch({ type: 'select', id })
    if (typeof document !== 'undefined') {
      document.querySelector(`[data-lab-card="${id}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
  }, [])

  return (
    <div className="wad">
      <header className="wad__header page-hero">
        <Title level={4} className="wad__title">
          <ApiOutlined /> {t('webApi.title')}
        </Title>
        <Paragraph type="secondary" className="wad__lead">
          {t('webApi.lead1')}<code>supported</code>{t('webApi.lead2')}<code>device.js</code>{t('webApi.lead3')}
        </Paragraph>
      </header>

      <LabConsole
        state={lab}
        capabilityMap={capabilityMap}
        summary={summary}
        onMaster={onMaster}
        onToggle={onToggle}
        onCheck={runCheck}
        onSelect={onSelect}
      />

      <div className="wad__body">
        <section className="wad__main">
          <div className="wad__section-head">
            <h3>实验操作区</h3>
            <Paragraph type="secondary">
              左栏按能力分组排布；卡片标题右侧是状态，开启后按钮才生效，结果会写进底部日志。
            </Paragraph>
          </div>

          <div className="wad__grid">
            <div className="wad__group-title">
              <b>核心交互</b><span>全屏 · 常亮 · 定位 · 通知，先看浏览器愿意给什么权限</span>
            </div>

            {/* ===== 全屏 ===== */}
          <LabCard id="fullscreen" title={t('webApi.fsTitle')} state={lab} capabilityMap={capabilityMap} onSelect={onSelect}>
            <div ref={stageRef} className="wad__screen">
              <b>{fullscreen.isFullscreen ? t('webApi.fsEntered') : t('webApi.fsStage')}</b>
              <span>{fullscreen.isFullscreen ? t('webApi.fsExitHint') : t('webApi.fsEnterHint')}</span>
            </div>
            <Space>
              <Button type="primary" disabled={!on('fullscreen') || !fullscreen.supported} onClick={onFullscreen}>
                {fullscreen.isFullscreen ? t('webApi.fsExit') : t('webApi.fsEnter')}
              </Button>
              {!fullscreen.supported && <Tag color="default">{t('webApi.unsupported')}</Tag>}
            </Space>
            <pre className="wad__code">{`const stageRef = useRef(null)
const { isFullscreen, toggle, supported } = useFullscreen(stageRef)`}</pre>
          </LabCard>

          {/* ===== 屏幕常亮 ===== */}
          <LabCard id="wakeLock" title={t('webApi.wakeTitle')} state={lab} capabilityMap={capabilityMap} onSelect={onSelect}>
            <Text type="secondary" className="wad__hint">{t('webApi.wakeHint')}</Text>
            <Space>
              <Button type="primary" disabled={!on('wakeLock') || !wakeSupported || wakeActive} onClick={onWakeRequest}>
                {t('webApi.wakeRequest')}
              </Button>
              <Button disabled={!on('wakeLock') || !wakeActive} onClick={onWakeRelease}>{t('webApi.wakeRelease')}</Button>
              <Tag color={wakeActive ? 'green' : 'default'}>{wakeActive ? t('webApi.wakeActive') : t('webApi.wakeInactive')}</Tag>
            </Space>
            {wake.error && <Text type="danger" style={{ fontSize: '0.78rem' }}>{wake.error}</Text>}
            <pre className="wad__code">{`const sentinel = await navigator.wakeLock.request('screen')
sentinel.addEventListener('release', () => setActive(false))
// 关闭实验时主动 release()，切后台被系统释放也要重新申请`}</pre>
          </LabCard>

          {/* ===== 定位 ===== */}
          <LabCard id="geolocation" title={t('webApi.geoTitle')} state={lab} capabilityMap={capabilityMap} onSelect={onSelect}>
            <Space>
              <Button disabled={!on('geolocation') || !geo.supported} loading={geo.loading} onClick={onLocate}>
                {t('webApi.geoLocate')}
              </Button>
              {!geo.supported && <Tag color="default">{t('webApi.unsupported')}</Tag>}
            </Space>
            <div className="wad__zone"><Text style={{ fontSize: '0.85rem' }}>{formatCoords(geo.coords)}</Text></div>
            {geo.error && <Text type="warning" style={{ fontSize: '0.78rem' }}>{geo.error}</Text>}
            <Text type="secondary" className="wad__hint">{t('webApi.geoHint')}</Text>
            <pre className="wad__code">{`navigator.geolocation.getCurrentPosition(
  (pos) => use(pos.coords),
  (err) => show(err.message),
  { enableHighAccuracy: true, timeout: 8000 },
)`}</pre>
          </LabCard>

          {/* ===== 通知 ===== */}
          <LabCard id="notification" title={t('webApi.notifyTitle')} state={lab} capabilityMap={capabilityMap} onSelect={onSelect}>
            <Space>
              <Button
                disabled={!on('notification') || !notify.supported || notify.permission === 'granted'}
                onClick={onNotifyRequest}
              >
                {t('webApi.notifyRequest')}
              </Button>
              <Button
                type="primary"
                disabled={!on('notification') || notify.permission !== 'granted'}
                onClick={onNotifySend}
              >
                {t('webApi.notifySend')}
              </Button>
              <Tag color={notify.permission === 'granted' ? 'green' : 'default'}>
                {describePermission(notify.permission)}
              </Tag>
            </Space>
            <Text type="secondary" className="wad__hint">{t('webApi.notifyHint')}</Text>
            <pre className="wad__code">{`if (Notification.permission === 'granted') {
  new Notification(title, { body })
} else {
  await Notification.requestPermission()
}`}</pre>
          </LabCard>

            <div className="wad__group-title">
              <b>输入与反馈</b><span>系统分享 · 震动 · 剪贴板 · 语音合成，覆盖常见的输入出口</span>
            </div>

          {/* ===== 分享 ===== */}
          <LabCard id="share" title="⑤ 系统分享：把当前页交给系统面板" state={lab} capabilityMap={capabilityMap} onSelect={onSelect}>
            <Space>
              <Button disabled={!on('share') || !share.supported} onClick={onShare}>{t('webApi.shareInvoke')}</Button>
              <Tag color={share.supported ? 'green' : 'default'}>{share.supported ? '可调用' : t('webApi.unsupported')}</Tag>
            </Space>
            <Text type="secondary" className="wad__hint">桌面端大多不可用，移动端效果最好；用户主动取消不算错误。</Text>
            <pre className="wad__code">{`const done = await navigator.share({ title, text, url: location.href })
// done=false 可能是取消，不要当异常上报`}</pre>
          </LabCard>

          {/* ===== 震动 ===== */}
          <LabCard id="vibrate" title="⑥ 设备震动：模式化反馈" state={lab} capabilityMap={capabilityMap} onSelect={onSelect}>
            <Space>
              <Button disabled={!on('vibrate') || !vibrate.supported} onClick={onVibrate}>{t('webApi.vibrateOnce')}</Button>
              <Tag color={vibrate.supported ? 'green' : 'default'}>{vibrate.supported ? '可调用' : t('webApi.unsupported')}</Tag>
            </Space>
            <Text type="secondary" className="wad__hint">数组按「震 80ms / 停 40ms / 震 80ms」交替，桌面端通常返回 false。</Text>
            <pre className="wad__code">{`const ok = navigator.vibrate([80, 40, 80])
// 返回 false 说明设备不支持，静默降级即可`}</pre>
          </LabCard>

          {/* ===== 剪贴板 ===== */}
          <LabCard id="clipboard" title="⑦ 异步剪贴板：写入并确认结果" state={lab} capabilityMap={capabilityMap} onSelect={onSelect}>
            <Space.Compact style={{ width: '100%' }}>
              <Input value={copyTextValue} onChange={(e) => setCopyTextValue(e.target.value)} />
              <Button type="primary" disabled={!on('clipboard')} onClick={onCopy}>
                {copied ? t('webApi.copied') : t('webApi.copy')}
              </Button>
            </Space.Compact>
            <Text type="secondary" className="wad__hint">需要安全上下文与用户手势；写入失败会记进日志，不假装成功。</Text>
            <pre className="wad__code">{`const ok = await navigator.clipboard.writeText(text)
// 非 HTTPS / 无用户手势时返回 false 或抛错`}</pre>
          </LabCard>

            <NativeExtrasCase
              ids={['speech']}
              state={lab}
              capabilityMap={capabilityMap}
              onSelect={onSelect}
              record={record}
            />

            <div className="wad__group-title">
              <b>环境与感知</b><span>网络档位 · 页面可见性 · 在线状态 · 媒体查询，决定降级策略</span>
            </div>

          {/* ===== 网络信息 ===== */}
          <LabCard id="connection" title={t('webApi.netTitle')} state={lab} capabilityMap={capabilityMap} onSelect={onSelect}>
            {net ? (
              <dl className="wad__kv">
                <div className="wad__row"><dt>{t('webApi.netTier')}</dt><dd>{net.effectiveType || t('webApi.netUnknown')}（{networkTier(net.effectiveType)}）</dd></div>
                <div className="wad__row"><dt>{t('webApi.netDownlink')}</dt><dd>{net.downlink} Mb/s</dd></div>
                <div className="wad__row"><dt>{t('webApi.netRtt')}</dt><dd>{net.rtt} ms</dd></div>
                <div className="wad__row"><dt>{t('webApi.netSaveData')}</dt><dd>{net.saveData ? t('webApi.netOn') : t('webApi.netOff')}</dd></div>
              </dl>
            ) : (
              <Text type="secondary" className="wad__hint">{t('webApi.netUnsupportedHint')}</Text>
            )}
            <Text type="secondary" className="wad__hint">{t('webApi.netScenario')}</Text>
            <pre className="wad__code">{`const net = useNetworkInfo(enabled)
if (net && net.saveData) loadLiteAssets()`}</pre>
          </LabCard>

          {/* ===== 页面可见性 + 设备资源 ===== */}
          <LabCard id="visibility" title="⑨ 页面可见性与设备资源" state={lab} capabilityMap={capabilityMap} onSelect={onSelect}>
            <VisibilityCase enabled={on('visibility')} onEvent={onVisibility} />
          </LabCard>

          <NativeExtrasCase
            ids={['online', 'mediaQuery']}
            state={lab}
            capabilityMap={capabilityMap}
            onSelect={onSelect}
            record={record}
          />

            <div className="wad__group-title">
              <b>通信与存储</b><span>跨标签页广播与本地存储，解决同源状态共享</span>
            </div>

          <NativeExtrasCase
            ids={['broadcast', 'storage']}
            state={lab}
            capabilityMap={capabilityMap}
            onSelect={onSelect}
            record={record}
          />
          </div>
        </section>

        <aside className="wad__side">
          <Card size="small" className="wad__side-card" title={t('webApi.capTitle')}>
            <div className="wad__stage">
              <Text type="secondary" className="wad__hint">
                这张表只回答「当前浏览器支持什么」；具体怎么开启、怎么记日志，看左栏卡片。
              </Text>
              <Table
                size="small"
                rowKey="key"
                pagination={false}
                scroll={{ x: 340 }}
                columns={capColumns}
                dataSource={capabilities}
              />
              <Text type="secondary" className="wad__hint">{t('webApi.capHint')}</Text>
            </div>
          </Card>

          <Card size="small" className="wad__side-card" title="当前选中">
            <div className="wad__stage">
              <Space wrap>
                <Tag color="blue">{selectedItem.name}</Tag>
                <Tag>{STATUS_LABEL[selectedStatus] || selectedStatus}</Tag>
                <Tag>{selectedItem.mode === 'continuous' ? '持续能力' : '一次性操作'}</Tag>
              </Space>
              <Text type="secondary">{lab.items[selectedItem.id].detail || '等待开启'}</Text>
              <Button size="small" onClick={() => onSelect(lab.selected)}>定位到卡片</Button>
              <pre className="wad__code">{`选中：${selectedItem.name}
状态：${STATUS_LABEL[selectedStatus] || selectedStatus}
自检：${lab.check.report.find((row) => row.id === selectedItem.id)?.message || '—'}`}</pre>
            </div>
          </Card>
        </aside>
      </div>

      <LabLog events={lab.events} onClear={() => dispatch({ type: 'clear' })} />
    </div>
  )
}

/**
 * CompareLayout · React/Vue 双栏对比页容器（utils 级可复用布局）
 * ===============================================================
 * 做什么：左栏 live 的 React+antd 演示，右栏 Vue 子应用体验入口 +
 * 对比表/代码片段；点击入口卡跳 /micro-vue 并定位到对应子页。
 * 关键约定：vueAppPath 是 vue-app 内部路由；已加载时直接 microApp.update，
 * 未加载则 requestSubApp 记录定位意图后跳转宿主页自动加载。
 * 依赖/插件：react-router-dom（useNavigate/useLocation）、antd（React 19 需
 * v5-patch-for-react-19 补丁）、SubAppContext（qiankun 子应用注册表）。
 */

import { Button, Divider, Typography, Tag, Row, Col } from 'antd'
import { useLocation, useNavigate } from 'react-router-dom'
import { useSubApps } from '../contexts/SubAppContext.jsx'
import { useI18n } from '../i18n/index.js'
import './CompareLayout.scss'

const { Title, Paragraph, Text } = Typography

/**
 * 双栏对比页容器
 * - 左栏：React + Ant Design 组件演示（live）
 * - 右栏：Vue 3 + Element Plus 演示 —— Vue 实现已迁移到 qiankun 子应用
 *   （micro-apps/vue-app，独立工程、官方 Vue3 + vue-router + Element Plus），
 *   此处展示「去子应用体验」入口卡；底部保留原理对比表与代码片段
 *
 * @param {object} props
 * @param {string} props.title 案例名（如「父子组件传值」）
 * @param {string} props.subtitle 一句话描述
 * @param {React.ReactNode} props.reactDemo 左栏 React 组件
 * @param {string} props.vueAppPath Vue 子应用内对应页面的路由（如 /pattern/state），
 *   点击入口卡 → 跳转 /micro-vue（vue-app 独立宿主页）→ 自动加载 vue-app → microApp.update 定位到该页
 * @param {Array<{antd:string, vue:string}>} [props.diffRows] 对比点说明
 * @param {{antdCode?: string, vueCode?: string}} [props.code] 示例代码
 * @param {Array<{label: string, color?: string}>} [props.tags] 页头标签组
 * @returns {JSX.Element} 双栏对比页
 */
export default function CompareLayout({
  title,
  subtitle,
  tags,
  reactDemo,
  vueAppPath,
  diffRows,
  code,
}) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { subApps, requestSubApp } = useSubApps()
  const { t } = useI18n()
  const loaded = Boolean(subApps.vue?.microApp)

  /**
   * 打开 Vue 子应用对应页面：已加载且正在宿主页时直接 update 定位，
   * 否则记录定位意图后跳到 /micro-vue，由宿主页加载子应用并定位。
   */
  const openInVueApp = () => {
    if (loaded && pathname === '/micro-vue') {
      try { subApps.vue.microApp.update({ path: vueAppPath }) } catch { /* 子应用可能正在卸载 */ }
    } else {
      /* 记录定位意图并跳到 vue-app 独立宿主页，进入后自动加载并定位 */
      requestSubApp('vue', vueAppPath)
      navigate('/micro-vue')
    }
  }

  return (
    <div className="compare-layout-page">
      {/* 页头 */}
      <div className="compare-header">
        <div>
          <Title level={2} className="compare-header__title">{title}</Title>
          <Paragraph type="secondary" className="compare-header__sub">{subtitle}</Paragraph>
          {tags && (
            <div className="compare-header__tags">
              {tags.map((tag, i) => <Tag key={i} color={tag.color || 'blue'}>{tag.label}</Tag>)}
            </div>
          )}
        </div>
      </div>

      {/* 双栏演示区 */}
      <Row gutter={[16, 16]} className="compare-row">
        <Col xs={24} lg={12}>
          <div className="compare-column">
            <div className="compare-column__header antd">
              <span className="badge antd">A</span>
              <span className="col-title">{t('compare.layout.reactColumn')}</span>
            </div>
            <div className="compare-column__body">{reactDemo}</div>
          </div>
        </Col>
        <Col xs={24} lg={12}>
          <div className="compare-column">
            <div className="compare-column__header vue">
              <span className="badge vue">V</span>
              <span className="col-title">{t('compare.layout.vueColumn')}</span>
            </div>
            <div className="compare-column__body">
              {/* Vue 实现已迁入 qiankun 子应用：此处提供运行入口，替代原先的挂载桥内嵌 */}
              <div className="vue-subapp-card">
                <div className="vue-subapp-card__head">
                  <span className="vue-subapp-card__logo">V</span>
                  <div>
                    <div className="vue-subapp-card__title">{t('compare.layout.subappTitle')}</div>
                    <div className="vue-subapp-card__desc">
                      {t('compare.layout.subappDesc')}
                    </div>
                  </div>
                </div>
                <Button type="primary" onClick={openInVueApp}>
                  {loaded ? t('compare.layout.openLoaded') : t('compare.layout.openLoad')}
                </Button>
                <Paragraph type="secondary" className="vue-subapp-card__hint">
                  {t('compare.layout.targetPre')}<Text code>{vueAppPath}</Text>
                  {t('compare.layout.targetPost')}
                </Paragraph>
              </div>
            </div>
          </div>
        </Col>
      </Row>

      {/* 对比说明 */}
      {diffRows && diffRows.length > 0 && (
        <>
          <Divider orientation="left">{t('compare.layout.diffTitle')}</Divider>
          <div className="compare-diff-table">
            <div className="diff-row diff-row--head">
              <div className="diff-cell">{t('compare.layout.diffPoint')}</div>
              <div className="diff-cell antd">{t('compare.layout.diffAntd')}</div>
              <div className="diff-cell vue">{t('compare.layout.diffVue')}</div>
            </div>
            {diffRows.map((r, i) => (
              <div key={i} className="diff-row">
                <div className="diff-cell diff-cell--title">{r.title}</div>
                <div className="diff-cell antd"><Text code>{r.antd}</Text></div>
                <div className="diff-cell vue"><Text code>{r.vue}</Text></div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* 代码对比 */}
      {code && (
        <>
          <Divider orientation="left">{t('compare.layout.codeTitle')}</Divider>
          <Row gutter={[16, 16]}>
            {code.antdCode && (
              <Col xs={24} lg={12}>
                <div className="code-block-title">{t('compare.layout.codeAntd')}</div>
                <pre className="code-block"><code>{code.antdCode}</code></pre>
              </Col>
            )}
            {code.vueCode && (
              <Col xs={24} lg={12}>
                <div className="code-block-title vue">{t('compare.layout.codeVue')}</div>
                <pre className="code-block vue"><code>{code.vueCode}</code></pre>
              </Col>
            )}
          </Row>
        </>
      )}
    </div>
  )
}

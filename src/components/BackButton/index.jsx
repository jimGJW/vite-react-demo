/**
 * BackButton · 页面级返回按钮（返回上一页或兜底回首页）
 * ===============================================================
 * 谁在用它：需要「返回」能力的页面/守卫重登后的落地页。
 * 改坏影响：用户点击返回时可能退出站点（无站内历史时未兜底）。
 * 关键约定：react-router 的 location.key === 'default' 表示无站内历史，此时回首页。
 * 依赖/插件：antd（Button，React 19 需 v5-patch-for-react-19 补丁）、
 *   @ant-design/icons（ArrowLeftOutlined）、react-router-dom、@i18n。
 */
import { Button } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import { useLocation, useNavigate } from 'react-router-dom'
import { useI18n } from '@i18n/index.js'

/**
 * 页面级返回。直接粘链进来或被守卫重登后的首个路由没有站内历史，
 * 此时 navigate(-1) 会退到站外，故回首页兜底。
 */
/**
 * 渲染返回按钮：有站内历史时 navigate(-1)，否则回首页兜底。
 * @param {object} props
 * @param {string} [props.homeTo='/'] 无站内历史时的兜底首页路由
 * @param {'large'|'middle'|'small'} [props.size='large'] antd Button 尺寸
 * @returns {JSX.Element}
 */
export default function BackButton({ homeTo = '/', size = 'large' }) {
  const navigate = useNavigate()
  const { key } = useLocation()
  const { t } = useI18n()
  const hasHistory = key !== 'default'

  return (
    <Button
      size={size}
      icon={<ArrowLeftOutlined />}
      onClick={() => navigate(hasHistory ? -1 : homeTo)}
    >
      {t(hasHistory ? 'shell.back' : 'shell.backHome')}
    </Button>
  )
}

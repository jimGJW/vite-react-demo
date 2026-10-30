/**
 * ReactHooksDemo CodeBlock · 教学用代码块组件
 * ===============================================================
 * 做什么：标题栏（标题/语言标签/折叠/复制）+ 等宽代码展示区。
 * 关键约定：刻意不引语法高亮依赖，保持零额外体积。
 * 依赖/插件：antd（Button/Tooltip/message；React 19 需 v5-patch-for-react-19 补丁）、
 * @ant-design/icons。
 */

import { useState } from 'react'
import { Button, Tooltip, message } from 'antd'
import { CodeOutlined, CopyOutlined, DownOutlined, RightOutlined } from '@ant-design/icons'
import { useI18n } from '@i18n/index.js'

/**
 * 教学用代码块：默认展开、带语言标签与一键复制。
 * 这里刻意不引入语法高亮依赖 —— 保持零额外体积，纯等宽字体展示即可。
 *
 * @param {object} props
 * @param {string} [props.title] - 代码块标题（缺省用 i18n 默认标题）
 * @param {string} [props.lang='jsx'] - 语言标签文案
 * @param {string} props.code - 代码文本
 * @param {boolean} [props.collapsible=false] - 是否显示折叠按钮
 * @param {boolean} [props.defaultOpen=true] - 初始是否展开
 * @returns {JSX.Element}
 */
export default function CodeBlock({
  title,
  lang = 'jsx',
  code,
  collapsible = false,
  defaultOpen = true,
}) {
  const { t } = useI18n()
  const [open, setOpen] = useState(defaultOpen)

  // 复制代码到剪贴板：成功/失败/不支持分别给出不同提示
  const copy = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(code).then(
        () => message.success(t('hooks.code.copied')),
        () => message.warning(t('hooks.code.copyFailed')),
      )
      return
    }
    message.warning(t('hooks.code.clipboardUnsupported'))
  }

  return (
    <div className="rh-code">
      <div className="rh-code__bar">
        <span className="rh-code__title">
          <CodeOutlined /> {title ?? t('hooks.code.defaultTitle')}
        </span>
        <span className="rh-code__actions">
          <span className="rh-code__lang">{lang}</span>
          {collapsible && (
            <Button
              size="small"
              type="text"
              onClick={() => setOpen((v) => !v)}
              icon={open ? <DownOutlined /> : <RightOutlined />}
            >
              {open ? t('hooks.code.collapse') : t('hooks.code.expand')}
            </Button>
          )}
          <Tooltip title={t('hooks.code.copyTooltip')}>
            <Button size="small" type="text" icon={<CopyOutlined />} onClick={copy} />
          </Tooltip>
        </span>
      </div>
      {open && (
        <pre className="rh-code__pre">
          <code>{code}</code>
        </pre>
      )}
    </div>
  )
}

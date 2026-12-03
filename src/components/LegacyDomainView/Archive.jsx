/**
 * components/LegacyDomainView/Archive.jsx · 存量业务域的「代码档案」视图
 * ===============================================================
 * 第 4 轮新增。解决一个真问题：
 *
 *   全库 1880 个功能模块里，只有 257 个能抽到「表格列」，
 *   1535 个抽不到——它们是小组件、目录、文档、脚本、工具函数。
 *   之前这些域渲染出来就是一句「该业务域未抽取到结构化信息」，
 *   等于整片空白，用户看到的「整理」名不副实。
 *
 * 但这些模块并非没有信息：
 *   - 它导出了什么符号
 *   - 它依赖哪些库
 *   - 它用了哪些 UI 组件
 *   - 它接收哪些 props、持有哪些状态
 *   - 它调了哪些接口
 *   - 它这个目录里到底有哪些文件
 *
 * 这些事实是从**真实源码**里抽出来的（见 src/lib/legacy/spec.js 的 extractProfile），
 * 不是凑出来的文案。本文件负责把它们摊开给人看。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：本页文案一律中文直给。
 */

import { Alert, Card, Descriptions, Space, Tag, Typography } from 'antd'

const { Text } = Typography

/**
 * 域内模块概览：没有列也没有字段时，至少让用户看清「这个域由什么构成」。
 * @param {object} props.domain 业务域
 * @returns {JSX.Element|null}
 */
export function DomainComposition({ domain }) {
  const modules = domain?.modules || []
  if (!modules.length) return null

  const summary = modules.map((m) => m.label || m.name).join('、')
  /* 域内模块全部没有源码时，要说清是「源项目本身就是空的」，
     而不是让人以为漏整理了。 */
  const allEmpty = modules.every((m) => Boolean(m.empty))
  const missing = modules.filter((m) => m.empty === 'missing').length
  const noSource = modules.filter((m) => m.empty === 'no-source').length
  const emptyFile = modules.filter((m) => m.empty === 'empty-file').length

  return (
    <Card size="small" className="ldv-profile" title="域构成">
      <Descriptions
        size="small"
        column={{ xs: 1, sm: 2, lg: 3 }}
        items={[
          { key: 'n', label: '模块数', children: modules.length },
          {
            key: 't',
            label: '模块类型',
            children: (
              <Space size={4} wrap>
                {[...new Set(modules.map((m) => m.type).filter(Boolean))].map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </Space>
            ),
          },
          {
            key: 'c',
            label: '代码规模',
            children: `${modules.reduce((s, m) => s + (m.lines || 0), 0)} 行`,
          },
        ]}
      />
      {allEmpty && (
        <Alert
          type="info"
          showIcon
          style={{ marginTop: 10 }}
          message="该域的模块在原项目里没有可采集的源码"
          description={
            <span style={{ fontSize: 12 }}>
              {missing > 0 && `${missing} 个按模块名未定位到对应文件`}
              {missing > 0 && (noSource > 0 || emptyFile > 0) && '，'}
              {noSource > 0 && `${noSource} 个目录内只有说明 / 配置类文件`}
              {noSource > 0 && emptyFile > 0 && '，'}
              {emptyFile > 0 && `${emptyFile} 个源文件是 0 字节空文件`}
              {'。这是源项目的客观状态，不是整理遗漏。'}
            </span>
          }
        />
      )}
      <Text type="secondary" style={{ fontSize: 12 }} className="ldv-profile__summary">
        {summary}
      </Text>
    </Card>
  )
}


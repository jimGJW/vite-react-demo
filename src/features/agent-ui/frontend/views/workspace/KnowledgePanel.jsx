/**
 * KnowledgePanel.jsx · 企业知识库场景（纯视图）
 * ===============================================================
 * 文档、分类、标签、正文全部来自 GET /api/kb/documents 与 /api/kb/search。
 * 点「据此提问」把后端下发的关键词拼成问句交给页面层发送，
 * 组件自己不拼业务答案、不发请求、不存状态。
 */
import { Button, Empty, Input, Space, Spin, Tag, Typography } from 'antd'
import { FileSearchOutlined, ReloadOutlined, SearchOutlined, SendOutlined } from '@ant-design/icons'
import { buildKbQuestion } from './workspaceData.js'

const { Text, Paragraph } = Typography

export default function KnowledgePanel({
  documents = [],
  groups = [],
  keyword = '',
  onKeywordChange,
  onSearch,
  results = null,
  searching = false,
  loading = false,
  error = '',
  onReload,
  onAsk,
}) {
  const list = results ? results.documents || [] : null
  const shown = Array.isArray(list) ? list : documents
  const empty = !loading && !searching && !shown.length

  return (
    <div className="workspace-panel">
      <div className="workspace-panel__toolbar">
        <Input
          allowClear
          value={keyword}
          placeholder="搜制度、规范、协议，如年假 / 报销 / AG-UI"
          prefix={<SearchOutlined />}
          onChange={(event) => onKeywordChange?.(event.target.value)}
          onPressEnter={() => onSearch?.()}
          className="workspace-panel__search"
        />
        <Button type="primary" icon={<SearchOutlined />} onClick={() => onSearch?.()} loading={searching}>
          检索
        </Button>
        {onReload ? (
          <TooltipReload onClick={onReload} />
        ) : null}
      </div>

      {error ? (
        <div className="workspace-panel__error">知识库加载失败：{error}</div>
      ) : null}

      {loading || searching ? (
        <div className="workspace-panel__loading"><Spin tip="读取知识库…" /></div>
      ) : null}

      {results && !searching ? (
        <div className="workspace-panel__meta">
          <Text type="secondary">
            {`命中 ${results.total ?? (results.documents || []).length} 篇`}
            {Array.isArray(results.terms) && results.terms.length ? ` · 关键词：${results.terms.join('、')}` : ''}
          </Text>
          <Button type="link" size="small" onClick={() => onKeywordChange?.('', true)}>清空检索</Button>
        </div>
      ) : null}

      {empty ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="没有匹配的文档" />
      ) : (
        <div className="workspace-kb">
          {(results ? [{ category: '检索结果', items: shown, count: shown.length }] : groups).map((group) => (
            <section key={group.category} className="workspace-kb__group">
              <div className="workspace-kb__group-head">
                <Text strong>{group.category}</Text>
                <Text type="secondary">{`${group.count} 篇`}</Text>
              </div>
              <div className="workspace-kb__grid">
                {group.items.map((doc) => (
                  <article key={doc.id} className="workspace-kb__card">
                    <div className="workspace-kb__card-head">
                      <FileSearchOutlined />
                      <Text strong>{doc.title}</Text>
                    </div>
                    <Space size={4} wrap className="workspace-kb__tags">
                      {(doc.tags || []).slice(0, 4).map((tag) => <Tag key={tag}>{tag}</Tag>)}
                    </Space>
                    <Paragraph ellipsis={{ rows: 3 }} className="workspace-kb__body">
                      {doc.content}
                    </Paragraph>
                    <div className="workspace-kb__foot">
                      <Text type="secondary" className="workspace-kb__date">{doc.updatedAt || '后端未提供日期'}</Text>
                      <Button
                        type="link"
                        size="small"
                        icon={<SendOutlined />}
                        onClick={() => onAsk?.(buildKbQuestion(doc))}
                      >
                        据此提问
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

/** 重载按钮单独抽出来，避免主组件里堆太多内联结构 */
function TooltipReload({ onClick }) {
  return (
    <Button icon={<ReloadOutlined />} onClick={onClick} aria-label="重新加载知识库">
      重载
    </Button>
  )
}

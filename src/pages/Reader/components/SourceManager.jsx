/**
 * 书源管理：启用/停用、新增、编辑、删除、连通性测试。
 * 编辑提供两层：常用字段表单（改域名/搜索地址够用）+ JSON 全文（改选择器）。
 * 规则结构见 data/sources.js；保存后由父级持久化并广播更新。
 */
import { useState } from 'react'
import { Button, Modal, Input, Switch, Tabs, Tag, Space, Popconfirm, message, Alert } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, ApiOutlined, CheckCircleFilled } from '@ant-design/icons'
import { probeSource } from '../data/api.js'
import { blankSource, markDeleted } from '../data/sources.js'

export default function SourceManager({ sources, onChange }) {
  const [editing, setEditing] = useState(null) // 正在编辑的规则副本
  const [testing, setTesting] = useState('') // 正在测试的 source id
  const [testResult, setTestResult] = useState({}) // id -> { ok, message }

  const update = (next) => onChange(next)

  const toggle = (id) => {
    update(sources.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)))
  }

  const openNew = () => setEditing(blankSource())
  const openEdit = (s) => setEditing(JSON.parse(JSON.stringify(s)))

  const save = () => {
    try {
      if (!editing.name || !editing.host) throw new Error('名称与站点域名不能为空')
      const exists = sources.some((s) => s.id === editing.id)
      const next = exists
        ? sources.map((s) => (s.id === editing.id ? editing : s))
        : [...sources, editing]
      update(next)
      setEditing(null)
      message.success('书源已保存')
    } catch (e) {
      message.error(`保存失败：${e && e.message ? e.message : e}`)
    }
  }

  const remove = (id) => {
    markDeleted(id) // 写墓碑：内置源删掉后不再被补齐
    update(sources.filter((s) => s.id !== id))
    message.success('书源已删除')
  }

  const test = async (s) => {
    setTesting(s.id)
    setTestResult((r) => ({ ...r, [s.id]: undefined }))
    try {
      const res = await probeSource(s)
      setTestResult((r) => ({ ...r, [s.id]: { ok: true, message: res.message } }))
      message.success(res.message)
    } catch (e) {
      const msg = e && e.message ? e.message : String(e)
      setTestResult((r) => ({ ...r, [s.id]: { ok: false, message: msg } }))
      message.error(`连通失败：${msg}`)
    } finally {
      setTesting('')
    }
  }

  const patchEdit = (part) => setEditing((e) => ({ ...e, ...part }))

  return (
    <div className="rd-sources">
      <Alert
        type="info"
        showIcon
        message="远端书源说明"
        description="书源规则在服务端执行以绕过浏览器 CORS。站点结构/反爬经常变化，抓不到时编辑选择器即可；起点等有 JS 反爬的站点可能无法直抓，请支持正版、勿用于绕过付费墙。"
        className="rd-sources__notice"
      />

      <div className="rd-sources__toolbar">
        <span>共 {sources.length} 个书源，启用 {sources.filter((s) => s.enabled).length} 个</span>
        <Button type="primary" size="small" icon={<PlusOutlined />} onClick={openNew}>新增书源</Button>
      </div>

      <div className="rd-sources__list">
        {sources.map((s) => {
          const tr = testResult[s.id]
          return (
            <div className={`rd-source${s.enabled ? '' : ' is-off'}`} key={s.id}>
              <div className="rd-source__main">
                <div className="rd-source__line">
                  <b>{s.name}</b>
                  <Tag color={s.enabled ? 'green' : 'default'}>{s.enabled ? '已启用' : '已停用'}</Tag>
                  {tr ? (
                    <Tag color={tr.ok ? 'success' : 'error'} icon={tr.ok ? <CheckCircleFilled /> : null}>
                      {tr.ok ? '连通' : '失败'}
                    </Tag>
                  ) : null}
                </div>
                <div className="rd-source__host">{s.host}</div>
                {s.note ? <div className="rd-source__note">{s.note}</div> : null}
                {tr ? <div className={`rd-source__result ${tr.ok ? 'ok' : 'bad'}`}>{tr.message}</div> : null}
              </div>
              <Space size={4} className="rd-source__actions">
                <Switch size="small" checked={s.enabled} onChange={() => toggle(s.id)} aria-label="启用书源" />
                <Button type="text" size="small" icon={<ApiOutlined />} loading={testing === s.id} onClick={() => test(s)} title="测试连通性" />
                <Button type="text" size="small" icon={<EditOutlined />} onClick={() => openEdit(s)} title="编辑" />
                <Popconfirm title="删除这个书源？" onConfirm={() => remove(s.id)}>
                  <Button type="text" size="small" danger icon={<DeleteOutlined />} title="删除" />
                </Popconfirm>
              </Space>
            </div>
          )
        })}
      </div>

      <Modal
        title={sources.some((s) => s.id === editing?.id) ? '编辑书源' : '新增书源'}
        open={!!editing}
        onOk={save}
        onCancel={() => setEditing(null)}
        okText="保存"
        cancelText="取消"
        width={720}
        destroyOnHidden
      >
        {editing ? (
          <Tabs
            items={[
              {
                key: 'basic',
                label: '常用',
                children: (
                  <div className="rd-sourceForm">
                    <label>名称</label>
                    <Input value={editing.name} onChange={(e) => patchEdit({ name: e.target.value })} placeholder="书源名称" />
                    <label>站点域名 host</label>
                    <Input value={editing.host} onChange={(e) => patchEdit({ host: e.target.value })} placeholder="https://www.example.com" />
                    <label>编码</label>
                    <Input value={editing.charset} onChange={(e) => patchEdit({ charset: e.target.value })} placeholder="utf-8 / gbk" />
                    <label>搜索地址（{ '{key}' } 为关键词占位符）</label>
                    <Input value={editing.search?.url || ''} onChange={(e) => patchEdit({ search: { ...editing.search, url: e.target.value } })} placeholder="/search?keyword={key}" />
                    <label>备注</label>
                    <Input.TextArea rows={2} value={editing.note || ''} onChange={(e) => patchEdit({ note: e.target.value })} placeholder="这个源的特点/失效说明" />
                  </div>
                ),
              },
              {
                key: 'json',
                label: '高级（JSON 规则）',
                children: (
                  <div className="rd-sourceForm">
                    <Alert type="warning" showIcon message="修改后请确保 JSON 合法；选择器支持 .class / #id / tag / 后代 / 逗号 / @attr。" className="rd-sourceForm__tip" />
                    <Input.TextArea
                      rows={16}
                      value={JSON.stringify(editing, null, 2)}
                      onChange={(e) => {
                        try { setEditing(JSON.parse(e.target.value)) } catch { /* 输入中允许临时非法，保存时校验 */ }
                      }}
                      className="rd-sourceForm__json"
                    />
                  </div>
                ),
              },
            ]}
          />
        ) : null}
      </Modal>
    </div>
  )
}

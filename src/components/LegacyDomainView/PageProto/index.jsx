/**
 * components/LegacyDomainView/PageProto/index.jsx · 页面原型渲染器
 * ===============================================================
 * 用户诉求：
 *   「具体项目的话，需要实现具体功能，比如 e-commerce-wap 可能是个电商项目，
 *     你要仿造她的实现首页、详情以及其他各个页面，不要只放代码」
 *
 * 这一层就是那句话的落点：
 *   域带 page.kind → 派发到对应的**页面原型** →
 *   原型用域里的**真实语义内容**（源项目自己的文案 / 状态 / 动作）绘制，
 *   而且**真的能交互**（筛选、加入购物车、提交、翻页、切换页签）。
 *
 * 关键约束：
 *   - 每个原型都必须是**真页面**，不是静态截图式的展示；
 *   - 页面上的文字只来自源项目（"定制爱车 / 数字展厅 / 朗行 75900元起"），
 *     抽不到就留白，不再用中性占位补足（12/01 去重）；
 *   - 交互是假的就没意义——筛选必须收敛、加购必须进购物车、
 *     表单必须校验、页签必须切换内容。
 *
 * ⚠ 数据全部脱敏（交互里出现的姓名 / 手机号仅为演示占位，不含真实标识）。
 * ⚠ 不做 i18n（用户 11/17 约定）：本页文案一律中文直给。
 */

import { useMemo, useState } from 'react'
import {
  Alert,
  Badge,
  Button,
  Card,
  Col,
  Descriptions,
  Divider,
  Drawer,
  Empty,
  Form,
  Input,
  InputNumber,
  List,
  Modal,
  Pagination,
  Progress,
  Radio,
  Result,
  Row,
  Select,
  Space,
  Statistic,
  Steps,
  Switch,
  Table,
  Tabs,
  Tag,
  Timeline,
  Typography,
  message,
} from 'antd'
import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
  CheckOutlined,
  DeleteOutlined,
  HeartOutlined,
  HomeOutlined,
  ReloadOutlined,
  SearchOutlined,
  ShoppingCartOutlined,
} from '@ant-design/icons'

import {
  deriveActions,
  deriveAttributes,
  deriveDocBlocks,
  deriveFormFields,
  deriveItems,
  deriveOptions,
  deriveMetrics,
  deriveSections,
  deriveTabs,
  pageTitle,
  parsePrice,
  KIND_TAG,
} from './data.js'
import DomainFacts from '../DomainFacts.jsx'
import './proto.scss'

const { Text, Paragraph, Title } = Typography

/* ------------------------------------------------------------------ *
 * 公共零件
 * ------------------------------------------------------------------ */

/**
 * 页面外壳：统一的页头 + 内容区。
 *
 * 页头要说清三件事：这个页面是什么、源项目的访问路径是什么、
 * 界面上哪些文字来自源项目（哪些是补的占位）——不能让用户分不清真假。
 *
 * @param {object} props props
 */
function ProtoShell({ domain, children, extra }) {
  const content = domain.page?.content
  const realLabels = (content?.labels || []).length
  return (
    <div className="lp-shell">
      <div className="lp-head">
        <div className="lp-head-main">
          <Title level={4} style={{ margin: 0 }}>
            {pageTitle(domain)}
          </Title>
          <Space size={[6, 6]} wrap style={{ marginTop: 6 }}>
            {domain.page?.path && <Tag color="blue">路由 {domain.page.path}</Tag>}
            <Tag>{domain.page?.kind ? KIND_TAG[domain.page.kind] || '页面' : '页面'}</Tag>
            {domain.page?.from === 'route' && <Tag color="cyan">路由表解析</Tag>}
            {domain.page?.from === 'dir' && <Tag color="gold">目录推导</Tag>}
            {realLabels > 0 && (
              <Tag color="green">源项目文案 {realLabels} 条</Tag>
            )}
            {content?.stateKeys?.length > 0 && (
              <Tag color="purple">状态字段 {content.stateKeys.length} 个</Tag>
            )}
          </Space>
        </div>
        {extra ? <div className="lp-head-extra">{extra}</div> : null}
      </div>
      {children}
    </div>
  )
}

/**
 * 商品 / 条目卡片：列表页与首页共用的展示单元。
 *
 * @param {object} props props
 */
function ItemCard({ item, onOpen, onAdd, compact }) {
  return (
    <div className={`lp-card${compact ? ' lp-card--compact' : ''}`}>
      <div className="lp-card-thumb">
        <div className="lp-thumb-ph">{item.title.slice(0, 2)}</div>
        {item.real && <span className="lp-badge-real">源项目</span>}
      </div>
      <div className="lp-card-body">
        <div className="lp-card-title" title={item.title}>
          {item.title}
        </div>
        <div className="lp-card-price">{item.price}</div>
        <div className="lp-card-meta">
          <Tag color={item.status.tone} style={{ marginInlineEnd: 4 }}>
            {item.status.v}
          </Tag>
          <Text type="secondary" style={{ fontSize: 12 }}>
            {item.desc}
          </Text>
        </div>
      </div>
      <div className="lp-card-ops">
        {onOpen && (
          <Button type="link" size="small" onClick={() => onOpen(item)}>
            详情
          </Button>
        )}
        {onAdd && (
          <Button
            type="primary"
            size="small"
            icon={<ShoppingCartOutlined />}
            onClick={() => onAdd(item)}
          >
            加入购物车
          </Button>
        )}
      </div>
    </div>
  )
}

/**
 * 详情抽屉：点卡片后真的打开。
 *
 * @param {object} props props
 */
function ItemDrawer({ item, open, onClose, onAdd }) {
  if (!item) return null
  const attrs = deriveAttributes({ key: item.id }, 6)
  return (
    <Modal open={open} onCancel={onClose} footer={null} width={720} title={item.title}>
      <Row gutter={16}>
        <Col span={9}>
          <div className="lp-thumb-ph lp-thumb-ph--lg">{item.title.slice(0, 2)}</div>
        </Col>
        <Col span={15}>
          <Space direction="vertical" style={{ width: '100%' }}>
            <Space size={[6, 6]} wrap>
              <Tag color="green">{item.desc}</Tag>
              <Tag color={item.status.tone}>{item.status.v}</Tag>
              {item.real && <Tag color="blue">源项目文案</Tag>}
            </Space>
            <Statistic title="价格" value={parsePrice(item.price)} suffix="元起" />
            <Descriptions size="small" column={2} bordered>
              {attrs.map((a) => (
                <Descriptions.Item key={a.key} label={a.label}>
                  {a.value}
                </Descriptions.Item>
              ))}
            </Descriptions>
            {onAdd && (
              <Button type="primary" icon={<ShoppingCartOutlined />} onClick={() => onAdd(item)}>
                加入购物车
              </Button>
            )}
          </Space>
        </Col>
      </Row>
    </Modal>
  )
}

/**
 * 购物车状态：首页 / 列表页 / 详情页共用同一套增删与结算语义。
 *
 * ⚠ 不放在模块级（react-hooks v7 禁止模块级可变变量），
 *   每个原型实例各持一份，互不串台。
 */
function useCart() {
  const [items, setItems] = useState([])
  const [open, setOpen] = useState(false)

  const add = (item) => {
    if (!item) return
    setItems((list) => [...list, { ...item, qty: item.qty || 1 }])
    message.success(`已加入购物车：${item.title}`)
  }

  const remove = (id) => {
    setItems((list) => list.filter((it) => it.id !== id))
  }

  const clear = () => {
    setItems([])
    setOpen(false)
    message.success('已生成示例订单')
  }

  return { items, open, setOpen, add, remove, clear }
}

/**
 * 购物车抽屉：页头的购物车按钮点开后真的能看到条目并结算。
 */
function CartDrawer({ open, items, onClose, onRemove, onCheckout }) {
  const total = items.reduce((s, it) => s + it.priceValue * (it.qty || 1), 0)
  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="我的购物车"
      width={420}
      destroyOnClose
    >
      {items.length ? (
        <List
          size="small"
          dataSource={items}
          renderItem={(it) => (
            <List.Item
              actions={[
                <Button
                  key="del"
                  type="link"
                  size="small"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => onRemove(it.id)}
                >
                  移除
                </Button>,
              ]}
            >
              <List.Item.Meta
                avatar={<div className="lp-thumb-sm">{it.title.slice(0, 2)}</div>}
                title={it.title}
                description={`${it.price} × ${it.qty || 1} = ${it.priceValue * (it.qty || 1)} 元`}
              />
            </List.Item>
          )}
        />
      ) : (
        <Empty description="购物车是空的" />
      )}
      <Divider style={{ margin: '12px 0' }} />
      <Statistic title="合计金额" value={total} suffix="元" />
      <Button
        type="primary"
        block
        style={{ marginTop: 12 }}
        disabled={!items.length}
        onClick={onCheckout}
      >
        去结算（{items.length}）
      </Button>
    </Drawer>
  )
}

/* ------------------------------------------------------------------ *
 * 首页原型
 * ------------------------------------------------------------------ */

/**
 * 首页：横幅 + 板块宫格 + 热销列表。
 *
 * 板块名用源项目的真实文案（「定制爱车 / 快捷订车 / 数字展厅 / 当期特惠」），
 * 这是「仿造她的首页」最直接的体现。
 *
 * @param {object} props props
 */
function HomeProto({ domain }) {
  const sections = useMemo(() => deriveSections(domain, 8), [domain])
  const items = useMemo(() => deriveItems(domain, 4), [domain])
  const { items: cart, open: cartOpen, setOpen: setCartOpen, add, remove, clear } = useCart()
  const [detail, setDetail] = useState(null)
  const [activeSection, setActiveSection] = useState(() => sections[0]?.title || '')

  const currentSection = sections.find((s) => s.title === activeSection) || sections[0]

  /* ⚠ 12/02 升级：源项目既没有板块文案也没有条目时，原本会画一屏「欢迎来到 X /
     示例品牌 / 空热销推荐」的编造横幅。这里改成真实源码档案兜底——
     有真实内容时下面的完整首页交互照旧，绝不为了填空而编造。 */
  if (sections.length === 0 && items.length === 0) {
    return (
      <ProtoShell domain={domain}>
        <DomainFacts domain={domain} />
      </ProtoShell>
    )
  }

  return (
    <ProtoShell
      domain={domain}
      extra={
        <Space>
          <Badge count={cart.length} showZero>
            <Button icon={<ShoppingCartOutlined />} onClick={() => setCartOpen(true)}>
              购物车
            </Button>
          </Badge>
        </Space>
      }
    >
      {/* 横幅 */}
      <div className="lp-banner">
        <div className="lp-banner-text">
          <div className="lp-banner-kicker">{sections[0]?.title || ''}</div>
          <div className="lp-banner-title">欢迎来到 {pageTitle(domain)}</div>
          <div className="lp-banner-desc">
            横幅、轮播、导航入口——首页的结构在源项目里就是这一屏。
          </div>
          <Space>
            <Button
              type="primary"
              icon={<HomeOutlined />}
              onClick={() => setActiveSection(sections[0]?.title || '')}
            >
              {sections[0]?.title || '进入板块'}
            </Button>
            <Button onClick={() => setActiveSection(sections[1]?.title || currentSection?.title || '')}>
              了解更多
            </Button>
          </Space>
        </div>
        <div className="lp-banner-figure">
          <div className="lp-figure">{items[0]?.title?.slice(0, 2) || ''}</div>
        </div>
      </div>

      {/* 板块宫格 */}
      <div className="lp-grid4">
        {sections.map((s) => (
          <div
            className={`lp-tile${s.title === activeSection ? ' lp-tile--active' : ''}`}
            key={s.title}
            role="button"
            tabIndex={0}
            onClick={() => setActiveSection(s.title)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setActiveSection(s.title)
            }}
          >
            <div className={`lp-tile-icon lp-tile-icon--${s.tone}`}>{s.title.slice(0, 2)}</div>
            <div className="lp-tile-title">{s.title}</div>
            <div className="lp-tile-desc">{s.desc}</div>
          </div>
        ))}
      </div>

      {currentSection && (
        <Alert
          className="lp-section-note"
          type="info"
          showIcon
          message={`当前板块：${currentSection.title}`}
          description={`${currentSection.desc}${currentSection.real ? '（文案来自源项目）' : '（中性示例板块）'}`}
        />
      )}

      {/* 热销 */}
      <Card size="small" title="热销推荐" className="lp-card-block">
        <Row gutter={[12, 12]}>
          {items.map((it) => (
            <Col key={it.id} xs={12} sm={12} md={6}>
              <ItemCard item={it} onOpen={setDetail} onAdd={add} compact />
            </Col>
          ))}
        </Row>
      </Card>

      <ItemDrawer item={detail} open={Boolean(detail)} onClose={() => setDetail(null)} onAdd={add} />
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onRemove={remove}
        onCheckout={clear}
      />
    </ProtoShell>
  )
}

/* ------------------------------------------------------------------ *
 * 列表页原型
 * ------------------------------------------------------------------ */

/**
 * 列表页：筛选 + 排序 + 分页 + 条目网格。
 *
 * @param {object} props props
 */
function ListProto({ domain }) {
  const items = useMemo(() => deriveItems(domain, 12), [domain])
  const [keyword, setKeyword] = useState('')
  const [status, setStatus] = useState(null)
  const [sort, setSort] = useState('default')
  const [page, setPage] = useState(1)
  const [detail, setDetail] = useState(null)
  const { items: cart, open: cartOpen, setOpen: setCartOpen, add, remove, clear } = useCart()

  const statusOptions = useMemo(
    () => [...new Set(items.map((i) => i.status.v))].map((v) => ({ label: v, value: v })),
    [items],
  )

  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase()
    let list = items.filter((it) => {
      if (status && it.status.v !== status) return false
      if (!kw) return true
      return `${it.title} ${it.price} ${it.desc}`.toLowerCase().includes(kw)
    })
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.priceValue - b.priceValue)
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.priceValue - a.priceValue)
    return list
  }, [items, keyword, status, sort])

  /* ⚠ 分页必须真的切片：早前只画了 Pagination，列表却始终展示全量，
     属于「假交互」。这里统一按 pageSize 切片，翻页才会换内容。 */
  const pageSize = 6
  const paged = useMemo(
    () => filtered.slice((page - 1) * pageSize, page * pageSize),
    [filtered, page],
  )

  return (
    <ProtoShell
      domain={domain}
      extra={
        <Badge count={cart.length} showZero>
          <Button icon={<ShoppingCartOutlined />} onClick={() => setCartOpen(true)}>
            购物车
          </Button>
        </Badge>
      }
    >
      <div className="lp-toolbar">
        <Input
          allowClear
          prefix={<SearchOutlined />}
          placeholder="按名称 / 价格检索"
          value={keyword}
          onChange={(e) => {
            setKeyword(e.target.value)
            setPage(1)
          }}
          style={{ width: 240 }}
        />
        <Select
          allowClear
          placeholder="按状态筛选"
          value={status}
          onChange={(v) => {
            setStatus(v ?? null)
            setPage(1)
          }}
          options={statusOptions}
          style={{ width: 150 }}
        />
        <Select
          value={sort}
          onChange={(v) => {
            setSort(v)
            setPage(1)
          }}
          style={{ width: 160 }}
          options={[
            { label: '默认排序', value: 'default' },
            { label: '价格从低到高', value: 'price-asc' },
            { label: '价格从高到低', value: 'price-desc' },
          ]}
        />
        <Button
          icon={<ReloadOutlined />}
          onClick={() => {
            setKeyword('')
            setStatus(null)
            setSort('default')
            setPage(1)
          }}
        >
          重置
        </Button>
        <Text type="secondary">
          共 <b>{filtered.length}</b> / {items.length} 条
        </Text>
      </div>

      {filtered.length ? (
        <Row gutter={[12, 12]}>
          {paged.map((it) => (
            <Col key={it.id} xs={12} sm={8} md={6} lg={4}>
              <ItemCard item={it} onOpen={setDetail} onAdd={add} />
            </Col>
          ))}
        </Row>
      ) : items.length === 0 ? (
        /* ⚠ 12/02 四轮：源项目没抽到商品条目时，不再只留一个空搜索条 +
           「没有匹配的条目」。展示真实源码档案（含源项目界面文案），
           让这些小组件 / 目录页也有可读内容，而不是一片空白。 */
        <DomainFacts domain={domain} />
      ) : (
        <Empty description="没有匹配的条目" style={{ padding: '32px 0' }} />
      )}

      {filtered.length > 6 && (
        <div className="lp-pager">
          <Pagination
            current={page}
            pageSize={pageSize}
            total={filtered.length}
            onChange={setPage}
            showSizeChanger={false}
            size="small"
          />
        </div>
      )}

      <ItemDrawer item={detail} open={Boolean(detail)} onClose={() => setDetail(null)} onAdd={add} />
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onRemove={remove}
        onCheckout={clear}
      />
    </ProtoShell>
  )
}

/* ------------------------------------------------------------------ *
 * 详情页原型
 * ------------------------------------------------------------------ */

/**
 * 详情页：主图 + 属性表 + 操作区。
 *
 * @param {object} props props
 */
function DetailProto({ domain }) {
  const items = useMemo(() => deriveItems(domain, 4), [domain])
  const attrs = useMemo(() => deriveAttributes(domain, 10), [domain])
  const actions = useMemo(() => deriveActions(domain, 4), [domain])
  const [active, setActive] = useState(items[0]?.id)
  const { items: cart, open: cartOpen, setOpen: setCartOpen, add, remove, clear } = useCart()
  const [fav, setFav] = useState(false)
  const [feedback, setFeedback] = useState('')

  const item = items.find((i) => i.id === active) || items[0]
  const runAction = (label) => {
    setFeedback(`已执行：${label}`)
    message.success(`已执行：${label}`)
  }

  /* ⚠ 12/02 升级：没有真实条目也没有规格参数时，原本会画「0 元 / 示例评价 128 条
     / 4.x 分」这类编造内容。改为真实源码档案兜底。 */
  if (items.length === 0 && attrs.length === 0) {
    return (
      <ProtoShell domain={domain}>
        <DomainFacts domain={domain} />
      </ProtoShell>
    )
  }

  return (
    <ProtoShell
      domain={domain}
      extra={
        <Space>
          <Badge count={cart.length} showZero>
            <Button icon={<ShoppingCartOutlined />} onClick={() => setCartOpen(true)}>
              购物车
            </Button>
          </Badge>
          <Button
            type={fav ? 'primary' : 'default'}
            icon={<HeartOutlined />}
            onClick={() => setFav((f) => !f)}
          >
            {fav ? '已收藏' : '收藏'}
          </Button>
        </Space>
      }
    >
      <Row gutter={16}>
        <Col xs={24} md={9}>
          <div className="lp-thumb-ph lp-thumb-ph--xl">{item?.title?.slice(0, 2) || ''}</div>
          <Radio.Group
            className="lp-gallery"
            value={active}
            onChange={(e) => setActive(e.target.value)}
            optionType="button"
            buttonStyle="solid"
            size="small"
          >
            {items.map((i) => (
              <Radio.Button key={i.id} value={i.id}>
                {i.title.slice(0, 4)}
              </Radio.Button>
            ))}
          </Radio.Group>
        </Col>
        <Col xs={24} md={15}>
          <Space direction="vertical" size={10} style={{ width: '100%' }}>
            <Title level={4} style={{ margin: 0 }}>
              {item?.title}
            </Title>
            <Space size={[6, 6]} wrap>
              <Tag color="green">{item?.desc}</Tag>
              <Tag color={item?.status.tone}>{item?.status.v}</Tag>
              <Tag color="blue">{item?.org}</Tag>
              {item?.real && <Tag color="purple">源项目文案</Tag>}
            </Space>
            <Statistic title="价格" value={item?.priceValue || 0} suffix="元起" />
            <Space>
              <Button
                type="primary"
                icon={<ShoppingCartOutlined />}
                onClick={() => add(item)}
              >
                加入购物车
              </Button>
              <Button
                onClick={() => {
                  add(item)
                  setFeedback(`已生成示例订单：${item?.title || '示例商品'}`)
                }}
              >
                立即下单
              </Button>
            </Space>
          </Space>
        </Col>
      </Row>

      <Divider />

      {/* ⚠ 12/01 去重：attrs 为空时不再画「未抽到结构化参数」的空态说明——
         每个无状态字段的详情页都是这句话。没有参数就整块留白。 */}
      {attrs.length > 0 && (
        <Descriptions size="small" column={2} bordered title="规格参数">
          {attrs.map((a) => (
            <Descriptions.Item key={a.key} label={a.label}>
              {a.value}
            </Descriptions.Item>
          ))}
        </Descriptions>
      )}

      {actions.length > 0 && (
        <div className="lp-actions">
          <Text type="secondary">页面操作：</Text>
          {actions.map((a) => (
            <Button key={a.label} size="small" onClick={() => runAction(a.label)}>
              {a.label}
            </Button>
          ))}
        </div>
      )}

      {feedback && (
        <Alert
          className="lp-section-note"
          type="success"
          showIcon
          message={feedback}
        />
      )}

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onRemove={remove}
        onCheckout={clear}
      />
    </ProtoShell>
  )
}

/* ------------------------------------------------------------------ *
 * 表单页原型
 * ------------------------------------------------------------------ */

/**
 * 表单页：真实可校验的表单 + 提交反馈。
 *
 * @param {object} props props
 */
function FormProto({ domain }) {
  const fields = useMemo(() => deriveFormFields(domain, 6), [domain])
  const [form] = Form.useForm()
  const [submitted, setSubmitted] = useState(null)

  /* ⚠ 12/02 升级：源项目没有真实字段时不画空表单 + 提交/重置按钮，
     改为真实源码档案兜底，避免每个空表单页都是同一副空壳。 */
  if (fields.length === 0) {
    return (
      <ProtoShell domain={domain}>
        <DomainFacts domain={domain} />
      </ProtoShell>
    )
  }

  return (
    <ProtoShell domain={domain}>
      <Card size="small" title={pageTitle(domain)} className="lp-card-block">
        <Form
          form={form}
          layout="vertical"
          onFinish={(vals) => {
            setSubmitted(vals)
            message.success('提交成功')
          }}
          style={{ maxWidth: 560 }}
        >
          {fields.map((f) => (
            <Form.Item
              key={f.key}
              name={f.key}
              label={f.label}
              rules={f.required ? [{ required: true, message: `请填写${f.label}` }] : undefined}
            >
              {f.type === 'select' ? (
                <Select
                  placeholder={`请选择${f.label}`}
                  options={deriveOptions(domain, f).map((o) => ({ label: o, value: o }))}
                />
              ) : (
                <Input placeholder={`请输入${f.label}`} />
              )}
            </Form.Item>
          ))}
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" icon={<CheckOutlined />}>
                提交
              </Button>
              <Button onClick={() => form.resetFields()}>重置</Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>

      {submitted && (
        <Alert
          style={{ marginTop: 12 }}
          type="success"
          showIcon
          message="表单已提交"
          description={
            <pre className="lp-pre">
              {JSON.stringify(submitted, null, 2)}
            </pre>
          }
        />
      )}
    </ProtoShell>
  )
}

/* ------------------------------------------------------------------ *
 * 购物车原型
 * ------------------------------------------------------------------ */

/**
 * 购物车：条目增删 + 数量调整 + 合计。
 *
 * @param {object} props props
 */
function CartProto({ domain }) {
  const catalog = useMemo(() => deriveItems(domain, 6), [domain])
  const [items, setItems] = useState(() =>
    catalog.slice(0, 3).map((c, i) => ({ ...c, qty: i + 1 })),
  )
  const [selected, setSelected] = useState(() => catalog.slice(0, 3).map((c) => c.id))
  const [checkedOut, setCheckedOut] = useState(null)

  const total = useMemo(
    () => items.reduce((s, it) => s + it.priceValue * it.qty, 0),
    [items],
  )
  const selectedTotal = useMemo(
    () =>
      items
        .filter((it) => selected.includes(it.id))
        .reduce((s, it) => s + it.priceValue * it.qty, 0),
    [items, selected],
  )
  const selectedCount = useMemo(
    () => items.filter((it) => selected.includes(it.id)).reduce((s, it) => s + it.qty, 0),
    [items, selected],
  )

  /* ⚠ 12/02 升级：源项目没有真实商品条目时，空购物车 + 结算卡没有意义，
     改为真实源码档案兜底。有真实条目时下面的购物车交互完整保留。 */
  if (catalog.length === 0) {
    return (
      <ProtoShell domain={domain}>
        <DomainFacts domain={domain} />
      </ProtoShell>
    )
  }

  const changeQty = (id, delta) => {
    setItems((list) =>
      list.map((it) => (it.id === id ? { ...it, qty: Math.max(1, it.qty + delta) } : it)),
    )
  }

  const columns = [
    {
      title: '选择',
      key: '__sel',
      width: 48,
      render: (_, row) => (
        <input
          type="checkbox"
          checked={selected.includes(row.id)}
          onChange={(e) => {
            const next = e.target.checked
              ? [...selected, row.id]
              : selected.filter((x) => x !== row.id)
            setSelected(next)
          }}
        />
      ),
    },
    {
      title: '商品',
      key: 'title',
      render: (_, row) => (
        <Space>
          <div className="lp-thumb-sm">{row.title.slice(0, 2)}</div>
          <div>
            <div>{row.title}</div>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {row.desc}
            </Text>
          </div>
        </Space>
      ),
    },
    { title: '单价', dataIndex: 'price', key: 'price', width: 110 },
    {
      title: '数量',
      key: 'qty',
      width: 130,
      render: (_, row) => (
        <Space size={4}>
          <Button size="small" onClick={() => changeQty(row.id, -1)}>
            <ArrowLeftOutlined />
          </Button>
          <InputNumber
            size="small"
            min={1}
            value={row.qty}
            onChange={(v) =>
              setItems((list) =>
                list.map((it) => (it.id === row.id ? { ...it, qty: Number(v) || 1 } : it)),
              )
            }
            style={{ width: 56 }}
          />
          <Button size="small" onClick={() => changeQty(row.id, 1)}>
            <ArrowRightOutlined />
          </Button>
        </Space>
      ),
    },
    {
      title: '小计',
      key: 'subtotal',
      width: 110,
      render: (_, row) => <b>{row.priceValue * row.qty} 元</b>,
    },
    {
      title: '操作',
      key: '__ops',
      width: 80,
      render: (_, row) => (
        <Button
          type="link"
          size="small"
          danger
          icon={<DeleteOutlined />}
          onClick={() => {
            Modal.confirm({
              title: '确认从购物车移除？',
              content: row.title,
              okText: '移除',
              okType: 'danger',
              cancelText: '取消',
              onOk: () => {
                setItems((list) => list.filter((it) => it.id !== row.id))
                setSelected((s) => s.filter((x) => x !== row.id))
                message.success('已从购物车移除')
              },
            })
          }}
        >
          删除
        </Button>
      ),
    },
  ]

  return (
    <ProtoShell domain={domain}>
      <Row gutter={16}>
        <Col xs={24} md={16}>
          <Card size="small" title="购物车" className="lp-card-block">
            {items.length ? (
              <Table childrenColumnName="__legacy_no_tree__"
                size="small"
                rowKey="id"
                columns={columns}
                dataSource={items}
                pagination={false}
                scroll={{ x: 640 }}
              />
            ) : (
              <Empty description="购物车是空的" />
            )}
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card size="small" title="结算">
            <Space direction="vertical" style={{ width: '100%' }}>
              <Statistic title="已选商品" value={selectedCount} suffix="件" />
              <Statistic title="合计金额" value={selectedTotal} suffix="元" />
              <Divider style={{ margin: '8px 0' }} />
              <Text type="secondary" style={{ fontSize: 12 }}>
                全部商品合计 {total} 元
              </Text>
              <Button
                type="primary"
                block
                disabled={!selectedCount}
                onClick={() => {
                  setCheckedOut({ count: selectedCount, amount: selectedTotal })
                  /* 结算成功后购物车必须清空，否则关闭结果页再结算会重复计数 */
                  setItems([])
                  setSelected([])
                  message.success('已提交订单')
                }}
              >
                去结算（{selectedCount}）
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>

      {checkedOut && (
        <Result
          style={{ marginTop: 12 }}
          status="success"
          title="下单成功"
          subTitle={`共 ${checkedOut.count} 件，合计 ${checkedOut.amount} 元`}
          extra={
            <Button type="primary" onClick={() => setCheckedOut(null)}>
              继续购物
            </Button>
          }
        />
      )}
    </ProtoShell>
  )
}

/* ------------------------------------------------------------------ *
 * 订单页原型
 * ------------------------------------------------------------------ */

/**
 * 订单页：状态页签 + 订单条目 + 订单流程。
 *
 * @param {object} props props
 */
function OrderProto({ domain }) {
  const tabs = useMemo(() => deriveTabs(domain, 5), [domain])
  const items = useMemo(() => deriveItems(domain, 8), [domain])
  const [activeTab, setActiveTab] = useState(tabs[0]?.key)
  const [step, setStep] = useState(1)
  const [detail, setDetail] = useState(null)

  /* 每个页签下有各自的状态（订单页签是分类，不是同一批数据） */
  const rows = useMemo(
    () =>
      items.map((it, i) => ({
        ...it,
        orderNo: `NO-${String(1000 + ((i * 37) % 8999))}`,
        qty: 1 + (i % 3),
        tabKey: tabs[i % tabs.length]?.key,
        stage: (i % 4) + 1,
      })),
    [items, tabs],
  )

  const shown = rows.filter((r) => r.tabKey === activeTab)

  /* ⚠ 12/02 升级：源项目没有真实条目 / 页签时，空订单列表 + 固定四步流程
     没有意义，改为真实源码档案兜底。有真实条目时订单交互完整保留。 */
  if (items.length === 0 && tabs.length === 0) {
    return (
      <ProtoShell domain={domain}>
        <DomainFacts domain={domain} />
      </ProtoShell>
    )
  }

  return (
    <ProtoShell domain={domain}>
      <Card size="small" className="lp-card-block">
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={tabs.map((t) => ({
            key: t.key,
            label: (
              <span>
                {t.label}
                <Badge
                  count={rows.filter((r) => r.tabKey === t.key).length}
                  style={{ marginLeft: 6 }}
                />
              </span>
            ),
          }))}
        />
        {shown.length ? (
          <List
            dataSource={shown}
            renderItem={(it) => (
              <List.Item
                actions={[
                  <Button key="d" type="link" size="small" onClick={() => setDetail(it)}>
                    订单详情
                  </Button>,
                  <Button key="p" type="link" size="small" onClick={() => setStep(it.stage)}>
                    物流进度
                  </Button>,
                ]}
              >
                <List.Item.Meta
                  avatar={<div className="lp-thumb-sm">{it.title.slice(0, 2)}</div>}
                  title={
                    <Space>
                      <span>{it.title}</span>
                      <Tag color={it.status.tone}>{it.status.v}</Tag>
                    </Space>
                  }
                  description={
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      订单号 {it.orderNo} · 数量 {it.qty} · 金额 {it.priceValue * it.qty} 元
                    </Text>
                  }
                />
              </List.Item>
            )}
          />
        ) : (
          <Empty description="该状态下暂无订单" style={{ padding: '24px 0' }} />
        )}
      </Card>

      <Card size="small" title="订单流程" className="lp-card-block">
        <Steps
          current={step - 1}
          size="small"
          onChange={setStep}
          items={[
            { title: '提交订单' },
            { title: '库存确认' },
            { title: '出库配送' },
            { title: '签收完成' },
          ]}
        />
      </Card>

      <Modal
        open={Boolean(detail)}
        onCancel={() => setDetail(null)}
        footer={null}
        title={`订单 ${detail?.orderNo || ''}`}
      >
        {detail && (
          <Descriptions size="small" column={1} bordered>
            <Descriptions.Item label="商品">{detail.title}</Descriptions.Item>
            <Descriptions.Item label="数量">{detail.qty}</Descriptions.Item>
            <Descriptions.Item label="金额">{detail.priceValue * detail.qty} 元</Descriptions.Item>
            <Descriptions.Item label="状态">{detail.status.v}</Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </ProtoShell>
  )
}

/* ------------------------------------------------------------------ *
 * 账户中心原型
 * ------------------------------------------------------------------ */

/**
 * 账户中心：指标块 + 侧边导航 + 资料区。
 *
 * 指标名用源项目 reducer 的真实字段
 * （unPayNum → 待付款、payedNum → 已付款、couponNum → 优惠券）。
 *
 * @param {object} props props
 */
function AccountProto({ domain }) {
  const metrics = useMemo(() => deriveMetrics(domain, 6), [domain])

  /* ⚠ 12/02 升级：没有真实状态字段（账户指标）时，原本画「未抽取 ×4」+
     假按钮「切换示例用户 / 绑定手机号」，点一下填编造值。改为真实源码档案兜底。 */
  if (metrics.length === 0) {
    return (
      <ProtoShell domain={domain}>
        <DomainFacts domain={domain} />
      </ProtoShell>
    )
  }

  return (
    <ProtoShell domain={domain}>
      {/* 指标块：只画源项目 reducer 抽到的真实状态字段，抽不到就留白 */}
      {metrics.length > 0 && (
        <Row gutter={[12, 12]}>
          {metrics.map((m) => (
            <Col key={m.key} xs={12} sm={8} md={4}>
              <Card size="small">
                <Statistic title={m.label} value={m.value} />
                {m.real && (
                  <Text type="secondary" style={{ fontSize: 11 }}>
                    源自 {m.key}
                  </Text>
                )}
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {/* ⚠ 12/02 升级：删掉「未抽取 ×4」的假资料表和「切换示例用户 / 绑定手机号」
         这类点了只填编造值的假交互。改成如实列出上方指标来自源项目的哪些状态字段。 */}
      <Card
        size="small"
        title="数据来源"
        className="lp-card-block"
        style={{ marginTop: 12 }}
      >
        <Paragraph type="secondary" style={{ fontSize: 12, marginBottom: 8 }}>
          上方指标来自源项目 reducer 的真实状态字段：
        </Paragraph>
        <Space size={[6, 6]} wrap>
          {metrics.map((m) => (
            <Tag key={m.key} color="blue">{m.key}</Tag>
          ))}
        </Space>
      </Card>
    </ProtoShell>
  )
}

/* ------------------------------------------------------------------ *
 * 仪表盘原型
 * ------------------------------------------------------------------ */

/**
 * 仪表盘：指标 + 趋势 + 分布。
 *
 * @param {object} props props
 */
function DashboardProto({ domain }) {
  const metrics = useMemo(() => deriveMetrics(domain, 4), [domain])
  const items = useMemo(() => deriveItems(domain, 6), [domain])

  /* ⚠ 12/02 升级：原本这里按 domain.key 长度编造「近 7 日趋势 D1–D7」，
     每个域都是一组假数。改为只画真实指标 / 真实条目的对比，抽不到就整页走档案兜底。 */
  if (metrics.length === 0 && items.length === 0) {
    return (
      <ProtoShell domain={domain}>
        <DomainFacts domain={domain} />
      </ProtoShell>
    )
  }

  return (
    <ProtoShell domain={domain}>
      <Row gutter={[12, 12]}>
        {metrics.map((m) => (
          <Col key={m.key} xs={12} md={6}>
            <Card size="small">
              <Statistic title={m.label} value={m.value} />
              <Progress
                percent={Math.min(100, m.value)}
                size="small"
                showInfo={false}
                strokeColor="var(--c-primary)"
              />
            </Card>
          </Col>
        ))}
      </Row>

      {metrics.length > 0 && (
        <Card size="small" title="真实指标对比" className="lp-card-block" style={{ marginTop: 12 }}>
          <div className="lp-bars">
            {metrics.map((m) => (
              <div className="lp-bar-col" key={m.key}>
                <div className="lp-bar-value">{m.value}</div>
                <div className="lp-bar" style={{ height: `${Math.min(100, m.value)}%` }} />
                <div className="lp-bar-label">{m.label}</div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {items.length > 0 && (
        <Card size="small" title="源项目条目" className="lp-card-block" style={{ marginTop: 12 }}>
          <Space size={[6, 6]} wrap>
            {items.slice(0, 12).map((it) => (
              <Tag key={it.id} color={it.status?.tone}>{it.title}</Tag>
            ))}
          </Space>
        </Card>
      )}
    </ProtoShell>
  )
}

/* ------------------------------------------------------------------ *
 * 配置页原型
 * ------------------------------------------------------------------ */

/**
 * 配置页：分组开关 + 保存。
 *
 * @param {object} props props
 */
function ConfigProto({ domain }) {
  const keys = useMemo(() => deriveAttributes(domain, 8), [domain])
  const [settings, setSettings] = useState(() =>
    keys.map((k, i) => ({ key: k.key, label: k.label, on: i % 3 !== 2 })),
  )
  /* 已保存快照：放弃修改时真的回滚，而不是只把「已保存」标签摘掉 */
  const [snapshot, setSnapshot] = useState(() => settings.map((s) => ({ ...s })))
  const [saved, setSaved] = useState(false)

  /* ⚠ 12/02 升级：没有真实配置项时改为真实源码档案兜底（此前只留页头空白）。
     有真实源字段时下面的配置开关 / 保存 / 回滚交互完整保留。 */
  if (settings.length === 0) {
    return (
      <ProtoShell domain={domain}>
        <DomainFacts domain={domain} />
      </ProtoShell>
    )
  }

  return (
    <ProtoShell domain={domain}>
      {/* ⚠ 12/01 去重：配置项为零时不再渲染「该页面未抽到配置项」空态卡片——
         那句话在每个配置页都一样。没有源字段就整块不画，页头照常显示。 */}
      {settings.length > 0 && (
        <Card size="small" title="页面配置项" className="lp-card-block">
          {settings.map((s) => (
            <div className="lp-switch-row" key={s.key}>
              <Space>
                <span>{s.label}</span>
                {s.key && (
                  <Text type="secondary" style={{ fontSize: 11 }}>
                    {s.key}
                  </Text>
                )}
              </Space>
              <Switch
                checked={s.on}
                onChange={(on) =>
                  setSettings((list) => list.map((x) => (x.key === s.key ? { ...x, on } : x)))
                }
              />
            </div>
          ))}
          <Divider style={{ margin: '12px 0' }} />
          <Space>
            <Button
              type="primary"
              onClick={() => {
                setSnapshot(settings.map((s) => ({ ...s })))
                setSaved(true)
                message.success('配置已保存')
              }}
            >
              保存配置
            </Button>
            <Button
              onClick={() => {
                setSettings(snapshot.map((s) => ({ ...s })))
                setSaved(false)
              }}
            >
              放弃修改
            </Button>
            {saved && <Tag color="success">已保存</Tag>}
          </Space>
        </Card>
      )}
    </ProtoShell>
  )
}

/* ------------------------------------------------------------------ *
 * 文档页原型
 * ------------------------------------------------------------------ */

/**
 * 文档页：目录 + 正文 + 时间线。
 *
 * @param {object} props props
 */
function DocProto({ domain }) {
  const labels = domain.page?.content?.labels || []
  const items = useMemo(() => deriveItems(domain, 6), [domain])
  const [active, setActive] = useState(0)

  const sections = labels.length ? labels.slice(0, 8) : []
  const blocks = useMemo(() => deriveDocBlocks(domain, active), [domain, active])

  /* ⚠ 12/02 升级：源项目没有真实文档目录时，原本会画「概述/快速开始/配置/接口/部署」
     这套假目录和一段编造正文。改为真实源码档案兜底。 */
  if (sections.length === 0) {
    return (
      <ProtoShell domain={domain}>
        <DomainFacts domain={domain} />
      </ProtoShell>
    )
  }

  return (
    <ProtoShell domain={domain}>
      <Row gutter={16}>
        <Col xs={24} md={6}>
          <Card size="small" title="目录" className="lp-card-block">
            <List
              size="small"
              dataSource={sections}
              renderItem={(s, i) => (
                <List.Item
                  onClick={() => setActive(i)}
                  style={{
                    cursor: 'pointer',
                    background: active === i ? 'var(--c-primary-soft)' : undefined,
                    paddingLeft: 8,
                    borderRadius: 6,
                  }}
                >
                  {s}
                </List.Item>
              )}
            />
          </Card>
        </Col>
        <Col xs={24} md={18}>
          <Card size="small" title={sections[active] || '概述'} className="lp-card-block">
            <Paragraph type="secondary">
              这一段对应源项目里 <Text code>{domain.page?.dir || '页面目录'}</Text> 的文档内容。
              切换目录会换成这一节自己的条目。
            </Paragraph>
            <List
              size="small"
              dataSource={blocks}
              renderItem={(b) => (
                <List.Item>
                  <Text>{b.text}</Text>
                </List.Item>
              )}
            />
            <Divider />
            <Timeline
              items={items.map((it) => ({
                children: (
                  <Space>
                    <span>{it.title}</span>
                    <Tag color={it.status.tone}>{it.status.v}</Tag>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {it.org}
                    </Text>
                  </Space>
                ),
              }))}
            />
          </Card>
        </Col>
      </Row>
    </ProtoShell>
  )
}

/* ------------------------------------------------------------------ *
 * 其它页面原型
 * ------------------------------------------------------------------ */

/**
 * 其它页面：只画源项目真实抽到的指标与动作。
 *
 * ⚠ 12/01 二次去重：原本这里恒渲染一张「可执行动作」卡片，动作不足时用
 *   「提交/重置/导出/刷新/更多」补足，于是 1203 个域里每一页都长一个样。
 *   deriveActions 的假动作填充已删，这里再改成「有真实动作才画卡片」，
 *   并去掉「未抽到可执行动作」空态占位（同样是每页重复的文案）。
 *   「内容列表」表此前也已因与账户订单表同源而删掉。
 *
 * @param {object} props props
 */
function OtherProto({ domain }) {
  const metrics = useMemo(() => deriveMetrics(domain, 4), [domain])
  const actions = useMemo(() => deriveActions(domain, 4), [domain])
  const [feedback, setFeedback] = useState('')

  const runAction = (label) => {
    setFeedback(`已执行：${label}`)
    message.success(`已执行：${label}`)
  }

  return (
    <ProtoShell domain={domain}>
      {metrics.length > 0 && (
        <Row gutter={[12, 12]}>
          {metrics.map((m) => (
            <Col key={m.key} xs={12} md={6}>
              <Card size="small">
                <Statistic title={m.label} value={m.value} />
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {actions.length > 0 && (
        <Card size="small" title="可执行动作" className="lp-card-block" style={{ marginTop: 12 }}>
          <Space wrap>
            {actions.map((a) => (
              <Button key={a.label} size="small" onClick={() => runAction(a.label)}>
                {a.label}
              </Button>
            ))}
          </Space>
          {feedback && <Alert type="success" showIcon message={feedback} style={{ marginTop: 12 }} />}
        </Card>
      )}

      {/* ⚠ 12/02 四轮：指标与真实动作都没有时，过去只剩页头一片空白。
          不回填被删掉的假示例，改为展示从真实源码抽取的「页面档案」，
          让每个域至少说清「由什么构成 / 来自哪些源码」，而不是让用户以为整理遗漏。 */}
      {metrics.length === 0 && actions.length === 0 && <DomainFacts domain={domain} />}
    </ProtoShell>
  )
}

/* ------------------------------------------------------------------ *
 * 派发
 * ------------------------------------------------------------------ */

/**
 * 语义原型 → 页面原型组件。
 *
 * ⚠ 定义在 data.js 里（不与组件同文件）——
 *   react-refresh 规则要求「一个文件要么只导出组件，要么只导出常量/函数」，
 *   同文件混导会破坏开发态热更新。
 *
 * @type {Record<string, Function>}
 */
const PAGE_PROTOS = {
  home: HomeProto,
  list: ListProto,
  detail: DetailProto,
  form: FormProto,
  cart: CartProto,
  order: OrderProto,
  account: AccountProto,
  dashboard: DashboardProto,
  config: ConfigProto,
  doc: DocProto,
  other: OtherProto,
}

/**
 * 页面原型：按域的 page.kind 派发。
 *
 * @param {object} props.domain 业务域
 * @returns {JSX.Element} 页面原型
 */
export default function PageProto({ domain }) {
  if (!domain?.page) return null
  const View = PAGE_PROTOS[domain.page.kind] || OtherProto
  return <View domain={domain} />
}

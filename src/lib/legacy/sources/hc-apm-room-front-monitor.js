/**
 * lib/legacy/sources/ · hc-apm-room-front-monitor 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 hc-apm-room-front-monitor，正文已在扫描阶段完成脱敏。
 * 共 30 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "AlarmCenter",
    "label": "告警中心",
    "dir": "src/pages/AlarmCenter",
    "file": "src/pages/AlarmCenter/index.jsx",
    "lang": "jsx",
    "lines": 292,
    "code": "// 报警记录：台账查询（时间范围 / 楼栋 / 事件类型 / 处置状态 / 结果分类 / 关键词）+ 行展开完整处置记录\nimport React, { useContext, useEffect, useMemo, useState } from 'react'\nimport { useNavigate } from 'react-router-dom'\nimport { Select, Input, Button } from 'antd'\nimport CascadeScope from '@/components/common/CascadeScope'\nimport PageHeader from '@/components/common/PageHeader'\nimport Card from '@/components/common/Card'\nimport FilterChips from '@/components/common/FilterChips'\nimport AlarmTable from '@/components/alarms/AlarmTable'\nimport useScope from '@/hooks/useScope'\nimport { AppContext } from '@/context/index'\nimport { downloadCsv, downloadBlob } from '@/utils/csv'\nimport {\n  fetchAlarmPage, fetchAlarmExport, NOW, HT_LABEL, matchScope, matchKw,\n} from '@/services/env'\nimport { fmt, fmtCompact, toDayjs, isBefore } from '@/utils/date'\nimport { fmtNum } from '@/utils/number'\nimport { log } from '@/utils/log'\n\nconst KINDS = [\n  { v: 'alarm', n: '报警', c: 'alarm' },\n  { v: 'offline', n: '设备离线', c: 'offline' },\n]\nconst STATUS = [\n  { v: 0, n: '未确认', c: 'alarm' },\n  { v: 1, n: '已确认待处理', c: 'brand' },\n  { v: 2, n: '已关闭', c: 'ok' },\n]\nconst SCOPE = '报警记录'\n\nexport default function AlarmCenter() {\n  const navigate = useNavigate()\n  const { version, toast, openHandle } = useContext(AppContext)\n  // 位置范围交给 useScope 做级联（楼栋 → 楼层 → 科室），关键词同样带防抖\n  const scope = useScope({}, version)\n  const [af, setAf] = useState({ days: 30, kind: [], status: [], handle: '' })\n  /** 契约 §3.1 的 size 上限是 100，一页取满上限以减少往返 */\n  const [page, setPage] = useState(1)\n  /** 已从服务端取回的记录（分页累积，前端形态） */\n  const [acc, setAcc] = useState([])\n  /** 服务端口径的总条数（「共 N 条」与「还有没有下一页」都用它） */\n  const [total, setTotal] = useState(0)\n  const [loading, setLoading] = useState(false)\n\n  const set = (patch) => {\n    const keys = ['building', 'floor', 'dept', 'kw']\n    const toScope = {}\n    const rest = {}\n    Object.keys(patch).forEach((k) => (keys.indexOf(k) >= 0 ? (toScope[k] = patch[k]) : (rest[k] = patch[k])))\n    log(SCOPE, '更新查询条件 →', patch)\n    if (Object.keys(toScope).length) scope.patch(toScope)\n    if (Object.keys(rest).length) setAf((p) => ({ ...p, ...rest }))\n    setPage(1) // 条件一变就回第一页，否则会停在第 3 页看空结果\n  }\n\n  const sv = scope.value\n\n  /** 参与**服务端**查询的条件指纹：只有这些变化才重新取数 */\n  const qKey = JSON.stringify([af.days, af.status, af.handle, sv.building, sv.kw])\n"
  },
  {
    "name": "ConfigCenter",
    "label": "配置中心",
    "dir": "src/pages/ConfigCenter",
    "file": "src/pages/ConfigCenter/index.jsx",
    "lang": "jsx",
    "lines": 1332,
    "code": "// 配置中心：房间台账（唯一的分区）\n// 权限判定取宿主下发的角色（PRD §4.2），本模块不自建账号体系；全部变更写入操作日志并保留 before → after。\n// 【本期版本】RBAC_ENABLED = false：不区分权限，登录进来即可用全部功能，角色 / 只读 / 越权相关文案一律不渲染。\nimport React, { useContext, useEffect, useMemo, useRef, useState } from 'react'\nimport { useNavigate, useSearchParams } from 'react-router-dom'\nimport { Button, Input, Table, Drawer, Modal, Form, InputNumber, Switch, Dropdown, Checkbox } from 'antd'\nimport CascadeScope from '@/components/common/CascadeScope'\nimport PageHeader from '@/components/common/PageHeader'\nimport Card from '@/components/common/Card'\nimport DictInput from '@/components/common/DictInput'\nimport useScope from '@/hooks/useScope'\nimport { AppContext } from '@/context/index'\nimport { downloadTemplate, downloadBlob, parseCsv, readFileText, readHeadHex, kindOfHead, isExcelKind, looksMojibake } from '@/utils/csv'\nimport {\n  S, fetchRoomBase, fetchRoomLedger, fetchRoomOptions, addRoomOption,\n  fetchRoomImportTemplate, importRooms, removeRoom,\n  CONFIRM_PTS, RECOVER_PTS,\n  can, RBAC_ENABLED, USER, setRoomEnabled, saveRoomDraft, pushOpLog,\n  matchScope, matchKw,\n  lastReportText,\n} from '@/services/env'\nimport { fmtNum } from '@/utils/number'\nimport { log } from '@/utils/log'\n// 权限码用常量（不要写 'th:room:manage' 字面量：拼错不会报错，只会静默判成无权限/有权限）\nimport { PERM_CODE } from '@/constants/perms'\n// 跳转路径集中在 @/constants/routes（sourceState 用来给详情页记「从配置中心来的」）\nimport { ROUTES, roomPath, sourceState } from '@/constants/routes'\n\n// 温湿度阈值展示：缺值（该房间既没有顶层阈值、也没有 alarmRules）显示「—」，有值保留 2 位小数。\n// 台账列表的阈值来自 RoomVO 的 alarmRules，由 mapRoom 折算进 std，见 services/env.js。\nconst f2 = (v) => (v === null || v === undefined ? '—' : fmtNum(v))\n\n// 楼栋 / 楼层 / 所属科室：三级字典由 `GET /rooms/location-tree` 一次给全\n//   （位置树：楼栋 → 楼层 → 科室；原来的 /rooms/buildings 与 /rooms/buildings/{building}/floors 已下线）\n// 联想项由 services/env.js 取「位置树 + 已加载的房间台账 + 本地登记项」的并集，不再依赖 mock。\n// 三个字段仍是可自由输入的联想输入框；点「保存」时重新派生一次，\n// 输入的新值本地登记（让联想项当场认它），随后随 POST/PUT 房间一并落库 —— 见 RoomDrawer.save。\nconst SCOPE = '配置中心'\n\n// 台账字典的三个字段：接口 kind → 全量字典里的 key → 中文名（保存时登记新值按这个顺序遍历）\nconst DICT_KINDS = [\n  ['building', 'buildings', '楼栋'],\n  ['floor', 'floors', '楼层'],\n  ['dept', 'depts', '科室'],\n]\n\n// 批量导入：模板由**服务端下发**（GET /rooms/import-template，契约 §2.9 是 .xlsx 二进制流），\n// 上传走 POST /rooms/import（multipart，字段名 file）。\n// 下面这份表头定义**不用于生成模板**，只在「上传的是 CSV 文本」时，用于本地先把内容看一眼。\n// Excel（.xlsx/.xls）是二进制容器，前端不解析，直接交服务端 —— 见 onPickFile 的分流。\nconst IMPORT_FIELDS = [\n  ['房间名称', 'name'],\n  ['房间编号', 'code'],\n  ['楼栋', 'building'],\n  ['楼层', 'floor'],\n  ['所属科室', 'dept'],\n  ['温度下限', 'tMin'],\n  ['温度上限', 'tMax'],\n  ['湿度下限', 'hMin'],\n  ['湿度上限', 'hMax'],"
  },
  {
    "name": "Login",
    "label": "登录",
    "dir": "src/pages/Login",
    "file": "src/pages/Login/index.jsx",
    "lang": "jsx",
    "lines": 120,
    "code": "// 登录页\n//\n// 【本版本（联调期）】**不做任何账密校验**：\n//   · 「账号 / 密码」两个输入框保留（版式与将来接 SSO 时一致），密码只过表单的非空校验，\n//     不参与身份判定 —— 填什么账号就以什么身份进入，所有用户都能直接登录。\n//   · 原先的「演示账号一键填充」整块已删除（连同 mock/users.js 的 ACCOUNTS）：\n//     前端不再持有任何口令，也没有假账号表。\n//   实现见 services/session.js；接真实登录接口要改的地方也写在那里，本页调用形状不会变。\n//\n// 页面只保留两件事：\n//   1. 确定「当前登录人」—— 账号 / 密码 / 记住我 / 提交 / 错误提示\n//   2. 已登录时直接进工作台（避免回退到登录页产生「假登出」观感）\nimport React, { useContext, useState } from 'react'\nimport { useNavigate, useLocation, Navigate } from 'react-router-dom'\nimport { Form, Input, Button, Checkbox } from 'antd'\nimport { UserOutlined, LockOutlined } from '@ant-design/icons'\nimport { AppContext } from '@/context/index'\nimport { doLogin, loggedIn, RBAC_ENABLED } from '@/services/env'\nimport { log } from '@/utils/log'\n// 登录成功后的默认落点 —— 路径集中在 @/constants/routes\nimport { ROUTES } from '@/constants/routes'\n\nexport default function Login() {\n  const navigate = useNavigate()\n  const location = useLocation()\n  const { toast } = useContext(AppContext)\n  const [form] = Form.useForm()\n  const [loading, setLoading] = useState(false)\n  const [err, setErr] = useState('')\n\n  /**\n   * 登录后回跳的目标。两种来源：\n   *   · 路由守卫带过来的 location.state.from（守卫打开时才有）；\n   *   · `?from=` 查询串 —— 401 自动跳登录时走的是整页跳转（services/session.js），\n   *     带不了 state，只能走查询串。守卫当前是关闭的，这条路径先接好备用。\n   */\n  const qFrom = new URLSearchParams(location.search).get('from')\n  const from = (location.state && location.state.from) || qFrom || ROUTES.DASHBOARD\n\n  // 已登录时直接进工作台，避免回退到登录页产生「假登出」观感\n  if (loggedIn()) return <Navigate to={from} replace />\n\n  // 表单输入变化：账号 / 口令 / 记住我 任一字段变更都会触发（口令做脱敏，不打印明文）\n  const onValuesChange = (changed) => {\n    const safe = { ...changed }\n    if ('password' in safe) safe.password = '•'.repeat(String(safe.password || '').length)\n    log('登录页', '输入/勾选 →', safe)\n  }\n\n  /**\n   * ★ 登录是**一次写会话的操作**，必须 async + await：\n   *   · 早先是 `setLoading(true)` → 同步 doLogin → `setLoading(false)`，\n   *     loading 是「假装」的（同一帧里开了又关，按钮上根本看不到转圈）；\n   *   · 更要紧的是没有 await —— 真实环境 doLogin 换成 `api.login()` 之后，\n   *     `r` 会变成 Promise，`r.ok` 恒为 undefined，界面表现为「密码明明是对的却一直提示失败」。\n   *   现在统一：await 拿到结果、异常落到 catch、loading 在 finally 里收。\n   *   （本版本 doLogin 不会因为「账号或密码不对」而失败，只有空账号这种输入错误会返回 ok:false。）\n   */\n  const onFinish = async (v) => {\n    log('登录页', '点击「登 录」提交 →', { 账号: v.username, 记住我: !!v.remember })"
  },
  {
    "name": "Report",
    "label": "报表分析",
    "dir": "src/pages/Report",
    "file": "src/pages/Report/index.jsx",
    "lang": "jsx",
    "lines": 624,
    "code": "// 报表中心：周期统计报表（KPI · 达标率对比 · 明细数据）+ 原始记录表（打印归档）\n//\n// ★ 数据源（2026-10-08 按 V9.1 契约重接）\n//   本页此前整页显示「—」，因为它在等一条**后端从未实现**的 `GET /stats/compliance`：\n//   达标率、合格/超标/缺测记录数、温湿度统计全都没有数据源，达标率图表位一直空着，\n//   导出时那几列干脆写空字符串（2026-09-22 起为此把相关列全置成 NO_DATA）。\n//\n//   V9.1 补上了两条**真实存在**的接口，本页已全部改走它们：\n//     · `GET /statistics/period-report`（§7.2）—— 摘要页的全部口径\n//       （达标率 / 合格·超标·缺测记录数 / 温湿度极值 / 报警次数与时长 / 分组明细）\n//     · `GET /raw-records`（§8.2）—— 原始记录表页签（含逐行判定与条数统计）\n//\n//   口径原则不变：**接口给什么就显示什么，拿不到就显示「—」，绝不用 0 或 100% 冒充**。\nimport React, { useContext, useEffect, useMemo, useRef, useState } from 'react'\nimport { Button, Segmented, Select, Switch, Table, Tabs, DatePicker } from 'antd'\nimport dayjs from 'dayjs'\nimport PageHeader from '@/components/common/PageHeader'\nimport Card from '@/components/common/Card'\nimport EmptyState from '@/components/common/EmptyState'\nimport { AppContext } from '@/context/index'\nimport { downloadBlob } from '@/utils/csv'\nimport {\n  fetchRooms, fetchPeriodReport, exportPeriodReport,\n  fetchRawRecords, exportRawRecords, periodReportQueryOf,\n} from '@/services/env'\nimport { fmt, nowDate } from '@/utils/date'\nimport { fmtNum } from '@/utils/number'\nimport { log } from '@/utils/log'\n\nconst SCOPE = '报表中心'\nconst { RangePicker } = DatePicker\n\n/** 达标率配色。★ 没有数据时**不配色**：否则 null 会落进 `v >= 99` 为假的分支、被涂成告警红 */\nconst rateColor = (v) => (v === null || v === undefined ? undefined : v >= 99 ? '#16A34A' : v >= 95 ? '#F59E0B' : '#DC2626')\nconst NO_DATA = '—'\n\n/** 整数计数：没有数据就是「—」，不是 0 */\nfunction cell(v) {\n  return v === null || v === undefined ? NO_DATA : Number(v).toLocaleString()\n}\n/** 数值 + 单位（温湿度）：没有数据就是「—」。★ 温湿度按 V9.1 只保 1 位小数 */\nfunction fmtExt(v, unit) {\n  return v === null || v === undefined ? NO_DATA : fmtNum(v) + unit\n}\n/** 达标率文案：没有数据就是「—」。★ 达标率是统计量，保留 2 位（服务端下发 95.53 这类值） */\nfunction rateText(v) {\n  return v === null || v === undefined ? NO_DATA : `${(+v).toFixed(2)}%`\n}\n\nexport default function Report() {\n  const { toast, version } = useContext(AppContext)\n  const [tab, setTab] = useState('summary')\n\n  // 房间列表：原始记录表页签要选房间；摘要页只用它算「共几间房」作对照\n  const [roomList, setRoomList] = useState([])\n  useEffect(() => {\n    let on = true\n    ;(async () => {\n      try {\n        const rs = await fetchRooms()"
  },
  {
    "name": "RoomDetail",
    "label": "房间管理",
    "dir": "src/pages/RoomDetail",
    "file": "src/pages/RoomDetail/index.jsx",
    "lang": "jsx",
    "lines": 1280,
    "code": "// 房间详情：hero / 生效标准条 / 趋势分析（日线图 · 周月箱线图 · 同类型对比）/ 事件 · 原始 · 设备\nimport React, { useContext, useEffect, useMemo, useRef, useState } from 'react'\nimport { useLocation, useNavigate, useParams } from 'react-router-dom'\nimport { Button, DatePicker, Segmented, Spin, Table, Tabs } from 'antd'\nimport TrendChart from '@/components/charts/TrendChart'\nimport BoxChart from '@/components/charts/BoxChart'\nimport PeakBadge from '@/components/charts/PeakBadge'\nimport PageHeader from '@/components/common/PageHeader'\nimport Card from '@/components/common/Card'\nimport SecTitle from '@/components/common/SecTitle'\nimport InfoGrid from '@/components/common/InfoGrid'\nimport EmptyState from '@/components/common/EmptyState'\nimport RoomStatusBadge from '@/components/rooms/RoomStatusBadge'\nimport AlarmTable from '@/components/alarms/AlarmTable'\nimport { AppContext } from '@/context/index'\nimport {\n  S, R_NAME, isAbn, CONFIRM_PTS, RECOVER_PTS,\n  fetchRoom, fetchRoomTrend, fetchRoomDaily, fetchRoomAlarms, fetchRoomRawData,\n  deriveMarks, peaksOf, judge, exportRoomRawDataExcel, metricAlarmOf,\n  lastReportText,\n} from '@/services/env'\nimport { downloadBlob, readHeadHex, kindOfHead, blobErrorText } from '@/utils/csv'\nimport { fmt, fmtMDHM, durText, relText, fmtDate, fmtMD, fmtHM, startOfDay, addDays, isBefore, isAfter, dayCount, toDayjs, now, DATE_FMT } from '@/utils/date'\nimport { fmtNum } from '@/utils/number'\nimport { log } from '@/utils/log'\n// 跳转路径集中在 @/constants/routes（返回落点由 backTargetOf 按来路算）\nimport { ROUTES, backTargetOf } from '@/constants/routes'\n\n/**\n * ★ 时间选择的**跨度上限：92 天（含首尾）**（2026-09-20 用户要求）。\n *\n * 这是「一次能选多长」的上限，唯一的一条边界：\n * 超过的部分在日期面板里直接置灰、点不动（见 disabledDate），\n * 手输 / 粘贴等绕过面板的路径由 onRangeChange 兜底收边。\n * ★ 与契约 §3.2「最大跨度 92 天，超出后端返回 400」对齐，两者都别单独放宽。\n *\n * ★ 2026-10-12：原先这里还有一条「起点不早于一年前」的下界（MAX_LOOKBACK_DAYS = 365），\n *   已按用户要求**取消**。区间在往前多久由用户自己决定，唯一还挡着的只有「不能选未来」。\n */\nconst RANGE_MAX_DAYS = 92\n\n/**\n * 详情页下方两张明细表（报警事件记录 / 原始数据明细）的**每页条数**。\n *\n * 两张表都是**后端分页**：每翻一页就是一次真实请求，于是页码、行序号、「共 N 条」三者\n * 口径完全一致 —— 如果改成「先取回一大段、再在本地按 20 行翻页」，用户点第 3 页看到的\n * 其实是接口第 1 段里的第 3 小页，表头的总数也不再是这一页的语境，迟早会算错。\n *\n * 两条接口的 `size` 上限并不相同（事件 §3.4 = 200、原始 §3.5 = 500），但**界面上都用 20 条/页**：\n * 20 是展示口径，与契约上限是两件事，别把 200/500 直接当成每页条数。\n */\nconst DETAIL_ROWS_PER_PAGE = 20\n\nconst SCOPE = '房间详情'\n\n/**\n * 趋势分析的三个**快捷粒度**按钮：点一下 = 粒度 + 取数区间一起切，\n * 初次进入为「日」，所以进页面就是日的数据。\n *\n * back = 从今天往前回看几个自然日（含首尾共 back+1 天）。"
  },
  {
    "name": "Workbench",
    "label": "首页 / 工作台",
    "dir": "src/pages/Workbench",
    "file": "src/pages/Workbench/index.jsx",
    "lang": "jsx",
    "lines": 1212,
    "code": "// 监控工作台：筛选条（含「表格/卡片」切换）/ KPI / 待处置报警栏 / 概览（环图 + 24h 趋势）/ 房间明细\nimport React, { useContext, useEffect, useMemo, useRef, useState } from 'react'\nimport { useNavigate, useSearchParams } from 'react-router-dom'\nimport { Button, Collapse, Modal, Segmented, Switch, Table, Tooltip } from 'antd'\nimport { PieChartOutlined, UpOutlined } from '@ant-design/icons'\nimport TrendChart from '@/components/charts/TrendChart'\nimport DonutChart from '@/components/charts/DonutChart'\nimport CascadeScope from '@/components/common/CascadeScope'\nimport Card from '@/components/common/Card'\nimport FilterChips from '@/components/common/FilterChips'\nimport EmptyState from '@/components/common/EmptyState'\nimport RoomStatusCell from '@/components/rooms/RoomStatusCell'\nimport RoomValCell from '@/components/rooms/RoomValCell'\nimport useScope from '@/hooks/useScope'\nimport useOverviewPanels from '@/hooks/useOverviewPanels'\nimport { AppContext } from '@/context/index'\nimport { downloadBlob, readHeadHex, kindOfHead, blobErrorText } from '@/utils/csv'\nimport {\n  S, S_NAME, S_CLS, S_WEIGHT, isAbn,\n  filterRooms,\n  activeAlarmIdsOf,\n  metricAlarmOf,\n  lastReportText, offlineDurText,\n  ackOfflineRoom, pushOpLog,\n  aLvl, unitOf,\n  exportRawRecordsExcel, RAW_EXPORT_DAYS,\n} from '@/services/env'\nimport { durText, relText, fmt, fmtHM } from '@/utils/date'\nimport { fmtNum } from '@/utils/number'\nimport { log } from '@/utils/log'\n// 跳转路径集中在 @/constants/routes：房间详情用 roomPath(uid) 生成（会做 URL 编码）\nimport { ROUTES, roomPath, sourceState } from '@/constants/routes'\n\nconst STATUS_CODES = [S.OK, S.ALARM, S.OFFLINE]\nconst SCOPE = '工作台'\n\n/**\n * 文本列排序比较：**按字符码**（`a < b ? -1 : a > b ? 1 : 0`），不用 localeCompare。\n *\n * ★ 为什么不用 `localeCompare`（这张表原来三列都用了，是本轮修掉的 bug）：\n *   localeCompare 是**本地化**排序，带「数字分组」语义 ——\n *   `10号楼` 会排到 `2号楼` **前面**（因为它把「10」当成一个数，10 > 2）。\n *   于是「位置」列点一下得到 10号楼 → 1号楼 → 2号楼 → B座，楼栋顺序完全错乱；\n *   而「责任人」「房间」列也会跟着受 locale 影响，不同浏览器/系统结果可能不同。\n *   字符码比较才是用户心里那个顺序：1 < 2 < 10 < B。\n *\n * ★ 这也是卡片视图分组一直在用的口径（下面 `grouped` 里的 `.sort()`），\n *   两边必须一致 —— 否则「表格视图」和「卡片视图」看到的房间顺序不同。\n */\nfunction cmpText(a, b) {\n  const x = a == null ? '' : String(a)\n  const y = b == null ? '' : String(b)\n  return x < y ? -1 : x > y ? 1 : 0\n}\n\n/**\n * 取房间某个指标的当前读数（`which` = 't' 温度 / 'h' 湿度）。\n * 没有 `latest`、该指标为 null、或房间处于**离线** → 返回 `undefined`（= 无数据），\n * 不要用 0/-999 顶替。\n *"
  },
  {
    "name": "AlarmTable",
    "label": "告警中心",
    "dir": "src/components/alarms/AlarmTable.jsx",
    "file": "src/components/alarms/AlarmTable.jsx",
    "lang": "jsx",
    "lines": 185,
    "code": "// 报警 / 事件台账表格：复用于「报警记录」页与「房间详情 › 报警事件记录」。\n// 通过 showRoom / onOpen / expandable / pagination 等开关适配多种场景。\nimport React, { useState } from 'react'\nimport { Table, Button } from 'antd'\nimport { AlarmLevelBadge, HandleStatusBadge } from '@/components/common/StatusBadge'\nimport MetricVal from '@/components/common/MetricVal'\nimport EmptyState from '@/components/common/EmptyState'\nimport { unitOf, aLvl, HT_LABEL } from '@/services/env'\nimport { fmt, fmtMDHM, durText } from '@/utils/date'\nimport { fmtNum } from '@/utils/number'\nimport { log } from '@/utils/log'\n\n/**\n * @param {object}   props\n * @param {Array}    props.rows        当前要展示的行（**分页模式下是「当前这一页」**）\n * @param {boolean}  props.showRoom    是否显示「房间 / 位置」等只在台账页需要的列\n * @param {Function} props.onOpen      展开区里点「去处置」→ 打开处置抽屉\n * @param {boolean}  props.expandable  整行点击展开处置详情（台账页开、详情页关）\n * @param {string}   props.emptyText   空态文案（调用方按自己的口径写）\n * @param {number}   props.scrollX     横向滚动宽度（两种场景列数不同）\n * @param {object|boolean} props.pagination  直接透传给 antd Table 的 pagination：\n *   分页模式传 `{ current, pageSize, total, onChange, showTotal … }`；\n *   `false`（默认）= 不分页。**注意行数据要由调用方按页取**，\n *   这里不做任何本地切片 —— 否则表头的「共 N 条」和页码就会各说各话。\n * @param {boolean}  props.busy        取数中（翻页那一枪在飞）→ 表格加载态\n * @param {string}   props.className / props.scope  样式与日志分组\n */\nexport default function AlarmTable({\n  rows,\n  showRoom = false,\n  onOpen,\n  expandable = false,\n  emptyText = '没有符合条件的报警记录',\n  scrollX = 1500,\n  pagination = false,\n  busy = false,\n  className = '',\n  scope = '报警台账',\n}) {\n  // 整行点击 = 第一步：展开/收起该行的嵌套内容（受控展开）。\n  // 在展开内容里点「去处置」才弹出处置/确认弹框（onOpen）。\n  const [expandedKeys, setExpandedKeys] = useState([])\n  const toggleExpand = (id) =>\n    setExpandedKeys((ks) => (ks.includes(id) ? ks.filter((k) => k !== id) : [...ks, id]))\n\n  const metricName = (a) => (a.metric === 'temp' ? '温度' : a.metric === 'humi' ? '湿度' : '—')\n  const stdText = (a) => (a.limitMin === null ? '—' : `${fmtNum(a.limitMin)}–${fmtNum(a.limitMax)}${unitOf(a.metric)}`)\n\n  const columns = [\n    { title: '报警编号', dataIndex: 'no', width: 150, render: (v) => <span style={{ fontSize: 11.5 }}>{v}</span> },\n    { title: '事件类型', width: 96, render: (_, a) => <AlarmLevelBadge alarm={a} /> },\n    ...(showRoom\n      ? [\n          {\n            title: '房间 / 位置', width: 170,\n            render: (_, a) => (\n              <span>\n                <b>{a.room.name}</b>\n                <div className=\"room-sub\">{a.room.building} {a.room.floor}</div>\n              </span>"
  },
  {
    "name": "BatchAlarmHandleDrawer",
    "label": "告警中心",
    "dir": "src/components/alarms/BatchAlarmHandleDrawer.jsx",
    "file": "src/components/alarms/BatchAlarmHandleDrawer.jsx",
    "lang": "jsx",
    "lines": 306,
    "code": "// 批量确认 / 处置多条报警\n// 逻辑对齐原型 App.openBatch：每条可填独立措施，否则共用一条措施；\n// 处置结果分类、关闭校验、操作日志留痕（批量一条记录）。\n//\n// ★ 提交方式（2026-09-18 定稿）：**一次** `PUT /alarm-records/batch-handle`。\n//   请求体是「逐条 + 共用」两层：`items[]` 每条带自己的 resolveResult / resolveCause /\n//   resolveNote（留空则用 `shared*`），整批共用 `closeAlarm`。详见 services/env.js 的\n//   handleAlarmsBatch —— 它同时负责 50 条上限的分片。\nimport React, { useEffect, useState } from 'react'\nimport { Drawer, Button, Radio, Select, Input, Checkbox, Space, Alert } from 'antd'\nimport {\n  fetchHandleTargets, handleAlarmsBatch,\n  HT_LABEL, RESOLVE_CAUSES, unitOf, aLvl, pushOpLog,\n} from '@/services/env'\nimport { durText } from '@/utils/date'\nimport { fmtNum } from '@/utils/number'\nimport { useApp } from '@/context/index'\nimport { log } from '@/utils/log'\n\nconst SCOPE = '报警处置·批量'\n\nexport default function BatchAlarmHandleDrawer({ ids, roomIds, onClose, onDone }) {\n  const { toast } = useApp()\n\n  /**\n   * 是否「**指定房间 + 指定报警**」打开（工作台房间明细多选 → 批量确认报警）。\n   * roomIds 为空 = 「全部未确认」（待处置栏的批量确认），两者取数方式不同：\n   *\n   *   · 指定房间 → 这批 id 本来就是按房间勾出来的，**只逐条取详情**，\n   *     **不调 `/alarm-records/pending`**（2026-09-18 用户要求）：\n   *     省一个全量请求；更重要的是 pending 只含未闭环，选中的报警若已被确认/已闭环\n   *     就不在里面，会被「查不到就丢」的逻辑静默过滤，抽屉里凭空少几件。\n   *   · 全部 → 没有房间上下文，一次 pending 拿齐为主数据源（最省请求），\n   *     列表里没有的（如从报警台账进来的已闭环记录）再逐条补详情。\n   */\n  const scoped = !!(roomIds && roomIds.length)\n\n  /**\n   * 待处置清单。\n   *\n   * ⚠️ 早先只做「pending 主源」这一条路 —— `ids.map(i => list.find(x => x.id === i)).filter(Boolean)`，\n   * 查不到就静默丢掉，抽屉会显示「批量确认报警（0 件）」而且提交按钮还能点，\n   * 用户完全不知道发生了什么。现在保留 `missCnt`，未取到详情的条数会明确提示。\n   */\n  const [alarmList, setAlarmList] = useState([])\n  const [loading, setLoading] = useState(true)\n  const [missCnt, setMissCnt] = useState(0)\n  useEffect(() => {\n    let on = true\n    setLoading(true)\n    const idArr = (ids || []).filter(Boolean)\n    log(\n      SCOPE,\n      scoped\n        ? `取数：指定房间 ${roomIds.length} 间 → 仅按报警 id 取详情（不调 pending）`\n        : '取数：未指定房间（全部）→ 先调 pending，再补缺失详情',\n      { 报警数: idArr.length }\n    )\n    // 取数策略在数据层：fetchHandleTargets 按 scoped 决定是否调 pending（见 services/env.js）\n    ;(async () => {"
  },
  {
    "name": "HandleDrawerHost",
    "label": "HandleDrawerHost",
    "dir": "src/components/alarms/HandleDrawerHost.jsx",
    "file": "src/components/alarms/HandleDrawerHost.jsx",
    "lang": "jsx",
    "lines": 32,
    "code": "// 报警处置抽屉的挂载点：1 条 → 单条处置抽屉，多条 → 批量确认抽屉。\n//\n// 【为什么要单独一个文件】\n//   抽屉组件要 `useApp()` 拿 toast / version，而原先「谁 import 谁」是这样的：\n//       context/index → SingleAlarmHandleDrawer / BatchAlarmHandleDrawer → context/index\n//   一个环形。循环依赖本身在运行时通常能跑，但 dev 下 HMR 重新执行模块时，\n//   Provider 与页面会各自拿到**两份不同的 AppContext 实例**，页面那次 useContext\n//   取不到 Provider 的值 → `openHandle is not a function`（点「确认报警」直接崩）。\n//   把挂载点挪出来之后依赖方向变成单向：\n//       HandleDrawerHost → 两个抽屉 → context/index（只读关开状态）\n//   `context/index.jsx` 因此不再 import 任何业务组件。\n//\n// 渲染位置：main.jsx 里与 <App /> 并列，同在 <AppProvider> 之内（见 main.jsx）。\nimport React from 'react'\nimport { useApp } from '@/context/index'\nimport SingleAlarmHandleDrawer from './SingleAlarmHandleDrawer'\nimport BatchAlarmHandleDrawer from './BatchAlarmHandleDrawer'\n\nexport default function HandleDrawerHost() {\n  const { handleIds, handleRoomIds, closeHandle, finishHandle } = useApp()\n  if (!handleIds || !handleIds.length) return null\n  // handleRoomIds[0] = 来源房间：单条抽屉用它拉「本房间报警记录」\n  // （GET /rooms/{roomUid}/alarms，契约 §3.4）；批量时整个数组都要用上。\n  const roomUid = handleRoomIds && handleRoomIds.length ? handleRoomIds[0] : undefined\n  return handleIds.length > 1 ? (\n    // roomIds = 来源房间：非空表示「指定房间 + 指定报警」，抽屉据此不调 pending（详见抽屉内注释）\n    <BatchAlarmHandleDrawer ids={handleIds} roomIds={handleRoomIds} onClose={closeHandle} onDone={finishHandle} />\n  ) : (\n    <SingleAlarmHandleDrawer id={handleIds[0]} roomUid={roomUid} onClose={closeHandle} onDone={finishHandle} />\n  )\n}\n"
  },
  {
    "name": "SingleAlarmHandleDrawer",
    "label": "告警中心",
    "dir": "src/components/alarms/SingleAlarmHandleDrawer.jsx",
    "file": "src/components/alarms/SingleAlarmHandleDrawer.jsx",
    "lang": "jsx",
    "lines": 669,
    "code": "// 单独确认 / 处置一条报警\n// 逻辑对齐原型 App.openHandle：处置结果分类、原因分析、处理措施、现场照片、\n// 关闭校验（仍超标 / 设备离线时二次确认）、操作日志留痕。\n//\n// ⚠️ 两个接口，各管一件事：\n//   ① GET /alarm-records/{id}/detail —— **本抽屉的主数据源**：这条报警自己的全部字段\n//      （触发值 / 阈值 / 通知渠道 / timeline …）。不再调 /rooms/{uid}/detail 补实时读数，\n//      缺的字段一律 `?.` / `??` 降级成「—」，等后端并入 AlarmDetailVO。\n//   ② GET /rooms/{roomUid}/alarms —— **该房间近期报警**（2026-09-18 用户要求）：\n//      一条报警很少是孤立的，同一房间可能同时挂着温度、湿度两条。渲染成设计稿同款的\n//      「该房间近期报警」区块（`.kv-line` 列表），**固定放在抽屉最下面**（「本次处置」之后）。\n//      roomUid 优先用调用方传入的（房间明细那一行直接给），否则取详情报文里的 roomUid。\n//\n//      ★ 2026-09-22 换成这条接口（原为 `GET /alarm-records/rooms/{roomUid}`，已从\n//        services/api.js 删除）。两条都是「某房间的报警」，但分属不同分组，**不要并存**：\n//        同一次报警在两个分组里的状态与持续时长并不保证一致，抽屉里看到的「还有哪几条\n//        没闭环」就可能与房间详情的事件表对不上。现在全站只有 §3.4 一条。\nimport React, { useEffect, useState } from 'react'\nimport { Drawer, Button, Radio, Select, Input, Checkbox, Space, Alert, Row, Col, Upload, Image } from 'antd'\nimport { PlusOutlined } from '@ant-design/icons'\nimport {\n  fetchAlarmDetail, fetchRoomAlarms,\n  HT_LABEL, RESOLVE_CAUSES, aLvl, unitOf, freezeAlarm, pushOpLog,\n} from '@/services/env'\nimport { durText, fmt, fmtMDHM, addMinutes, diffMinutes, now } from '@/utils/date'\nimport { fmtNum } from '@/utils/number'\nimport { useApp } from '@/context/index'\nimport { log } from '@/utils/log'\n\nconst SCOPE = '报警处置·单条'\n\n/** 现场照片限制（与原型文案一致）：最多 3 张、单张 ≤5MB */\nconst MAX_PHOTOS = 3\nconst MAX_MB = 5\nconst SIZE_TEXT = `≤${MAX_PHOTOS} 张，≤${MAX_MB}MB/张`\n\n/**\n * 契约暂缺字段的统一占位符。\n * 一律用「—」而不是 0 / 空串：`durText(null)` 会算出「0 分钟」、`fmt(null)` 返回空串，\n * 两者都会被当成「有值」渲染出去，读者分不清「真的是 0」还是「后端没给」。\n */\nconst NA = '—'\n\nconst fmtSize = (b) => (b >= 1024 * 1024 ? (b / 1024 / 1024).toFixed(1) + 'MB' : Math.max(1, Math.round(b / 1024)) + 'KB')\n\nexport default function SingleAlarmHandleDrawer({ id, roomUid: roomUidProp, onClose, onDone }) {\n  const { toast, modal, version } = useApp()\n\n  /**\n   * 报警详情：契约 GET /alarm-records/{id}/detail（V2 §3.3）—— 本抽屉**唯一**的取数接口。\n   *\n   * 它一次给了：报警基本信息全套（编号 / 指标 / 触发值 / 触发时间 / 持续 / 通知渠道 /\n   * 状态 / 确认人与时间 / 处置结果三件套 / 照片）+ 房间**标识**（roomName / roomCode /\n   * building / floor / department / responsiblePerson）+ 规则阈值（limitMin / limitMax）+\n   * 段内峰值 peakValue + 传感器 sensorUid + **timeline**（后端算好的通知与处置事件流）。\n   *\n   * 它**没有**（stg 实测 33 个字段，确认无）：`temperature / humidity`（房间实时读数）、\n   * `alarmStatus`（房间当前报警态）、`lastReportTime`（最后上报时间）。\n   * 这几样此前靠额外两个接口补齐，现已去掉，缺的字段降级显示「—」。\n   */"
  },
  {
    "name": "BoxChart",
    "label": "可视化看板",
    "dir": "src/components/charts/BoxChart.jsx",
    "file": "src/components/charts/BoxChart.jsx",
    "lang": "jsx",
    "lines": 107,
    "code": "// 箱线图（echarts）：周 / 月视图的日分布\nimport React, { useMemo } from 'react'\nimport ReactECharts from 'echarts-for-react'\n\n/**\n * @param {Array}  items [{ n, min, q1, med, q3, max, bad }]\n * @param {object} yL    { min, max, unit }\n * @param {Array}  bands [{ lo, hi, fill }]\n * @param {number} height\n */\nexport default function BoxChart({ items = [], yL, bands = [], height = 216 }) {\n  const option = useMemo(\n    () => ({\n      animation: false,\n      grid: { left: 40, right: 16, top: 26, bottom: 24, containLabel: false },\n      tooltip: {\n        trigger: 'item',\n        backgroundColor: 'rgba(29,27,32,.94)',\n        borderWidth: 0,\n        padding: [6, 9],\n        textStyle: { color: '#fff', fontSize: 11.5, lineHeight: 18 },\n        formatter: (p) => {\n          const d = p.data\n          if (!d || !d.name) return ''\n          const f = (x) => (x === null || x === undefined ? '—' : Number(x).toFixed(2))\n          return `<b>${d.name}</b><br/>最高 ${f(d.max)}<br/>Q3 ${f(d.q3)}<br/>中位 ${f(d.med)}<br/>Q1 ${f(d.q1)}<br/>最低 ${f(d.min)}`\n        },\n      },\n      xAxis: {\n        type: 'category',\n        data: items.map((it) => it.n),\n        axisLine: { lineStyle: { color: '#E7E5EB' } },\n        axisTick: { show: false },\n        /**\n         * 09-28 用户要求：x 轴坐标全部展示，不再抽稀（原来 >40 箱按「约 16 个刻度」抽）；\n         * 但**不旋转**，保持水平自适应。\n         */\n        axisLabel: {\n          fontSize: items.length > 12 ? 9 : 10,\n          color: '#9A97A1',\n          // interval: 0,\n          // hideOverlap: false,\n        },\n      },\n      yAxis: {\n        type: 'value',\n        min: yL?.min,\n        max: yL?.max,\n        name: yL?.unit,\n        nameTextStyle: { fontSize: 9.5, color: '#6B7280' },\n        axisLine: { show: false },\n        axisTick: { show: false },\n        splitLine: { lineStyle: { color: '#F0EFF3' } },\n        axisLabel: { fontSize: 10, color: '#9A97A1' },\n      },\n      series: [\n        {\n          type: 'boxplot',\n          data: items.map((it) => ({\n            value: [it.min, it.q1, it.med, it.q3, it.max],"
  },
  {
    "name": "DonutChart",
    "label": "可视化看板",
    "dir": "src/components/charts/DonutChart.jsx",
    "file": "src/components/charts/DonutChart.jsx",
    "lang": "jsx",
    "lines": 63,
    "code": "// 环形图（echarts）：房间状态分布\nimport React, { useMemo } from 'react'\nimport ReactECharts from 'echarts-for-react'\n\n/**\n * @param {Array}    items [{ k, n, v, c }]\n * @param {function} onPick (item) => void\n * @param {number}   size\n */\nexport default function DonutChart({ items = [], center, centerSub = '房间', onPick, height = 150 }) {\n  const option = useMemo(\n    () => ({\n      animation: false,\n      tooltip: { show: false },\n      legend: {\n        show: false,\n      },\n      series: [\n        {\n          type: 'pie',\n          radius: ['58%', '86%'],\n          center: ['50%', '50%'],\n          avoidLabelOverlap: false,\n          label: { show: false },\n          labelLine: { show: false },\n          data: items.map((it) => ({\n            name: it.n,\n            value: it.v,\n            itemStyle: { color: it.c, cursor: 'pointer' },\n            k: it.k,\n          })),\n        },\n      ],\n      graphic: [\n        {\n          type: 'text',\n          left: 'center',\n          top: '40%',\n          style: { text: String(center ?? ''), fontSize: 21, fontWeight: 700, fill: '#1D1B20', textAlign: 'center' },\n        },\n        {\n          type: 'text',\n          left: 'center',\n          top: '60%',\n          style: { text: centerSub, fontSize: 10, fill: '#9A97A1', textAlign: 'center' },\n        },\n      ],\n    }),\n    [items, center, centerSub]\n  )\n\n  const onEvents = useMemo(\n    () => ({\n      click: (p) => {\n        if (onPick) onPick({ k: p.data.k, n: p.name, v: p.value, c: p.color })\n      },\n    }),\n    [onPick]\n  )\n"
  },
  {
    "name": "HBarChart",
    "label": "可视化看板",
    "dir": "src/components/charts/HBarChart.jsx",
    "file": "src/components/charts/HBarChart.jsx",
    "lang": "jsx",
    "lines": 87,
    "code": "// 横向条形图（echarts）：达标率对比\nimport React, { useMemo } from 'react'\nimport ReactECharts from 'echarts-for-react'\n\n/**\n * @param {Array}    items [{ n, v, c, sub }]\n * @param {number}   min\n * @param {number}   max\n * @param {number}   refLine 参考线数值（勿用 ref，会被 React 保留字吞掉）\n * @param {function} onPick  (item) => void\n * @param {number}   rowH\n */\nexport default function HBarChart({ items = [], min = 60, max = 100, refLine, onPick, rowH = 26, height }) {\n  const option = useMemo(\n    () => ({\n      animation: false,\n      grid: { left: 150, right: 58, top: 8, bottom: 22 },\n      tooltip: {\n        trigger: 'item',\n        backgroundColor: 'rgba(29,27,32,.94)',\n        borderWidth: 0,\n        padding: [6, 9],\n        textStyle: { color: '#fff', fontSize: 11.5 },\n        formatter: (p) => `${p.name}<br/>达标率 ${p.value}%`,\n      },\n      xAxis: {\n        type: 'value',\n        min,\n        max,\n        axisLine: { show: false },\n        axisTick: { show: false },\n        splitLine: { lineStyle: { color: '#F0EFF3' } },\n        axisLabel: { show: false },\n      },\n      yAxis: {\n        type: 'category',\n        inverse: true,\n        data: items.map((it) => it.n),\n        axisLine: { show: false },\n        axisTick: { show: false },\n        axisLabel: { fontSize: 11.5, color: '#5F5C66' },\n      },\n      series: [\n        {\n          type: 'bar',\n          data: items.map((it) => ({\n            value: it.v,\n            itemStyle: { color: it.c || '#8B5CF6', borderRadius: [4, 4, 4, 4], cursor: 'pointer' },\n            it,\n          })),\n          barWidth: rowH - 6,\n          showBackground: true,\n          backgroundStyle: { color: '#F5F4F7', borderRadius: [4, 4, 4, 4] },\n          label: {\n            show: true,\n            position: 'right',\n            formatter: (p) => p.value.toFixed(1) + '%',\n            fontSize: 11.5,\n            fontWeight: 650,\n            color: '#1D1B20',"
  },
  {
    "name": "PeakBadge",
    "label": "PeakBadge",
    "dir": "src/components/charts/PeakBadge.jsx",
    "file": "src/components/charts/PeakBadge.jsx",
    "lang": "jsx",
    "lines": 28,
    "code": "// 趋势图「峰值摘要」徽标 —— 显示在图表**右上方、绘图区之外**。\n//\n// ★ 2026-10-12 用户要求：峰值原来画在绘图区里（markArea 的 insideTopLeft 标签），\n//   压在曲线正上方，多段报警时互相挤压、还挡住色带与网格。\n//   现在移到图外右上角单独成块：明显展示，且**完全不占用绘图区**。\n//\n// 数据来自 `env.js` 的 `peaksOf()`（把 deriveMarks 的各报警段汇总成全窗口最严重的点）。\n//\n// ★ `peaks == null`（整个窗口没有任何越限点）时**整个组件不渲染**：\n//   没有峰值就没有「峰值模块」，不该在标题行留一个写着「无越限」的空壳 ——\n//   那既占位、又是句没有信息量的废话。调用方不必写 `peaks && ...`。\n//\n// ★ 数值一律走 `@/utils/number` 的 `fmtNum`（默认 1 位小数 = 全站温湿度口径），\n//   不在组件里裸写 toFixed —— 否则这里会出现「29.4℃」旁边跟一个「1.4」两种精度。\nimport { fmtNum } from '@/utils/number'\n\nexport default function PeakBadge({ peaks, className = '' }) {\n  // 无报警段 = 没有峰值可展示 → 整块不渲染（而不是显示「无越限」占位）\n  if (!peaks) return null\n  return null\n  return (\n    <span className={'peak-badge' + (className ? ' ' + className : '')}>\n      <span className=\"pb-k\">峰值</span>\n      <span className=\"pb-v\">{fmtNum(peaks.peak)}{peaks.unit}</span>\n      <span className=\"pb-x\">超限 {fmtNum(peaks.dev)}{peaks.unit}</span>\n    </span>\n  )\n}"
  },
  {
    "name": "TrendChart",
    "label": "可视化看板",
    "dir": "src/components/charts/TrendChart.jsx",
    "file": "src/components/charts/TrendChart.jsx",
    "lang": "jsx",
    "lines": 242,
    "code": "// 趋势折线 / 面积图（echarts）\n// 能力对齐原型 Charts.line：双 Y 轴、标准色带 + 上下限虚线段、报警段竖向高亮、缺测断开、\n// 超标点强调、自定义 tooltip。\nimport React, { useMemo } from 'react'\nimport ReactECharts from 'echarts-for-react'\nimport { badLabelIdx } from '@/utils/chart'\n\n/**\n * @param {object}   props\n * @param {Array}    props.series    [{ name, color, data:[number|null], axis:'l'|'r', width, opacity, area }]\n * @param {object}   props.yL        { min, max, unit }\n * @param {object}   props.yR        { min, max, unit }\n * @param {Array}    props.bands     上下限区域 [{ lo, hi, fill, op, line, dash, width, lineOp }]\n *    · lo / hi 可传 **常量** 或 **等长数组**——传数组即「上下限随数据动态变化」\n *      （窗口内阈值被调整、或每个采集点各有自己的限值，都能直接喂进来）\n *    · line 给颜色，就在 lo / hi 两处画 **虚线段**（上下限标识线）；dash:false 改画实线\n *    · fill + op 为该区间的填充色与透明度\n * @param {Array}    props.marks     报警段 [{ from, to, confirmed, fill, pkIdx, pk, dev, op }] 类目索引\n *   · fill 承载「已确认(红) / 瞬时(橙)」；pkIdx/pk/dev 供抽稀时豁免峰值点\n * @param {Array}    props.xTicks    [{ i, label }]\n * @param {function} props.tip       返回 tooltip HTML 的函数 (dataIndex) => string\n * @param {function} props.isBad     (index, value, series) => boolean\n * @param {boolean}  props.dots\n * @param {boolean}  props.labelBad\n * @param {number}   props.height\n */\nexport default function TrendChart({\n  series = [],\n  yL,\n  yR,\n  bands = [],\n  marks = [],\n  xTicks = [],\n  tip,\n  isBad,\n  dots = false,\n  labelBad = false,\n  area = false,\n  height = 200,\n}) {\n  const option = useMemo(() => {\n    const n = series[0]?.data?.length || 0\n    // ★ 单点窗口兜底（09-28）：只有 1 个采集点时，上下限色带（堆叠面积至少要两点连线才有填充）\n    // 和报警 markArea（from==to 宽度为 0）都会坍缩成不可见，图上只剩一个孤点。\n    // 给类目轴补 1 个「幻影类目」把带宽撑开：真实曲线数据长度不变（幻影位上没有曲线点），\n    // 幻影位不产生 x 轴标签、tooltip 不响应。\n    const xCnt = Math.max(n, 2)\n    const tickMap = {}\n    xTicks.forEach((t) => {\n      tickMap[t.i] = t.label\n    })\n\n    const yAxis = []\n    const buildAxis = (a, position) => ({\n      type: 'value',\n      position,\n      min: a.min,\n      max: a.max,\n      name: a.unit,\n      nameTextStyle: { fontSize: 9.5, color: position === 'right' ? '#9CA3AF' : '#6B7280', padding: [0, 0, 0, 0] },"
  },
  {
    "name": "Card",
    "label": "Card",
    "dir": "src/components/common/Card.jsx",
    "file": "src/components/common/Card.jsx",
    "lang": "jsx",
    "lines": 43,
    "code": "// 统一的卡片容器：标题区（card__hd）+ 内容区（card__bd）。\n// 用法：\n//   <Card title=\"标题\" sub=\"副标题\" extra={<Button/>}>内容</Card>\n//   <Card>仅内容（无标题区，仍包 card__bd）</Card>\n//   <Card noBody style={{ padding: 0 }}>自定义内部布局（如内嵌 Tabs）</Card>\nimport React from 'react'\n\nexport default function Card({\n  title,\n  sub,\n  extra,\n  pushExtra = false,\n  extraStyle,\n  children,\n  className = '',\n  style,\n  bodyStyle,\n  bodyClassName = '',\n  noBody = false,\n}) {\n  const hasHead = title || sub || extra\n  return (\n    <div className={'card' + (className ? ' ' + className : '')} style={style}>\n      {hasHead && (\n        <div className=\"card__hd\">\n          {title && <h3>{title}</h3>}\n          {sub && <span className=\"card__sub\">{sub}</span>}\n          {extra && (\n            <span style={{ ...(pushExtra ? { marginLeft: 'auto' } : {}), ...extraStyle }}>{extra}</span>\n          )}\n        </div>\n      )}\n      {noBody ? (\n        children\n      ) : (\n        <div className={'card__bd' + (bodyClassName ? ' ' + bodyClassName : '')} style={bodyStyle}>\n          {children}\n        </div>\n      )}\n    </div>\n  )\n}\n"
  },
  {
    "name": "CascadeScope",
    "label": "CascadeScope",
    "dir": "src/components/common/CascadeScope.jsx",
    "file": "src/components/common/CascadeScope.jsx",
    "lang": "jsx",
    "lines": 109,
    "code": "// 全站统一的范围级联控件组：楼栋 → 楼层 → 科室，外加统一的关键词搜索框。\n//\n// 「联动」在这里对用户是可见的：每个候选项右侧实时显示该范围内的房间数，\n// 切换上级后下级的候选集合与计数立刻收敛重算；选中框内只回显名称本身（labelRender），\n// 下拉项才是「名称 + 计数」两栏排版（optionRender）。\nimport React from 'react'\nimport { Select, Input } from 'antd'\nimport { log } from '@/utils/log'\n\nfunction Row({ name, n, unit }) {\n  return (\n    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>\n      <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</span>\n      {n !== undefined && (\n        <span style={{ color: 'var(--text-3)', fontSize: 11, flex: '0 0 auto' }}>\n          {n} {unit}\n        </span>\n      )}\n    </div>\n  )\n}\n\nconst only = (x) => <span>{x}</span>\n\nexport default function CascadeScope({\n  scope,\n  showBuilding = true,\n  showFloor = true,\n  showDept = true,\n  unit = '间',\n  widths = { building: 132, floor: 112, dept: 124 },\n  search = true,\n  searchWidth = 240,\n  searchPlaceholder = '搜索房间 / 编号 / 责任人 / 科室',\n  hitCount,\n  total,\n  hitUnit = '间',\n  // 是否显示「命中 N / M 间」提示。\n  // 默认 true（与本组件 showDept / search 的开关风格一致），调用方传 false 即可整体隐藏；\n  // 即使 showHit 为 true，hitCount 未传时依旧不渲染——两条判断是「与」的关系。\n  showHit = true,\n}) {\n  const { v, patch, setKw, buildingOpts, floorOpts, deptOpts } = scope\n\n  const common = (opts, width, placeholder) => ({\n    allowClear: true,\n    showSearch: true,\n    optionFilterProp: 'kw',\n    style: { width },\n    placeholder,\n    options: opts.map((o) => ({ ...o, kw: o.value })),\n    optionRender: (o) => <Row name={o.value} n={o.data.n} unit={unit} />,\n    labelRender: (o) => only(o.value),\n  })\n\n  return (\n    <>\n      {showBuilding && (\n        <Select\n          {...common(buildingOpts, widths.building, '全部楼栋')}"
  },
  {
    "name": "DictInput",
    "label": "DictInput",
    "dir": "src/components/common/DictInput.jsx",
    "file": "src/components/common/DictInput.jsx",
    "lang": "jsx",
    "lines": 47,
    "code": "// 台账字典联想输入框（楼栋 / 楼层 / 科室通用）\n//\n// 形态是**输入框**：直接键入即可，不强制从下拉里挑一个（区别于 Select）。\n//   · 联想项来自接口（services/env.js 的 fetchRoomOptions），不是前端硬编码常量；\n//   · 键入字典里没有的值也合法 —— 这里只把它标成「新值」，不立刻落库。\n//\n// 新值的登记统一发生在抽屉的「保存」动作里（见 ConfigCenter 的 save）：\n//   每次保存前先 GET 最新的楼栋 / 楼层 / 科室 → 缺失项逐个 POST 登记 → 全量字典刷回联想项。\n// 这样一次新增房间只写一次字典，用户在输入过程中打错的中间态不会污染台账字典。\nimport React from 'react'\nimport { AutoComplete } from 'antd'\n\nexport default function DictInput({\n  value,\n  onChange,\n  options = [],\n  placeholder,\n  disabled = false,\n  className = '',\n}) {\n  const kw = (value || '').trim()\n  const k = kw.toLowerCase()\n  // 本地过滤：AutoComplete 的输入值就是当前 value，但结果里还要塞一条「新值」提示，\n  // 所以自己过滤、关掉内置的 filterOption（否则那条提示项会被过滤掉）。\n  const matched = k ? options.filter((o) => o.toLowerCase().indexOf(k) >= 0) : options\n  const items = matched.map((o) => ({ value: o }))\n  // 大小写不同但字面相同（如输入 1f、字典里是 1F）算已存在，不提示「新值」——\n  // 免得台账字典里攒出 1f / 1F 两条；保存时会把输入规范成字典里的那种写法。\n  const exists = options.some((o) => o.toLowerCase() === k)\n  if (kw && !exists) {\n    items.push({ value: kw, label: <span className=\"dict-new\">「{kw}」为新值，保存时自动登记进台账字典</span> })\n  }\n\n  return (\n    <AutoComplete\n      className={'dict-input' + (className ? ' ' + className : '')}\n      value={value || ''}\n      onChange={(v) => onChange(v === undefined || v === null ? '' : v)}\n      options={items}\n      filterOption={false}\n      placeholder={placeholder || '可直接输入新值'}\n      disabled={disabled}\n      allowClear\n    />\n  )\n}\n"
  },
  {
    "name": "EmptyState",
    "label": "EmptyState",
    "dir": "src/components/common/EmptyState.jsx",
    "file": "src/components/common/EmptyState.jsx",
    "lang": "jsx",
    "lines": 12,
    "code": "// 空状态占位：图标 + 文案。icon 默认 🔍；g 用于成功态（绿色大图标）。\nimport React from 'react'\n\nexport default function EmptyState({ icon = '🔍', text, g = false, className = '' }) {\n  return (\n    <div className={'empty' + (className ? ' ' + className : '')}>\n      <div className={'big' + (g ? ' g' : '')}>{icon}</div>\n      {text}\n    </div>\n  )\n}\n"
  },
  {
    "name": "FilterChips",
    "label": "FilterChips",
    "dir": "src/components/common/FilterChips.jsx",
    "file": "src/components/common/FilterChips.jsx",
    "lang": "jsx",
    "lines": 30,
    "code": "// 通用筛选 chips：多选（multi）或单选（单选值用 '' 表示清空）。\n// options: [{ value, label, cls? }]；option 带 cls 时渲染带色圆点（如状态色 ok/alarm/offline）。\nimport React from 'react'\nimport { log } from '@/utils/log'\n\nexport default function FilterChips({ options, value, onChange, multi = true, className = '', scope = '筛选标签' }) {\n  const isOn = (v) => (multi ? value.includes(v) : value === v)\n  const onChip = (v) => {\n    const next = multi ? (value.includes(v) ? value.filter((x) => x !== v) : [...value, v]) : value === v ? '' : v\n    const label = (options.find((o) => o.value === v) || {}).label ?? v\n    log(scope, `点击筛选项「${label}」→`, next === '' || (Array.isArray(next) && !next.length) ? '（全部 / 已清空）' : next)\n    onChange(next)\n  }\n  return (\n    <div className={'chips' + (className ? ' ' + className : '')}>\n      {options.map((o) => (\n        <button\n          key={String(o.value)}\n          type=\"button\"\n          className={'chip chip--' + (o.cls || '') + (isOn(o.value) ? ' is-on' : '')}\n          onClick={() => onChip(o.value)}\n        >\n          {o.cls && <i className={'dot dot--' + o.cls} />}\n          {o.label}\n        </button>\n      ))}\n    </div>\n  )\n}\n"
  },
  {
    "name": "InfoGrid",
    "label": "InfoGrid",
    "dir": "src/components/common/InfoGrid.jsx",
    "file": "src/components/common/InfoGrid.jsx",
    "lang": "jsx",
    "lines": 16,
    "code": "// key / value 信息网格（.info-grid）。items: [[key, value], ...]\nimport React from 'react'\n\nexport default function InfoGrid({ items, className = '' }) {\n  return (\n    <div className={'info-grid' + (className ? ' ' + className : '')}>\n      {items.map(([k, v], i) => (\n        <div key={i}>\n          <div className=\"k\">{k}</div>\n          <div className=\"v\">{v}</div>\n        </div>\n      ))}\n    </div>\n  )\n}\n"
  },
  {
    "name": "MetricVal",
    "label": "MetricVal",
    "dir": "src/components/common/MetricVal.jsx",
    "file": "src/components/common/MetricVal.jsx",
    "lang": "jsx",
    "lines": 23,
    "code": "// 温湿度数值展示（.val-cell）：\n//  - value 为 null / undefined 时显示「—」（缺测 / 离线）\n//  - alarm 为 true 时加 is-alarm 标红，并可附带超出量 exceed\n//  - color 直接控制数值颜色（如按报警级别着色）\nimport React from 'react'\nimport { fmtNum } from '@/utils/number'\n\nexport default function MetricVal({ value, unit, alarm = false, exceed = null, color, className = '' }) {\n  if (value === null || value === undefined) {\n    return <span className={'val-cell is-off' + (className ? ' ' + className : '')}>—</span>\n  }\n  return (\n    <span\n      className={'val-cell' + (alarm ? ' is-alarm' : '') + (className ? ' ' + className : '')}\n      style={color ? { color } : undefined}\n    >\n      {fmtNum(value)}\n      <span className=\"u\">{unit}</span>\n      {exceed != null && <span className=\"ex\">{exceed}</span>}\n    </span>\n  )\n}\n"
  },
  {
    "name": "PageHeader",
    "label": "PageHeader",
    "dir": "src/components/common/PageHeader.jsx",
    "file": "src/components/common/PageHeader.jsx",
    "lang": "jsx",
    "lines": 30,
    "code": "// 页面级页头 / 面包屑：标题 + 右侧说明或操作区。\n// RoomDetail 等带返回链接的用法通过 back={{ label, onClick }} 传入。\nimport React from 'react'\nimport { log } from '@/utils/log'\n\nexport default function PageHeader({ title, extra, back, children, className = '' }) {\n  return (\n    <div className={'crumb' + (className ? ' ' + className : '')}>\n      {back && (\n        <>\n          <a\n            onClick={() => {\n              log('页头', `点击返回「${back.label}」`)\n              back.onClick()\n            }}\n          >\n            ‹ {back.label}\n          </a>\n          <span>/</span>\n        </>\n      )}\n      {title && <b>{title}</b>}\n      {children}\n      {extra && (\n        <span style={{ marginLeft: 'auto', fontSize: 11.5, color: 'var(--text-3)' }}>{extra}</span>\n      )}\n    </div>\n  )\n}\n"
  },
  {
    "name": "SecTitle",
    "label": "SecTitle",
    "dir": "src/components/common/SecTitle.jsx",
    "file": "src/components/common/SecTitle.jsx",
    "lang": "jsx",
    "lines": 12,
    "code": "// 区块小标题（.sec-title）。extra 默认推到右侧，用于「启用叠加」等行内操作。\nimport React from 'react'\n\nexport default function SecTitle({ children, extra, className = '' }) {\n  return (\n    <div className={'sec-title' + (className ? ' ' + className : '')}>\n      {children}\n      {extra && <span style={{ marginLeft: 'auto' }}>{extra}</span>}\n    </div>\n  )\n}\n"
  },
  {
    "name": "StatusBadge",
    "label": "StatusBadge",
    "dir": "src/components/common/StatusBadge.jsx",
    "file": "src/components/common/StatusBadge.jsx",
    "lang": "jsx",
    "lines": 22,
    "code": "// 两类通用状态徽标，复用于报警级别、处置状态。\nimport React from 'react'\nimport { aLvl } from '@/services/env'\n\n// 报警级别徽标（温度/湿度超标 or 设备离线）。withDot 默认带前导彩色小圆点，与全站状态点一致。\nexport function AlarmLevelBadge({ alarm, className = '', withDot = true }) {\n  const lv = aLvl(alarm)\n  return (\n    <span className={`badge badge--${lv.c}${className ? ' ' + className : ''}`}>\n      {withDot && <i className={'dot dot--' + lv.c} />}\n      {lv.n}\n    </span>\n  )\n}\n\n// 处置状态徽标：0 未确认 / 1 待处理 / 2 已关闭\nexport function HandleStatusBadge({ status, className = '' }) {\n  if (status === 2) return <span className={'badge badge--ok' + (className ? ' ' + className : '')}>已关闭</span>\n  if (status === 1) return <span className={'badge badge--brand' + (className ? ' ' + className : '')}>待处理</span>\n  return <span className={'badge badge--alarm' + (className ? ' ' + className : '')}>未确认</span>\n}\n"
  },
  {
    "name": "Shell",
    "label": "Shell",
    "dir": "src/components/layout/Shell.jsx",
    "file": "src/components/layout/Shell.jsx",
    "lang": "jsx",
    "lines": 209,
    "code": "// 全局外壳 · 模块头（系统状态 / 同步时间 / 模块页签）+ 内容区 + 页脚\nimport React, { useContext, useEffect, useMemo, useState } from 'react'\nimport { Outlet, useLocation, useNavigate } from 'react-router-dom'\nimport { Tooltip } from 'antd'\nimport { ReloadOutlined, LogoutOutlined } from '@ant-design/icons'\nimport { AppContext } from '@/context/index'\nimport { fetchKpi, USER, RBAC_ENABLED, doLogout } from '@/services/env'\nimport { fmtHM, now } from '@/utils/date'\nimport { log } from '@/utils/log'\n// 页签 / 跳转路径集中在 @/constants/routes；ROOM_PREFIX 用于「在不在房间详情」的判断\nimport { ROUTES, ROOM_PREFIX } from '@/constants/routes'\n\nconst TABS = [\n  { key: 'workbench', label: '监控工作台', path: ROUTES.DASHBOARD },\n  // { key: 'report', label: '报表中心', path: ROUTES.REPORT },\n  // { key: 'alarm', label: '报警记录', path: ROUTES.ALARMS },\n  { key: 'config', label: '配置中心', path: ROUTES.CONFIG },\n]\n\nfunction tabOf(pathname) {\n  if (pathname.startsWith(ROOM_PREFIX)) return 'workbench'\n  const hit = TABS.find((t) => pathname.startsWith(t.path))\n  return hit ? hit.key : 'workbench'\n}\n\n/**\n * 外壳只用的 KPI 兜底值。字段与 `mapKpi` 输出的子集对齐（外壳就用这四项），\n * 取数失败时页面按全 0 渲染，不会出现 undefined 拼进文案。\n */\nconst EMPTY_KPI = { total: 0, alarm: 0, offline: 0, pendingAlarmCount: 0, buildings: 0 }\n\nexport default function Shell() {\n  const navigate = useNavigate()\n  const location = useLocation()\n  const { bump, toast, modal, version } = useContext(AppContext)\n  const [tipOff, setTipOff] = useState(false)\n  const [lastRefresh, setLastRefresh] = useState(0)\n\n  const active = tabOf(location.pathname)\n\n  // 外壳只认 KPI 一个数 —— 头部「未闭环 N 条」角标由 KPI 的 pendingAlarmCount 直接给出，\n  // 不再另拉 /alarm-records/pending：那属于「待处置栏」的数据，不该在全局外壳里打一遍\n  // （外壳对所有页面常驻，等于每次进任何页面都多一个请求，且与工作台那次重复）。\n  // version 变化时重取（bump / 写操作成功后），加载期间按全 0 渲染，不会闪错。\n  const [kpi, setKpi] = useState(EMPTY_KPI)\n  useEffect(() => {\n    let on = true\n    ;(async () => {\n      try {\n        const k = await fetchKpi()\n        if (on) setKpi(k || EMPTY_KPI)\n      } catch (e) {\n        console.warn('[外壳] 取 KPI 失败:', e?.message || e)\n      }\n    })()\n    return () => {\n      on = false\n    }\n  }, [version])\n"
  },
  {
    "name": "RoomStatusBadge",
    "label": "房间管理",
    "dir": "src/components/rooms/RoomStatusBadge.jsx",
    "file": "src/components/rooms/RoomStatusBadge.jsx",
    "lang": "jsx",
    "lines": 13,
    "code": "// 房间状态徽标（badge 形态，用于房间详情 hero 等）：状态点 + 名称。\nimport React from 'react'\nimport { S, S_NAME, S_CLS } from '@/services/env'\n\nexport default function RoomStatusBadge({ status, className = '' }) {\n  return (\n    <span className={`badge badge--${S_CLS[status]}${className ? ' ' + className : ''}`}>\n      <i className={'dot dot--' + S_CLS[status]} />\n      {S_NAME[status]}\n    </span>\n  )\n}\n"
  },
  {
    "name": "RoomStatusCell",
    "label": "房间管理",
    "dir": "src/components/rooms/RoomStatusCell.jsx",
    "file": "src/components/rooms/RoomStatusCell.jsx",
    "lang": "jsx",
    "lines": 15,
    "code": "// 监控工作台表格「状态」列单元格：状态点 + 名称 + 未确认标。\nimport React from 'react'\nimport { S, S_NAME, S_CLS } from '@/services/env'\n\nexport default function RoomStatusCell({ room, className = '' }) {\n  const pend = room.alarmStatus === S.ALARM && room.ackState === 0\n  return (\n    <div className={'cell-status' + (className ? ' ' + className : '')}>\n      <i className={'dot dot--' + S_CLS[room.alarmStatus]} />\n      <span className=\"st-name\" style={{ color: `var(--${S_CLS[room.alarmStatus]})` }}>{S_NAME[room.alarmStatus]}</span>\n      {pend && <span className=\"tag-unclosed\">未确认</span>}\n    </div>\n  )\n}\n"
  },
  {
    "name": "RoomValCell",
    "label": "房间管理",
    "dir": "src/components/rooms/RoomValCell.jsx",
    "file": "src/components/rooms/RoomValCell.jsx",
    "lang": "jsx",
    "lines": 49,
    "code": "// 监控工作台表格「温度 / 湿度」列单元格：\n//  含离线、超标判定与超出量提示（超出标准多少）。\nimport React from 'react'\nimport { S, metricAlarmOf } from '@/services/env'\nimport { fmtNum } from '@/utils/number'\n\nexport default function RoomValCell({ room, which, className = '' }) {\n  const isT = which === 't'\n  const v = room.latest ? (isT ? room.latest.t : room.latest.h) : null\n  const u = isT ? '℃' : '%RH'\n  // 离线（或还没上报）不显示数值。原来这里写的是 `alarmStatus === OFFLINE && st === OFFLINE`，\n  // 而 `statusT / statusH` 就是 `alarmStatus` 的同值别名 —— 条件恒等于只看房间状态，故直接读它。\n  // 用 `v == null` 一次覆盖 null 与 undefined（表格排序侧 valOf 也是这个口径，两者必须一致）。\n  if (v === null || v === undefined || room.alarmStatus === S.OFFLINE) {\n    return (\n      <span className={'val-cell is-off' + (className ? ' ' + className : '')}>\n        — <span className=\"u\">{u}</span>\n      </span>\n    )\n  }\n  /**\n   * ★ 标红 = **该指标自己**在 `activeAlarms` 里有活跃报警记录（2026-09-23 用户要求）。\n   *\n   * 旧实现看的是房间级状态（`statusT / statusH`，即 `alarmStatus` 的别名），于是一间房\n   * 只有温度报警时，湿度这一格也跟着红，并且下面那段「超出量」还会给湿度编一个数字：\n   * 湿度 45.68、标准 35–75（明明在区间内），旧代码打印 `10.68%RH` —— 它把「到下界的距离」\n   * 当成了超标量（只有值低于下界时才是负数，那种情况反而更像「负超标」）。\n   * 没有对应报警记录时**不标红**（按外面的数据判断，即正常色）。\n   */\n  const alarm = metricAlarmOf(room, isT ? 't' : 'h')\n  let ex = null\n  if (alarm) {\n    const lo = isT ? room.std.tMin : room.std.hMin\n    const hi = isT ? room.std.tMax : room.std.hMax\n    // 只在与阈值比较后才谈「超出量」：`v` 落在区间内（报警还挂着、值已回升）时不再编一个数出来\n    const over = v > hi ? v - hi : v < lo ? v - lo : null\n    if (over !== null) {\n      ex = <span className=\"ex\">{(over > 0 ? '+' : '') + fmtNum(over) + u}</span>\n    }\n  }\n  return (\n    <span className={'val-cell ' + (alarm ? 'is-alarm ' : '') + className}>\n      {fmtNum(v)}\n      <span className=\"u\">{u}</span>\n      {ex}\n    </span>\n  )\n}\n"
  },
  {
    "name": "index.html",
    "label": "首页 / 工作台",
    "dir": "index.html",
    "file": "index.html",
    "lang": "html",
    "lines": 18,
    "code": "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n\n<head>\n  <meta charset=\"UTF-8\" />\n  <link rel=\"icon\" href=\"/favicon.ico\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n  <meta name=\"description\" content=\"医院环境温湿度监测中央平台 —— 实时监控、报警处置、达标率报表与房间台账配置\" />\n  <title>环境温湿度监控中央平台</title>\n</head>\n\n<body>\n  <div id=\"root\"></div>\n  <script type=\"module\" src=\"/src/main.jsx\"></script>\n</body>\n\n</html>\n"
  }
]

export default PROJECT_SOURCES

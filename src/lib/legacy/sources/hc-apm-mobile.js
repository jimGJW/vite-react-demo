/**
 * lib/legacy/sources/ · hc-apm-mobile 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 hc-apm-mobile，正文已在扫描阶段完成脱敏。
 * 共 143 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "CSRsurvey",
    "label": "CSRsurvey",
    "dir": "src/containers/CSRsurvey",
    "file": "src/containers/CSRsurvey/index.js",
    "lang": "js",
    "lines": 192,
    "code": "import React, { useEffect, useState } from 'react'\nimport FormBuilder from 'antd-form-builder'\nimport { Form, Button, Icon, Spin, Modal } from 'antd'\nimport './index.less'\nimport { rest, urls, util } from '@/constants'\nimport { formConfig, infoConfig } from './config.js'\nimport moment from 'moment'\nimport { setShareInfo } from '@/actions/jsApi'\nimport Share from '@/components/Share'\n\nconst CSRsurvey = props => {\n  const { srNumber, shareUserId, surveyId } = props.location.query\n  const [type, setType] = useState('CR')\n  const [uid, setUid] = useState()\n  const [inValid, setInvalid] = useState(false)\n  const [isDone, setIsDone] = useState(false)\n  const [loading, setLoading] = useState(true)\n  const [basicInfo, setBasicInfo] = useState({})\n  const [showShare, setShowShare] = useState(false)\n\n  useEffect(() => {\n    if (srNumber) {\n      getStatus()\n      shareInfo()\n    }\n  }, [srNumber])\n\n  useEffect(() => {\n    if (srNumber && uid) {\n      if (props.location.state && props.location.state.from && props.location.state.from === 'list') {\n        setShowShare(true)\n      } else if (surveyId) {\n        util.log({\n          uid,\n          type: '调查问卷访问', \n          target: `surveyId:${surveyId}${shareUserId ? `&shareUserId:${shareUserId}` : ''}`\n        })\n        const { loginName } = util.myself().userAccount\n        rest.post(urls.surveryActivity, { loginName, surveyId, shareUserId, type: 2 }) // 1转发，2查看\n      }\n    }\n  }, [srNumber, uid])\n\n  const getInfo = () => {\n    rest.get(`${urls.getSurveryInfo}/${srNumber}`).then(res => {\n      if (res) {\n        setBasicInfo(res)\n        res.assetUid && setUid(res.assetUid)\n        res.srType && setType(res.srType)\n      }\n      setLoading(false)\n    })\n  }\n\n  // 分享设置\n  const shareInfo = () => {\n    let config = {\n      title: '资产智管家-工单已完结',\n      desc: '为给您提供更好的体验，请留下您的评价~'\n    }"
  },
  {
    "name": "FE",
    "label": "FE",
    "dir": "src/containers/FE",
    "file": "src/containers/FE/report.js",
    "lang": "js",
    "lines": 351,
    "code": "import React, { useState, useEffect } from 'react'\nimport { rest } from '../../constants'\nimport { useQuery } from '../ib/hooks'\nimport { Collapse, Input } from 'antd';\nimport moment from 'moment'\nconst { Panel } = Collapse;\nimport { Tabs, Accordion, SegmentedControl, Icon } from 'antd-mobile';\n\nimport headerImg from './images/bitmap.png'\nimport DataCard from './common/DataCard'\nimport RegList from './common/RegList'\nimport BindItem from './common/BindItem'\nimport TeamData from './common/TeamData'\nimport \"./report.less\"\n\nfunction Report(props) {\n  const reports = useReport();\n\n  return (\n    <div className=\"fe-report\">\n      <div className=\"report-header\">\n        <img src={headerImg} />\n        {reports.isZoneMgr || reports.isRgm ? <div className=\"header-data\">\n          <div className=\"total-num\">\n            设备总数<br /><span>{reports.formatNumber(reports.myData.assetSum)}</span>\n          </div>\n          <div className=\"y-num\">\n            昨日新增贴码数<br /><span>{reports.formatNumber(reports.myData.yestPosteCodeNo)}</span>\n          </div>\n          <div className=\"y-iv-num\">\n            昨日新增邀请数<br /><span>{reports.formatNumber(reports.myData.yestInvitationNo)}</span>\n          </div>\n        </div> : <div className=\"header-data\">\n            <div className=\"total-num\">\n              设备总数<br /><span>{reports.formatNumber(reports.myData.assetSum)}</span>\n            </div>\n          </div>}\n      </div>\n      <div className=\"report-wrap\">\n        <Tabs tabs={reports.tabs}\n          initialPage={Number(reports.tab)}\n          page={Number(reports.tab)}\n          onChange={(tab, index) => { reports.changeTabs(index) }}\n          tabBarTextStyle={{ fontSize: '16px' }}\n          tabBarUnderlineStyle={{ borderColor: '#51BDDF', borderWidth: '2px' }}\n          tabBarActiveTextColor='#2B2D2E'\n        >\n          <div className=\"tabs-cont\">\n            {(reports.isZoneMgr || reports.isRgm) && <SegmentedControl values={['当季', '累计']} selectedIndex={Number(reports.dataType)} onChange={(e) => { reports.changeDataType(e.nativeEvent.selectedSegmentIndex) }} />}\n            {reports.viewMyDataDom()}\n          </div>\n          <div className=\"tabs-cont\">\n            {reports.invData.length > 0 ? <Collapse accordion={true} bordered={false} expandIconPosition=\"right\">\n              {reports.invData.map((item, index) => {\n                return (\n                  <Panel header={<div className=\"hospital-name\">{item.hospitalName}</div>} extra={<span>{`${item.bindingsNo}/${item.bindingsSum}`}</span>} key={item.ucmId}>\n                    <RegList key={`rel-${item.ucmId}`} id={item.ucmId}></RegList>\n                  </Panel>)\n              })}\n            </Collapse> : <div style={{ textAlign: 'center' }}>暂无注册信息</div>}"
  },
  {
    "name": "FaqCenter",
    "label": "FaqCenter",
    "dir": "src/containers/FaqCenter",
    "file": "src/containers/FaqCenter/FaqCenter.js",
    "lang": "js",
    "lines": 254,
    "code": "import React, { useEffect, useState, useMemo, useRef } from 'react'\nimport './FaqCenter.less'\nimport { urls } from '@/constants'\nimport { browserHistory as history } from 'react-router'\n\nconst FaqCenter = props => {\n  const [showGroups, setShowGroups] = useState({\n    deviceInfo: false,\n    pmOrder: false,\n    pmReport: false,\n    repairEvent: false,\n    study: false,\n    guide: false,\n    quora: false\n  })\n  const link =\n    'https://gehcsservice.gehealthcare.cn/#/pages/GEgzh/customernew'\n\n  const questions = [\n    {\n      key: 'deviceInfo',\n      question: '如何查询设备信息？',\n      answer: (\n        <div>\n          <div>\n            您可点击{' '}\n            <a\n              className=\"link\"\n              onClick={() => {\n                history.push('/wx/ib/device?isShowFavorites=false')\n              }}\n            >\n              资产列表\n            </a>{' '}\n            查询您需要的设备信息。\n          </div>\n          <div>您也可在微工作台首页找到资产列表入口，点击进入并查询。</div>\n        </div>\n      )\n    },\n    {\n      key: 'pmOrder',\n      question: '如何查询设备工单？',\n      answer: (\n        <div>\n          <div>\n            您可点击{' '}\n            <a\n              className=\"link\"\n              onClick={() => {\n                history.push('/wx/ib/list/repair?isShowFavorites=false')\n              }}\n            >\n              维修事件\n            </a>{' '}\n            或{' '}\n            <a\n              className=\"link\"\n              onClick={() => {\n                history.push('/wx/ib/list/pm?isShowFavorites=false')"
  },
  {
    "name": "GeneralMsg",
    "label": "GeneralMsg",
    "dir": "src/containers/GeneralMsg",
    "file": "src/containers/GeneralMsg.js",
    "lang": "js",
    "lines": 116,
    "code": "import React from 'react'\nimport { Msg, Footer, FooterText } from 'react-weui'\nimport { codes } from '../constants'\nimport { browserHistory as history } from 'react-router'\nimport MobileFrame from './MobileFrame'\n\n// Preserve __internal_iframe marker during navigation so MobileFrame sync keeps working\nfunction navigateToNext(next) {\n  const urlParams = new URLSearchParams(window.location.search);\n  const hasInternalIframe = urlParams.has('__internal_iframe');\n\n  if (typeof next === 'object') {\n    if (hasInternalIframe) {\n      const searchParams = new URLSearchParams(next.search || '');\n      if (!searchParams.has('__internal_iframe')) {\n        searchParams.set('__internal_iframe', '1');\n        next = { ...next, search: '?' + searchParams.toString() };\n      }\n    }\n    history.replace(next);\n  } else {\n    // next is a string pathname\n    if (hasInternalIframe) {\n      history.replace({ pathname: next, search: '?__internal_iframe=1' });\n    } else {\n      history.replace({ pathname: next });\n    }\n  }\n}\n\nexport default class GeneralMsg extends React.Component {\n  constructor(props) {\n    super(props)\n    this.state = {\n      second: 2\n    }\n  }\n\n  componentWillMount() {\n    const { state } = this.props.location\n    if (state) {\n      const { next, after } = state\n      if (next) {\n        let second = Math.max(after || 0, this.state.second)\n        this.setState({ second }, this.updateSecond)\n      }\n    }\n  }\n\n  updateSecond() {\n    let { second } = this.state\n    const { state } = this.props.location\n    if (second > 0) {\n      setTimeout(() => this.setState({ second: second - 1 }, this.updateSecond), 1000)\n    } else {\n      if (typeof state.next === 'object') {\n        const { next, ...others } = state\n        if (next && next.query && next.query.code) {\n          delete next.query.code\n          delete next.query.state"
  },
  {
    "name": "MobileFrame",
    "label": "MobileFrame",
    "dir": "src/containers/MobileFrame",
    "file": "src/containers/MobileFrame.js",
    "lang": "js",
    "lines": 584,
    "code": "import React from 'react';\nimport { browserHistory } from 'react-router';\nimport { isIOS, inIframeNotWx } from '../actions/jsApi';\n\n// Module-level guards to prevent duplicate history patching and repeated initial messages\nconst historyOriginals = { pushState: null, replaceState: null }\nlet iframeRouteChangeSent = false\n\n// 防抖函数，避免频繁重渲染\nfunction debounce(func, wait) {\n  let timeout;\n  function executedFunction(...args) {\n    const later = () => {\n      clearTimeout(timeout);\n      func(...args);\n    };\n    clearTimeout(timeout);\n    timeout = setTimeout(later, wait);\n  }\n  executedFunction.cancel = () => {\n    clearTimeout(timeout);\n  };\n  return executedFunction;\n}\n\n// Module-level flag: survives SPA navigation (module is cached by webpack)\nlet _internalIframeDetected = false;\n\n// Check if this is an internal iframe created by our own code\nconst isInternalIframe = () => {\n  try {\n    if (window.self === window.top) {\n      return false;\n    }\n\n    // Already confirmed in a previous call (module-level flag persists across SPA nav)\n    if (_internalIframeDetected) {\n      return true;\n    }\n\n    // Check URL marker (set by parent when creating iframe)\n    var urlParams = new URLSearchParams(window.location.search);\n    if (urlParams.has('__internal_iframe')) {\n      _internalIframeDetected = true;\n      return true;\n    }\n\n    // Fallback: check window.name (persists across SPA navigation within same browsing context)\n    if (window.name && window.name.indexOf('__internal_iframe') !== -1) {\n      _internalIframeDetected = true;\n      return true;\n    }\n\n    return false;\n  } catch (e) {\n    return false;\n  }\n}\n\n// Set up parent iframe sync (for desktop mode where parent contains iframe)"
  },
  {
    "name": "WX",
    "label": "WX",
    "dir": "src/containers/WX",
    "file": "src/containers/WX.js",
    "lang": "js",
    "lines": 338,
    "code": "import React, { lazy, useEffect, useState } from 'react'\nimport { Toptips, Toast } from 'react-weui'\nimport { NoticeBar } from 'antd-mobile'\nimport { connect } from 'dva'\nimport { browserHistory } from 'react-router'\nimport { route_urls, storage, util, rest, urls } from '../constants'\nimport { BackToConsole } from '@components'\nimport { systemActions } from '../actions'\nimport Advertisement from './ib/common/Advertisement'\nimport RegisterLogin from './ib/common/RegisterLogin'\nimport MobileFrame from './MobileFrame'\n\nimport { getDDTicket, jsApiInit, isWxBrowser, isFeiShu, isDDBrowser, isMiniProgame, inIframeNotWx } from '../actions/jsApi'\nimport { Loading } from '..'\n\nconst DrawerRight = lazy(() => import(/* webpackChunkName: \"DrawerRight\" */ './ib/common/DrawerRight'))\nconst { clear, wxLogin, tenantLogin, ddLogin, fsLogin, myself, leavingAPM, callbackMessageId, removeUrlCode, reloadPageForWxAuth, reloadPageForFarEastAuth, initLoads } =\n  systemActions\n\nconst PreloadContainer = props => {\n  const [initLoadsDone, setInitLoadsDone] = useState(false);\n\n  useEffect(() => {\n    if (!initLoadsDone) {\n      (async () => {\n        await initLoads(props.userProfile);\n        // 确保状态更新，触发重新渲染\n        setInitLoadsDone(true);\n      })();\n    }\n  }, []);\n\n  if (initLoadsDone) {\n    return props.children;\n  } else {\n    return <Loading />;\n  }\n}\n\nconst AuthContainer = ({ auth, location, children, goLogin }) => {\n  const [state, setState] = useState({ showRegModal: true });\n\n  const goIbUserReg = () => {\n    const { query } = location;\n    if (util.isIbSite() && isWxBrowser() && query && query.assetId) {\n      browserHistory.push({ pathname: `${route_urls.register}/${query.assetId}` })\n      return false\n    } else return true\n  }\n\n  if (auth && auth.userAccount) {\n    if (auth.userAccount.id) {\n      // 已完成身份验证，返回子组件（可能包含PreloadContainer）\n      return children;\n    } else {\n      // 用户信息存在但缺少ID，处理注册场景\n\n      const { state: stateParam } = location;\n      if (stateParam && stateParam.__enterMode__) {\n        return ("
  },
  {
    "name": "adverseEvents",
    "label": "adverseEvents",
    "dir": "src/containers/adverseEvents",
    "file": "src/containers/adverseEvents/config/index.js",
    "lang": "js",
    "lines": 116,
    "code": "import { urls } from '@/constants'\n\n// 1-暂存 2-\t待审核 3-审核中 4-已退回 5-已作废（暂时保留） 6-审核通过 7-待上报 8-已上报\n// ['1'-暂存列表] ['2,3'.审核列表] ['4'.退回列表] ['5'.作废列表] ['6,7,8'.审核完成列表]\nexport const EventsState_Action_to_Status_Mapping = {\n  temporaryStorage: 1,\n  approvalReport: '2,3',\n  addReport: 2,\n  pendingApproval: 2,\n  underApproval: 3,\n  returned: 4,\n  invalid: 5,\n  afterApprovalPassed: '6,8',\n  approvalPassed: 6,\n  toBeReported: 7,\n  reported: 8,\n  supplement: 9,\n\n  // reporterAllReports: '1,2,3,4,5,6,7,8',\n  reporterAllReports: '',\n  approverAllReports: '2,3,4,6,7,8',\n  hospitalAll: '2,3,4,6,7,8',\n}\n\nexport const REPORTER_TABS = {\n  // reporterAllReports: '所有',\n  temporaryStorage: '暂存',\n  approvalReport: '审核中',\n  returned: '已退回',\n  invalid: '已作废',\n  afterApprovalPassed: '审核通过',\n}\n\nexport const APPROVER_TABS = {\n  hospitalAll: '全部工单',\n  pendingApproval: '待审核',\n  underApproval: '审核中',\n  returned: '已退回',\n  toBeReported: '待上报',\n  // approvalPassed: '审核通过',\n}\n\nexport const adverseEventStatus_valueLabel = {\n  1: { label: '暂存', value: 'temporaryStorage' },\n  2: { label: '待审核', value: 'pendingApproval' },\n  3: { label: '审核中', value: 'underApproval' },\n  4: { label: '已退回', value: 'returned' },\n  5: { label: '已作废', value: 'invalid' },\n  6: { label: '审核通过', value: 'approvalPassed' },\n  7: { label: '待上报', value: 'toBeReported' },\n  8: { label: '已上报', value: 'reported' },\n  9: { label: '待填写', value: 'supplement' }\n}\n\nexport const STATE_ACTION_HTTP_URL = {\n  'addReport': urls.addAdverseEvent,\n  'invalid': urls.invalidAdverseEvent,\n  'temporaryStorage': urls.addAdverseEvent,\n  'underApproval': urls.approveStagingAdverseEvent,\n  'approvalPassed': urls.approveAdverseEvent,"
  },
  {
    "name": "alarm",
    "label": "告警中心",
    "dir": "src/containers/alarm",
    "file": "src/containers/alarm/index.js",
    "lang": "js",
    "lines": 10,
    "code": "import EEDetail from './EEDetail'\nimport EEList from './EEList'\nimport ColdHeadList from './ColdHeadList'\n\nexport {\n  ColdHeadList,\n  EEDetail,\n  EEList\n}\n"
  },
  {
    "name": "approvals",
    "label": "approvals",
    "dir": "src/containers/approvals",
    "file": "src/containers/approvals/ApprovalDetailAndAudit.js",
    "lang": "js",
    "lines": 614,
    "code": "import React from \"react\";\nimport moment from \"moment\";\nimport { connect } from 'react-redux'\nimport {browserHistory as history} from \"react-router\";\nimport { ActionSheet, Accordion, Card, InputItem, List } from 'antd-mobile'\nimport {Form as GeneralForm, sign, Attachment, ImageUploader} from \"@components\";\nimport {rest, route_urls, util, urls} from \"@constants\";\nimport './approvalsList.scss'\n\nconst workOrderTypeLabel = {\n  1: '内部'\n}\n\n@connect(state => ({ config: state.workflowConfig }))\nclass ApprovalDetail extends React.Component {\n  constructor(props) {\n    super(props)\n    this.state = {\n      showType: undefined,\n      multiLevelApproval:null,\n      multiLevelApprovals: [],\n      partsRequestLineItems: [],\n      assetInfoApproveList:[],\n      formVal: {},\n      repairs:[],\n      borrowList:[],\n      receiveList:[],\n      workOrderLists:[],\n      pmOrderLists:[],\n      workOrderDetails:[],\n      borrowReturnList:[],\n      receiveReturnList:[],\n      transferAssetList:[],\n      assetScrap: null,\n      approvalOpinion: null\n    }\n  }\n\n  componentWillMount() {\n    let showType = this.props.location.query.showType;\n    let itemId = this.props.params.id\n    rest.get(urls.approvalsDetail + '/' + itemId).then(data => {\n      this.setState({...data,showType})\n    })\n    // console.log(this.state)\n  }\n\n  chooseNodeNames = () => {\n    return new Promise((resolve, reject) => {\n      const { approvalNodes } = this.state\n      if (Array.isArray(approvalNodes) && approvalNodes.length > 0) {\n        const nodeNames = approvalNodes.map(item => item.nodeName)\n        nodeNames.push('取消')\n        ActionSheet.showActionSheetWithOptions({\n          message: '请选择回退到:',\n          cancelButtonIndex: nodeNames.length - 1,\n          options: nodeNames\n        }, index => {\n          resolve(nodeNames[index])\n        })"
  },
  {
    "name": "assetDispatch",
    "label": "assetDispatch",
    "dir": "src/containers/assetDispatch",
    "file": "src/containers/assetDispatch/DeviceReservation/MyReservation/index.js",
    "lang": "js",
    "lines": 486,
    "code": "import React, { useEffect, useState } from 'react'\nimport { Button, ListView, PullToRefresh, List } from 'antd-mobile'\nimport { Button as ButtonAntd, Col, Modal, Row, message, Checkbox, Tag, Radio } from 'antd'\nimport moment from 'moment'\nimport { connect } from 'dva'\nimport { urls, rest } from '@/constants'\nimport { SelectOrgNew, Select } from '@/components'\nimport { Cell } from 'react-weui'\nimport './index.less'\n\nconst ButtonGroup = ButtonAntd.Group\n\nconst dataSourceObj = new ListView.DataSource({\n  rowHasChanged: (r1, r2) => r1 !== r2\n})\n\nconst APPLICATION_STATUS = {\n  '已预约': '#f09030',\n  '待审核': '#666',\n  '使用中': '#108ee9',\n  '已完成': '#87d068',\n  '已取消': '#999',\n}\n\nconst deviceClassificationObj = {\n  1: '放射类',\n  2: '超声类',\n  3: '呼吸麻醉类',\n  4: '手术室类',\n  5: '供应消杀类',\n  6: '输注泵类',\n  7: '除颤仪',\n  8: '康复类',\n  9: '血液透析类',\n  10: '实验室类',\n  11: '内窥类',\n  12: '生命体征支持类',\n  13: '其他类'\n}\n\nconst INITIAL_PAGE = 1\n\nfunction MyReservation(props) {\n  const roleList = new Set(props.myself.userRoleList.map(r => r.name))\n  const [listData, setListData] = useState([])\n\n  const [isLoading, setIsLoading] = useState(false)\n  const [currentPage, setCurrentPage] = useState(INITIAL_PAGE)\n  const [pageSize, setPageSize] = useState(10)\n  const [totalPage, setTotalPage] = useState(0)\n\n  const [doesSetUnattended, setDoesSetUnattended] = useState(null)\n\n  const [isDetailModalShow, setIsDetailModalShow] = useState(false)\n\n  const [applyState, setApplyState] = useState('')\n  const [clinicalDept, setClinicalDept] = useState('')\n  const [myUid, setMyUid] = useState('')\n\n  const [myReservationInfo, setMyReservationInfo] = useState({})"
  },
  {
    "name": "backup",
    "label": "backup",
    "dir": "src/containers/backup",
    "file": "src/containers/backup/backupOutStock/detail_modal/index.js",
    "lang": "js",
    "lines": 180,
    "code": "import React, { useEffect, useMemo, useState } from 'react';\nimport moment from 'moment';\nimport { urls, rest } from '@/constants';\nimport { useModel } from 'dva-react-hook';\nimport { Select, message } from 'antd';\nimport './index.less';\n\nconst { Option } = Select;\nconst status = {\n    1: '已出库',\n    2: '未出库'\n}\nconst statusColor = (status) => status === 2 ? 'red' : 'green'\nfunction DetailModal(props) {\n    const [{ value: modal }, setModal] = useModel('detailModal');\n    const [wareHouseList, setWareHouseList] = useState({});\n    const [locationList, setLocationList] = useState({});\n    const dom = React.useRef(null);\n    const addIn = useMemo(() => {\n        const proposerStatus = modal.proposerStatus;\n        const notyet = modal.details.some((it) => it.status === 2);\n        return proposerStatus === 2 && notyet;\n    }, [modal]);\n    const totalInfo = useMemo(() => {\n        return modal.details.reduce((sum, it) => {\n            return {\n                totalPrice: sum.totalPrice + it.totalPrice,\n                requestQty: sum.requestQty + it.requestQty\n            }\n        }, { totalPrice: 0, requestQty: 0 });\n    }, [modal]);\n    const closeModal = () => {\n        dom.current.classList.add('back-up-ou-modal-hidden');\n        setTimeout(() => { setModal({ visible: false, code: '', details: [] }) }, 250);\n    }\n    const saveInBase = () => {\n        if (!addIn) return;\n        const params = {\n            // ...totalInfo,\n            // requestCode: modal.code,\n            id: modal.id,\n            partsRequestLineItemFormList: modal.details.map(it => { return { ...it, partsWarehouseId: wareHouseList[it.id], partsLocatorId: locationList[it.id] || null } })\n        }\n        const filter = params.partsRequestLineItemFormList.filter(it => !it.partsWarehouseId);\n        if (filter.length > 0) {\n            message.error(`请为\"${filter.map(it => it.name).join('、')}\"选择仓库`);\n            return;\n        }\n        rest.listPost(urls.backup_parts_out_stock, { ...params }).then(data => {\n            if (data && data && data.bizStatusCode === 'OK') {\n                message.success('备件出库成功');\n                props.setReload(Math.random());\n                closeModal();\n            }else {\n                message.error(`备件出库失败`)\n                return;\n            }\n\n        }).catch(() => {\n            message.error('备件出库失败');"
  },
  {
    "name": "chatbot",
    "label": "chatbot",
    "dir": "src/containers/chatbot",
    "file": "src/containers/chatbot/index.js",
    "lang": "js",
    "lines": 1241,
    "code": "import React, { useState, useEffect, useRef, useMemo, Fragment, useContext } from 'react'\nimport { useSelector } from 'react-redux'\nimport { browserHistory as history } from 'react-router'\n\nimport QRCode from 'qrcode.react'\nimport { Input, Icon, Skeleton, Modal, message, Drawer, Divider, Button, Spin } from 'antd'\nimport {\n  SendOutlined,\n  SyncOutlined,\n  ReconciliationOutlined,\n  CloseCircleOutlined,\n  CloseOutlined,\n  UnorderedListOutlined,\n  ClearOutlined,\n  LoadingOutlined,\n  FormOutlined,\n  LinkOutlined,\n  PictureOutlined\n} from '@ant-design/icons'\nconst { TextArea } = Input\nimport { MyContextProvider, myContext } from './context/index'\nimport Share from '@/components/Share'\nimport { useQuery } from '@/containers/ib/hooks'\nimport { setShareInfo } from '@/actions/jsApi'\nimport { rest, urls, util } from '@/constants'\nimport { route_urls } from '@/constants/routes'\nimport Watermark from '@/components/watermark/Watermark'\nimport './index.less'\nimport { Conversation, WriteMessage } from './common/Message'\nimport ShareDom2Img from './common/shareDom2Img'\nimport {\n  isStatusEvent,\n  isBodyResetStatus,\n  resolveStatusMessage,\n  shouldAccumulateStreamText,\n  shouldClearStatusForText,\n  resolveMessageBody\n} from './common/chatStream'\nimport HistoryList from './history'\nimport chatShareTop from '@/images/chat-share-top.jpg'\nimport hands from '@/images/touch.png'\nimport logo_min from '@/images/gehealthcare/logo_min.png'\n\nfunction chatbot() {\n  const { wxUserInfo, myself } = useSelector(state => state.preload)\n  const userAccount = myself.userAccount\n  const head = wxUserInfo && wxUserInfo.headImgUrl ? wxUserInfo.headImgUrl : null\n  const {\n    forbidden,\n    fetchState,\n    contDom,\n    refreshText,\n    postMessage,\n    defaultIssue,\n    getDefaultIssue,\n    postTips,\n    setPostTips,\n    tipsType,\n    scrollBottom,\n    conversationData,"
  },
  {
    "name": "connectivity",
    "label": "connectivity",
    "dir": "src/containers/connectivity",
    "file": "src/containers/connectivity/usability/index.js",
    "lang": "js",
    "lines": 105,
    "code": "import React, { useState, useEffect } from 'react'\nimport { browserHistory as history } from 'react-router'\nimport { Icon } from 'antd-mobile'\nimport { rest } from '../../../constants'\nimport UsabilityHeader from './common/UsabilityHeader'\nimport Items from './common/item'\nimport './usability.less'\n\nexport default function Usability(props) {\n  const usabilityOpt = getUsabilityData(props)\n  const { HeaderData } = usabilityOpt\n  return (\n    <div className=\"usability\">\n      {usabilityOpt.pageLoading && <div className=\"pageLoading\"><Icon type='loading' />数据加载中…</div>}\n      <UsabilityHeader>{<HeaderData />}</UsabilityHeader>\n      <div className=\"usability-cont\">\n        <h3 className=\"title\">{usabilityOpt.city}<span>每月15号更新上月数据</span></h3>\n        <p className=\"sub-title\">点击数字进入数据趋势分析</p>\n        <div className=\"item-wrap\">\n          {usabilityOpt.indexData && usabilityOpt.indexData.length > 0 ? usabilityOpt.indexData.map((item, index) => {\n            const { title } = item\n            return (\n              <Items title={item.title} data={item.listData} key={`${title}_${index}`} toPage={usabilityOpt.toPage} />\n            )\n          }) : (<div className=\"empty\"><h3>暂无数据</h3></div>)}\n        </div>\n      </div>\n      <div className=\"footer\">数据解释权归GE所有</div>\n    </div>\n  )\n}\n\nfunction getUsabilityData() {\n  const [pageLoading, setPageLoading] = useState(true)\n  const [indexData, setIndexData] = useState(null)\n  const [city, setCity] = useState('')\n  const [mth, setMth] = useState(0)\n  useEffect(() => {\n    rest.get(`/gateway/hcapmreportservice/api/sample/report/aconnectPerformance/getAnalysis`).then((res) => {\n      setPageLoading(false)\n      if (res) {\n        initData(res)\n        const itemData = res['CT'] || res['IGS'] || res['MR']\n        setMth(itemData[0]['calMth'])\n      }\n    })\n  }, [])\n  const initData = (data) => {\n    let indexData = []\n    for (const key in data) {\n      indexData.push(formatData(data[key]))\n    }\n    setIndexData(indexData)\n  }\n\n  const formatData = (data) => { //格式化接口数据\n    setCity(data[0]['provinceName'])\n    sessionStorage.province = data[0]['province']\n    sessionStorage.provinceName = data[0]['provinceName'] || 'cityname'\n    sessionStorage.hospitalName = data[0]['hospitalName'] || 'hospitalName'"
  },
  {
    "name": "course",
    "label": "course",
    "dir": "src/containers/course",
    "file": "src/containers/course/reserve/index.js",
    "lang": "js",
    "lines": 432,
    "code": "import React, { useState, useEffect } from 'react'\nimport { List, InputItem, Button } from 'antd-mobile'\nimport { message } from 'antd'\nimport RenderForm from '../form'\nimport { urls, rest } from '../../../constants'\nimport './index.less'\n\nconst departureList = ['departureInfo', 'departureInfoDate', 'returnInfo', 'returnInfoDate', 'trainReimbursement']\n// const formConfig =\n//     [\n//         {\n//             label: '请选择您出发地的省份城市',\n//             key: 'sourceCity',\n//             value: '',\n//             type: 'Input',\n//             required: true,\n//         },\n//         {\n//             label: '近14天内是否在中风险或高风险地区工作或生活？（中/高风险”具体指中风险/高风险所在区域的城市）',\n//             key: 'nearTermRisk',\n//             value: '2',\n//             type: 'Radio',\n//             options: [\n//                 {\n//                     label: '是',\n//                     value: '1'\n//                 },\n//                 {\n//                     label: '否',\n//                     value: '2'\n//                 },\n//             ],\n//             required: true,\n//         },\n//         {\n//             label: '近14天内身体状态是否有异常(如发热37.2℃等)？',\n//             key: 'nearTermFever',\n//             value: '2',\n//             type: 'Radio',\n//             options: [\n//                 {\n//                     label: '是',\n//                     value: '1'\n//                 },\n//                 {\n//                     label: '否',\n//                     value: '2'\n//                 },\n//             ],\n//             required: true,\n//         },\n//         {\n//             label: '近14天内是否被告知与确诊/疑似人员密切接触史？',\n//             key: 'nearTermContact',\n//             value: '2',\n//             type: 'Radio',\n//             options: [\n//                 {\n//                     label: '是',\n//                     value: '1'"
  },
  {
    "name": "demo",
    "label": "示例",
    "dir": "src/containers/demo",
    "file": "src/containers/demo.js",
    "lang": "js",
    "lines": 1224,
    "code": "// // // import React from 'react'\n\n// // // const MobileInboundCard = () => {\n// // //   // 入库单数据\n// // //   const orderData = {\n// // //     businessTime: '2025/08/05',\n// // //     supplier: '谭勋',\n// // //     assetNumber: '2508057817721167',\n// // //     assetName: '病人监护仪',\n// // //     contractNumber: '监护仪采购20250805',\n// // //     deviceModel: '',\n// // //     remark: '',\n// // //     assetValue: 10000.0,\n// // //     invoiceNumber: '',\n// // //     invoiceDate: '',\n// // //     status: '已入库',\n// // //     deliveryOrderNumber: '2508051363',\n// // //     installedEquipment: 2,\n// // //     notInstalled: 0\n// // //   }\n\n// // //   return (\n// // //     <div style={styles.container}>\n// // //       {/* 顶部导航 */}\n// // //       <div style={styles.header}>\n// // //         <div style={styles.tabs}>\n// // //           <span style={styles.activeTab}>库存管理</span>\n// // //           <span style={styles.tab}>入库记录</span>\n// // //           <span style={styles.tab}>出库记录</span>\n// // //         </div>\n// // //       </div>\n\n// // //       {/* 过滤条件区域 */}\n// // //       <div style={styles.filterSection}>\n// // //         <div style={styles.filterTitle}>过滤条件</div>\n// // //         <div style={styles.filterGrid}>\n// // //           <input style={styles.filterInput} placeholder=\"入库单号\" />\n// // //           <input style={styles.filterInput} placeholder=\"供应商\" />\n// // //           <input style={styles.filterInput} placeholder=\"发票号\" />\n// // //           <input style={styles.filterInput} placeholder=\"业务时间\" type=\"date\" />\n// // //           <input style={styles.filterInput} placeholder=\"资产价值\" type=\"number\" />\n// // //           <input style={styles.filterInput} placeholder=\"合同号\" />\n// // //           <input style={styles.filterInput} placeholder=\"设备型号\" />\n// // //           <select style={styles.filterSelect}>\n// // //             <option value=\"\">状态</option>\n// // //             <option value=\"已入库\">已入库</option>\n// // //             <option value=\"待入库\">待入库</option>\n// // //           </select>\n// // //         </div>\n// // //         <div style={styles.filterButtons}>\n// // //           <button style={styles.queryButton}>查询</button>\n// // //           <button style={styles.resetButton}>重置</button>\n// // //         </div>\n// // //       </div>\n\n// // //       {/* 入库单卡片 */}\n// // //       <div style={styles.card}>\n// // //         {/* 卡片标题 */}\n// // //         <div style={styles.cardHeader}>\n// // //           <h2 style={styles.cardTitle}>生成入库单</h2>"
  },
  {
    "name": "departmentSeconded",
    "label": "departmentSeconded",
    "dir": "src/containers/departmentSeconded",
    "file": "src/containers/departmentSeconded/SecondedDetail.js",
    "lang": "js",
    "lines": 722,
    "code": "import React, { Component } from 'react'\nimport { connect } from 'react-redux'\nimport moment from 'moment'\nimport { message, Spin, Modal, List } from 'antd'\nimport { CellBody, Cells, Cell, CellFooter } from 'react-weui'\nimport { Form, Preview, sign, ImageUploader } from '../../components'\nimport { urls, rest } from '../../constants'\nimport { browserHistory } from 'react-router'\nimport { eventsState_role, eventsState_signatureId } from './SecondedList'\nimport '../workorder/wosteps/WoDetail.scss'\n\n@connect(state => ({\n  configItem: state.workflowConfig.get('configItem'),\n  myself: state.preload.myself\n}))\nclass SecondedDetail extends Component {\n  state = {\n    key: (Math.random() + 1).toString(36).substring(7),\n    isLoanable: true, //是否可借用\n    id: '',\n    assetUid: null,\n    assetInfo: {},\n    secondedInfo: {},\n    isLoanable: true,\n\n    from: '',\n    eventState: '',\n    role: '',\n    isBtnDisabled: false,\n\n    loading: false,\n    userOrg: {},\n\n    secondedBtnDisabled: false,\n    notAllConfirmed: false,\n    isDetail: false\n  }\n\n  preview = {\n    title: '设备基本信息',\n    brief: [\n      { key: 'name', label: '设备名称' },\n      { key: 'departNum', label: '设备编号' },\n      { key: 'serialNum', label: '序列号' },\n      { key: 'qrCode', label: '二维码' }\n    ],\n    hasMore: false,\n    showMore: false\n  }\n\n  async componentDidMount() {\n    await this.setLocationSearchParams()\n    await this.setAssetInfo()\n    await this.setSecondedInfo()\n    this.getUserOrg()\n  }\n\n  setAssetInfo = async () => {\n    this.setState({ loading: true })\n    if (this.state.from !== 'list') {"
  },
  {
    "name": "deptTransaction",
    "label": "deptTransaction",
    "dir": "src/containers/deptTransaction",
    "file": "src/containers/deptTransaction/index.jsx",
    "lang": "jsx",
    "lines": 28,
    "code": "import  { Component } from 'react'\nimport { rest } from '../../constants'\n\nconst LOG_DETAIL = '/gateway/hcapmassetservice/api/sample/asset/deptTransaction/deptTransactionLog/'\n\nclass DeptTransactionLogEdit extends Component {\n  state = {\n    scaned: false,\n    asset: null,\n  }\n\n  componentDidMount() {\n    loadTransactionLog(this.props.params.id)\n  }\n\n  loadTransactionLog(id) {\n    Promise.all([\n      rest.get(LOG_DETAIL, {}).then(res => _.pick(res, ['id', 'category', 'startTime', 'endTime', 'remark'])),\n    ]).then((transactionLog) => {\n      console.log(transactionLog)\n      this.setState({ transactionLog })\n    })\n  }\n\n}\n\nexport default DeptTransactionLogEdit\n"
  },
  {
    "name": "device",
    "label": "设备管理",
    "dir": "src/containers/device",
    "file": "src/containers/device/options/index.js",
    "lang": "js",
    "lines": 94,
    "code": "import ltwd from './ltwd'\nimport ctyl from './ctyl'\nimport yhym from './yhym'\nimport jfsd from './jfsd'\nimport jfwd from './jfwd'\nimport lqll from './lqll'\nimport jddl from './jddl'\nimport lqswd from './lqswd'\nimport ysjzt from './ysjzt'\nimport brsm from './brsm'\nimport cpkj from './cpkj'\nimport fsjl from './fsjl'\nimport gdll from './gdll'\nimport smcs from './smcs'\nimport sbsmbw from './sbsmbw'\nimport sbsytj from './sbsytj'\nimport tcqsd from './tcqsd'\nimport tcqwd from './tcqwd'\nimport sbkjl from './sbkjl'\nimport brstj from './brstj'\nimport wyrcs from './wyrcs'\nimport cbdh from './cbdh'\nimport PDUDom from './pdu'\nimport tcewd from './tcewd'\nimport jjwd from './jjwd'\nimport jjfs from './jjfs'\nimport hhslO from './hhslO'\nimport hhslT from './hhslT'\nimport tcqfs from './tcqfs'\nimport smcbdh from './smcbdh'\n\nimport gpuTemps from './EC/gpuTemps'\nimport smjjxz from './EC/smjjxz'\nimport jjtzkg from './EC/jjtzkg'\nimport ywddtj from './EC/ywddtj'\nimport smcfjy from './EC/smcfjy'\n\nimport lnqwd from './EC/lnqwd'\nimport pbcwd from './EC/pbcwd'\nimport jrkqzb from './EC/jrkqzb'\n\nimport tcqwdbj from './EC/tcqwdbj'\nimport ssjsd from './EC/ssjsd'\nimport ssjwd from './EC/ssjwd'\n// 默认普通的图表\nimport optionGeneral from \"./optionGeneral\";\nimport optionpie from './optionpie'\n\nexport default {\n  ltwd,\n  ctyl,\n  yhym,\n  jfsd,\n  jfwd,\n  lqll,\n  jddl,\n  lqswd,\n  ysjzt,\n  brsm,\n  cpkj,"
  },
  {
    "name": "downloadFile",
    "label": "文件管理",
    "dir": "src/containers/downloadFile",
    "file": "src/containers/downloadFile/index.js",
    "lang": "js",
    "lines": 85,
    "code": "import React, { useEffect, useState } from 'react'\nimport { Button, Input, message } from 'antd'\nimport { util, rest, urls, storage } from '../../constants'\nimport queryString from 'query-string'\nconst DownloadFile = props => {\n  const [codes, setCode] = useState('')\n  const [id, setId] = useState('')\n  useEffect(() => {\n    let _query = queryString.parse(window.location.search)\n    console.log(window.location, _query)\n    setCode(props.codes)\n    if (_query && _query.codes) {\n      setCode(_query.codes)\n    }\n    if (_query && _query.id) {\n      setId(_query.id)\n    }\n  }, [props])\n  const downloads = () => {\n    const prefix = '/gateway'\n    const masterData = `${prefix}/hcapmmasterdataservice/api/sample/masterData`\n    const redis = `${masterData}/redis`\n    const objects = `${prefix}/zuul/hcapmobjecthubservice/api/sample/objectHub/objects`\n    rest.get(`${redis}/longKey?key=${codes}`).then(async ({ value }) => {\n      if (value) {\n        // location.href = `${objects}/download/${value}`\n        const downloadUrl = await util.download(value)\n        if (downloadUrl) {\n          location.href = downloadUrl\n        }\n      } else {\n        message.warning('下载失败')\n      }\n    })\n  }\n  const useDownload = (codes, id) => {\n    console.log(codes, id)\n    let url = '/gateway/hcapmreportservice/api/sample/report/captureData/download/' + id + '?extractCode=' + codes\n    rest.get(url).then(async res => {\n      if (res) {\n        const downloadUrl = await util.download(res)\n        if (downloadUrl) {\n          location.href = downloadUrl\n        }\n        // const objects = `/gateway/zuul/hcapmobjecthubservice/api/sample/objectHub/objects`\n        // const downloadUrl = `${objects}/download/${res}`\n        // location.href = downloadUrl\n      } else {\n        message.warning('下载失败')\n      }\n    })\n  }\n  const eventBind = e => {\n    // console.log(e.target.value)\n    setCode(e.target.value)\n  }\n  return (\n    <div id=\"downloadFile\" style={{ margin: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>\n      <div>\n        <Input"
  },
  {
    "name": "feedback",
    "label": "feedback",
    "dir": "src/containers/feedback",
    "file": "src/containers/feedback/HandbookFeedback.js",
    "lang": "js",
    "lines": 248,
    "code": "import React, { useEffect, useState } from 'react'\nimport { TextareaItem, Picker, InputItem, Checkbox, WhiteSpace, List, Button } from 'antd-mobile'\nimport { Icon, message } from 'antd'\nimport { createForm } from 'rc-form';\nimport './HandbookFeedback.scss'\n\nimport { urls, rest } from '@/constants'\nimport { scan } from '@/components/QrCode'\nimport { connect } from 'dva'\nimport { geDeviceType as deviceTypeObj } from '@/containers/report/quarterlyReport/components/components'\n\nconst CheckboxItem = Checkbox.CheckboxItem;\nconst Item = List.Item;\n\nconst handbookList = [\n  { label: \"维修手册\", value: \"维修手册\" },\n  { label: \"用户手册\", value: \"用户手册\" },\n  { label: \"临床应用内容\", value: \"临床应用内容\" }\n];\n\nfunction HandbookFeedback(props) {\n  const [remark, setRemark] = useState('');\n  const [deviceTypeList, setDeviceTypeList] = useState([]);\n  const [deviceType, setDeviceType] = useState('');\n  const [model, setModel] = useState('');\n  const [deviceNumber, setDeviceNumber] = useState(null);\n  const [uid, setUid] = useState(null);\n  const [docTypeList, setDocTypeList] = useState(handbookList);\n  const [docType, setDocType] = useState(null);\n\n\n  const { getFieldDecorator, getFieldValue, setFieldsValue } = props.form;\n\n  useEffect(() => {\n    getDeviceOrHandbookType('modalityType');\n    getDeviceQueryData();\n  }, [])\n\n  function getDeviceOrHandbookType(msgType) {\n    // let sessionTypeList = [];\n    // msgType === \"modalityType\" ? sessionTypeList = sessionStorage.getItem('deviceTypeList') :\n    //   sessionTypeList = sessionStorage.getItem('docTypeList') ;\n    //\n    // if(sessionTypeList && sessionTypeList.length) {\n    //   msgType === \"modalityType\" ? setDeviceTypeList(JSON.parse(sessionTypeList)) : setDocTypeList(JSON.parse(sessionTypeList));\n    //   return;\n    // }\n    //\n    // rest.get(`${urls.getDeviceOrQuestionType}/${msgType}?page=0&pageSize=1000`)\n    //   .then(res => {\n    //     // console.log('res', res);\n    //     if(res && res.length) {\n    //       res.map( item => {\n    //         item['label'] = item.valueZh;\n    //         item['value'] = item.msgKey;\n    //       });\n    //\n    //       if(msgType === \"modalityType\") {\n    //         setDeviceTypeList(res);\n    //         sessionStorage.setItem('deviceTypeList', JSON.stringify(res));"
  },
  {
    "name": "form",
    "label": "表单",
    "dir": "src/containers/form",
    "file": "src/containers/form/index.js",
    "lang": "js",
    "lines": 10,
    "code": "import PmOrderForm from './PmOrderForm'\nimport Preview from './Preview'\nimport PmOrder from './PmOrder'\n\nexport {\n  PmOrder,\n  Preview,\n  PmOrderForm\n}\n"
  },
  {
    "name": "gamePlan",
    "label": "gamePlan",
    "dir": "src/containers/gamePlan",
    "file": "src/containers/gamePlan/channel/index.js",
    "lang": "js",
    "lines": 26,
    "code": "import React from 'react'\nimport List from '../list'\n\nconst TEXTOBJ = {\n  msaRecommend: { text: '保', color: '#7BBC00', full: '续保' },\n  tube: { text: '管', color: '#0870D8', full: '球管' },\n  coilOpportunity: { text: '圈', color: '#bf9f0a', full: '线圈' },\n  ibu: { text: 'U', color: '#5186c8', full: 'IBU' },\n\n}\n\nconst Channel = props => {\n  return <div className=\"channel\">\n    <div style={{\n      background: '#fff',\n      height: 40,\n      textAlign: 'center',\n      fontSize: 16,\n      lineHeight: '40px',\n    }}>方案推荐</div>\n    <List items={TEXTOBJ} router={props.router} module=\"渠道助手\" />\n  </div>\n}\n\nexport default Channel\n"
  },
  {
    "name": "getcCode",
    "label": "getcCode",
    "dir": "src/containers/getcCode",
    "file": "src/containers/getcCode/GetcQrCodeLogin.js",
    "lang": "js",
    "lines": 341,
    "code": "import React, { useState } from 'react';\nimport { Spin, message, Input, Button, Icon, Modal, Alert } from 'antd';\nimport { urls, rest } from '@/constants';\nimport { connect } from 'react-redux';\nimport './GetcQrCodeLogin.less';\nimport logo from '@/images/gehealthcare/logo_h.svg';\n\n// 修改后的权限判断函数\nconst hasPermission = (myself) => {\n  if (!myself || !myself.userAccount) return false\n  const { geUserType, tags } = myself.userAccount\n  return [1, 41].includes(geUserType) || (tags && tags.includes('super')) || (tags && tags.includes('pfe'))\n  // FE 1, 41，或者tags数组中包含'super'，则有权限\n  //增加 tags 数组里面 pfe 标签也有权限\n}\n\nconst getSystemInfo = async (systemId) => {\n  try {\n    const response = await rest.get(`${urls.getECinfo}${systemId}`);\n    if (response) {\n      return response;\n    } else {\n      message.error('未查询到该设备的信息');\n      return null;\n    }\n  } catch (error) {\n    console.error('获取系统信息失败:', error);\n    message.error('获取系统信息失败');\n    return null;\n  }\n};\n\nconst login = async (clientId) => {\n  try {\n    const response = await rest.get(`${urls.socketLogin}?clientId=${clientId}`);\n    console.log('socket client login', response);\n    if (response) {\n      message.success('扫码登录成功');\n      return true;\n    } else {\n      message.error('扫码登录失败');\n      return false;\n    }\n  } catch (error) {\n    console.error('登录失败:', error);\n    message.error('登录失败，请重试');\n    return false;\n  }\n};\n\nconst addDevice = async (clientId, systemId, captcha) => {\n  try {\n    const response = await rest.get(`${urls.noticeAddDevice}?clientId=${clientId}&systemId=${systemId}&captcha=${captcha}`);\n    console.log('add device', response);\n    if (response) {\n      message.success('设备添加成功');\n      return true;\n    } else {\n      // message.error('设备添加失败');\n      return false;"
  },
  {
    "name": "ib",
    "label": "ib",
    "dir": "src/containers/ib",
    "file": "src/containers/ib/containers/ListHeader/index.js",
    "lang": "js",
    "lines": 71,
    "code": "/*\n  ListHeader\n*/\n/*============================================================================== */\nimport React, { useState } from 'react';\nimport { Icon, Calendar } from 'antd-mobile';\nimport HorizontalList from '../../common/HorizontalList';\nimport { useQuery } from '../../hooks';\n\nconst Item = HorizontalList.Item;\nconst titleStyle = {\n  fontSize: '17px',\n  color: 'rgb(150,150,150)',\n  padding: '5vmin',\n  height: '40px',\n  background: '#fff',\n  display: 'flex',\n  alignItems: 'center'\n};\n\nexport default function ListHeader(props) {\n  const [query, setQuery] = useQuery();\n  const [config, setConfig] = useState({\n    en: false,\n    show: false,\n  })\n  const now = new Date();\n  const originbodyScrollY = document.getElementsByTagName('body')[0].style.overflowY;\n  const dateCancel = () => {\n    document.getElementsByTagName('body')[0].style.overflowY = originbodyScrollY;\n    setConfig({\n      show: false,\n      startTime: undefined,\n      endTime: undefined,\n    });\n  }\n  const dateConfirm = (startTime, endTime) => {\n    document.getElementsByTagName('body')[0].style.overflowY = originbodyScrollY;\n    setConfig({\n      show: false,\n      startTime,\n      endTime,\n    });\n    setQuery({ ...query, date: startTime.toLocaleDateString().replace(/\\//g, '-') })\n  }\n  return (\n    <div>\n      <HorizontalList>\n        <Item style={{...titleStyle, paddingLeft: '3vmin'}}>设备监控</Item>\n        <Item style={{ ...titleStyle, color: '#000' }}>\n          <span onClick={() => { setQuery({ ...query, range: '7days' }) }}>近期七天</span>\n          <Icon type=\"down\" />\n        </Item>\n        <Item style={{ ...titleStyle, color: '#3e91f7', justifyContent: 'flex-end' }}>\n          <span onClick={() => { setConfig({ ...config, show: true }) }}>日历</span>\n        </Item>\n      </HorizontalList>\n      <Calendar\n        type=\"one\"\n        visible={config.show}"
  },
  {
    "name": "iconnect",
    "label": "iconnect",
    "dir": "src/containers/iconnect",
    "file": "src/containers/iconnect/iconnect.js",
    "lang": "js",
    "lines": 21,
    "code": "import React, { useState, useEffect } from 'react'\nimport queryString from 'query-string'\n\nimport './iconnect.less'\n\nconst Iconnect = () => {\n  const [paramsStr, setParamsStr ] = useState('')\n\n  useEffect(() => {\n    const params = Object.fromEntries(new URLSearchParams(window.location.search))\n    const paramsStr = queryString.stringify(params)\n    setParamsStr(`?${paramsStr}`)\n  }, [])\n\n  return <div className=\"iconnect\">\n    <iframe src={`${window.location.origin}/iconnect${paramsStr}`} />\n  </div>\n}\n\nexport default Iconnect\n"
  },
  {
    "name": "index",
    "label": "首页 / 工作台",
    "dir": "src/containers/index",
    "file": "src/containers/index.js",
    "lang": "js",
    "lines": 28,
    "code": "import GeneralMsg from './GeneralMsg'\nimport WX from './WX'\nimport * as Form from './form'\nimport * as Device from './device'\nimport * as Workorder from './workorder'\nimport * as User from './user'\nimport * as Inspection from './inspection'\nimport * as Pmorder from './pmorder'\nimport * as Common from './common'\nimport * as Inventory from './inventory'\nimport * as Alarm from './alarm'\nimport * as QRCode from './qrcode'\n\nexport {\n  Form,\n  Alarm,\n  Inventory,\n  Common,\n  Pmorder,\n  Inspection,\n  User,\n  Workorder,\n  Device,\n  WX,\n  GeneralMsg,\n  QRCode\n}\n"
  },
  {
    "name": "inspection",
    "label": "测试",
    "dir": "src/containers/inspection",
    "file": "src/containers/inspection/index.js",
    "lang": "js",
    "lines": 8,
    "code": "import InspectionList from './InspectionList'\nimport InspectionDetail from './InspectionDetail'\n\nexport {\n  InspectionList,\n  InspectionDetail\n}\n"
  },
  {
    "name": "inventory",
    "label": "inventory",
    "dir": "src/containers/inventory",
    "file": "src/containers/inventory/index.js",
    "lang": "js",
    "lines": 30,
    "code": "import NewInventoryOrder from './NewInventoryOrder'\nimport UndocumentedList from './UndocumentedList'\nimport UndocumentedDetail from './UndocumentedDetail'\nimport ScanToInventory from './ScanToInventory'\nimport InventoryList from './InventoryList'\nimport InventoryMain from './InventoryMain'\nimport InventoryOrder from './InventoryOrder'\nimport InventoryCheckList from './InventoryCheckList'\nimport InventoryOrderList from './InventoryOrderList'\nimport InventoryGroupList from './InventoryGroupList'\nimport CloseInventoryOrder from './CloseInventoryOrder'\nimport InventoryMode from './InventoryMode'\nimport OpenOrderList from './OpenOrderList'\n\nexport {\n  InventoryCheckList,\n  InventoryOrder,\n  InventoryMain,\n  InventoryList,\n  NewInventoryOrder,\n  UndocumentedList,\n  UndocumentedDetail,\n  ScanToInventory,\n  InventoryOrderList,\n  InventoryGroupList,\n  CloseInventoryOrder,\n  InventoryMode,\n  OpenOrderList\n}\n"
  },
  {
    "name": "mrr",
    "label": "mrr",
    "dir": "src/containers/mrr",
    "file": "src/containers/mrr/index.js",
    "lang": "js",
    "lines": 21,
    "code": "import * as React from 'react'\nimport logo from '@/images/gehealthcare/logo_v.svg'\nimport bg from './images/illustration.png'\n\nimport './index.less'\n\nexport default props => {\n  const { location: { query: { message, title } } } = props\n\n  return (\n    <div className=\"mrr\">\n      <div className=\"mrr-body\">\n        <img className=\"mrr-logo\" src={logo} />\n        <div className=\"mrr-name\">{title || '系统维护中...'}</div>\n        <div className=\"mrr-message\">{message}</div>\n        <img className=\"mrr-bg\" src={bg} />\n      </div>\n    </div>\n  )\n}\n"
  },
  {
    "name": "nurse",
    "label": "nurse",
    "dir": "src/containers/nurse",
    "file": "src/containers/nurse/NurseAssetList.js",
    "lang": "js",
    "lines": 1031,
    "code": "import React from 'react'\nimport { connect } from 'react-redux'\nimport moment from 'moment'\nimport { browserHistory as history } from 'react-router'\nimport { Button, message, Input, Tag } from 'antd'\nimport { SearchBar } from 'antd-mobile'\nimport { Picker, Modal } from 'antd-mobile'\nimport { APMPanelList, Form as GeneralForm, sign, Dialog } from '../../components'\nimport { Form, FormCell, CellHeader, Label as WLabel, CellBody, Input as WInput, CellFooter, Icon } from 'react-weui'\nimport { SelectOrgNew } from '../../components'\nimport { urls, rest, util, route_urls } from '../../constants'\nimport './AssetPowerOffNew.less'\n\nconst Middle = ({ children }) => (\n  <div\n    style={{\n      height: '40vh',\n      width: '100%',\n      display: 'flex',\n      justifyContent: 'center',\n      alignItems: 'flex-end'\n    }}\n  >\n    {children}\n  </div>\n)\n\nconst CHECKITEM_TYPE_COMPONENT = {\n  Text: 'TextArea',\n  Switch: 'Switch3',\n  Number: 'Number',\n  Select: 'Select',\n  Date: 'Date'\n}\n\n@connect(state => ({\n  configItem: state.workflowConfig.get('configItem'),\n  myself: state.preload.myself\n}))\nclass NurseAssetList extends React.Component {\n  constructor(props) {\n    super(props)\n    const { group, maintainItemId } = props.location.query\n    const editable = group !== 'pass' && group !== 'issue'\n    const headerContent = [\n      { key: 'qrCode' },\n      { key: 'clinicalName', label: '所属科室' },\n      { key: 'nurseLocation', label: '具体位置', onClick: group === 'issue' ? null : this.setNurseLocation.bind(this) },\n      { key: 'serialNum' },\n      { key: 'functionType' },\n      { key: 'scheduleDate', label: '计划检查时间' },\n      { key: 'checkDateTime', label: '实际检查时间' },\n      { key: 'name', label: '检查配置' }\n    ]\n    if (!editable) {\n      headerContent.push({ key: 'comment', label: '备注' })\n    }\n    this.selectall = {}\n    this.changedAssetUid = []\n    this.state = {"
  },
  {
    "name": "pmorder",
    "label": "订单管理",
    "dir": "src/containers/pmorder",
    "file": "src/containers/pmorder/index.js",
    "lang": "js",
    "lines": 20,
    "code": "import PmOrderDetail from './PmOrderDetail'\nimport ConsolePmOrderList from './ConsolePmOrderList'\nimport UnacceptPmOrderList from './UnacceptPmOrderList'\nimport Steps from './StepList'\nimport AssignApproverDialog from './AssignApproverDialog'\nimport CreatePmOrder from './CreatePmOrder'\nimport PartDetail from './PartDetail'\nimport ExternalPmDetail from './ExternalPmDetail'\n\nexport {\n  CreatePmOrder,\n  PmOrderDetail,\n  ConsolePmOrderList,\n  UnacceptPmOrderList,\n  Steps,\n  AssignApproverDialog,\n  PartDetail,\n  ExternalPmDetail\n}\n"
  },
  {
    "name": "qrcode",
    "label": "扫码",
    "dir": "src/containers/qrcode",
    "file": "src/containers/qrcode/index.js",
    "lang": "js",
    "lines": 10,
    "code": "import QRCodeUpdate from './QRCodeUpdate'\nimport QRCodeUploaded from './QRCodeUploaded'\nimport QRCodeViewer from './QRCodeViewer'\n\nexport {\n  QRCodeUpdate,\n  QRCodeUploaded,\n  QRCodeViewer\n}\n"
  },
  {
    "name": "quora",
    "label": "quora",
    "dir": "src/containers/quora",
    "file": "src/containers/quora/index.js",
    "lang": "js",
    "lines": 75,
    "code": "import React, { useEffect, useState } from 'react'\nimport { connect } from 'react-redux'\nimport { Modal, Tabs } from 'antd'\nimport AskingQuestion from './AskingQuestion'\nimport QuestionsHistory from './QuestionsHistory'\nimport QuestionExamples from './QuestionExamples'\nimport './index.scss'\nimport { browserHistory as history } from 'react-router'\n// import enUS from 'antd-mobile/lib/calendar/locale/en_US'\n// import zhCN from 'antd-mobile/lib/calendar/locale/zh_CN'\n\nconst { TabPane } = Tabs\n\nfunction Quora(props) {\n\n  const [activeKey, setActiveKey] = useState('AQ');\n  const [mobileCheckVisible, setMobileCheckVisible] = useState(false);\n\n  useEffect(() => {\n\n    //页面手机绑定校验\n    if(props.myself && !props.myself.userAccount.telephone) {\n      setMobileCheckVisible(true);\n    }\n\n    if(props.location.state && props.location.state.to) {\n      setActiveKey(props.location.state.to);\n    }\n  }, [])\n\n  const handleTabChange = (key) => {\n    setActiveKey(key);\n  }\n\n  return (\n    <div className='quora'>\n      <img src={require('./images/bannerWithCotent.png')} />\n      <section className=\"body\">\n        <Tabs activeKey={activeKey} onChange={handleTabChange}>\n          <TabPane tab='我要提问' key='AQ'>\n            { activeKey === \"AQ\" ?\n              <AskingQuestion setActiveKeyF={()=>handleTabChange('QH')} /> : <div></div> }\n          </TabPane>\n          <TabPane tab='提问历史' key='QH'>\n            { activeKey === \"QH\" ? <QuestionsHistory /> : <div></div> }\n          </TabPane>\n          <TabPane tab='示例问题' key='QE'>\n            { activeKey === \"QE\" ? <QuestionExamples /> : <div></div> }\n          </TabPane>\n        </Tabs>\n      </section>\n      <Modal\n        title=\"绑定手机号\"\n        visible={mobileCheckVisible}\n        onCancel={() => { setMobileCheckVisible(true) }}\n        footer={null}\n        maskClosable={false}\n        closable={false}\n      >\n        <span style={{ fontSize: \"14px\", fontWeight: 'normal' }}>您的信息尚未完善，</span>"
  },
  {
    "name": "report",
    "label": "报表分析",
    "dir": "src/containers/report",
    "file": "src/containers/report/health/index.js",
    "lang": "js",
    "lines": 494,
    "code": "import React, { useState, useEffect } from 'react'\nimport { browserHistory as history } from 'react-router'\nimport moment from 'moment'\nimport { rest, urls, route_urls, util } from '../../../constants'\nimport { setShareInfo } from '../../../actions/jsApi'\nimport {\n  Splitter, Update, Device, Video100, Recovery, Overview,\n  Indicators, Service, Tips, Button, Header, Container, Footer,\n  Ranking, DownIndicator, UltrasoundDevice\n} from './components'\nimport { getDate, getIwicReportDate, getEndDateTime, getRanking, getUsRanking, getTips } from './common'\n\nimport './index.less'\nimport bannerIwic from '@/images/gehealthcare/ycsh.png'\nimport bannerOwoc from './images/banner_owoc.jpg'\nimport bannerUs from './images/banner_us.jpg'\nimport bannerUsBi from './images/banner_usbi.png'\n\n// a constant to record the sequence of buttons on ultrasound report main page\nconst BUTTON_SEQ_ARR = ['opensr', 'closesr', 'closepm', 'onwatch', 'backup', 'checklog', 'guide', 'voluson', 'vivid', 'logiq', 'abus']\n\n// will add count & assetArray property to each element later\nconst BUTTON_MAP_OBJ = {\n  opensr: {\n    panel: 'repair',\n    name: '进行中'\n  },\n  closesr: {\n    panel: 'repair',\n    name: '完成维修'\n  },\n  closepm: {\n    panel: 'repair',\n    name: '完成保养'\n  },\n  onwatch: {\n    panel: 'remoteService',\n    name: '触发预警'\n  },\n  backup: {\n    panel: 'remoteService',\n    name: '参数备份'\n  },\n  checklog: {\n    panel: 'remoteService',\n    name: '守护消息'\n  },\n  guide: {\n    panel: 'remoteService',\n    name: '应用指导'\n  },\n  voluson: {\n    panel: 'summary',\n    name: 'VOLUSON'\n  },\n  vivid: {\n    panel: 'summary',\n    name: 'VIVID'\n  },\n  logiq: {"
  },
  {
    "name": "showpadreport",
    "label": "报表分析",
    "dir": "src/containers/showpadreport",
    "file": "src/containers/showpadreport/index.js",
    "lang": "js",
    "lines": 53,
    "code": "import React, { Component, useEffect, useState } from 'react'\nimport { loading, Spin } from 'antd'\nimport { setShareInfo } from '@/actions/jsApi'\nimport queryString from 'querystring'\n\nconst GetShowPadReport = () => {\n  const [urlNew, setUrlNew] = useState(false)\n  const extractSearchParams = () => {\n    const searchParams = window.location.search\n    const paramsObject = {}\n    new URLSearchParams(searchParams).forEach((value, key) => {\n      paramsObject[key] = value\n    })\n    return paramsObject\n  }\n  useEffect(() => {\n    // console.log(window.location.search, '3232')\n    // 使用正则表达式匹配查询参数\n    // const urlParams = new URLSearchParams(window.location.search)\n    // if (!urlParams.has('state')) {\n    //   urlParams.set('state', 'STATE')\n    //   const newUrl = window.location.pathname + '?' + urlParams.toString()\n    //   window.history.replaceState(null, '', newUrl)\n    // }\n    const params = extractSearchParams()\n    //  console.log(window.location, '3232', paramsObject)\n    if (localStorage.getItem('sample-token') && window.location.search) {\n      // setUrl(false)\n      let config = {\n        title: '质控报告',\n        desc: '点击查看完整对话内容',\n        link: location.href\n        //  imgUrl: require('./ai-icon.png')\n      }\n      setShareInfo(config)\n      let urls = window.location.origin + '/pad/#/report?' + queryString.stringify(params)\n\n      // let urls =\n      //   'https://sample-ib-stg.internal-cloud.cn/pad/#/report?geDeviceType=2&hospitalNameV2=%E5%AE%89%E5%BE%BD%E7%9C%81%E8%83%B8%E7%A7%91%E5%8C%BB%E9%99%A2&ids=&name=OPTIMA%20CT670%20KL64%20MID%20BHW&systemId=082421111234&uid=98d3a74455d54943a1e7004c9ea25cf4'\n      setUrlNew(urls)\n      // return\n      // window.location.href = window.location.origin + '/pad' + '/#/report' + window.location.search\n    }\n  }, [])\n  return (\n    <div id=\"showreport\" style={{ height: '100%', width: '100%' }}>\n      {urlNew && <iframe src={urlNew} width={'100%'} height={'100%'} frameBorder=\"0\" />}\n      {/* {urlNew && <div>{urlNew}</div>} */}\n    </div>\n  )\n}\nexport default GetShowPadReport\n"
  },
  {
    "name": "spare",
    "label": "spare",
    "dir": "src/containers/spare",
    "file": "src/containers/spare/spareParts.js",
    "lang": "js",
    "lines": 438,
    "code": "import React, { useState, useRef, useEffect } from 'react'\nimport { useSelector } from 'react-redux'\nimport { browserHistory as history } from 'react-router'\nimport { Modal, Spin, Input } from 'antd'\nimport moment from 'moment'\nimport { rest, util } from '@constants'\nimport { scan } from '@/components/QrCode'\nimport { jsApiInit, isWxBrowser } from '@/actions/jsApi'\nimport { useQuery } from '../ib/hooks'\nimport WeChatAccountQrCodeImage from '@/components/WeChatAccountQrCodeImage'\nimport apmQrcode from './img/ge-sample-qrcode.png'\nimport notGEQrcode from './img/notGE@2x.png'\nimport './spareParts.less'\n\nconst SpareParts = props => {\n  const {\n    showDom,\n    spareState,\n    viewDom,\n    weChatId,\n    query,\n    pageLoading,\n    scanQrCode,\n    sparePartCheckState,\n    cancelVerify,\n    setCheakModal,\n    cheakModal,\n    verifyCode,\n    verifyState,\n    spareCode,\n    setSpareCode,\n    setErrorCode,\n    errorCode\n  } = useSpareParts(props)\n\n  const cancelModal = () => {\n    setSpareCode('')\n    setErrorCode(false)\n    cancelVerify()\n  }\n  return (\n    <div style={{ height: '100%' }}>\n      {pageLoading && (\n        <div className=\"spare-pageLoading\">\n          <Spin tip=\"数据加载中…\" />\n        </div>\n      )}\n      {showDom && (\n        <div className=\"spare-parts\" style={{ height: '100%' }}>\n          <div className=\"page-header\">\n            <div className=\"header-img\"></div>\n          </div>\n          <div className=\"cont-wrap\">\n            <div className=\"spare-cont\">\n              {viewDom()}\n              {verifyState || sparePartCheckState || spareState == 99 || spareState == 0 ? (\n                <a className=\"scan-qrcode-btn\" onClick={scanQrCode}>\n                  再次扫码验真\n                </a>\n              ) : ("
  },
  {
    "name": "training",
    "label": "training",
    "dir": "src/containers/training",
    "file": "src/containers/training/Signin.js",
    "lang": "js",
    "lines": 215,
    "code": "import React, { useState, useEffect } from 'react';\nimport moment from 'moment';\nimport { connect } from 'dva'\nimport { Form, Select, Button, Card, Row, Col, Icon, message } from 'antd';\nimport './TrainingSignIn.less';\nimport TagInput from '@components/TagInput';\nimport { rest } from '@constants'\n\nconst { Option } = Select;\n\n// 培训信息组件\nconst TrainingInfo = ({ data }) => {\n  const infoItems = [\n    { label: '课程号', value: data && data.trainInfo && data.trainInfo.courseNo },\n    { label: '培训类型', value: data && data.trainInfo && data.trainInfo.trainType },\n    { label: '培训方式', value: data && data.trainInfo && data.trainInfo.trainMode },\n    { label: '课程名称', value: data && data.trainInfo && data.trainInfo.name },\n  ];\n\n  return (\n    <div className=\"training-info\">\n      <div className=\"section-header\">\n        <div className=\"icon-wrapper\">\n          <Icon type=\"info-circle\" />\n        </div>\n        <h2>培训信息</h2>\n      </div>\n\n      <div className=\"info-details\">\n        {infoItems.map(({ label, value }) => (\n          <div key={label} className=\"info-row\">\n            <span className=\"info-label\">{label}:</span>\n            <span className=\"info-value\">{value || '-'}</span>\n          </div>\n        ))}\n      </div>\n    </div>\n  );\n};\n\nconst TrainingSignInForm = ({ form, myself, location }) => {\n  const [loading, setLoading] = useState(false);\n  const [names, setNames] = useState([]);\n  const [deptUid, setDeptUid] = useState('');\n  const [trainingData, setTrainingData] = useState(null);\n  const { getFieldDecorator } = form;\n\n  // 获取培训数据\n  useEffect(() => {\n    const fetchTrainingData = async () => {\n      try {\n        const { id } = location.query;\n        if (id) {\n          const response = await rest.get(`/gateway/hcapmassetservice/api/sample/train/${id}`);\n          setTrainingData(response);\n        }\n      } catch (error) {\n        message.error('获取培训信息失败');\n      }\n    };"
  },
  {
    "name": "trialAssets",
    "label": "trialAssets",
    "dir": "src/containers/trialAssets",
    "file": "src/containers/trialAssets/TrialAssetAction.js",
    "lang": "js",
    "lines": 494,
    "code": "import React, { useState, useEffect } from 'react';\nimport { browserHistory as history } from 'react-router';\nimport { connect } from 'react-redux';\nimport { Form, List } from '@components';\nimport { message, Modal, Input } from 'antd';\nimport { useSelector } from 'react-redux';\nimport { rest, urls } from '@constants';\n\n// 通用用户选择模态框组件\nconst SelectUserModal = ({ data, userKey, userLabel, title, onChange, onCancel }) => {\n  const [showModal, setShowModal] = useState(false);\n  const [users, setUsers] = useState(null);\n\n  // 组件顶层使用hooks，符合React规范\n  const { userAccount: { siteUID } } = useSelector(state => state.preload.myself);\n\n  const getUsers = async () => {\n    const roleName = userKey === 'detectionUserUid' ? 'AssetStaff' : 'ClinicalStaff'\n    const orgUid = userKey === 'detectionUserUid' ? siteUID : data.assetDeptUid\n    const dept = userKey === 'detectionUserUid' ? false : true\n    const users = await rest.get(`${urls.trialAssets}/getRoleByOrg?orgUid=${orgUid}&roleName=${roleName}&dept=${dept}`)\n    setUsers(users)\n  }\n  // Initialize the modal when data is available\n  useEffect(() => {\n    if (data) {\n      getUsers()\n      setShowModal(true);\n    }\n  }, [data]);\n\n  const formGroups = [\n    {\n      title: title,\n      items: [\n        {\n          key: userKey,\n          label: userLabel,\n          component: 'SelectUser',\n          // query: { orgUid: 'assetDeptUid' }, // Use selected department for user lookup\n          rule: { required: true },\n          props: { useUid: true, users } // Pass the selected department UID\n        }\n      ]\n    }\n  ];\n\n  const handleSubmit = async (formData) => {\n    try {\n      onChange && onChange(formData);\n      setShowModal(false);\n    } catch (error) {\n      console.error(`Error updating ${userLabel}:`, error);\n      message.error('SelectUserModal操作失败，请重试');\n    }\n  };\n\n  const buttons = [\n    {\n      type: 'default', label: '取消', onClick: () => {"
  },
  {
    "name": "user",
    "label": "用户 / 账号",
    "dir": "src/containers/user",
    "file": "src/containers/user/password_wrap/index.js",
    "lang": "js",
    "lines": 29,
    "code": "import React from 'react'\nimport './index.less'\n\nfunction PasswordWrap(props) {\n  if (window.gfc_apm && !props.showPassword) {\n    return (\n      <div style={{ position: 'relative', height: '30px' }}>\n        <div style={{ opacity: 0, position: 'absolute', zIndex: 10 }}>{props.children}</div>\n        {props.password && (\n          <div className=\"pass-container\">\n            <span>{`${props.password.replace(/./g, '◉')}`}</span>\n            {props.cursor && <span className=\"splash-bar\" />}\n          </div>\n        )}\n        {!props.password && (\n          <div className=\"pass-container\">\n            {props.cursor && <span className=\"splash-bar\" />}\n            <span>{props.placeholder}</span>\n          </div>\n        )}\n      </div>\n    )\n  } else {\n    return props.children\n  }\n}\n\nexport default PasswordWrap\n"
  },
  {
    "name": "vip",
    "label": "vip",
    "dir": "src/containers/vip",
    "file": "src/containers/vip/VipCustomer.js",
    "lang": "js",
    "lines": 514,
    "code": "import React, { useEffect, useState } from 'react'\nimport { Icon, Input, Button, Row, Col, message } from 'antd'\nimport { connect } from 'react-redux'\nimport store from '@/reducers'\nimport { browserHistory as history } from 'react-router'\nimport { rest } from '@/constants'\nimport { myApplication, showList, filterList, getShowName, mapNewImage, isSpeCustomer } from '../ib/ibConsole/constant'\nimport { ModalHelper } from '@/containers/ib/common/FilterHeader'\nimport StatusList from '@/containers/ib/common/StatusList'\nimport HistoryName from './common/HistoryName'\nimport ChoiceName from './common/ChoiceName'\nimport ChoiceModality from './common/ChoiceModality'\nimport ChoiceHos from './common/ChoiceHos'\nconst { Search } = Input\nimport './vipCustomer.less'\nconst color = 'rgb(0,107,142)'\n\nconst search_condition = '/gateway/hcapmassetservice/api/sample/asset/assetinfos/blv/search_condition'\nconst saveSearchHistory = '/gateway/hcapmassetservice//api/sample/asset/assetinfos/blv/saveSearchHistory'\n\nconst defaultStyle = { color: color, padding: '0px 20px', margin: '4px 4px', minWidth: '85px', overflow: 'overlay' }\nconst backStyle = {\n  backgroundColor: color,\n  color: '#fff',\n  padding: '0px 20px',\n  marginTop: '5px',\n  minWidth: '85px'\n}\nconst hosStyle = { color: color, padding: '5px 20px', width: '100%', marginTop: '5px', minWidth: '85px' }\n\nfunction VipCustomer(props) {\n  const [showTabName, setShowTab] = useState(false)\n  const [judge, setJudge] = useState(false)\n  const [modalityJudge, setmodalityJudge] = useState(false)\n  const [sArea, setSArea] = useState([])\n  const [sSegment, setSSegment] = useState([])\n  const [sModality, setSModality] = useState([])\n  const [search, setSearchDetail] = useState({\n    area: [],\n    segment: [],\n    modality: [],\n    hospital: []\n  })\n\n  useEffect(() => {\n    // ibAll: isSpeCustomer() === 'advancedfilter' ? true : false\n    let URL = search_condition + (isSpeCustomer() === 'advancedfilter' ? '?ibAll=true' : '')\n    rest.get(URL, '', true).then(res => {\n      const { regionList, segmentList, modalityList } = res\n      let dArea = [],\n        dSegmentList = [],\n        dmodality = []\n      regionList.map(item => {\n        let msg = {}\n        msg.name = item.province\n        msg.value = item.province\n        msg.key = 'province'\n        msg.children = []\n        item.citys &&\n          item.citys.map(child => {"
  },
  {
    "name": "warranty",
    "label": "warranty",
    "dir": "src/containers/warranty",
    "file": "src/containers/warranty/common.js",
    "lang": "js",
    "lines": 149,
    "code": "import React, { useEffect, useState, useRef } from 'react'\nimport './warranty.less'\nimport { Spin } from 'antd'\n\nimport logo from './images/GE HC Logo.png'\nimport { rest, urls, util } from '@/constants'\nimport { throttle } from 'lodash'\nimport { setShareInfo } from '@/actions/jsApi'\nimport Warranty from './warranty'\nimport OutOfWarranty from './outofwarranty'\n\nfunction CommonWarranty(props) {\n  console.log('props', props)\n  const { id } = props.params\n  const [Info, setInfo] = useState(null)\n  const [showImg, setShowImg] = useState(false)\n  const [domImg, setDomImg] = useState(null)\n  const viewDom = useRef()\n  const type = props.location.pathname.includes('warranty') ? 'warranty' : 'outofwarranty'\n\n  useEffect(() => {\n    util.log({ type: type === 'warranty' ? '入保函查看' : '出保函查看', target: id })\n  }, [])\n\n  useEffect(() => {\n    getData(id)\n  }, [id])\n\n  const getData = id => {\n    const url = type === 'warranty' ? `${urls.warrantyInfo}${id}` : `${urls.outofwarrantyInfo}?objectId=${id}`\n    rest\n      .get(url)\n      .then(res => {\n        if (res) {\n          setInfo(res)\n          const config = {\n            title: type === 'warranty' ? '入保通知函' : '出保通知函',\n            desc: `${res.hospitalName} ${res.systemId} ${res.psiDescription}`\n          }\n          setShareInfo(config)\n        } else {\n          message.error('获取信息失败')\n        }\n      })\n      .catch(err => {\n        message.error('获取信息失败')\n        console.log('err', err)\n      })\n  }\n\n  const saveToLocal = throttle(async () => {\n    const downloadId = type === 'warranty' ? Info.uploadFileId : id\n    if (downloadId) {\n      // 6316ec66a6ba99141d92c0e6\n      const downloadUrl = await util.download(downloadId)\n      console.log('downloadUrl', downloadUrl)\n      if (downloadUrl) {\n        util.log({ type: type === 'warranty' ? '入保函下载' : '出保函下载', target: id })\n        location.href = downloadUrl\n      } else {"
  },
  {
    "name": "workorder",
    "label": "订单管理",
    "dir": "src/containers/workorder",
    "file": "src/containers/workorder/wosteps/index.js",
    "lang": "js",
    "lines": 56,
    "code": "import AcceptWo from './AcceptWo'\nimport AckWo from './AckWo'\nimport AssignWo from './AssignWo'\nimport CloseWo from './CloseWo'\nimport RatingWo from './RatingWo'\nimport ReAssignWo from './ReAssignWo'\nimport ReCreateWo from './ReCreateWo'\nimport SrInfo from './SrInfo'\nimport ViewWo from './ViewWo'\nimport FaultDesc from './FaultDesc'\nimport WoCost from './WoCost'\nimport WoDetail from './WoDetail'\nimport StepList from './StepList'\nimport ScanReportList from './ScanReportList'\nimport CreateWo from './CreateWo'\nimport NewCreate from './NewCreate'\nimport RepairWo from './RepairWo'\nimport SendToRepairWo from './SendToRepairWo'\nimport WaitingReceiveWo from './WaitingReceiveWo'\nimport CancelWo from './CancelWo'\nimport TakeWo from './TakeWo'\nimport ViewCancelWo from './ViewCancelWo'\nimport ApprovalWo from './ApprovalWo'\nimport TelReport from './TelReport'\nimport ExternalWoDetail from './ExternalWoDetail'\nimport ViewParts from './ViewParts'\n\nexport {\n  AcceptWo,\n  AckWo,\n  AssignWo,\n  CloseWo,\n  TakeWo,\n  RatingWo,\n  ReAssignWo,\n  ReCreateWo,\n  SrInfo,\n  ViewWo,\n  FaultDesc,\n  WoCost,\n  WoDetail,\n  StepList,\n  ScanReportList,\n  CreateWo,\n  NewCreate,\n  RepairWo,\n  SendToRepairWo,\n  WaitingReceiveWo,\n  CancelWo,\n  ViewCancelWo,\n  ApprovalWo,\n  TelReport,\n  ExternalWoDetail,\n  ViewParts\n}\n"
  },
  {
    "name": "zkb",
    "label": "zkb",
    "dir": "src/containers/zkb",
    "file": "src/containers/zkb/index.js",
    "lang": "js",
    "lines": 1729,
    "code": "import React, { Component, useEffect, useState } from 'react'\nimport { connect } from 'react-redux'\nimport {\n  Button,\n  Card,\n  Col,\n  Form,\n  Input,\n  Row,\n  Table,\n  message,\n  DatePicker,\n  Alert,\n  Select,\n  Modal,\n  Divider,\n  InputNumber,\n  Checkbox,\n  Spin\n} from 'antd'\nimport { query, rest, urls, util } from '../../constants'\nimport { browserHistory as history } from 'react-router'\nimport { zkbTitle, fieldLabels, zkbPart, ghxx, zkbJson, ProbeGhxx } from './json'\nimport ZkbCard from './ZkbCard'\nimport ApplyCard from './ApplyCard'\nimport DefaultCard from './Card'\nimport './style.scss'\nconst { Option } = Select\nconst { TextArea } = Input\nimport moment from 'moment'\nconst dateFormat = 'YYYY/MM/DD HH:mm:ss'\nconst handleLetter = '/gateway/hcapmassetservice/api/sample/zkb/partOrder/handleLetter/'\nclass ZKB extends Component {\n  constructor(props) {\n    super(props)\n    this.state = {\n      valueMsg: '',\n      validMessage: '',\n      osscPartNo: '',\n      weekValidMessage: '',\n      applyNumValidMessage: '',\n      auditFlag: '',\n      zkbContract: '',\n      zkbPartOrderReturnList: '',\n      fieldLabels: fieldLabels,\n      data: {},\n      v2_blobObjectList: [],\n      zkbPartOrderCat: [],\n      dataSource: [],\n      haveTrainCourseFlag: '',\n      columns: '',\n      repairFlag: 't',\n      open: false,\n      feData: [],\n      checkboxValue: [],\n      feLoading: false,\n      val: true,\n      textValue: ''\n    }\n  }"
  },
  {
    "name": "APMFilter",
    "label": "APMFilter",
    "dir": "src/components/APMFilter.js",
    "file": "src/components/APMFilter.js",
    "lang": "js",
    "lines": 249,
    "code": "import React, { Component } from 'react'\nimport { connect } from 'dva'\nimport { Menu, Input, Icon, Spin } from 'antd'\nimport { Menu as MMenu, Flex } from 'antd-mobile'\nimport './APMFilter.less'\n\nArray.prototype.diff = function (a) {\n  return this.filter(function (i) { return a.indexOf(i) < 0; });\n}\n\n// 处理scroll穿透的问题\nconst ModalHelper = (function () {\n  let scrollTop = 0\n  return {\n    afterOpen: () => {\n      document.body.setAttribute('style', `overflow:hidden`)\n    },\n    beforeClose: () => {\n      document.body.setAttribute('style', 'overflow:auto')\n    }\n  }\n})()\n\n/**\n * type: i18n(name) static data store in preload\n <APMFilter>\n  <APMFilterItem name=\"dept\" label=\"所属部门\" menuData={[]} />\n  <APMFilterItem name=\"status\" label=\"设备状态\" type=\"assetStatus\" multiSelect/>\n  <APMFilterItem name=\"category\" label=\"设备分类\" type=\"\"></APMFilterItem>\n  <APMFilterItem name=\"custom\" label=\"自定义\"><Customized onFilter/></APMFilterItem>\n </APMFilter>\n */\nclass APMFilter extends Component {\n  state = { menuName: false, filter: {}, maskStyle: {}, confirmDisabled: false }\n  componentDidMount() {\n  }\n  setMaskStyle() {\n    const { offsetTop, offsetHeight } = this.refs.filter\n    const bodyHeight = document.getElementById('root').scrollHeight\n    const maskStyle = {\n      top: offsetHeight,\n      height: `calc(${bodyHeight}px - ${offsetHeight + offsetTop}px)`\n    }\n    this.setState({ maskStyle })\n  }\n  onFilter(name, value) {\n    const filter = { ...this.state.filter, [name]: value }\n    console.log('filter', filter)\n    this.setState({ filter })\n  }\n  close = () => {\n    this.setState({ menuName: !this.state.menuName })\n  }\n  setMenu(item) {\n    this.setMaskStyle()\n    this.setState({ menuName: this.state.menuName === item.props.name ? false : item.props.name, confirmDisabled: false })\n  }\n\n  componentDidUpdate() {\n    this.state.menuName ? ModalHelper.afterOpen() : ModalHelper.beforeClose()"
  },
  {
    "name": "APMList",
    "label": "列表页",
    "dir": "src/components/APMList.js",
    "file": "src/components/APMList.js",
    "lang": "js",
    "lines": 122,
    "code": "import React from 'react'\nimport PropTypes from 'prop-types'\nimport { Panel, CellsTitle, PanelBody } from 'react-weui'\nimport { ListItem, LoadMore } from './index'\nimport Query from './Query'\nimport { isAppOffline } from '@/actions/jsApi'\n\nclass APMList extends Query {\n  state = { ...this.state, selected: [] }\n\n  onSelect(index) {\n    let { selected } = this.state\n    if (selected.indexOf(index) > -1) {\n      selected = selected.filter(s => s !== index)\n    } else {\n      selected.push(index)\n    }\n    this.setState({ selected })\n    if (typeof this.props.onSelect === 'function') {\n      const records = this.state.records.filter((record, index) => selected.some(s => s === index))\n      this.props.onSelect(records)\n    }\n  }\n\n  renderHeader() {\n    const { title, noTitle, extra } = this.props\n    const { count } = this.state\n    const betweenStyle = { display: 'flex', justifyContent: 'space-between' }\n    if (!noTitle && (title || count || extra)) {\n      return (\n        <CellsTitle style={betweenStyle}>\n          <span>\n            {title} {Number.isInteger(count) && `(${count})`}\n          </span>\n          <div>{extra}</div>\n        </CellsTitle>\n      )\n    }\n  }\n\n  render() {\n    const { component: ListItemComponent, children, childKey } = this.props\n    return (\n      <Panel>\n        {!isAppOffline() && this.renderHeader()}\n        <PanelBody>\n          {this.state.records.map((item, index) => {\n            const content =\n              this.props.showParent && item.parentAssetId\n                ? [...this.props.itemContent, { key: 'parentAssetName', i18n: 'parentAsset' }]\n                : this.props.itemContent\n\n            if (ListItemComponent) {\n              return (\n                <ListItemComponent\n                  key={index}\n                  item={item}\n                  badge={this.props.badge}\n                  badgeStyle={this.props.badgeStyle}\n                  header={this.props.itemHeader}"
  },
  {
    "name": "APMPanelList",
    "label": "列表页",
    "dir": "src/components/APMPanelList.js",
    "file": "src/components/APMPanelList.js",
    "lang": "js",
    "lines": 160,
    "code": "import React from 'react'\nimport PropTypes from 'prop-types'\nimport { connect } from 'react-redux'\nimport { util } from '../constants'\nimport { Cell, Cells, CellHeader, CellBody, CellFooter, Panel, CellsTitle, PanelBody, MediaBox } from 'react-weui'\nimport { Icon } from 'antd'\nimport { LoadMore, List } from './index'\nimport Query from './Query'\n\nclass APMPanelList extends Query {\n  state = { ...this.state, selected: [] }\n\n  onSelect(index) {\n    let { selected } = this.state\n    if (selected.indexOf(index) > -1) {\n      selected = selected.filter(s => s !== index)\n    } else {\n      selected.push(index)\n    }\n    this.setState({ selected })\n    if (typeof this.props.onSelect === 'function') {\n      const records = this.state.records.filter((record, index) => selected.some(s => s === index))\n      this.props.onSelect(records)\n    }\n  }\n\n  renderHeader(item) {\n    const { header, headerContent, child } = this.props\n    const children = item[child]\n    return (\n      <List data={[item]}\n        badge={this.props.badge}\n        badgeStyle={this.props.badgeStyle}\n        itemHeader={header}\n        itemContent={headerContent}\n        selectable={this.props.selectable}\n        onSelect={this.props.onSelect}\n        onClick={() => {\n          if (children instanceof Array && children.length > 0 && this.props.onClick)\n            this.props.onClick(children[0])\n        }}\n      />\n    )\n  }\n\n  renderChild(item) {\n    const { child, childHeader, childTransform, preload } = this.props\n    let children = item[child]\n\n    if (children) {\n      if (childTransform && typeof childTransform === 'function') {\n        children = children.map(self => childTransform(self, item))\n      }\n      if (typeof childHeader === 'function') {\n        return childHeader(children, item)\n      } else\n        return children.map((obj, index) => {\n          if (childHeader instanceof Array && childHeader.length === 3) {\n            const [header, body, footer] = childHeader\n            const style = {"
  },
  {
    "name": "Accordion",
    "label": "Accordion",
    "dir": "src/components/Accordion.js",
    "file": "src/components/Accordion.js",
    "lang": "js",
    "lines": 44,
    "code": "import React from 'react'\nimport CSSTransitionGroup from 'react-transition-group/CSSTransitionGroup'\n\nclass Accordion extends React.Component {\n  constructor(props) {\n    super(props)\n    this.state = {\n      showContent: false,\n      headerOpacity: 1\n    }\n  }\n\n  handleClick(e) {\n    this.setState({\n      showContent: !this.state.showContent,\n      headerOpacity: this.state.showContent ? 1 : 0.4\n    })\n  }\n\n  render() {\n    const { children, header } = this.props\n    const initStyle = {\n      opacity: this.state.headerOpacity,\n      transition : 'opacity .3s'\n    }\n    let content = this.state.showContent ? children : false\n    return (\n      <div>\n        <div onClick={this.handleClick.bind(this)}>\n          <div style={initStyle}>{ header }</div>\n        </div>\n        <CSSTransitionGroup\n          transitionName='test'\n          transitionEnterTimeout={500}\n          transitionLeaveTimeout={300}>\n          {content}\n        </CSSTransitionGroup>\n      </div>\n    )\n  }\n}\n\nexport default Accordion\n"
  },
  {
    "name": "Attachment",
    "label": "Attachment",
    "dir": "src/components/Attachment.js",
    "file": "src/components/Attachment.js",
    "lang": "js",
    "lines": 536,
    "code": "import React, { useState, useEffect, useRef } from 'react'\nimport {\n  Badge,\n  Panel,\n  PanelHeader,\n  PanelBody,\n  Cell,\n  CellBody,\n  CellFooter,\n  CellHeader,\n  Cells,\n  MediaBox,\n  Icon\n} from 'react-weui'\nimport { Icon as AIcon, Popconfirm } from 'antd'\nimport { rest, urls, util } from '../constants'\nimport { useQuery } from '@/containers/ib/hooks'\nimport IframeBox from '@/containers/connectivity/study/common/IframeBox'\nimport { isAndroid, isAppOffline, isMiniProgram } from '@/actions/jsApi'\nimport wx from 'weixin-js-sdk'\nimport { Dialog, Gallery } from '../components'\nimport { DEFAULT_FILE_TYPE, isValidFileType } from './ImageUploader'\nimport './Attachment.less'\n\nconst renderError = warn => {\n  const style = { marginTop: '20px' }\n  const props = {\n    desc: <div style={style}>{warn}</div>,\n    type: 'alert',\n    title: '输入项不符合要求'\n  }\n  if (warn)\n    return (\n      <Dialog {...props}>\n        <span className={warn && 'weui-cell_warn'}>\n          <Icon value=\"warn\" />\n        </span>\n      </Dialog>\n    )\n  else\n    return null\n}\n\nconst Attachment = props => {\n  let { items = [] } = props\n  const { title, onChange, warn, afterUpload, beforeUpload, accept, groupBy, groupByLabels, groupDefault = 'all' } = props\n  const [show, setShow] = useState(false)\n  const [image, setImage] = useState(null)\n  const [query, setQuery] = useQuery()\n\n  // Calculate initial selected group based on groupDefault prop\n  const getInitialSelectedGroup = () => {\n    if (!groupBy) return 'all'; // If no grouping is specified, default to showing all\n\n    switch (groupDefault) {\n      case 'all':\n        return 'all';\n      case 'none':\n        return null; // Don't select any group\n      default:"
  },
  {
    "name": "Audio",
    "label": "Audio",
    "dir": "src/components/Audio.js",
    "file": "src/components/Audio.js",
    "lang": "js",
    "lines": 710,
    "code": "import React from 'react'\nimport ReactDOM from 'react-dom'\nimport { Form, Cell, CellBody, Button, ButtonArea, CellsTitle, FormCell, CellFooter, Icon } from 'react-weui'\nimport { sync, urls, storage, rest, util } from '../constants'\nimport { Dialog } from '../components'\nimport { jsApiInit } from '../actions/jsApi'\n\n// const getFileType = (filePath) => {\n//   const extension = filePath.split('.').pop();\n//   switch (extension) {\n//     case 'mp3':\n//       return { type: 'audio/mp3' };\n//     case 'wav':\n//       return { type: 'audio/wav' };\n//     case 'ogg':\n//       return { type: 'audio/ogg' };\n//     // 添加其他文件类型的映射\n//     default:\n//       return { type: 'application/octet-stream' };\n//   }\n// };\n\nconst LocalRecord = {\n  mediaRecorder: null,\n  chunks: [],\n  onStartCallback: null,\n  onStopCallback: null,\n  onPlayCallback: null,\n  onPauseCallback: null,\n  onPlayEndCallback: null,\n  audioElement: null,\n  timer: null,\n\n  start: () => {\n    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {\n      navigator.mediaDevices\n        .getUserMedia({ audio: true })\n        .then(stream => {\n          // Android/鸿蒙浏览器默认输出 webm/opus，服务端不认；显式请求 mp4\n          var ua = navigator.userAgent\n          var needMp4 = /android|harmonyos|hmscore/i.test(ua)\n          if (needMp4 && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported('audio/mp4')) {\n            console.log('[Audio] 使用 audio/mp4 录制, UA:', ua)\n            LocalRecord.mediaRecorder = new MediaRecorder(stream, { mimeType: 'audio/mp4' })\n          } else {\n            console.log('[Audio] 使用默认格式录制, UA:', ua)\n            LocalRecord.mediaRecorder = new MediaRecorder(stream)\n          }\n          LocalRecord.mediaRecorder.start()\n          LocalRecord.mediaRecorder.ondataavailable = LocalRecord.onDataAvailable\n          LocalRecord.mediaRecorder.onstop = LocalRecord.onStop\n          LocalRecord.callCallback(LocalRecord.onStartCallback)\n          LocalRecord.startTimer()\n        })\n        .catch(function (error) {\n          console.log('getUserMedia error:', error)\n        })\n    } else if (navigator.getUserMedia) {\n      navigator.getUserMedia(\n        { audio: true },"
  },
  {
    "name": "Back",
    "label": "Back",
    "dir": "src/components/Back.js",
    "file": "src/components/Back.js",
    "lang": "js",
    "lines": 30,
    "code": "import React, { useState, useEffect } from 'react'\nimport { Button } from 'antd'\nimport { jsApiInit } from '../actions/jsApi'\n\nconst Back = props => {\n  const fixed = { position: 'fixed', top: '85vh', left: '20px', zIndex: '5', paddingBottom: '20px' }\n  const onClick = () => history.back()\n  const [show, setShow] = useState(false)\n\n  useEffect(() => {\n    jsApiInit().then(({ wx }) => {\n      if (wx && wx.miniProgram) {\n        wx.miniProgram.getEnv(res => {\n          res.miniProgram && setShow(true)\n        })\n      }\n    })\n  }, [location.href])\n\n  return show\n    ? (\n      <div style={fixed}>\n        <Button icon='arrow-left' shape='circle' type='primary' onClick={onClick} />\n      </div>\n    )\n    : null\n}\n\nexport default Back\n"
  },
  {
    "name": "BackToConsole",
    "label": "BackToConsole",
    "dir": "src/components/BackToConsole.js",
    "file": "src/components/BackToConsole.js",
    "lang": "js",
    "lines": 124,
    "code": "import React, { useRef, useEffect, useState } from 'react'\nimport { connect } from 'react-redux'\nimport { Button } from 'antd'\nimport { browserHistory as history } from 'react-router'\nimport { route_urls, storage, util } from '../constants'\nimport FloatingBox from './floatingBox/FloatingBox'\n\n// 路由白名单和黑名单，支持简单通配符（* 只支持结尾）\nconst INCLUDE_ROUTES = [\n  '/wx/*'\n  // ...可添加更多允许显示的路由\n]\nconst EXCLUDE_ROUTES = [\n  '/wx', // 微工作台 (matches both /wx and /wx/)\n  '/wx/login', // 登录页\n  '/wx/form/preview', // 保养表单预览页\n  '/wx/QASharing'\n  // ...可添加更多不允许显示的路由\n]\n\n// 简单通配符匹配函数，忽略 query string\nfunction matchRoute(path, patterns) {\n  // 只取 pathname 部分\n  const pathname = path.split('?')[0]\n\n  // Normalize path and pattern by removing trailing slashes (except for root path)\n  const normalizePath = p => {\n    if (p === '/') return p\n    return p.endsWith('/') ? p.slice(0, -1) : p\n  }\n\n  const normalizedPathname = normalizePath(pathname)\n\n  return patterns.some(pattern => {\n    if (pattern.endsWith('/*')) {\n      // For wildcard patterns, remove the '/*' and normalize\n      const basePath = normalizePath(pattern.slice(0, -1))\n      return normalizedPathname === basePath || normalizedPathname.startsWith(basePath + '/')\n    }\n    // Normalize pattern and compare with normalized pathname\n    return normalizedPathname === normalizePath(pattern)\n  })\n}\n\nconst BackToConsole = props => {\n  // 通过state强制刷新组件\n  const [, setRouteKey] = useState(0)\n\n  useEffect(() => {\n    // 监听popstate\n    const onPopState = () => setRouteKey(k => k + 1)\n\n    window.addEventListener('popstate', onPopState)\n\n    // 监听history.push/replace\n    const rawPush = history.push\n    const rawReplace = history.replace\n\n    history.push = function (...args) {\n      rawPush.apply(this, args)"
  },
  {
    "name": "CacheImage",
    "label": "CacheImage",
    "dir": "src/components/CacheImage.js",
    "file": "src/components/CacheImage.js",
    "lang": "js",
    "lines": 42,
    "code": "import React, { useState, useEffect } from 'react'\nimport { Spin } from 'antd'\n\nexport const CacheImage = props => {\n  const { src, ...others } = props\n  const [url, setUrl] = useState()\n\n  useEffect(() => {\n    if (window._cacheImgUrl[src]) {\n      setUrl(window._cacheImgUrl[src])\n    } else {\n      toDataURL(src, _url => {\n        setUrl(_url)\n        window._cacheImgUrl[src] = _url\n      })\n    }\n  }, [])\n\n  return url ? <img src={url} {...others} /> : <Spin />\n}\n\nfunction toDataURL(src, callback, outputFormat) {\n  let image = new Image()\n  image.crossOrigin = 'Anonymous'\n  image.onload = function () {\n    let canvas = document.createElement('canvas')\n    let ctx = canvas.getContext('2d')\n    let dataURL\n    canvas.height = this.naturalHeight\n    canvas.width = this.naturalWidth\n    ctx.drawImage(this, 0, 0)\n    dataURL = canvas.toDataURL(outputFormat)\n    callback(dataURL)\n  }\n  image.src = src\n  if (image.complete || image.complete === undefined) {\n    image.src = 'data:image/gif;base64, R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=='\n    image.src = src\n  }\n  return image\n}\n"
  },
  {
    "name": "Card",
    "label": "Card",
    "dir": "src/components/Card.js",
    "file": "src/components/Card.js",
    "lang": "js",
    "lines": 240,
    "code": "import React, { Component } from 'react'\nimport { Flex, FlexItem } from 'react-weui'\nimport { Button, Modal } from 'antd'\nimport { browserHistory as history } from 'react-router'\nimport { Link } from './index'\nimport { rest, storage, util } from '../constants'\nimport './Card.less'\nimport { connect } from 'dva'\nimport { isAppOffline } from '@/actions/jsApi'\n\nconst icons = {\n  performance: require('../images/console/综合绩效.svg'),\n  incident: require('../images/console/报修管理.png'),\n  inventory: require('../images/console/盘点管理.png'),\n  alarm: require('../images/console/设备报警.png'),\n  dispatch: require('../images/console/设备调剂.png'),\n  asset: require('../images/console/设备查询.png'),\n  maintain: require('../images/console/保养工单.png'),\n  nurse: require('../images/console/护士站.png'),\n  kpi: require('../images/console/kpi.svg'),\n  direport: require('../images/console/direport.svg'),\n  assetIb: require('../images/console/asset_ib.svg'),\n  connectivity: require('@/images/application/icons/我的学分.svg'),\n  qrCode: require('@/images/application/icons/绑定二维码.svg'),\n  gamePlan: require('@/images/application/icons/续保方案.svg'),\n  approvals: require('../images/console/审批.png'),\n  adverseReport: require('../images/adverse/不良事件上报.png'),\n  adverseApproval: require('../images/adverse/不良事件审核.png'),\n  adverseSupplement: require('../images/adverse/不良事件补充.png'),\n  [null]: null\n}\n\n@connect(state => ({ acctCard: state.global.acctCard, state }))\nclass Card extends Component {\n  constructor(props) {\n    super(props)\n    this.state = {\n      status: localStorage.getItem(storage.acctConsoleCardStatus || 'open'),\n      summary: null,\n      count: 0,\n      isModalVisible: false\n    }\n    this._isMounted = false;\n  }\n\n  componentDidMount() {\n    this._isMounted = true;\n    const { summary } = this.props\n    if (summary && summary.pathname && this._isMounted) {\n      rest.get(summary.pathname, summary.query).then(data => {\n        if (this._isMounted) {\n          this.setState({ summary: data })\n        }\n      })\n    } else if (summary && typeof summary === 'function' && this._isMounted) {\n      summary().then(data => {\n        if (this._isMounted) {\n          this.setState({ summary: data })\n        }\n      })"
  },
  {
    "name": "CheckBox",
    "label": "CheckBox",
    "dir": "src/components/CheckBox.js",
    "file": "src/components/CheckBox.js",
    "lang": "js",
    "lines": 38,
    "code": "import React from 'react'\nimport PropTypes from 'prop-types'\nimport { SegmentedControl, WingBlank, WhiteSpace } from 'antd-mobile'\n\nclass CheckBox extends React.Component {\n  onChange(label) {\n    const { onCheck, data } = this.props\n    if (typeof onCheck === 'function') {\n      onCheck(data.find(item => item.label === label).value)\n    }\n  }\n  render() {\n    const { data, defaultValue } = this.props\n    let selectedIndex = 0\n    if (Array.isArray(data)) {\n      data.forEach((item, i) => {\n        if (item.value == defaultValue) {\n          selectedIndex = i\n        }\n      })\n    }\n    return (\n      <WingBlank>\n        <WhiteSpace />\n        <SegmentedControl values={this.props.data.map(item => item.label)} selectedIndex={selectedIndex} onValueChange={this.onChange.bind(this)} />\n      </WingBlank>\n    )\n  }\n}\n\nCheckBox.propTypes = {\n  data: PropTypes.array,\n  defaultValue: PropTypes.string,\n  onCheck: PropTypes.func\n}\n\nexport default CheckBox\n"
  },
  {
    "name": "ColoredText",
    "label": "ColoredText",
    "dir": "src/components/ColoredText.js",
    "file": "src/components/ColoredText.js",
    "lang": "js",
    "lines": 5,
    "code": "import React from 'react'\n\nexport default function ColoredText({ color, children }) {\n  return <span style={{color}}>{children}</span>\n}"
  },
  {
    "name": "Count",
    "label": "Count",
    "dir": "src/components/Count.js",
    "file": "src/components/Count.js",
    "lang": "js",
    "lines": 41,
    "code": "import React from 'react'\nimport { Badge } from 'react-weui'\nimport { rest } from '../constants'\n\nclass Count extends React.Component {\n  constructor(props) {\n    super(props)\n    this.state = {\n      count: null\n    }\n  }\n\n  componentWillMount() {\n    const { count, countQuery } = this.props\n    if (count != undefined) {\n      this.setState({ count: count })\n      return\n    }\n\n    if (count == undefined && countQuery != undefined) {\n      if (countQuery.pathname) {\n        rest.count(countQuery.pathname, countQuery.query).then(rowCount => {\n          if (Number.isInteger(rowCount)) {\n            this.setState({\n              count: rowCount\n            })\n          }\n        })\n      }\n    }\n  }\n\n  render() {\n    const { style } = this.props\n    return this.state.count != null ? <Badge preset=\"body\" style={style}>{this.state.count}</Badge> : null\n  }\n\n}\n\nexport default Count\n"
  },
  {
    "name": "CoworkerSection",
    "label": "CoworkerSection",
    "dir": "src/components/CoworkerSection.js",
    "file": "src/components/CoworkerSection.js",
    "lang": "js",
    "lines": 88,
    "code": "import React from 'react';\nimport {\n  CellsTitle,\n  Cells,\n  Cell,\n  CellHeader,\n  CellBody,\n  CellFooter,\n  FormCell,\n  Label,\n  Select\n} from 'react-weui';\n\nconst CoworkerSection = ({\n  entryTypeConfig,\n  coworkers = [],\n  coworkerEntryType = 0,\n  onAddCoworker,\n  onDeleteCoworker,\n  onEntryTypeChange,\n  renderCoworkerItem,\n  children, // For additional content like WorkHoursInput\n  title = '协作人',\n  showWorkHoursInput = false,\n  workHoursInputProps = null,\n  customCoworkersContent, // For passing pre-rendered content for the coworker list\n  dialog // The dialog component to use for confirmations\n}) => {\n  return (\n    <div className=\"coworker-section\">\n      <CellsTitle>{title}</CellsTitle>\n      <Cells>\n        <FormCell select selectPos=\"after\">\n          <CellHeader>\n            <Label>工时类型</Label>\n          </CellHeader>\n          <CellBody>\n            <Select\n              value={coworkerEntryType}\n              onChange={e => {\n                // 有coworkers，则需提示，修改类型则会清空coworkers\n                const value = e && e.target ? e.target.value : undefined;\n                if (value === undefined) return;\n                if (coworkers.length > 0) {\n                  if (dialog && typeof dialog.confirm === 'function') {\n                    dialog.confirm('修改工时类型会清空协作人信息，是否继续？').onDismiss((confirmed) => {\n                      if (confirmed) {\n                        onEntryTypeChange && onEntryTypeChange(value);\n                      } else {\n                        return;\n                      }\n                    });\n                  }\n                } else {\n                  // 没有coworkers，则直接修改\n                  onEntryTypeChange && onEntryTypeChange(value);\n                }\n              }}\n            >\n              {entryTypeConfig !== 3 && <option value={0}>填写总工时</option>}"
  },
  {
    "name": "CustomDatePicker",
    "label": "CustomDatePicker",
    "dir": "src/components/CustomDatePicker.js",
    "file": "src/components/CustomDatePicker.js",
    "lang": "js",
    "lines": 17,
    "code": "import React, { forwardRef } from 'react'\nimport { DatePicker, Row, Col } from 'antd'\nimport locale from 'antd/es/date-picker/locale/zh_CN'\nimport moment from 'moment'\n\nconst CustomDatePicker = (props, ref) => {\n  const { value, onChange, id } = props\n\n  return (\n    <div id={`custom-datepicker-${id}`}>\n      <DatePicker style={{ width: '100%' }} {...props} locale={locale} getCalendarContainer={() => document.getElementById(`custom-datepicker-${id}`)} />\n    </div>\n  )\n}\n\nexport default forwardRef(CustomDatePicker)\n"
  },
  {
    "name": "CustomImageGrid",
    "label": "CustomImageGrid",
    "dir": "src/components/CustomImageGrid.js",
    "file": "src/components/CustomImageGrid.js",
    "lang": "js",
    "lines": 358,
    "code": "import React from 'react'\nimport isEqual from 'lodash/isEqual'\nimport { message, Icon as AIcon } from 'antd'\nimport { FormCell, CellBody, CellFooter, Icon } from 'react-weui'\nimport { Dialog, Gallery, GalleryEdit } from '../components'\nimport { rest, urls, storage, util, types } from '../constants'\nimport store from '../reducers'\nimport { jsApiInit } from '../actions/jsApi'\nimport ImageCompressor from 'image-compressor.js'\nimport { COMMOM_IMAGE_TYPE_LIST, isValidFileType, DEFAULT_FILE_TYPE } from './ImageUploader'\n\nconst getFileType = filePath => {\n  const extension = filePath.split('.').pop()\n  switch (extension) {\n    case 'jpeg': case 'jpg': return { type: 'image/jpeg' }\n    case 'png': return { type: 'image/png' }\n    case 'gif': return { type: 'image/gif' }\n    default: return { type: 'application/octet-stream' }\n  }\n}\n\nconst isVideoFile = file =>\n  file && ((file.objectType && file.objectType.startsWith('video/')) || (file.type && file.type.startsWith('video/')))\n\nconst isImageFile = file => {\n  if (!file) return false\n  if (file.objectType && file.objectType.startsWith('image/')) return true\n  const fileName = file.objectName || file.name || ''\n  const fileType = fileName && fileName.substr(fileName.lastIndexOf('.') + 1).toLowerCase()\n  return COMMOM_IMAGE_TYPE_LIST.includes(fileType)\n}\n\nconst ensureJpeg = (file) => {\n  return new Promise(resolve => {\n    if (file.type === 'image/jpeg' || file.type === 'image/png' || !file.type.startsWith('image/')) {\n      resolve(file)\n      return\n    }\n    const img = new Image()\n    img.onload = () => {\n      const canvas = document.createElement('canvas')\n      canvas.width = img.width\n      canvas.height = img.height\n      const ctx = canvas.getContext('2d')\n      ctx.fillStyle = '#FFFFFF'\n      ctx.fillRect(0, 0, canvas.width, canvas.height)\n      ctx.drawImage(img, 0, 0)\n      canvas.toBlob(blob => {\n        if (blob) {\n          const name = file.name.replace(/\\.[^.]+$/, '.jpg')\n          resolve(new File([blob], name, { type: 'image/jpeg', lastModified: Date.now() }))\n        } else {\n          resolve(file)\n        }\n      }, 'image/jpeg', 0.9)\n      URL.revokeObjectURL(img.src)\n    }\n    img.onerror = () => {\n      URL.revokeObjectURL(img.src)\n      resolve(file)"
  },
  {
    "name": "CustomRating",
    "label": "CustomRating",
    "dir": "src/components/CustomRating.js",
    "file": "src/components/CustomRating.js",
    "lang": "js",
    "lines": 18,
    "code": "import React, { forwardRef } from 'react'\nimport { Rate } from 'antd'\n\nconst CustomRating = (props, ref) => {\n  const { value, onChange } = props\n  return (\n    <Rate\n      ref={ref}\n      value={Number(value)}\n      onChange={e => {\n        onChange(e.toString())\n      }}\n    ></Rate>\n  )\n}\n\nexport default forwardRef(CustomRating)\n"
  },
  {
    "name": "CustomSlider",
    "label": "CustomSlider",
    "dir": "src/components/CustomSlider.js",
    "file": "src/components/CustomSlider.js",
    "lang": "js",
    "lines": 27,
    "code": "import React, { forwardRef } from 'react'\nimport { Slider } from 'antd'\nimport './CustomSlider.less'\n\nconst CustomSlider = (props, ref) => {\n  const { value, onChange } = props\n  const getMarks = () => {\n    const marks = {}\n    Array.from(Array(11), function (v, i) {\n      return i\n    }).forEach((v, i) => {\n      marks[i] = v\n    })\n    return marks\n  }\n  // return <Slider value={value} marks={getMarks()} step={1} onChange={onChange} max={10} />\n  return (\n    <div className=\"slider-wrapper\">\n      <div className=\"tip\">{'非常不满意(0)'}</div>\n      <Slider onChange={onChange} value={value} marks={getMarks()} step={1} max={10} {...props} />\n      <div className=\"tip\">{'非常满意(10)'}</div>\n    </div>\n  )\n}\n\nexport default forwardRef(CustomSlider)\n"
  },
  {
    "name": "DeviceGuide",
    "label": "设备管理",
    "dir": "src/components/DeviceGuide.js",
    "file": "src/components/DeviceGuide.js",
    "lang": "js",
    "lines": 62,
    "code": "import React, { useEffect, useState } from 'react'\nimport { rest, urls } from '@/constants'\nimport ibImages from '@/images/application/application'\nimport { GEDeviceType } from '@/containers/ib/common/AssetHeader'\nimport { useQuery } from '@/containers/ib/hooks'\nimport { Spin } from 'antd'\n\nexport default function DeviceGuide(props) {\n  const [guideList, setGuideList] = useState(false)\n  const [guideData, setGuideData] = useState(false)\n  const [loading, setLoading] = useState(false)\n  const [query, setQuery] = useQuery()\n  const getGuide = () => {\n    setLoading(true)\n    let url = '/gateway/hcapmassetservice/api/sample/usageGuide/getUsageGuide'\n    rest.get(url, { page: 0, pageSize: 100 }).then(res => {\n      let list = res.filter(item => item.deviceType === props.asset.geDeviceType)\n      if (list) setGuideList(list[0])\n      setGuideData(GEDeviceType.filter(child => child.key.includes(props.asset.geDeviceType))[0])\n      setLoading(false)\n    })\n  }\n  useEffect(() => {\n    getGuide()\n  }, [])\n  return (\n    <div>\n      {loading && (\n        <div style={{ width: '100%', marginTop: '100px', textAlign: 'center' }}>\n          <Spin />\n        </div>\n      )}\n      {guideList && !loading && (\n        <div\n          style={{ width: '25%', margin: '10px', textAlign: 'center' }}\n          onClick={() => {\n            const url = urls.objDownload + '/' + guideList.storageId\n            setQuery({ showIframe: `${urls.pdfViewer}?file=${url}` })\n          }}\n        >\n          <div style={{ position: 'relative', width: '46px', margin: 'auto' }}>\n            <img src={ibImages['reportDefault']} alt=\"\" style={{ height: '55px', width: '46px' }} />\n            <div\n              style={{\n                position: 'absolute',\n                left: '14px',\n                bottom: '10px',\n                zIndex: '9'\n              }}\n            >\n              {guideData.component && guideData.component}\n            </div>\n          </div>\n\n          <div className=\"report-title\">{`APM 远程守护`}</div>\n          <div className=\"report-title\">{`${guideData.value} 操作指南`}</div>\n        </div>\n      )}\n    </div>\n  )"
  },
  {
    "name": "Dialog",
    "label": "日志",
    "dir": "src/components/Dialog.js",
    "file": "src/components/Dialog.js",
    "lang": "js",
    "lines": 134,
    "code": "import React from 'react'\nimport { Dialog } from 'react-weui'\nimport { Modal, message } from 'antd'\n\nclass GeneralDialog extends React.Component {\n\n  static alert(msg, title = '') {\n    let callback = function () { }\n    Modal.info({\n      centered: true,\n      title,\n      content: msg,\n      onOk: () => callback()\n    })\n    return {\n      onDismiss(cb) {\n        callback = cb\n      }\n    }\n  }\n\n  static confirm(msg, title = '', label = { cancel: '取消', ok: '确定' }) {\n    let callback = function () { }\n    Modal.confirm({\n      centered: true,\n      title,\n      content: msg,\n      okText: label.ok,\n      cancelText: label.cancel,\n      onOk: () => callback(true),\n      onCancel: () => callback(false)\n    })\n    return {\n      onDismiss(cb) {\n        callback = cb\n      }\n    }\n  }\n\n  static toast(msg, timeout, icon) {\n    switch (icon) {\n      case 'warn':\n        message.warn(msg)\n        break\n      case 'success':\n        message.success(msg)\n        break\n      case 'error':\n        message.error(msg)\n        break\n      default:\n        message.info(msg)\n    }\n  }\n\n  constructor(props) {\n    super(props)\n    const buttons = []\n    if (props.type != 'alert') {\n      buttons.push({ type: 'default', label: '取消', onClick: e => this.eventHide(e) })"
  },
  {
    "name": "ExtVideo",
    "label": "ExtVideo",
    "dir": "src/components/ExtVideo.js",
    "file": "src/components/ExtVideo.js",
    "lang": "js",
    "lines": 42,
    "code": "import React from 'react'\nimport { Badge, Panel, PanelHeader, PanelBody, Cell, CellBody, CellFooter, CellHeader, Cells, MediaBox } from 'react-weui'\nimport { Icon } from 'antd'\n\nconst ExtVideo = ({ title, items }) => {\n  const goVideoWebSite = url => {\n    if (url) {\n      location.href = url\n    }\n  }\n  return (\n    <Panel>\n      <PanelHeader className=\"flex between\">\n        <div>{title || '外部视频'}</div>\n        <Badge preset=\"body\" style={{ backgroundColor: '#888' }}>{items.length}</Badge>\n      </PanelHeader>\n      <PanelBody>\n        <MediaBox type=\"small_appmsg\">\n          <Cells>\n            {\n              items.map(attr => {\n                return (\n                  <Cell\n                    access\n                    key={attr.id}\n                    onClick={() => goVideoWebSite(attr.extLink)}>\n                    <CellHeader><Icon type=\"play-square\" style={{ paddingRight: '5px' }} /></CellHeader>\n                    <CellBody style={{ color: attr.extLink ? '#00B9E6' : 'lightgray' }}>{attr.objectName}</CellBody>\n                    <CellFooter />\n                  </Cell>\n                )\n              })\n            }\n          </Cells>\n        </MediaBox>\n      </PanelBody>\n    </Panel>\n  )\n}\n\nexport default ExtVideo\n"
  },
  {
    "name": "Form",
    "label": "表单",
    "dir": "src/components/Form.js",
    "file": "src/components/Form.js",
    "lang": "js",
    "lines": 1138,
    "code": "import React from 'react'\nimport isEqual from 'lodash/isEqual'\nimport { connect } from 'react-redux'\nimport { Button as AButton, message, Checkbox as ACheckbox, Popover } from 'antd'\nimport { util, validators } from '../constants'\nimport { Select, SelectUser, SelectOffice, SelectOrg, SelectOrgNew, SelectFaulty, SelectSupplier, SelectInventoryDept, SelectCustomOption, Dialog, ImageUploader, Audio, Rating, sign, MasterAsset, Attachment, TagInput } from '../components'\nimport { Button, ButtonArea, CellBody, CellHeader, CellFooter, CellsTitle, Icon, Form, FormCell, Label as WLabel, Input, Switch, TextArea, Checkbox, Select as WSelect } from 'react-weui'\nconst Ref = props => <i style={{ display: 'block', fontSize: '70%', color: 'gray', textAlign: 'left' }}>{props.content}</i>\nfunction FieldHistory(props) {\n  const { list } = props;\n  return (<div style={{\n    maxHeight: '200px',\n    maxWidth: ' 350px',\n    overflow: 'auto'\n  }}>\n    <div style={{\n      fontSize: '12px',\n      color: '#999',\n    }}>历史记录</div>\n    {\n      list.map((item, index) => {\n        return (<div style={{\n          lineHeight: '40px',\n          borderBottom: '1px solid #e5e5e5'\n        }} key={index} onClick={() => {\n          props.onClick(item.value)\n        }}>{item.value}</div>)\n      })\n    }\n  </div>)\n}\nexport const Label = props => {\n  return <WLabel style={props.style}>{props.children}{props.item && <Ref content={props.item.ref} />}</WLabel>\n}\nexport const UNSAVED_COLOR = '#00B9E6'\nclass GeneralForm extends React.Component {\n  constructor(props) {\n    super(props)\n    // 处理defaultValue逻辑\n    let initialValue = { ...props.value };\n    let defaultValues = {};\n\n    // 如果提供defaultValue则使用defaultValue，否则使用value作为默认值\n    if (props.defaultValue) {\n      defaultValues = { ...props.defaultValue };\n      // value以props.value为准，defaultValue以props.defaultValue为准\n      initialValue = { ...props.value };\n    } else {\n      // 如果没有提供defaultValue，则将value也作为默认值\n      defaultValues = { ...props.value };\n    }\n\n    this.state = {\n      expand: {}, // 用于折叠group\n      value: initialValue,\n      defaultValue: defaultValues,\n      error: {},\n      history: {},\n      tempValue: {}\n    }"
  },
  {
    "name": "FormViewer",
    "label": "表单",
    "dir": "src/components/FormViewer.js",
    "file": "src/components/FormViewer.js",
    "lang": "js",
    "lines": 55,
    "code": "import React, { Component } from 'react'\nimport { List, Switch } from 'antd'\nimport { ImageUploader } from '@components'\n\nclass FormViewer extends Component {\n  render() {\n    const { value, groups, preload, style } = this.props\n    return (\n      <div style={style}>\n        {\n          groups && groups.map(({ title, items }) => {\n            const dataSource = items && items.filter(item => item.key).map(item => {\n              let description = item.options && item.options.length > 0 ? item.options.filter(opt => opt.key == value[item.key])[0] && item.options.filter(opt => opt.key == value[item.key])[0].value : preload.val(item, value)\n              let content = item.resKey && value[item.resKey] ? <span style={{ color: value[item.resKey] === 'Normal' ? '#00B9E6' : 'red' }}>{preload.zh('TableReportResult', value[item.resKey])}</span> : undefined\n              if (item.component === 'Switch' && !content) {\n                content = <Switch disabled checked={JSON.parse(value[item.key])} /> // \"false\", \"true\"\n                description = '' // Boolean字符串不显示\n              }\n              if (item.component === 'ImageUploader' && value[item.key]) {\n                return {\n                  content: <ImageUploader title={item.props.title} previewMode singleMode files={value[item.key]} />\n                }\n              }\n              return {\n                title: preload.label(item, value),\n                description,\n                content\n              }\n            })\n            return (\n              <List\n                className=\"form-viewer\"\n                dataSource={dataSource}\n                header={<h3>{title}</h3>}\n                renderItem={item => item.content ? (\n                  <List.Item key={item.title} >\n                    {item.title && <List.Item.Meta title={item.title} description={item.description} />}\n                    {item.content}\n                  </List.Item>\n                ) : (\n                  <List.Item key={item.title} >\n                    <List.Item.Meta title={item.title} description={item.description} />\n                  </List.Item>\n                )}\n              />\n            )\n          })\n        }\n      </div>\n    )\n  }\n}\n\nexport default FormViewer\n"
  },
  {
    "name": "Gallery",
    "label": "Gallery",
    "dir": "src/components/Gallery.js",
    "file": "src/components/Gallery.js",
    "lang": "js",
    "lines": 342,
    "code": "import React, { Component } from 'react'\nimport { Icon } from 'antd'\nimport { Swiper } from 'react-weui'\nimport wx from 'weixin-js-sdk'\nimport { isMiniProgame } from '../actions/jsApi'\n\n/**\n * Full screen photo display\n *\n */\nclass Gallery extends Component {\n  static defaultProps = {\n    show: false,\n    src: '',\n    defaultIndex: 0,\n    bgColor: undefined\n  }\n\n  constructor(props) {\n    super(props)\n\n    this.state = {\n      currentIndex: this.props.defaultIndex\n    }\n  }\n\n  timeout = null\n\n  touchstart = event => {\n    if (event.targetTouches[0]) {\n      const { target } = event.targetTouches[0]\n      this.timeout = setTimeout(() => {\n        target.addEventListener('click', event => event.stopImmediatePropagation(), { once: true })\n      }, 1000)\n    }\n  }\n\n  touchend = event => {\n    if (this.timeout) {\n      clearTimeout(this.timeout)\n    }\n  }\n\n  handleClick(func) {\n    return e => {\n      if (func) func(e, this.state.currentIndex)\n    }\n  }\n\n  renderImages(imgs) {\n    return (\n      <div className=\"weui-gallery__img\">\n        <Swiper\n          indicators={false}\n          defaultIndex={this.props.defaultIndex}\n          onChange={(prev, next) => this.setState({ currentIndex: next })}\n        >\n          {imgs.map((img, i) => {\n            if (!img) return null;\n"
  },
  {
    "name": "GalleryEdit",
    "label": "GalleryEdit",
    "dir": "src/components/GalleryEdit.js",
    "file": "src/components/GalleryEdit.js",
    "lang": "js",
    "lines": 110,
    "code": "import React from 'react';\nimport PropTypes from 'prop-types';\n\n/**\n * Custom gallery edit component with customizable icons\n * Completely custom implementation, not relying on weui classes\n */\nconst GalleryEdit = ({ onDelete, onCustomAction, customIcon, customIconTooltip }) => {\n  return (\n    <div style={{\n      position: 'absolute',\n      top: '0px',\n      left: 0,\n      right: 0,\n      display: 'flex',\n      justifyContent: 'space-between',\n      alignItems: 'center',\n      padding: '10px 20px',\n      zIndex: 10\n    }}>\n      {/* Left space - just for layout, empty */}\n      <div style={{ width: '48px', height: '48px', visibility: 'hidden' }}></div>\n\n      {/* Center: Delete Icon - Always present */}\n      <div\n        onClick={(e) => {\n          e.stopPropagation();\n          onDelete && onDelete();\n        }}\n        title=\"删除\"\n        style={{\n          cursor: 'pointer',\n          display: 'flex',\n          alignItems: 'center',\n          justifyContent: 'center'\n        }}\n      >\n        <button\n          type=\"button\"\n          style={{\n            backgroundColor: 'rgba(0, 0, 0, 0.7)',\n            borderRadius: '50%',\n            width: '48px',\n            height: '48px',\n            border: 'none',\n            cursor: 'pointer',\n            display: 'flex',\n            alignItems: 'center',\n            justifyContent: 'center'\n          }}\n        >\n          <svg\n            xmlns=\"http://www.w3.org/2000/svg\"\n            viewBox=\"0 0 24 24\"\n            width=\"24\"\n            height=\"24\"\n            fill=\"#fff\"\n          >\n            <path d=\"M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z\" />\n          </svg>"
  },
  {
    "name": "Grids",
    "label": "Grids",
    "dir": "src/components/Grids.js",
    "file": "src/components/Grids.js",
    "lang": "js",
    "lines": 44,
    "code": "import React, { Component } from 'react'\nimport { Flex, FlexItem } from 'react-weui'\n\nconst gridStyle = {\n  display: 'block',\n  textAlign: 'center',\n  padding: '5vh 0px 0px'\n}\n\nclass Grid extends Component {\n  render() {\n    const { item, onClick } = this.props\n    if (item) {\n      return (\n        <div style={gridStyle} onClick={() => typeof onClick === 'function' && item.target && onClick(item.target)}>\n          <img src={item.icon} width=\"50%\" height=\"50%\" style={{ filter: `grayscale(${item.target ? 0 : 100}%)`, opacity: item.target ? 1 : 0.5 }} />\n          <div>{item.title}</div>\n        </div>\n      )\n    } else {\n      return <div />\n    }\n  }\n}\n\nclass Grids extends Component {\n  render() {\n    const { items, columns = 3, onClick } = this.props\n    let rows = [], copy_items = [...items]\n    while (copy_items.length > 0) {\n      const row = copy_items.splice(0, columns)\n      if (row.length < columns) {\n        for (let i = 0; i <= (columns - row.length); i++) {\n          row.push(null)\n        }\n      }\n      rows.push(row)\n    }\n    return rows.map((row, i) => <Flex key={i}>{row.map((item, j) => <FlexItem key={j}><Grid item={item} onClick={onClick} /></FlexItem>)} </Flex>)\n  }\n}\n\nexport default Grids\n"
  },
  {
    "name": "IconBox",
    "label": "IconBox",
    "dir": "src/components/IconBox.js",
    "file": "src/components/IconBox.js",
    "lang": "js",
    "lines": 21,
    "code": "import React from 'react'\n\nclass IconBox extends React.Component {\n\n  render() {\n    const { icon, title, desc } = this.props\n    return (\n      <div className=\"icon-box\">\n        {icon}\n        <div className=\"icon-box__ctn\">\n          <h3 className=\"icon-box__title\">{title}</h3>\n          <p className=\"icon-box__desc\">{desc}</p>\n        </div>\n      </div>\n    )\n  }\n\n}\n\nexport default IconBox\n"
  },
  {
    "name": "ImageUploader",
    "label": "文件管理",
    "dir": "src/components/ImageUploader.js",
    "file": "src/components/ImageUploader.js",
    "lang": "js",
    "lines": 1165,
    "code": "import React from 'react'\nimport PropTypes from 'prop-types'\nimport isEqual from 'lodash/isEqual'\nimport { message, Icon as AIcon, Drawer, Popconfirm } from 'antd'\nimport { Form, FormCell, CellsTitle, CellBody, Icon, CellFooter } from 'react-weui'\nimport { Dialog, Gallery, GalleryEdit } from '../components'\nimport { rest, urls, storage, util, types } from '../constants'\nimport store from '../reducers'\nimport { jsApiInit } from '../actions/jsApi'\nimport ImageCompressor from 'image-compressor.js'\nimport EXIF from 'exif-js'\n\n// Function to fix image orientation based on EXIF data\nconst fixImageOrientation = (file, callback) => {\n  const reader = new FileReader()\n\n  reader.onload = e => {\n    const arrayBuffer = e.target.result\n    const view = new DataView(arrayBuffer)\n\n    // Check if it's a JPEG by looking at the first few bytes\n    if (view.getUint16(0, false) !== 0xFFD8) {\n      // Not a JPEG, return the original file\n      callback(file)\n      return\n    }\n\n    const length = view.byteLength\n    let offset = 2\n\n    while (offset < length) {\n      const marker = view.getUint16(offset, false)\n      offset += 2\n\n      if (marker === 0xFFE1) { // APP1 marker (contains EXIF)\n        const exifLength = view.getUint16(offset, false)\n        offset += 2\n\n        const exifData = {\n          dataView: new DataView(arrayBuffer, offset, exifLength)\n        }\n\n        // Parse EXIF data to get orientation - wrap in try/catch for safety\n        try {\n          EXIF.getData(exifData, function() {\n            try {\n              const orientation = EXIF.getTag(this, 'Orientation')\n\n              if (!orientation || orientation === 1) {\n                // No orientation info or already correct, return original file\n                callback(file)\n                return\n              }\n\n              // Need to rotate the image\n              const img = new Image()\n              img.onload = () => {\n                const canvas = document.createElement('canvas')\n                const ctx = canvas.getContext('2d')\n"
  },
  {
    "name": "Link",
    "label": "Link",
    "dir": "src/components/Link.js",
    "file": "src/components/Link.js",
    "lang": "js",
    "lines": 146,
    "code": "import React, { Component } from 'react'\nimport { browserHistory as history } from 'react-router'\nimport { connect } from 'react-redux'\nimport { rest, storage, route_urls, fsoUtil } from '../constants'\n\nclass CardLink extends Component {\n  constructor(props) {\n    super(props)\n    this.state = {\n      warning: false,\n      countLabel: ''\n    }\n  }\n\n  // 处理summary数据的通用方法\n  handleSummaryData = (summary, item, onCount) => {\n    const { warning, summaryItem } = item\n\n    if (!summary || !summaryItem) {\n      return false;\n    }\n\n    let count\n    switch (typeof summaryItem) {\n      case 'string':\n        count = summary[summaryItem]\n        break\n      case 'function':\n        count = summaryItem(summary)\n        break\n      default:\n        return false\n    }\n\n    if (Number.isInteger(count)) {\n      this.setState({\n        countLabel: ` (${count})`,\n        warning: warning && count > 0\n      })\n      if (typeof onCount === 'function') {\n        onCount({ count, warning: warning && count > 0 })\n      }\n      return true;\n    }\n    return false;\n  }\n\n  componentDidMount() {\n    const { item, onCount, summary } = this.props\n    const { count, warning } = item\n\n    // 首先尝试处理summary数据\n    if (this.handleSummaryData(summary, item, onCount)) {\n      return; // 如果summary数据处理成功，就不再处理count\n    }\n\n    // 处理count属性\n    if (typeof count === 'number') {\n      this.setState({\n        countLabel: ` (${count})`,"
  },
  {
    "name": "List",
    "label": "列表页",
    "dir": "src/components/List.js",
    "file": "src/components/List.js",
    "lang": "js",
    "lines": 91,
    "code": "import React from 'react'\nimport PropTypes from 'prop-types'\nimport { Tag } from 'antd'\nimport { Panel, CellsTitle, PanelBody } from 'react-weui'\nimport { ListItem, LoadMore } from './index'\n\nclass List extends React.Component {\n  state = { selected: [] }\n\n  onSelect(index) {\n    let { selected } = this.state\n    if (selected.indexOf(index) > -1) {\n      selected = selected.filter(s => s !== index)\n    } else {\n      selected.push(index)\n    }\n    this.setState({ selected })\n    if (typeof this.props.onSelect === 'function') {\n      const data = this.props.data.filter((record, index) => selected.some(s => s === index))\n      this.props.onSelect(data)\n    }\n  }\n\n  renderHeader() {\n    const { title, count, noTitle } = this.props\n    if (!noTitle && (title || count))\n      return (\n        <CellsTitle>\n          {\n            Number.isInteger(count) ?\n              `${title} (${count})` :\n              <div style={{ display: 'flex', justifyContent: 'space-between' }}>{title} {count && <Tag>{count}</Tag>}</div>\n          }\n        </CellsTitle>\n      )\n  }\n\n  render() {\n    const { data, onSelect, selectable, badge, badgeStyle, itemHeader, itemContent, onClick } = this.props\n    return (\n      <div>\n        {this.renderHeader()}\n        <Panel>\n          <PanelBody>\n            {\n              data && data.map((item, index) => {\n                return (\n                  <ListItem key={index}\n                    item={item}\n                    badge={badge}\n                    badgeStyle={badgeStyle}\n                    header={itemHeader}\n                    content={itemContent}\n                    selected={this.state.selected.indexOf(index) > -1}\n                    onSelect={typeof onSelect === 'function' && (selectable === true || selectable(item)) ? this.onSelect.bind(this, index) : undefined}\n                    onClick={onClick} />\n                )\n              })\n            }\n          </PanelBody>"
  },
  {
    "name": "ListItem",
    "label": "列表页",
    "dir": "src/components/ListItem.js",
    "file": "src/components/ListItem.js",
    "lang": "js",
    "lines": 167,
    "code": "import React from 'react'\nimport { connect } from 'react-redux'\nimport { MediaBox, MediaBoxBody, MediaBoxTitle, MediaBoxDescription, Cells } from 'react-weui'\nimport { Button } from 'antd'\nimport { PreviewItem } from './Preview'\nimport { util } from '../constants'\nimport { ProgressBar } from './index'\n\nclass ListItem extends React.Component {\n  renderHeader() {\n    const { preload, header, item } = this.props\n    if (typeof header === 'function') {\n      return header(item)\n    } else if (header instanceof Object) {\n      const icon = typeof header.icons === 'function' && header.icons(item)\n      // const icon = header.iconKey && header.iconValue\n      //   ? item[header.iconKey]\n      //     ? header.iconValue[item[header.iconKey]]\n      //     : null\n      //   : null\n      return (\n        <div style={{ overflowX: 'hidden', textOverflow: 'ellipsis' }}>\n          {icon} {preload.val(header, item)}\n        </div>\n      )\n    } else if (item[header]) {\n      return item[header]\n    } else {\n      return header\n    }\n  }\n\n  renderBadge() {\n    const { badge, preload, item, badgeStyle } = this.props\n    const style = { display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }\n    if (typeof badge === 'function') {\n      return <div style={style}>{badge(item)}</div>\n    } else if (badge) {\n      if (badge.key) {\n        let iconElm\n        if (badgeStyle) {\n          const obj = { key: badge.key }\n          const val = preload.val(obj, item)\n          if (badgeStyle[val]) {\n            let { icon, ...others } = badgeStyle[val]\n            iconElm = icon\n            Object.assign(style, others)\n          } else if (badgeStyle.icon) {\n            let { icon, ...others } = badgeStyle\n            iconElm = icon\n            Object.assign(style, others)\n          }\n        }\n        return (\n          <div style={style}>\n            {iconElm} {preload.val(badge, item)}\n          </div>\n        )\n      } else {\n        return badge"
  },
  {
    "name": "LoadMore",
    "label": "LoadMore",
    "dir": "src/components/LoadMore.js",
    "file": "src/components/LoadMore.js",
    "lang": "js",
    "lines": 35,
    "code": "import React from 'react'\nimport PropTypes from 'prop-types'\nimport { Spin } from 'antd'\nimport { PanelFooter, Cell, CellBody, CellFooter } from 'react-weui'\n\nclass More extends React.Component {\n\n  render() {\n    const { loading, hasMore, showMore, onMore, label } = this.props\n    if (loading) {\n      return <div style={{ width: '100%', textAlign: 'center', padding: '5px' }}><Spin /></div>\n    } else if (hasMore) {\n      return (\n        <PanelFooter onClick={onMore}>\n          <Cell access link>\n            <CellBody>{showMore ? '隐藏' : '显示'}{label ? label : '更多'}</CellBody>\n            <CellFooter />\n          </Cell>\n        </PanelFooter>\n      )\n    } else {\n      return <div />\n    }\n  }\n}\n\nMore.propTypes = {\n  loading: PropTypes.bool,\n  hasMore: PropTypes.bool,\n  onMore: PropTypes.func,\n  label: PropTypes.element\n}\n\nexport default More\n"
  },
  {
    "name": "MasterAsset",
    "label": "MasterAsset",
    "dir": "src/components/MasterAsset.js",
    "file": "src/components/MasterAsset.js",
    "lang": "js",
    "lines": 209,
    "code": "import React, { useState, useEffect, useRef } from 'react'\nimport { Drawer, Input, Spin, Empty, Icon, message } from 'antd'\nimport { rest, urls } from '../constants'\nimport { QrCodeScan, List } from '@components'\n\nconst Circle = ({ color }) => (\n  <svg version=\"1.1\" width=\"10\" height=\"10\">\n    <circle cx=\"5\" cy=\"5\" r=\"5\" fill={color} />\n  </svg>\n)\nconst TriAngle = ({ color }) => (\n  <svg version=\"1.1\" width=\"10\" height=\"10\">\n    <path fill={color} d=\"M 5 0 L 10 10 L 0 10 L 5 0\" />\n  </svg>\n)\nconst DoAngle = ({ color }) => (\n  <svg version=\"1.1\" width=\"10\" height=\"10\">\n    <path fill={color} d=\"M 5 0 L 5 10 L 10 5 L 0 5 L 5 0\" />\n  </svg>\n)\nconst DdAngle = ({ color }) => (\n  <svg version=\"1.1\" width=\"10\" height=\"10\">\n    <path fill={color} d=\"M 0 5 L 5 10 L 10 5 L 5 0 L 0 5\" />\n  </svg>\n)\nconst Square = ({ color }) => (\n  <svg version=\"1.1\" width=\"10\" height=\"10\">\n    <path fill={color} d=\"M 2 2 L 8 2 L 8 8 L 8 2 L 2 2\" />\n    <rect x={0} y={0} width=\"10\" height=\"10\" stroke={color} fill={color} strokeWidth=\"2\" />\n  </svg>\n)\n\nconst badgeStyle = {\n  1: { color: '#04DA6E', icon: <Circle color=\"#04DA6E\" /> },\n  2: { color: '#FF2323', icon: <TriAngle color=\"#FF2323\" /> },\n  报警: { color: '#FF2323', icon: <TriAngle color=\"#FF2323\" /> },\n  3: { color: '#F37C00', icon: <DdAngle color=\"#F37C00\" /> },\n  4: { color: '#FF2323', icon: <DoAngle color=\"#FF2323\" /> },\n  5: { color: '#FF2323', icon: <Square color=\"#FF2323\" /> }\n}\n\nconst { Search } = Input\nconst AssetSearch = props => {\n  const inputEl = useRef(null)\n  useEffect(() => {\n    inputEl.current.focus()\n  }, [])\n  const onScan = () => {\n    props.setDrawer && props.setDrawer(false)\n    QrCodeScan('asset').then(asset => {\n      console.log('扫码结果', asset)\n      props.onChange && props.onChange(asset)\n    })\n  }\n  return (\n    <Search\n      ref={inputEl}\n      allowClear={true}\n      placeholder={props.searchPlaceholder || '搜索主设备'}\n      prefix={<Icon type=\"qrcode\" onClick={onScan} />}"
  },
  {
    "name": "NavBar",
    "label": "NavBar",
    "dir": "src/components/NavBar.js",
    "file": "src/components/NavBar.js",
    "lang": "js",
    "lines": 62,
    "code": "import React from 'react'\nimport PropTypes from 'prop-types'\nimport { Tabs } from 'antd-mobile'\n\nclass NavBars extends React.Component {\n\n  render() {\n    const { groups, query, onActive } = this.props\n    if (groups) {\n      let page = 0\n      const tabs = Object.keys(groups).map((key, index) => {\n        if (key === query) {\n          page = index\n        }\n        return { title: `${groups[key].label}${groups[key].count ? `(${groups[key].count})` : ''}`, key }\n      })\n      return (\n        <div>\n          <Tabs\n            tabs={tabs}\n            page={page}\n            swipeable={false}\n            renderTab={tab => {\n              const isDisabled = groups[tab.key] && groups[tab.key].disabled\n              return (\n                <span\n                  style={isDisabled ? { color: '#ccc' } : {}}\n                  onClick={e => {\n                    if (isDisabled) {\n                      e.stopPropagation()\n                    }\n                  }}\n                >\n                  {tab.title}\n                </span>\n              )\n            }}\n            onChange={({ key }, index) => {\n              if (groups[key] && groups[key].disabled) {\n                return\n              }\n              if (typeof onActive === 'function' && key) {\n                onActive(key)\n              }\n            }}\n          />\n          {this.props.children}\n        </div>\n      )\n    } else {\n      return <div />\n    }\n  }\n}\n\nNavBars.propTypes = {\n  groups: PropTypes.object,\n  query: PropTypes.string\n}\n"
  },
  {
    "name": "OrgFilter",
    "label": "OrgFilter",
    "dir": "src/components/OrgFilter.js",
    "file": "src/components/OrgFilter.js",
    "lang": "js",
    "lines": 184,
    "code": "import React, { useState, useEffect } from 'react'\nimport { connect } from 'react-redux'\nimport { rest, urls } from '@/constants'\nimport { Tree, Input } from 'antd'\n\nconst TYPE = {\n  0: 'tenantUID',        // '租户'\n  1: 'institutionUID',   // '集团',\n  2: 'hospitalUID',      // '医院',\n  3: 'siteUID',          // '院区',\n  4: 'clinicalDeptUID'   // '科室'\n}\n\nconst OrgFilter = props => {\n  const { defaultValue, defaultQuery, org, onChange, myself, showCount, style, showOrg, disableOrg, scene } = props\n  const [userOrg, setUserOrg] = useState(org)\n  const [search, setSearch] = useState('')\n  const [counts, setCounts] = useState({})\n  const [selectedKeys, setSelectedKeys] = useState([])\n  const [treeData, setTreeData] = useState([])\n  const [expandedKeys, setExpandedKeys] = useState([])\n\n  const show = item => typeof showOrg === 'function' ? showOrg({ ...item, count: counts && counts[item.uid] }) : true\n  const disable = item => typeof disableOrg === 'function' ? disableOrg(item) : false\n\n  useEffect(() => {\n    !userOrg && getUserOrg()\n    showCount && userOrg && getAssetCountByDept()\n    setSelectedKeys(getDefaultSelectedKeys())\n  }, [userOrg])\n\n  useEffect(() => {\n    setTreeData(getTreeData(userOrg))\n    setExpandedKeys(getExpanedKeys(userOrg))\n  }, [userOrg, search, counts])\n\n  const getUserOrg = () => {\n    if (myself) {\n      const { userAccount: { siteUID } } = myself\n      const orgUrlMap = {\n        performance: `${urls.org}/visiblePerformance/${siteUID}`,\n        virtual: `${urls.virtualOrgVisible}/${siteUID}`,\n        default: `${urls.org}/visible/${siteUID}`\n      };\n      const orgUrl = orgUrlMap[scene] || orgUrlMap.default;\n      rest.get(orgUrl, '', true).then(res => {\n        res && setUserOrg(res)\n      })\n    }\n  }\n\n  const getAssetCountByDept = () => {\n    const apiUrl = scene === 'performance' \n      ? `${urls.assets}/countPerformanceAssetByDept`\n      : `${urls.assets}/countByDept`;\n    \n    rest.get(apiUrl)\n      .then(res => setCounts(res))\n      .catch(error => {\n        console.error('获取资产数量时出错:', error);"
  },
  {
    "name": "Page",
    "label": "Page",
    "dir": "src/components/Page.js",
    "file": "src/components/Page.js",
    "lang": "js",
    "lines": 27,
    "code": "import React from 'react'\n\nexport default class Page extends React.Component {\n  render() {\n    const { title, subTitle, spacing, className, children, footer, header } = this.props\n\n    return (\n      <section className={`flex column ${className}`}>\n        {\n          header &&\n          <div className=\"page__hd\" style={{ flexGrow: 1 }}>\n            <h1 className=\"page__title\">{title}</h1>\n            <p className=\"page__desc\">{subTitle}</p>\n          </div>\n        }\n        <div className={`page__bd ${spacing ? 'page__bd_spacing' : ''}`} style={{ flexGrow: 2 }}>\n          {children}\n        </div>\n        {footer ?\n          <div className=\"page__ft\">\n            {footer}\n          </div> : false}\n      </section>\n    )\n  }\n}\n"
  },
  {
    "name": "PanelList",
    "label": "列表页",
    "dir": "src/components/PanelList.js",
    "file": "src/components/PanelList.js",
    "lang": "js",
    "lines": 127,
    "code": "import React from 'react'\nimport PropTypes from 'prop-types'\nimport { connect } from 'react-redux'\nimport { util } from '../constants'\nimport { Cell, Cells, CellHeader, CellBody, CellFooter, Panel, CellsTitle, PanelBody, MediaBox } from 'react-weui'\nimport { LoadMore, List } from './index'\n\nclass PanelList extends React.Component {\n\n  renderHeader(item) {\n    const { header, headerContent, child } = this.props\n    const children = item[child]\n    return (\n      <List data={[item]}\n        badge={this.props.badge}\n        badgeStyle={this.props.badgeStyle}\n        itemHeader={header}\n        itemContent={headerContent}\n        onClick={() => {\n          if (children instanceof Array && children.length > 0)\n            this.props.onClick(children[0])\n        }}\n      />\n    )\n  }\n\n  renderChild(item) {\n    const { child, childHeader, preload } = this.props\n    const children = item[child]\n\n    if (children)\n      return children.map((obj, index) => {\n        if (childHeader instanceof Array && childHeader.length === 3) {\n          const [header, body, footer] = childHeader\n          return (\n            <Cell key={index} access onClick={() => this.props.onClick(obj)}>\n              <CellHeader>\n                {header && preload.val(header, obj)}\n              </CellHeader>\n              <CellBody>\n                {body && `: ${preload.val(body, obj)}`}\n              </CellBody>\n              <CellFooter>\n                {footer && preload.val(footer, obj)}\n              </CellFooter>\n            </Cell>\n          )\n        } else if (childHeader instanceof Object)\n          return (\n            <Cell key={index} access onClick={() => this.props.onClick(obj)}>\n              <CellHeader>\n                {preload.label(childHeader, obj)}\n              </CellHeader>\n              <CellFooter>\n                {preload.val(childHeader, obj)}\n              </CellFooter>\n            </Cell>\n          )\n        else {\n          return <Cell key={index} access onClick={() => this.props.onClick(obj)}>{childHeader}</Cell>"
  },
  {
    "name": "Preview",
    "label": "审核",
    "dir": "src/components/Preview.js",
    "file": "src/components/Preview.js",
    "lang": "js",
    "lines": 435,
    "code": "import React from 'react'\nimport { connect } from 'react-redux'\nimport { browserHistory as history } from 'react-router'\nimport { Modal, Input, InputNumber, DatePicker } from 'antd'\nimport datePickerZhCN from 'antd/lib/date-picker/locale/zh_CN'\nimport moment from 'moment'\nimport {\n  Panel,\n  CellsTitle,\n  PanelBody,\n  Preview as RPreview,\n  PreviewBody,\n  PreviewFooter,\n  PreviewButton\n} from 'react-weui'\nimport { route_urls } from '@/constants/routes'\nimport { LoadMore } from './index'\nimport Dialog from './Dialog'\nimport { util } from '../constants'\nimport { jsApiInit } from '../actions/jsApi'\n\nexport const BriefType = {\n  List: 'list'\n}\n\nclass PreviewItem extends React.Component {\n  render() {\n    const { label, value, onClick, style, children, editable, emptyHint } = this.props\n    const isClickable = onClick || editable\n    const textStyle = { ...valueStyle, ...style, color: isClickable ? '#00B9E6' : (style && style.color) || null }\n    const isEmpty = value === null || value === undefined || value === ''\n    const rowClickStyle = isClickable ? { cursor: 'pointer' } : {}\n\n    return (\n      <div\n        style={{ ...rowStyle, ...rowClickStyle }}\n        onClick={() => {\n          if (editable) return\n          if (typeof onClick === 'function') onClick()\n        }}\n      >\n        <div className=\"preview_label\" style={labelStyle}>\n          {label}\n        </div>\n        {children ? (\n          <div className=\"preview_text\" style={textStyle}>\n            {children(value)}\n          </div>\n        ) : (\n          <div className=\"preview_text\" style={textStyle} onClick={() => {\n            if (!editable) return\n            if (typeof onClick === 'function') onClick()\n          }}>\n            {isEmpty && editable ? (\n              <span style={{ color: '#BDBDBD' }}>{emptyHint || '点击填写'}</span>\n            ) : (\n              <span>{value}</span>\n            )}\n            {editable && <span style={editIconStyle}>✏️</span>}\n          </div>"
  },
  {
    "name": "PreviewItem",
    "label": "审核",
    "dir": "src/components/PreviewItem.js",
    "file": "src/components/PreviewItem.js",
    "lang": "js",
    "lines": 32,
    "code": "import React, { Component } from 'react'\n\nclass PreviewItem extends Component {\n  render() {\n    const { label, value } = this.props\n    return (\n      <div style={rowStyle}>\n        <span style={labelStyle}>{label}</span>\n        <span style={valueStyle}>{value}</span>\n      </div>\n    )\n  }\n}\n\nconst rowStyle = {\n  overflow: 'hidden',\n  width: '100%'\n}\n\nconst labelStyle = {\n  color: '#7D7D7D',\n  width: '25vw',\n  textAlign: 'right'\n}\n\nconst valueStyle = {\n  color: '#393939',\n  width: '100%'\n}\n\nexport default PreviewItem\n"
  },
  {
    "name": "ProgressBar",
    "label": "ProgressBar",
    "dir": "src/components/ProgressBar.js",
    "file": "src/components/ProgressBar.js",
    "lang": "js",
    "lines": 54,
    "code": "import React from 'react'\n\nexport default class ProgressBar extends React.Component {\n\n  // componentWillReceiveProps(nextProps) {\n  //   this.activeProgressBar(nextProps.step)\n  // }\n\n  // activeProgressBar(step) {\n  //   let lis = this.refs.progressbar.children\n  //   let liArray  = Array.from(lis)\n  //   liArray.map((val, idx) => {\n  //     val.className = ''\n  //   })\n  //   liArray.map((val, idx)=>{\n  //     if (idx < step) {\n  //       val.className = 'active'\n  //     }\n  //     if (idx === step-1) {\n  //       val.className = 'activeone'\n  //     }\n  //   })\n  // }\n  constructor(props) {\n    super(props)\n    this.state = {\n      step: props.item.approvalStatus==1?5:props.item.currentStepId<5?props.item.currentStepId:props.item.currentStepId+1,\n      stepName: props.item.approvalStatus==1?'待审核':props.item.currentStepId==7?'反馈':props.item.currentStepName\n    }\n  }\n\n  render() {\n    return (\n      <div>\n        <img src= {require(`../images/${this.state.step}.png`)} />{this.state.stepName}\n      </div>\n    )\n    // return (\n    //   <div style={{height:63}} onClick={this.props.onClick}>\n    //     <div className=\"wo_container\">\n    //       <ul className=\"progressbar\" ref=\"progressbar\">\n    //         <li>报修</li>\n    //         <li>待派工</li>\n    //         <li>待接单</li>\n    //         <li>维修中</li>\n    //         <li>待验收</li>\n    //         <li>待关单</li>\n    //       </ul>\n    //     </div>\n    //   </div>\n    // )\n  }\n}\n"
  },
  {
    "name": "QrCode",
    "label": "扫码",
    "dir": "src/components/QrCode.js",
    "file": "src/components/QrCode.js",
    "lang": "js",
    "lines": 172,
    "code": "import React from 'react'\nimport PropTypes from 'prop-types'\nimport { jsApiInit } from '../actions/jsApi'\nimport { util } from '../constants'\nimport { message } from 'antd'\nimport { qrScan } from './QrScanner'\n\nconst BAR_CODE_TYPES = [\n  'AZTEC',\n  'CODABAR',\n  'CODE_39',\n  'CODE_93',\n  'CODE_128',\n  'EAN_8',\n  'EAN_13',\n  'ITF',\n  'MAXICODE',\n  'RSS_14',\n  'RSS_EXPANDED',\n  'UPC_A',\n  'UPC_E',\n  'UPC_EAN_EXTENSION',\n  'CODE_25'\n]\nconst removeBarCodePrefix = resultStr => {\n  BAR_CODE_TYPES.forEach(type => {\n    if (resultStr.indexOf(`${type},`) === 0) {\n      resultStr = resultStr.replace(`${type},`, '')\n    }\n  })\n  return resultStr\n}\n\nclass QrCode extends React.Component {\n  componentWillMount() {\n    scan(this.props.resultType).then(res => {\n      typeof this.props.onResult === 'function' && this.props.onResult(res)\n    })\n  }\n\n  render() {\n    return <div>等待扫码结果...</div>\n  }\n}\n\nQrCode.propTypes = {\n  resultType: PropTypes.oneOf(['code', 'asset']),\n  onResult: PropTypes.func\n}\n\nfunction close() {\n  message.warn('扫码取消或失败')\n}\n\nexport const handle = async (str, resultType) => {\n  if (resultType === 'code') {\n    return removeBarCodePrefix(str)\n  } else {\n    const { asset, qrCodeObj } = await util.parseQrCode(removeBarCodePrefix(str))\n    if (resultType === 'asset') {"
  },
  {
    "name": "QrCodeImage",
    "label": "扫码",
    "dir": "src/components/QrCodeImage.js",
    "file": "src/components/QrCodeImage.js",
    "lang": "js",
    "lines": 31,
    "code": "import React from 'react'\nimport { rest, urls } from '../constants'\nimport { Gallery } from 'react-weui'\n\nclass QrCodeImage extends React.Component {\n  constructor(props) {\n    super(props)\n    this.state = {\n      image: null\n    }\n  }\n\n  componentWillMount() {\n    const { code, siteUid } = this.props\n    if (code) {\n      rest.get(`${urls.qrCodeImg}/${code}?siteUid=${siteUid}`).then(image => this.setState({ image }))\n    }\n  }\n\n  render() {\n    const { show, onClose } = this.props\n    return (\n      <Gallery src={this.state.image} show={show}>\n        <div onClick={onClose}>关闭</div>\n      </Gallery>\n    )\n  }\n}\n\nexport default QrCodeImage\n"
  },
  {
    "name": "QrScanner",
    "label": "扫码",
    "dir": "src/components/QrScanner.js",
    "file": "src/components/QrScanner.js",
    "lang": "js",
    "lines": 259,
    "code": "import React from 'react'\nimport { Button, message } from 'antd'\nimport ReactDOM from 'react-dom'\nimport QrScanner from 'qr-scanner'\n\nlet qrScanner\n\n// Calculate scan region to focus on center area for better performance\nconst calculateScanRegion = (video) => {\n  const minRegionSize = Math.min(video.videoWidth, video.videoHeight) * 0.6; // 60% of smallest dimension\n  const regionSize = Math.max(minRegionSize, 200); // Minimum 200px for reliable scanning\n  \n  return {\n    x: (video.videoWidth - regionSize) / 2,\n    y: (video.videoHeight - regionSize) / 2,\n    width: regionSize,\n    height: regionSize,\n  };\n};\n\nexport const qrScan = ({ onSuccess, onFailure, ...rest }) => {\n  const { onCancel, ...others } = rest\n  const container = document.createElement('div')\n  container.id = \"qr-scanner-container\"\n  document.getElementById('root').appendChild(container)\n\n  const scanImageFile = (event) => {\n    const loadingText = document.getElementById('qr-scanner-loading')\n    const { files } = event.target\n    console.log('选中的文件:', files);\n    // 处理上传按钮点击事件\n    if (files[0]) {\n      loadingText.style.visibility = 'visible'\n      qrScanner && qrScanner.stop()\n      QrScanner.scanImage(files[0])\n        .then(result => {\n          if (result) {\n            loadingText.style.visibility = 'hidden'\n            console.log('scanImage扫码结果: ', result)\n            onSuccess(result)\n            onClose()\n          }\n        })\n        .catch(error => {\n          loadingText.style.visibility = 'hidden'\n          message.warn('识别二维码失败, 请更换图片重试')\n          onClose(true)\n          console.log(error || 'No QR code found.')\n        });\n    }\n  }\n\n  const onClose = (cancelled) => {\n    console.log('onClose....')\n    qrScanner && qrScanner.stop()\n    container.parentNode.removeChild(container);\n    if (cancelled) {\n      onCancel && onCancel()\n    }\n  }"
  },
  {
    "name": "Query",
    "label": "Query",
    "dir": "src/components/Query.js",
    "file": "src/components/Query.js",
    "lang": "js",
    "lines": 133,
    "code": "import React from 'react'\nimport uniqBy from 'lodash/uniqBy'\nimport PropTypes from 'prop-types'\nimport { rest } from '../constants'\nimport { browserHistory } from 'react-router'\n\nclass Query extends React.Component {\n  constructor() {\n    super()\n    this.state = {\n      url: '',\n      records: [],\n      query: {},\n      count: 0,\n      page: 0,\n      pageSize: 10,\n      loading: false\n    }\n    this.eventGoto = this.eventGoto.bind(this)\n    this.eventMore = this.eventMore.bind(this)\n  }\n\n  componentWillMount() {\n    const { url, query, records } = this.props\n    if (query)\n      this.setPageInfo(query)\n    if (url) {\n      this.setState({ url }, this.getRecords)\n    }\n    if (records) {\n      this.setState({ records })\n    }\n  }\n\n  componentWillReceiveProps(nextProps) {\n    let willUpdate = false\n    if (nextProps.url != this.state.url) {\n      this.setState({ url: nextProps.url })\n      willUpdate = true\n    }\n    if (JSON.stringify(nextProps.query) !== JSON.stringify(this.state.query)) {\n      this.setPageInfo(nextProps.query)\n      willUpdate = true\n    }\n    if (nextProps.reload !== this.reload) {\n      this.reload = nextProps.reload\n      willUpdate = true\n    }\n    if (willUpdate && nextProps.url)\n      this.setState({ records: [], page: 0 }, this.getRecords)\n  }\n\n  setPageInfo(propsQuery, fn) {\n    const query = { ...propsQuery }\n    this.state.query = query\n    if (query.page)\n      this.state.page = query.page\n    if (query.pageSize)\n      this.state.pageSize = query.pageSize\n    this.setState(this.state, fn)"
  },
  {
    "name": "Rating",
    "label": "Rating",
    "dir": "src/components/Rating.js",
    "file": "src/components/Rating.js",
    "lang": "js",
    "lines": 69,
    "code": "import React from 'react'\n\nclass Rating extends React.Component {\n  componentDidMount() {\n    // Update the display immediately after component mounts to show initial value\n    this.updateRatingDisplay(this.props.value || 0);\n  }\n\n  componentDidUpdate(prevProps) {\n    // Update rating display when rating value changes\n    if (prevProps.value !== this.props.value) {\n      this.updateRatingDisplay(this.props.value || 0);\n    }\n  }\n\n  updateRatingDisplay(value) {\n    if (!this.refs || !this.refs.rater) return; // Make sure refs are available\n    \n    let starts = this.refs.rater.children;\n    let sArray = Array.from(starts);\n    sArray.map((val, idx) => {\n      val.className = 'weui-rater-box';\n    });\n    sArray.map((val, idx) => {\n      if (idx < (value || 0)) {\n        val.className = 'weui-rater-box checked';\n      }\n    });\n  }\n\n  ratingBind(value) {\n    // Call both onChange and onClick if they exist\n    if (this.props.onChange) {\n      this.props.onChange(value);\n    }\n    if (this.props.onClick) {\n      this.props.onClick(value);\n    }\n  }\n\n  render() {\n    const currentValue = this.props.value || 0;\n    return (\n      <div>\n        <div className=\"weui-rater\" ref=\"rater\">\n          <a className=\"weui-rater-box\">\n            <span className=\"weui-rater-inner\" onClick={this.ratingBind.bind(this, 1)}>★</span>\n          </a>\n          <a className=\"weui-rater-box\">\n            <span value=\"2\" className=\"weui-rater-inner\" onClick={this.ratingBind.bind(this, 2)}>★</span>\n          </a>\n          <a className=\"weui-rater-box\">\n            <span value=\"3\" className=\"weui-rater-inner\" onClick={this.ratingBind.bind(this, 3)}>★</span>\n          </a>\n          <a className=\"weui-rater-box\">\n            <span value=\"4\" className=\"weui-rater-inner\" onClick={this.ratingBind.bind(this, 4)}>★</span>\n          </a>\n          <a className=\"weui-rater-box\">\n            <span value=\"5\" className=\"weui-rater-inner\" onClick={this.ratingBind.bind(this, 5)}>★</span>\n          </a>"
  },
  {
    "name": "Remark",
    "label": "Remark",
    "dir": "src/components/Remark.js",
    "file": "src/components/Remark.js",
    "lang": "js",
    "lines": 25,
    "code": "import React, { Component } from 'react'\nimport { Icon } from 'antd'\n\nconst STYLE = { fontSize: '80%', fontStyle: 'italic', whiteSpace: 'pre-wrap', wordWrap: 'break-word' }\nconst CLIP_UNFOLD = <Icon type=\"down-square\" style={{ color: '#1AAD19' }} />\nconst CLIP_FOLD = <Icon type=\"up-square\" style={{ color: '#1AAD19' }} />\nclass Remark extends Component {\n  state = { hidden: true }\n\n  toggleHidden() {\n    this.setState({ hidden: !this.state.hidden })\n  }\n\n  render() {\n    const { hidden } = this.state\n    const { children, len = 200 } = this.props\n    const clipped = children.length > len ? children.substr(0, len) : children\n    return <p style={STYLE} onClick={this.toggleHidden.bind(this)}>\n      {hidden ? clipped : children} {children.length > len && (hidden ? CLIP_UNFOLD : CLIP_FOLD)}\n    </p>\n  }\n}\n\nexport default Remark\n"
  },
  {
    "name": "RepairContact",
    "label": "RepairContact",
    "dir": "src/components/RepairContact.js",
    "file": "src/components/RepairContact.js",
    "lang": "js",
    "lines": 23,
    "code": "import React from \"react\";\nimport { Preview } from \"@components\";\nimport { urls } from '@constants'\n\nconst RepairContact = props => {\n  if (!props.data) {\n    return null\n  } else {\n    return <Preview\n      title={props.title}\n      data={props.data}\n      brief={[\n        { key: 'userName', label: '姓名' },\n        { key: 'tel', label: '联系电话' },\n        { key: 'comName', label: '公司名称' },\n        props.data.signature && { key: 'signature', label: '签名图片', children: (id) => <img width=\"100%\" src={`${urls.objDownload}/${id}`} /> }\n      ].filter(Boolean)}\n    />\n  }\n}\n\nexport default RepairContact\n"
  },
  {
    "name": "Share",
    "label": "Share",
    "dir": "src/components/Share.js",
    "file": "src/components/Share.js",
    "lang": "js",
    "lines": 31,
    "code": "import React from 'react'\nimport pilot from '../images/pilot.png'\n\nconst Share = props => {\n  const style = {\n    position: 'fixed',\n    top: 0,\n    right: 0,\n    bottom: 0,\n    left: 0,\n    zIndex: 10,\n    backgroundColor: 'rgba(0,0,0, .6)'\n  }\n  const hint = {\n    position: 'absolute',\n    right: '75px',\n    color: '#fff',\n    top: '110px',\n    fontSize: '16px',\n  }\n  const img = { width: '100px', position: 'absolute', right: '15px', top: '15px' }\n  return (\n    <div style={style}>\n      <img src={pilot} style={img} />\n      {props.children ? <div style={hint}>{props.children}</div> : <div style={hint}>点击右上角更多<br/>分享给好友或到朋友圈</div>}\n    </div>\n  )\n}\n\nexport default Share\n"
  },
  {
    "name": "Shortcut",
    "label": "Shortcut",
    "dir": "src/components/Shortcut.js",
    "file": "src/components/Shortcut.js",
    "lang": "js",
    "lines": 30,
    "code": "import React, { Component } from 'react'\nimport { Modal } from 'antd-mobile'\nimport { rest, urls } from '../constants'\n\nclass Shortcut extends Component {\n  render() {\n    return (\n      <h2 style={{ color: 'orange' }}>\n        {this.props.code}\n      </h2 >\n    )\n  }\n}\n\nconst gen = (path) => {\n  const { pathname, search } = window.location\n  const url = path || pathname + search\n  rest.post(`${urls.redis}/shortKey?value=${url}`).then(data => {\n    const { key } = data\n    if (key) {\n      Modal.alert('生成短码', <Shortcut code={key} />)\n    }\n  })\n\n}\n\nexport { gen }\n\nexport default Shortcut\n"
  },
  {
    "name": "Signature",
    "label": "Signature",
    "dir": "src/components/Signature.js",
    "file": "src/components/Signature.js",
    "lang": "js",
    "lines": 162,
    "code": "import React, { Component } from 'react'\nimport ReactDOM from 'react-dom'\nimport { Modal } from 'antd-mobile'\nimport { Icon, message } from 'antd'\nimport CanvasDraw from 'react-canvas-draw'\nimport { rest, storage, urls } from '../constants'\n\nclass Signature extends Component {\n  state = { saved: [], showCanvasDraw: false, selected: null }\n\n  async componentDidMount() {\n    try {\n      let saved = await rest.get(urls.userSignature)\n      saved = saved.sort(() => Math.random() - 0.5)\n      this.setState({ saved, showCanvasDraw: saved.length === 0, selected: saved.length > 0 ? saved[0] : null })\n      document.body.addEventListener('touchmove', preventDefault, { passive: false })\n    } catch (error) {\n      message.warn('签名服务调用失败, 请重试')\n    }\n  }\n\n  componentWillUnmount() {\n    document.body.removeEventListener('touchmove', preventDefault)\n  }\n\n  MAX = 7\n\n  async eventSave() {\n    const { linesArray } = JSON.parse(this.refs.draw.getSaveData())\n    if (linesArray.length < 1) {\n      message.warn('请先签名')\n    } else {\n      localStorage.setItem(storage.signature, this.refs.draw.getSaveData())\n      const drawFile = this.refs.draw.canvas.toDataURL('image/png')\n      const { objectId } = await rest.file(dataURLtoFile(drawFile, 'handscript.png'), { extraHeaders: { \"taskSource\": \"objectSingle\" } })\n      await rest.post(urls.userSignature, objectId, false, { extraHeaders: { \"taskSource\": \"signatureSave\" } })\n      return objectId\n    }\n  }\n\n  eventToggleCanvas() {\n    this.setState({ showCanvasDraw: !this.state.showCanvasDraw })\n  }\n\n  eventNext() {\n    const { selected, saved } = this.state\n    let index = saved.findIndex(s => s.id === selected.id)\n    index = index === saved.length - 1 ? 0 : index + 1\n    this.setState({ selected: saved[index] })\n  }\n\n  async eventDel() {\n    Modal.alert('请确认', '删除此签名', [\n      { text: '取消', onPress: () => console.log('cancel') },\n      {\n        text: '确认', onPress: async () => {\n          let { saved, selected } = this.state\n          if (selected) {\n            const res = await rest.del(urls.userSignature + '/' + selected.id)\n            if (res !== undefined) {"
  },
  {
    "name": "SignatureImages",
    "label": "SignatureImages",
    "dir": "src/components/SignatureImages.js",
    "file": "src/components/SignatureImages.js",
    "lang": "js",
    "lines": 173,
    "code": "import React from 'react'\nimport isEqual from 'lodash/isEqual'\nimport { Form, FormCell, CellsTitle, CellBody, Icon, CellFooter } from 'react-weui'\nimport { Dialog, Gallery, GalleryEdit } from '../components'\nimport { urls, util } from '../constants'\n\nclass SignatureImages extends React.Component {\n  state = {\n    files: this.getFiles(this.props.files),\n    selected: -1\n  }\n\n  componentWillReceiveProps(nextProps) {\n    if (nextProps.files && Array.isArray(nextProps.files) && !isEqual(nextProps.files, this.props.files)) {\n      const files = nextProps.files.map(file => {\n        return {\n          ...file,\n          original: urls.obj + file.objectStorageId,\n          thumbnail: urls.obj + file.objectStorageId\n        }\n      })\n      this.setState({ files })\n    }\n  }\n\n  componentWillUnmount() {\n    util.setViewPortScalable('no')\n  }\n\n  getFiles(files) {\n    if (!files || files.constructor !== Array) {\n      return []\n    }\n    const mappedFiles = files.map(file => {\n      file.original = urls.obj + file.objectStorageId\n      file.thumbnail = urls.obj + file.objectStorageId\n      return file\n    })\n    return mappedFiles\n  }\n\n  renderGallery() {\n    const images = this.state.files.map(file => file.original)\n    if (this.state.selected > -1) {\n      return (\n        <div>\n          <Gallery\n            src={images}\n            show={this.state.selected > -1}\n            defaultIndex={this.state.selected}\n            bgColor=\"#fff\"\n            onClick={e => {\n              //avoid click background item\n              e.preventDefault()\n              e.stopPropagation()\n              util.setViewPortScalable('no')\n              this.setState({ selected: -1 })\n            }}\n          >\n            {!this.props.previewMode && ("
  },
  {
    "name": "Slides",
    "label": "Slides",
    "dir": "src/components/Slides.js",
    "file": "src/components/Slides.js",
    "lang": "js",
    "lines": 83,
    "code": "import React, { useEffect, useState } from 'react'\nimport { browserHistory as history } from 'react-router'\nimport { Carousel, Icon } from 'antd'\nimport { util, urls, rest } from '@/constants'\nimport defaultBg from '@images/aiSlide.png'\nimport './Slides.less'\n\nfunction Slides({ type, name, closable = false, style = { width: '100%' }, parent: Parent, fallback }) {\n  if (!util.isIbSite() || !util.isAiUser()) {\n    return null\n  }\n  const [items, setItems] = useState([])\n  const [current, setCurrent] = useState(null)\n  const [isCarouselVisible, setCarouselVisible] = useState(false)\n\n  useEffect(() => {\n    const fetchData = async () => {\n      const data = await rest.get(`/gateway/hcapmreportservice/api/sample/report/slides/list?type=${type}`)\n      setItems(data)\n      if (Array.isArray(data) && data.length > 0) {\n        setCarouselVisible(true)\n      } else {\n        setCarouselVisible(false)\n        typeof fallback === 'function' && fallback()\n      }\n    }\n    fetchData()\n  }, [type])\n\n  const handleItemClick = item => {\n    const params = {\n      type: name,\n      target: item.link // 问题的内容\n    }\n    util.log(params)\n\n    if (item.link) {\n      history.push({ pathname: '/wx/chatbot', query: { question: item.link } })\n    } else {\n      console.warn('无可访问url', item)\n    }\n  }\n\n  const renderChildren = () => (\n    <div style={{ width: '100%', position: 'relative', ...style }}>\n      <Carousel autoplay infinite dots={true} beforeChange={(current, next) => setCurrent(current)}>\n        {items.map((item, index) => (\n          <div key={index} className=\"carousel-item\" onClick={() => handleItemClick(item)}>\n            <img\n              src={item.storageId ? `${urls.obj}${item.storageId}` : defaultBg}\n              alt=\"banner\"\n              onLoad={() => {\n                index === 0 && setCurrent(0) // 当第一个图片加载成功后再显示hint\n                window.dispatchEvent(new Event('resize'))\n              }}\n            />\n            <div>{item.title}</div>\n          </div>\n        ))}\n      </Carousel>"
  },
  {
    "name": "SortCards",
    "label": "SortCards",
    "dir": "src/components/SortCards.js",
    "file": "src/components/SortCards.js",
    "lang": "js",
    "lines": 106,
    "code": "import React, { Component } from 'react'\nimport { SortableContainer, SortableElement, sortableHandle } from 'react-sortable-hoc'\nimport { icons as CARD_ICONS } from './Card'\nimport { util } from '@constants'\nimport { Switch } from 'antd'\nimport './SortCards.less'\n\nconst DragHandle = sortableHandle(() => (\n  <span className=\"drag-handle\">::</span>\n))\n\nconst SortableItem = SortableElement(({ card, onToggleChange }) => {\n  const { i18n, title, module } = card\n  // 如果 card 对象已经是 {name, show} 格式\n  const name = card.name || title || card\n  const show = card.show !== undefined ? card.show : true\n  const cardTitle = i18n ? util.preload().label({ i18n }) : name\n\n  return (\n    <li className=\"sort-card\">\n      <div className=\"drag-content\">\n        <DragHandle />\n        <img src={[CARD_ICONS[module]]} style={{ height: '32px' }} />\n        <span className=\"card-title\">{cardTitle}</span>\n        <Switch \n          checked={show} \n          onChange={(checked) => onToggleChange(name, checked)}\n          size=\"small\"\n          className=\"show-toggle\"\n        />\n      </div>\n    </li>\n  )\n})\n\nconst Container = SortableContainer(({ children }) => {\n  return <ul className=\"sort-cards\">{children}</ul>\n})\n\nexport default class SortCards extends Component {\n  constructor(props) {\n    super(props)\n    // 初始化卡片状态，确保每个卡片都有 show 属性\n    const initializedCards = props.cards.map(card => {\n      if (typeof card === 'object' && card !== null) {\n        return {\n          ...card,\n          show: card.show !== undefined ? card.show : true\n        }\n      } else {\n        return {\n          name: card,\n          show: true\n        }\n      }\n    })\n    this.state = {\n      cards: initializedCards\n    }\n  }"
  },
  {
    "name": "Steps",
    "label": "Steps",
    "dir": "src/components/Steps.js",
    "file": "src/components/Steps.js",
    "lang": "js",
    "lines": 46,
    "code": "import React, { Component } from 'react'\nimport { connect } from 'react-redux'\nimport { CellBody, Cells, Cell, CellFooter } from 'react-weui'\n\nclass GeneralSteps extends Component {\n  render() {\n    const { current, title, woSteps, onClick } = this.props\n    const currentStep = woSteps.filter(step => step.msgKey == current)[0]\n    const label = currentStep ? currentStep.valueZh : ''\n    return (\n      <div>\n        <Cells>\n          <Cell access onClick={onClick}>\n            <CellBody>{title ? title : '工单流程回顾'}</CellBody>\n            <CellFooter>{label}</CellFooter>\n          </Cell>\n        </Cells>\n      </div>\n    )\n  }\n}\n\nexport const DeptFrom = props => {\n  const { title, value } = props\n  if (value) {\n    return (\n      <Cells>\n        <Cell>\n          <CellBody>{title}</CellBody>\n          <CellFooter>{value}</CellFooter>\n        </Cell>\n      </Cells>\n    )\n  } else {\n    return null\n  }\n}\n\nGeneralSteps.DeptFrom = DeptFrom\n\nexport default connect(\n  state => ({\n    woSteps: state.preload.woSteps\n  })\n)(GeneralSteps)\n"
  },
  {
    "name": "Svg",
    "label": "Svg",
    "dir": "src/components/Svg.js",
    "file": "src/components/Svg.js",
    "lang": "js",
    "lines": 22,
    "code": "import React from 'react'\nimport PropTypes from 'prop-types'\n\nexport default class Svg extends React.Component {\n  render() {\n    const { svg, classnames } = this.props\n    return (\n      <div className={classnames} dangerouslySetInnerHTML={{__html: svg}} />\n    )\n  }\n}\n\nSvg.propTypes = {\n  svg: PropTypes.string.isRequired,\n  classnames: PropTypes.string\n}\n\nSvg.defaultProps = {\n  svg: '',\n  classnames: ''\n}\n"
  },
  {
    "name": "WeChatAccountQrCodeImage",
    "label": "用户 / 账号",
    "dir": "src/components/WeChatAccountQrCodeImage.js",
    "file": "src/components/WeChatAccountQrCodeImage.js",
    "lang": "js",
    "lines": 56,
    "code": "import React, { useState, useEffect, useRef } from 'react'\nimport QRCode from 'qrcode.react'\nimport { rest, urls } from '@/constants'\nimport GELogo from '../images/ge-logo'\n\nconst WeChatAccountQrCodeImage = ({ style, geLogo }) => {\n  const [src, setSrc] = useState()\n  const imgRef = useRef()\n  const getWxAccountLink = async () => {\n    const res = await rest.get(urls.wxAccountLink)\n    if (res) {\n      setSrc(res)\n    }\n  }\n  useEffect(() => {\n    getWxAccountLink()\n  }, [])\n\n  const toImg = props => {\n    const canvas = document.querySelector('.wxQrCode')\n    canvas.toDataURL('image/png')\n    imgRef.current.src = canvas.toDataURL('image/png')\n  }\n\n  useEffect(() => {\n    if (document.querySelector('.wxQrCode')) {\n      toImg()\n    }\n  }, [src])\n\n  return src ? (\n    <div style={style}>\n      <QRCode className=\"wxQrCode\" value={src} style={{ display: 'none' }} />\n      <div style={{ position: 'relative' }}>\n        <img ref={imgRef} style={{ width: '100%', height: '100%' }} />\n        {geLogo && (\n          <GELogo\n            color={'#fefffe'}\n            bColor={'#00B9E6'}\n            style={{\n              position: 'absolute',\n              width: '26%',\n              height: '26%',\n              left: '50%',\n              top: '50%',\n              margin: '-13% 0 0 -13%'\n            }}\n          />\n        )}\n      </div>\n    </div>\n  ) : null\n}\n\nexport default WeChatAccountQrCodeImage\n"
  },
  {
    "name": "WoCard",
    "label": "WoCard",
    "dir": "src/components/WoCard.js",
    "file": "src/components/WoCard.js",
    "lang": "js",
    "lines": 56,
    "code": "import React, { Component } from 'react'\nimport { connect } from 'react-redux'\nimport { Cell, CellHeader, CellBody, CellFooter, MediaBoxTitle } from 'react-weui'\nimport { util } from '../constants'\nimport WoSteps from './WoSteps'\n\nimport warning1 from '../images/workorder/warning1.svg'\nimport warning2 from '../images/workorder/warning2.svg'\nimport warning3 from '../images/workorder/warning3.svg'\n\nimport './WoCard.less'\n\nclass WoCard extends Component {\n  getValue(config) {\n    const { preload, item } = this.props\n    if (config instanceof Object) {\n      return preload.val(config, item)\n    } else if (item[config]) {\n      return item[config]\n    } else {\n      return config\n    }\n  }\n  renderPriority(priority) {\n    switch (priority) {\n      case 1: return <img src={warning3} />\n      case 2: return <img src={warning2} />\n      case 3: return <img src={warning1} />\n    }\n  }\n  render() {\n    const { item, header, content, onClick } = this.props\n    return (\n      <Cell className=\"wo-card\" access link onClick={() => onClick && onClick(item)}>\n        <span className=\"sr-priority\">{this.renderPriority(item.casePriority)}</span>\n        <CellHeader style={{ width: '25vw' }}>\n          <MediaBoxTitle>{this.getValue(header)}</MediaBoxTitle>\n          {Array.isArray(content) && content.map(item => <MediaBoxTitle key={item.key}>{this.getValue(item)}</MediaBoxTitle>)}\n        </CellHeader>\n        <CellBody>\n          <WoSteps steps={item.stepDate}/>\n        </CellBody>\n        <CellFooter />\n      </Cell>\n    )\n  }\n}\n\nfunction mapStateToProps(state) {\n  return {\n    preload: util.preload(state)\n  }\n}\n\nexport default connect(mapStateToProps)(WoCard)\n"
  },
  {
    "name": "WoSteps",
    "label": "WoSteps",
    "dir": "src/components/WoSteps.js",
    "file": "src/components/WoSteps.js",
    "lang": "js",
    "lines": 40,
    "code": "import React, { Component } from 'react'\nimport { Row, Col } from 'antd'\n\nimport './WoCard.less'\n\n// 动态生成图片路径的函数\nconst getStepImage = (step, isActive) => {\n  return require(`../images/workorder/${step}${isActive ? '_o' : ''}.svg`);\n}\n\nclass Step extends Component {\n  render() {\n    const { name, label, desc } = this.props\n    const icon = getStepImage(name, desc || desc === '')\n    return (\n      <Col span={6} className={desc || desc === '' ? 'active' : null}>\n        <img src={icon} />\n        <label className=\"title\">{label}</label>\n        <label>{desc}</label>\n      </Col>\n    )\n  }\n}\n\nclass WoSteps extends Component {\n  render() {\n    const { steps = [] } = this.props\n    return (\n      <Row className=\"wo-steps\">\n        <Step name=\"step1\" label=\"接单\" desc={steps[0]}/>\n        <Step name=\"step2\" label=\"维修\" desc={steps[1]}/>\n        <Step name=\"step3\" label=\"审核\" desc={steps[2]}/>\n        <Step name=\"step4\" label=\"验收\" desc={steps[3]}/>\n      </Row>\n    )\n  }\n}\n\nexport default WoSteps\n"
  },
  {
    "name": "WorkHoursInput",
    "label": "WorkHoursInput",
    "dir": "src/components/WorkHoursInput.js",
    "file": "src/components/WorkHoursInput.js",
    "lang": "js",
    "lines": 440,
    "code": "import React from \"react\";\nimport {\n  FormCell,\n  Input,\n  Button,\n  Radio,\n  Label,\n  CellsTitle,\n  CellHeader,\n  CellBody,\n  CellFooter,\n  Form,\n  TextArea\n} from \"react-weui\";\nimport { Card } from \"antd-mobile\";\nimport moment from 'moment'\n\nclass WorkHoursInput extends React.Component {\n\n  constructor(props) {\n    super(props);\n\n    let workHoursList = props.workHoursList || [];\n\n    workHoursList.forEach(item => {\n      item.inputStartTime = this.formatDateBeforDisplay(item.startTime);\n      item.inputEndTime = this.formatDateBeforDisplay(item.endTime);\n    })\n\n    this.state = {\n      hours: props.hours || '',\n      entryType: props.entryType == undefined ? 0 : props.entryType,\n      workHoursList: props.workHoursList || []\n    };\n\n    if (props.entryTypeConfig === 2) {\n      this.entryType = 0\n    } else if (props.entryTypeConfig === 3) {\n      this.entryType = 1\n    }\n  }\n\n  componentDidMount() {\n    if (this.props.verifyEmptyHoursList && this.state.entryType == 1 && this.state.workHoursList.length == 0) {\n      this.onAdd();\n    }\n    if (this.props.entryTypeConfig === 2) {  //仅总工时\n      this.onEntryTypeChange({ target: { value: 0 }})\n    } else if (this.props.entryTypeConfig === 3) { //仅工时段\n      this.onEntryTypeChange({ target: { value: 1 }})\n    }\n  }\n\n  addEmptyWorkHourSegment() {\n    return { startTime: null, endTime: null, hours: 0, id: Math.floor(Math.random() * (10000 - 1) + 10000) }\n  }\n\n  onEntryTypeChange = (e) => {\n    let changes;\n    if (parseInt(e.target.value) == 1) {"
  },
  {
    "name": "FloatingBox",
    "label": "FloatingBox",
    "dir": "src/components/floatingBox/FloatingBox.js",
    "file": "src/components/floatingBox/FloatingBox.js",
    "lang": "js",
    "lines": 151,
    "code": "import React, { useRef, useEffect } from 'react'\nimport './index.less'\nimport { storage } from '@constants'\n\n// 全局 zIndex 计数器，用于触摸时把当前浮层置顶\nlet globalZIndex = 1000\n\nexport default function FloatingBox(props) {\n  const children = props.children\n  const floatingDom = useRef(null)\n  const space = props.space || 0\n  const attractspace = space + 10\n  const fullDrag = props.fullDrag || false\n  const startX = useRef(null)\n  const startY = useRef(null)\n  const style = props.style\n\n  // 唯一 storage key（优先使用 props.id，否则生成随机 id）\n  const uniqueIdRef = useRef(props.id || `floating_${Math.random().toString(36).slice(2, 9)}`)\n  const storageKey = `${storage.homePos}_${uniqueIdRef.current}`\n\n  // 加载初始位置（按比例），如果没有存储则使用默认位置（右下）\n  useEffect(() => {\n    const setBoxPosition = () => {\n      if (!floatingDom.current) return\n      const pos = localStorage.getItem(storageKey)\n      const winW = document.documentElement.clientWidth\n      const winH = document.documentElement.clientHeight\n      const boxW = floatingDom.current.offsetWidth\n      const boxH = floatingDom.current.offsetHeight\n\n      if (pos) {\n        try {\n          const { leftRatio, topRatio } = JSON.parse(pos)\n          let left = Math.min(Math.max(leftRatio * winW, 0), winW - boxW)\n          let top = Math.min(Math.max(topRatio * winH, 0), winH - boxH)\n          floatingDom.current.style.left = left + 'px'\n          floatingDom.current.style.top = top + 'px'\n          floatingDom.current.style.right = 'auto'\n          floatingDom.current.style.bottom = 'auto'\n          return\n        } catch (e) {\n          //default position\n        }\n      }\n    }\n    setBoxPosition()\n    const onResize = () => {\n      // 重新计算位置（保持比例）\n      setBoxPosition()\n    }\n    window.addEventListener('resize', onResize)\n    return () => {\n      window.removeEventListener('resize', onResize)\n    }\n  }, [storageKey, props.defaultLeft, props.defaultTop, props.index, space])\n\n  const touchstart = e => {\n    // 把当前浮层置顶\n    try {"
  },
  {
    "name": "PullToRefresh",
    "label": "PullToRefresh",
    "dir": "src/components/pulltorefresh/PullToRefresh.js",
    "file": "src/components/pulltorefresh/PullToRefresh.js",
    "lang": "js",
    "lines": 235,
    "code": "/*eslint eqeqeq:0*/\nimport React, { Component } from 'react'\nimport PropTypes from 'prop-types'\nimport ReactDOM from 'react-dom'\nimport classNames from 'classnames'\nimport { Icon, LoadMore } from 'react-weui'\n\nimport './pulltorefresh.less'\n/**\n *  A Pull to refresh container enable user to pull the container and refresh it's content\n *\n */\nclass PullToRefresh extends Component {\n  constructor(props) {\n    super(props)\n\n    this.state = {\n      pulledDistance: 0,\n      touching: false,\n      ogY: 0,\n      touchId: undefined,\n      animating: false,\n      loading: false,\n      initScrollTop: 0\n    }\n\n    this.handleTouchStart = this.handleTouchStart.bind(this)\n    this.handleTouchMove = this.handleTouchMove.bind(this)\n    this.handleTouchEnd = this.handleTouchEnd.bind(this)\n    this.resolveRefresh = this.resolveRefresh.bind(this)\n  }\n\n  resolveRefresh() {\n    this.setState({\n      loading: false,\n      animating: true,\n      pulledDistance: 0\n    }, () => {\n      setTimeout(() => this.setState({ animating: false }), 500)\n    })\n  }\n\n  handleTouchStart(e) {\n    if (this.state.touching || this.state.loading || this.props.disable) return\n\n    // Get the content element\n    const contentNode = ReactDOM.findDOMNode(this.refs.content);\n\n    this.setState({\n      touching: true,\n      touchId: e.targetTouches[0].identifier,\n      ogY: this.state.pulledDistance === 0 ? e.targetTouches[0].pageY : e.targetTouches[0].pageY - this.state.pulledDistance,\n      animating: false,\n      initScrollTop: contentNode.scrollTop\n    })\n  }\n\n  handleTouchMove(e) {\n    const { resistence } = this.props\n"
  },
  {
    "name": "AddSupplier",
    "label": "AddSupplier",
    "dir": "src/components/select/AddSupplier.js",
    "file": "src/components/select/AddSupplier.js",
    "lang": "js",
    "lines": 84,
    "code": "import React, { useState, useEffect } from 'react';\nimport { Icon, Drawer, Checkbox, message } from 'antd';\nimport { useDispatch } from 'react-redux';\nimport Form from '../Form'\nimport { rest, urls } from '@constants'\n\nconst { Group } = Checkbox\nconst originbodyScrollY = document.querySelector('body').style.overflowY\n\nconst AddSupplier = props => {\n  const dispatch = useDispatch()\n  const [visible, setVisible] = useState(false);\n  const [defaultValue, setDefaultValue] = useState(null)\n\n  useEffect(() => {\n  }, [])\n\n  const showDrawer = () => {\n    setVisible(true);\n  };\n\n  const hideDrawer = () => {\n    setVisible(false);\n    setTimeout(() => document.querySelector('body').style.overflowY = originbodyScrollY, 500)\n  };\n\n  const onClick = () => {\n    setDefaultValue({ type: [props.type] })\n    showDrawer()\n    props.close()\n  }\n\n  const options = [\n    { label: '供应商', value: 'supplierT', disabled: props.type === 'supplierT' },\n    { label: '制造商', value: 'manufacturerT', disabled: props.type === 'manufacturerT' },\n    { label: '维修商', value: 'maintainerT', disabled: props.type === 'maintainerT' }\n  ]\n\n  const groups = [\n    {\n      items: [\n        { key: 'name', label: '名称', rule: { required: true } },\n        { key: 'city', label: '城市' },\n        { key: 'address', label: '地址' },\n        { key: 'zipcode', label: '邮编', component: 'Number', rule: { zipCode: true } },\n        { key: 'contactor', label: '联系人姓名' },\n        { key: 'tel', label: '联系人电话', component: 'Text', rule: { phoneNumber: true } },\n        { key: 'type', label: '类别', component: Group, props: { options }, rule: { required: true } }\n      ]\n    }\n  ]\n\n  const onSubmit = async val => {\n    const res = await rest.post(urls.saveSupplier, { ...defaultValue, ...val })\n    if (res) {\n      message.success('递交成功')\n      await dispatch({ type: 'device/get/entity-supplier' })\n      if (props.onSelect) {\n        props.onSelect(res)\n      }"
  },
  {
    "name": "Select",
    "label": "Select",
    "dir": "src/components/select/Select.js",
    "file": "src/components/select/Select.js",
    "lang": "js",
    "lines": 117,
    "code": "import React from 'react'\nimport PropTypes from 'prop-types'\nimport { TreeSelect, Spin } from 'antd'\nimport { connect } from 'react-redux'\nimport { util } from '../../constants'\nimport { Select, FormCell, CellHeader, CellFooter, CellBody } from 'react-weui'\nimport { Label } from '../Form'\n\nfunction markUnselectableNodes(treeData) {\n  if (!treeData) return treeData\n  return treeData.map(function(node) {\n    var result = Object.assign({}, node)\n    if (node.selectable === false) {\n      result.className = (result.className ? result.className + ' ' : '') + 'tree-node-unselectable'\n    }\n    if (node.children && node.children.length > 0) {\n      result.children = markUnselectableNodes(node.children)\n    }\n    return result\n  })\n}\n\nclass Selector extends React.Component {\n  state = { value: null }\n\n  componentWillMount() {\n    const { defaultValue } = this.props\n    this.setState({ value: defaultValue })\n  }\n\n  render() {\n    const { firstValue, firstLabel, preload, item, onChange, defaultValue, disabled, neat, warn, first, loading, value, ...others } = this.props\n    if (!item || !item.key) return <div />\n\n    const _defaultValue = defaultValue || item.defaultValue\n    const data = {}\n    data[item.key] = _defaultValue\n\n    let select\n    if (item.tree && item.options) {\n      select = (\n        <TreeSelect\n          showSearch\n          treeNodeFilterProp=\"title\"\n          defaultValue={defaultValue}\n          style={{ width: '100%', paddingTop: '7px', color: defaultValue != this.state.value ? '#00B9E6' : '' }}\n          dropdownClassName=\"dropdownclassname\"\n          value={value}\n          dropdownStyle={{ maxHeight: '60vh', overflow: 'auto' }}\n          placeholder=\"请选择\"\n          treeData={markUnselectableNodes(item.options)}\n          onChange={value => {\n            this.setState({ value })\n            setTimeout(() => onChange(value), 0)\n          }}\n        />\n      )\n    } else {\n      let types = undefined\n      if (item.options) {"
  },
  {
    "name": "SelectClinicals",
    "label": "SelectClinicals",
    "dir": "src/components/select/SelectClinicals.js",
    "file": "src/components/select/SelectClinicals.js",
    "lang": "js",
    "lines": 68,
    "code": "import React, { useState, useEffect } from 'react';\nimport { message } from 'antd';\nimport { useDispatch, useSelector } from 'react-redux';\nimport { types, rest, urls } from '@constants';\nimport SelectInput from './SelectInput';\n\nexport const isClinicalStaff = myself => {\n  const validRoles = ['ClinicalStaff', 'DeptHead', 'NursingStaff'];\n  const userRoles = myself.userRoleList.map(role => role.name);\n\n  // 判断是否有这三个值的任意组合\n  const hasValidRoles = validRoles.some(role => userRoles.includes(role));\n\n  // 判断是否存在非法的角色\n  const hasInvalidRoles = userRoles.some(role => !validRoles.includes(role));\n\n  return hasValidRoles && !hasInvalidRoles;\n};\n\n\n\nexport const isDepartmentSwitching = async siteUid => {\n  const res = await rest.get(`${urls.getDeviceConfig}?key=departmentSwitching`);\n  if (res && res.customerConfig) {\n    return res.customerConfig.actualValue === 'true';\n  } else {\n    return false;\n  }\n};\n\nconst SelectClinicals = props => {\n  const [depts, setDepts] = useState(null);\n  const myself = useSelector(state => state.preload.myself);\n  const dispatch = useDispatch();\n\n  useEffect(() => {\n    getUserOptionalDepts();\n  }, [myself]);\n\n  const getUserOptionalDepts = async () => {\n    if (isClinicalStaff(myself) && !depts) {\n      const res = await rest.post(urls.optionalDept);\n      Array.isArray(res) &&\n        setDepts(res.map(item => ({ id: item.uid, name: item.name, name_py_code: '' })));\n    }\n  };\n\n  const onChangeDept = async uid => {\n    const res = await rest.post(`${urls.changeDept}/${uid}`);\n    if (res) {\n      message.success('设置科室成功');\n      dispatch({ type: types.preload.set, key: 'myself', data: res });\n    }\n    return;\n  };\n\n  return isClinicalStaff(myself) && depts ? (\n    <SelectInput\n      options={depts}\n      onChange={onChangeDept}"
  },
  {
    "name": "SelectCustomOption",
    "label": "SelectCustomOption",
    "dir": "src/components/select/SelectCustomOption.js",
    "file": "src/components/select/SelectCustomOption.js",
    "lang": "js",
    "lines": 442,
    "code": "/**\n * SelectCustomOption - 支持自定义 Option 渲染的 Select 组件\n * \n * 特性:\n * - 完全自定义 Option 渲染\n * - 支持动态加载 (load + query)\n * - 支持字段监听 (watch) 和防抖 (debounce)\n * - 支持选中后自定义显示\n * \n * @author Qwen\n */\n\nimport React from 'react'\nimport PropTypes from 'prop-types'\nimport { Select, Spin } from 'antd'\nimport { connect } from 'dva'\nimport { FormCell, CellHeader, CellFooter, CellBody } from 'react-weui'\nimport { Label } from '../Form'\nimport { util } from '../../constants'\nimport _ from 'lodash'\nimport './index.less'\n\nconst { Option } = Select\n\nclass SelectCustomOption extends React.Component {\n  constructor(props) {\n    super(props)\n    this.state = {\n      options: [],      // 选项列表\n      loading: false,   // 加载状态\n      value: props.value || props.defaultValue || null,\n      lastQuery: {}     // 上次查询的参数，用于对比\n    }\n    \n    // 绑定防抖加载函数\n    this.debouncedLoadOptions = _.debounce(this.loadOptions, this.getDebounceMs())\n  }\n\n  componentDidMount() {\n    this.loadOptions()\n  }\n\n  componentDidUpdate(prevProps) {\n    const { item, formValue } = this.props\n\n    // 检测 watch 字段变化\n    if (item.watch && Array.isArray(item.watch)) {\n      const hasChanged = item.watch.some(field =>\n        _.get(formValue, field) !== _.get(prevProps.formValue, field)\n      )\n\n      if (hasChanged) {\n        this.debouncedLoadOptions()\n      }\n    }\n\n    // 检测 value 变化\n    if (this.props.value !== prevProps.value) {\n      this.setState({ value: this.props.value })\n    }"
  },
  {
    "name": "SelectFaulty",
    "label": "SelectFaulty",
    "dir": "src/components/select/SelectFaulty.js",
    "file": "src/components/select/SelectFaulty.js",
    "lang": "js",
    "lines": 69,
    "code": "import React from 'react'\nimport PropTypes from 'prop-types'\nimport { Select, FormCell, CellHeader, CellFooter, Label, CellBody } from 'react-weui'\nimport { rest, urls } from '../../constants'\n\nconst faultsObj = {}\nclass SelectFaulty extends React.Component {\n\n  constructor() {\n    super()\n    this.state = {\n      faults: []\n    }\n  }\n\n  componentWillMount() {\n    const { type } = this.props\n    if (type) {\n      if (faultsObj[type]) {\n        this.setState({ faults: faultsObj[type] })\n      } else {\n        rest.get(urls.assetFaulty + `/${type}`).then(faults => {\n          faultsObj[type] = faults\n          this.setState({ faults })\n        })\n      }\n    }\n  }\n\n  renderOptions() {\n    const { defaultValue } = this.props\n    if (this.state.faults.length > 0) {\n      return this.state.faults.map((fault, index) => {\n        return <option key={index} value={fault.id} selected={defaultValue == fault.id}>{fault.faultName}&#x200E;</option>\n      })\n    }\n  }\n\n  render() {\n    const { firstValue, firstLabel, label, onChange, defaultValue, disabled, neat, warn, ...others } = this.props\n    const select = (\n      <Select onChange={e => onChange(e.target.value)} defaultValue={defaultValue} disabled={disabled} {...others}>\n        <option value={firstValue || ''}>{firstLabel || '请选择'}&#x200E;</option>\n        {this.renderOptions()}\n      </Select>\n    )\n    return neat ? select : (\n      <FormCell select selectPos=\"after\" warn={warn && true}>\n        {warn && <CellFooter>{warn}</CellFooter>}\n        <CellHeader>\n          <Label>{label}</Label>\n        </CellHeader>\n        <CellBody>\n          {select}\n        </CellBody>\n      </FormCell>\n    )\n  }\n}\n"
  },
  {
    "name": "SelectInput",
    "label": "SelectInput",
    "dir": "src/components/select/SelectInput.js",
    "file": "src/components/select/SelectInput.js",
    "lang": "js",
    "lines": 77,
    "code": "import React, { useState, useEffect } from 'react'\nimport { Popover, Input, Spin } from 'antd'\nimport { UNSAVED_COLOR } from '../Form'\n\nconst SelectInput = props => {\n  const { defaultValue, options = [], onChange, placeholder = '搜索', defaultLabel, style } = props\n  const [visible, setVisible] = useState(false)\n  const [input, setInput] = useState('')\n  const [name, setName] = useState('')\n  const [value, setValue] = useState(defaultValue)\n  const [spinning, setSpinning] = useState(false)\n\n  useEffect(() => {\n    setName(getDefaultName())\n  }, [options])\n\n  const content = () => {\n    const { ...others } = props\n    return <div>\n      <Input.Search value={input} {...others} onChange={onSearch} allowClear placeholder={placeholder} enterButton />\n      <div style={{ display: 'flex', maxHeight: '50vh', overflow: 'scroll', flexDirection: 'column', textAlign: 'right', marginTop: '5px' }}>\n        {renderTextOptions()}\n      </div>\n    </div>\n  }\n\n  const onSearch = event => {\n    setInput(event.target.value)\n    event.preventDefault()\n  }\n\n  const filteredOptions = input ? options.filter(item => item.name.indexOf(input) > -1) : options\n\n  const getDefaultName = () => {\n    const item = value ? options.find(item => item.id == defaultValue) : undefined;\n    if (item) {\n      return item.name;\n    } else {\n      return defaultLabel\n    }\n  };\n\n  const renderTextOptions = () => {\n    return filteredOptions.map((item, index) => {\n      const selected = item.name === name\n      const style = { fontSize: '15px', lineHeight: '22px', color: selected ? UNSAVED_COLOR : 'unset' }\n      return <div key={index} style={style} onClick={() => onSelect(item)}>{item.name}&#x200E;</div>\n    })\n  }\n\n  const onSelect = async item => {\n    setName(item.name)\n    setInput('')\n    setValue(item.id)\n    item.name && setVisible(false)\n    if (onChange) {\n      setSpinning(true)\n      await onChange(item.id)\n      setSpinning(false)\n    }"
  },
  {
    "name": "SelectInventoryDept",
    "label": "SelectInventoryDept",
    "dir": "src/components/select/SelectInventoryDept.js",
    "file": "src/components/select/SelectInventoryDept.js",
    "lang": "js",
    "lines": 57,
    "code": "import React from 'react'\nimport PropTypes from 'prop-types'\nimport { Select, FormCell, CellHeader, Label, CellBody, CellFooter } from 'react-weui'\nimport { rest, urls } from '../../constants'\n\nclass SelectInventoryDept extends React.Component {\n\n  constructor() {\n    super()\n    this.state = {\n      offices: []\n    }\n  }\n\n  componentWillMount() {\n    rest.get(urls.inventoryOrder + '/inventoryDeptList').then(offices => this.setState({ offices }))\n  }\n\n  renderOptions() {\n    const { offices } = this.state\n    const { defaultValue } = this.props\n    return offices.map((office, index) => {\n      const selected = defaultValue == office.id\n      return <option key={index} value={office.id} selected={selected}>{office.name}&#x200E;</option>\n    })\n  }\n\n  render() {\n    const { firstValue, firstLabel, label, onChange, disabled, neat, warn, ...others } = this.props\n    const select = (\n      <Select onChange={e => onChange(Number(e.target.value))} disabled={disabled} {...others}>\n        <option value={firstValue || ''}>{firstLabel || '请选择'}&#x200E;</option>\n        {this.renderOptions()}\n      </Select>\n    )\n    return neat ? select : (\n      <FormCell select selectPos=\"after\" warn={warn && true}>\n        {warn && <CellFooter>{warn}</CellFooter>}\n        <CellHeader>\n          <Label>{label}</Label>\n        </CellHeader>\n        <CellBody>\n          {select}\n        </CellBody>\n      </FormCell>\n    )\n  }\n}\n\nSelectInventoryDept.propTypes = {\n  label: PropTypes.string,\n  defaultValue: PropTypes.string,\n  onChange: PropTypes.func\n}\n\nexport default SelectInventoryDept\n"
  },
  {
    "name": "SelectOffice",
    "label": "SelectOffice",
    "dir": "src/components/select/SelectOffice.js",
    "file": "src/components/select/SelectOffice.js",
    "lang": "js",
    "lines": 57,
    "code": "import React from 'react'\nimport PropTypes from 'prop-types'\nimport { Select, FormCell, CellHeader, Label, CellBody, CellFooter } from 'react-weui'\nimport { rest, urls } from '../../constants'\n\nclass SelectOffice extends React.Component {\n\n  constructor() {\n    super()\n    this.state = {\n      offices: []\n    }\n  }\n\n  componentWillMount() {\n    rest.get(urls.offices).then(offices => this.setState({ offices }))\n  }\n\n  renderOptions() {\n    const { offices } = this.state\n    const { defaultValue } = this.props\n    return offices.map((office, index) => {\n      const selected = defaultValue == office.id\n      return <option key={index} value={office.id} selected={selected}>{office.name}&#x200E;</option>\n    })\n  }\n\n  render() {\n    const { firstValue, firstLabel, label, onChange, disabled, neat, warn, ...others } = this.props\n    const select = (\n      <Select onChange={e => onChange(Number(e.target.value))} disabled={disabled} {...others}>\n        <option value={firstValue || ''}>{firstLabel || '请选择'}&#x200E;</option>\n        {this.renderOptions()}\n      </Select>\n    )\n    return neat ? select : (\n      <FormCell select selectPos=\"after\" warn={warn && true}>\n        {warn && <CellFooter>{warn}</CellFooter>}\n        <CellHeader>\n          <Label>{label}</Label>\n        </CellHeader>\n        <CellBody>\n          {select}\n        </CellBody>\n      </FormCell>\n    )\n  }\n}\n\nSelectOffice.propTypes = {\n  label: PropTypes.string,\n  defaultValue: PropTypes.string,\n  onChange: PropTypes.func\n}\n\nexport default SelectOffice\n"
  },
  {
    "name": "SelectOrg",
    "label": "SelectOrg",
    "dir": "src/components/select/SelectOrg.js",
    "file": "src/components/select/SelectOrg.js",
    "lang": "js",
    "lines": 245,
    "code": "import React from 'react'\nimport { connect } from 'dva'\nimport { Select, FormCell, CellBody, CellHeader, CellFooter, Label, Input } from 'react-weui'\n\nconst TYPE = {\n  0: 'tenantUID',        // '租户'\n  1: 'institutionUID',   // '集团',\n  2: 'hospitalUID',      // '医院',\n  3: 'siteUID',          // '院区',\n  4: 'clinicalDeptUID'   // '科室'\n}\n\n@connect(state => ({\n  userOffices: state.common.get('userOffices'),\n}))\nclass SelectOrg extends React.Component {\n  constructor(props) {\n    super(props)\n    const { org, defaultValue, trace } = this.props\n    let defaultClinicalId = defaultValue\n    let defaultOrg = org\n    if (trace && defaultClinicalId) {\n      defaultOrg = this.findDefaultOrg(defaultClinicalId, [org]) || defaultOrg\n      if (defaultOrg.uid) {\n        defaultValue.uid = defaultOrg.uid\n      }\n    }\n    this.state = {\n      ...this.getClinicals(defaultOrg),\n      inputOrg: '',\n      inputDept: '',\n      selectedInputOrg: '',\n      selectedInputDept: ''\n    }\n  }\n\n  async componentWillMount() {\n    const { userOffices, dispatch } = this.props\n    if (userOffices.length < 1) {\n      await dispatch({ type: 'common/get/user-offices' })\n      this.defaultInput()\n    }\n    this.setState(this.state)\n  }\n\n  componentDidMount() {\n    this.defaultInput()\n  }\n\n  componentWillReceiveProps(nextProps) {\n    if (!this.props.org) {\n      const { org } = nextProps\n      this.setState(this.getClinicals(org))\n    }\n    this.defaultInput()\n  }\n\n  defaultInput = () => {\n    const orgSelect = document.getElementsByClassName('org-select')[0]\n    if (orgSelect) {"
  },
  {
    "name": "SelectOrgNew",
    "label": "SelectOrgNew",
    "dir": "src/components/select/SelectOrgNew.js",
    "file": "src/components/select/SelectOrgNew.js",
    "lang": "js",
    "lines": 96,
    "code": "import React, { useState, useEffect } from 'react'\nimport { FormCell, CellBody, CellHeader, CellFooter, Label } from 'react-weui'\nimport OrgFilter from '@/components/OrgFilter'\nimport { Drawer, Icon } from 'antd'\n\nconst NULL_ORG = {\n  tenantUID: null,\n  institutionUID: null,\n  hospitalUID: null,\n  siteUID: null,\n  clinicalDeptId: null,\n  clinicalDeptUID: null\n}\n\nconst INITIAL_NAME = '请选择'\n\nconst SelectOrgNew = props => {\n  const { warn, label, defaultValue, org, style, onChange, showOrg, disableOrg, drawerHeight, clearable, hasVirtualDepartment={}, showCount, disabled } = props\n  const [showDrawer, setShowDrawer] = useState(false)\n  const [name, setName] = useState(INITIAL_NAME)\n\n  const getName = (defaultValue, org) => {\n    if ((org && org.uid === defaultValue) || (org && org.id === defaultValue)) {\n      return org.name\n    } else if (org && org.subOrgs.length > 0) {\n      return org.subOrgs.reduce((last, curr) => last + getName(defaultValue, curr), '')\n    } else {\n      return ''\n    }\n  }\n\n  useEffect(() => {\n    defaultValue && setName(getName(defaultValue, org))\n  }, [defaultValue, org])\n\n  const _onChange = (org, query) => {\n    if (org === null) {\n      setName(INITIAL_NAME)\n      typeof onChange === 'function' && onChange(NULL_ORG, NULL_ORG)\n      return\n    }\n    setName(org.name)\n    // 关闭 Drawer 前先 blur 当前焦点元素，\n    // 避免 Drawer 的 focus trap sentinel div（tabindex=\"0\" aria-hidden=\"true\"）\n    // 与 Tree 节点的焦点冲突导致后续 onSelect 回调失效\n    if (document.activeElement && typeof document.activeElement.blur === 'function') {\n      document.activeElement.blur()\n    }\n    setShowDrawer(false)\n    typeof onChange === 'function' && onChange(query, org)\n  }\n\n  return (\n    <FormCell select selectPos='after' warn={warn && true}>\n      {warn && <CellFooter>{warn}</CellFooter>}\n      <CellHeader>\n        {clearable && name && name !== INITIAL_NAME && <Icon\n          type='close-circle'\n          style={{ position: 'absolute', right: '2rem', fontSize: '1rem', top: '50%', marginTop: '-0.5rem' }}\n          onClick={() => _onChange(null)} />}"
  },
  {
    "name": "SelectSite",
    "label": "SelectSite",
    "dir": "src/components/select/SelectSite.js",
    "file": "src/components/select/SelectSite.js",
    "lang": "js",
    "lines": 154,
    "code": "import React, { useState, useEffect } from 'react'\nimport { Modal, Radio, Button, Spin, Tag } from 'antd'\nimport { connect } from 'react-redux'\nimport { rest, urls, util, storage } from '@constants'\n\nexport const StorageSelectSite = {\n  uid: '',\n  name: '',\n  get: function (returnName) {\n    const uid = () => this.uid\n    const name = () => this.name\n    const res = localStorage.getItem(storage.allocationSelectedSite)\n    const id = util.myself().userAccount.id\n    if (res) {\n      try {\n        const siteObj = JSON.parse(res)\n        if (siteObj[id]) {\n          this.uid = siteObj[id].uid\n          this.name = siteObj[id].name\n        }\n      } catch (error) {\n        console.log(error)\n      }\n    }\n    return { uid, name }\n  },\n  set: function (site) {\n    const res = localStorage.getItem(storage.allocationSelectedSite)\n    const id = util.myself().userAccount.id\n    if (res) {\n      try {\n        const siteObj = JSON.parse(res)\n        siteObj[id] = site\n        localStorage.setItem(storage.allocationSelectedSite, JSON.stringify(siteObj) )\n      } catch (error) {\n        console.log(error)\n      }\n    } else {\n      localStorage.setItem(storage.allocationSelectedSite, JSON.stringify({ [id]: site }) )\n    }\n  },\n  clear: function () {\n    this.uid = ''\n    this.name = ''\n    localStorage.removeItem(storage.allocationSelectedSite)\n  }\n}\nlet _SITES = null\nconst UserSiteListSelection = props => {\n  const [selected, setSelected] = useState(StorageSelectSite.get().uid())\n  const [sites, setSites] = useState([])\n  const [loading, setLoading] = useState(false)\n  useEffect(() => {\n    if (!_SITES) {\n      setLoading(true)\n      rest.get(urls.userSiteList).then(res => {\n        setLoading(false)\n        setSites(res)\n        _SITES = res\n      })"
  },
  {
    "name": "SelectSupplier",
    "label": "SelectSupplier",
    "dir": "src/components/select/SelectSupplier.js",
    "file": "src/components/select/SelectSupplier.js",
    "lang": "js",
    "lines": 116,
    "code": "import React, { useState, useEffect } from 'react';\nimport { useSelector } from 'react-redux';\nimport { FormCell, CellHeader, CellFooter, Label, CellBody } from 'react-weui';\nimport { Input, Popover } from 'antd';\nimport { UNSAVED_COLOR } from '../Form';\nimport AddSupplier from './AddSupplier';\n\nconst SelectSupplier = ({ label, firstLabel, type, defaultValue, excludes, getInput, onChange, warn, loading, style, editable = true }) => {\n  const [input, setInput] = useState('');\n  const [all, setAll] = useState([]);\n  const [some, setSome] = useState([]);\n  const [id, setId] = useState(null);\n  const [name, setName] = useState('');\n  const [visible, setVisible] = useState(false);\n\n  const suppliers = useSelector(state => state.device.get('supplier'));\n\n  useEffect(() => {\n    if (Array.isArray(suppliers) && suppliers.length > 0) {\n      const filteredSuppliers = suppliers.filter(item => item[`${type}_t`]);\n      if (all.length !== filteredSuppliers.length) {\n        setAll(filteredSuppliers);\n        setSome(filteredSuppliers);\n      }\n    }\n  }, [all, suppliers, type]);\n\n  useEffect(() => {\n    all.forEach(item => {\n      if (item.id == defaultValue) {\n        setName(item.name);\n      }\n    });\n  }, [all, defaultValue]);\n\n  const onSearch = event => {\n    const input = event.target.value;\n    event.preventDefault();\n    if (getInput) {\n      getInput(undefined);\n    }\n    if (input) {\n      const re = new RegExp(\"^[a-zA-Z0-9]+$\");\n      if (re.test(input)) {\n        const some = all.filter(item => item.name_py_code.indexOf(input.toLowerCase()) > -1);\n        setSome(some);\n      } else {\n        const some = all.filter(item => item.name.indexOf(input) > -1);\n        setSome(some);\n      }\n      setInput(input);\n    } else {\n      setSome(all);\n    }\n    !input && onSelect({ name: '', id: null });\n  };\n\n  const onSelect = item => {\n    setName(item.name);\n    setInput(item.name);"
  },
  {
    "name": "SelectUser",
    "label": "用户 / 账号",
    "dir": "src/components/select/SelectUser.js",
    "file": "src/components/select/SelectUser.js",
    "lang": "js",
    "lines": 181,
    "code": "import React from 'react'\nimport PropTypes from 'prop-types'\nimport { FormCell, CellHeader, CellFooter, Label, CellBody, Input } from 'react-weui'\nimport { Select } from 'antd'\nimport { rest, urls } from '../../constants'\nimport { pick, isEqual } from 'lodash'\nimport './index.less'\n\nconst { Option } = Select\nclass SelectUser extends React.Component {\n\n  constructor() {\n    super()\n    this.state = {\n      loading: false,\n      input: '',\n      all: [],\n      users: []\n    }\n  }\n\n  componentDidMount() {\n    const { posturl, databody, assetId, url, users, ...others } = this.props\n    if (url || assetId) {\n      this.setState({ loading: true })\n      rest.get(url || `${urls.assetTag}/${assetId}/owners`).then(users => {\n        this.setState({ users, all: users, loading: false }, this.setDefaultUser)\n      })\n    } else if(posturl || databody) {\n      this.setState({ loading: true })\n      rest.post(posturl, databody).then(users => {\n        this.setState({ users, all: users, loading: false }, this.setDefaultUser)\n      })\n    } else if (Array.isArray(users)) {\n      this.setState({ users, all: users, loading: false }, this.setDefaultUser)\n    } else if (others) {\n      this.getOrgUsers(others)\n    }\n  }\n\n  componentWillReceiveProps(nextProps) {\n    const lastQuery = pick(this.props, ['tenantUID', 'institutionUID', 'hospitalUID', 'siteUID', 'orgInfoId', 'role', 'trace', 'orgUid', 'uid'])\n    const nextQuery = pick(nextProps, ['tenantUID', 'institutionUID', 'hospitalUID', 'siteUID', 'orgInfoId', 'role', 'trace', 'orgUid', 'uid'])\n    if (!isEqual(lastQuery, nextQuery)) {\n      this.getOrgUsers(nextProps)\n    }\n  }\n\n\n  getUserIdentity(user) {\n    const { useUid = false } = this.props\n    if (useUid) {\n      return user.uid\n    } else {\n      return user.id\n    }\n  }\n\n  getOrgUsers(others) {\n    const query = pick(others, ['tenantUID', 'institutionUID', 'hospitalUID', 'siteUID', 'orgInfoId', 'role', 'trace', 'orgUid', 'uid'])"
  },
  {
    "name": "Watermark",
    "label": "Watermark",
    "dir": "src/components/watermark/Watermark.js",
    "file": "src/components/watermark/Watermark.js",
    "lang": "js",
    "lines": 203,
    "code": "import React, { useEffect, useMemo, useState } from 'react'\nimport useWatermark, { FontGap, getPixelRatio, getStyleStr } from './useWatermark'\nimport classNames from 'classnames'\nimport debounce from 'lodash/debounce'\nconst DEFAULT_GAP_X = 100\nconst DEFAULT_GAP_Y = 100\nfunction Watermark(props) {\n  const getClips = useWatermark()\n\n  const {\n    zIndex = 9,\n    rotate = -22,\n    width,\n    height,\n    image,\n    content,\n    font = {},\n    style,\n    className,\n    gap = [DEFAULT_GAP_X, DEFAULT_GAP_Y],\n    offset,\n    children\n  } = props\n  const {\n    color = 'rgba(0, 0, 0, 0.1)',\n    fontSize = '12',\n    fontWeight = 'normal',\n    fontStyle = 'normal',\n    fontFamily = 'sans-serif',\n    textAlign = 'center'\n  } = font\n  const [gapX = DEFAULT_GAP_X, gapY = DEFAULT_GAP_Y] = gap\n  const gapXCenter = gapX / 2\n  const gapYCenter = gapY / 2\n  const offsetLeft = (offset && offset[0]) || gapXCenter\n  const offsetTop = (offset && offset[1]) || gapYCenter\n  const markStyle = useMemo(() => {\n    const mergedStyle = {\n      zIndex,\n      position: 'absolute',\n      left: 0,\n      top: 0,\n      width: '100%',\n      height: '100%',\n      pointerEvents: 'none',\n      backgroundRepeat: 'repeat'\n    }\n\n    /** Calculate the style of the offset */\n    let positionLeft = offsetLeft - gapXCenter\n    let positionTop = offsetTop - gapYCenter\n    if (positionLeft > 0) {\n      mergedStyle.left = `${positionLeft}px`\n      mergedStyle.width = `calc(100% - ${positionLeft}px)`\n      positionLeft = 0\n    }\n    if (positionTop > 0) {\n      mergedStyle.top = `${positionTop}px`\n      mergedStyle.height = `calc(100% - ${positionTop}px)`\n      positionTop = 0"
  },
  {
    "name": "ControlMeasures",
    "label": "ControlMeasures",
    "dir": "src/containers/adverseEvents/components/ControlMeasures.js",
    "file": "src/containers/adverseEvents/components/ControlMeasures.js",
    "lang": "js",
    "lines": 50,
    "code": "import React from 'react'\nimport { Icon, Collapse } from 'antd'\nimport '../index.scss'\nimport EventTextarea from './common/EventTextarea'\nimport EventRadio from './common/EventRadio'\n\nconst { Panel } = Collapse;\n\nfunction ReportBasicCondition() {\n\n  // let context = useContext(EventsContext);\n\n  function Title() {\n    return <React.Fragment>\n      <Icon type=\"control\" className=\"icon-space\" />控制措施\n    </React.Fragment>\n  }\n\n  return (\n    <Collapse>\n      <Panel header={<Title />} forceRender={true}>\n        <EventRadio\n          itemLabel=\"是否已采取控制措施\"\n          itemParam=\"hasControlMeasure\"\n          onChangeParam=\"setHasControlMeasure\"\n          options={[\n            {value: true, label: '是'},\n            {value: false, label: '否'},\n          ]}\n          doesNotCurrentValueShowModify={true} />\n\n        <EventTextarea\n          itemLabel=\"具体控制措施\"\n          itemParam=\"controlMeasureDesc\"\n          onChangeParam=\"setControlMeasureDesc\"\n          doesNotCurrentValueShowModify={true} />\n\n        <EventTextarea\n          itemLabel=\"未采取控制措施原因\"\n          itemParam=\"notControlCause\"\n          onChangeParam=\"setNotControlCause\"\n          doesNotCurrentValueShowModify={true} />\n\n      </Panel>\n    </Collapse>\n  )\n}\n\nexport default ReportBasicCondition\n"
  },
  {
    "name": "EvaluationResults",
    "label": "EvaluationResults",
    "dir": "src/containers/adverseEvents/components/EvaluationResults.js",
    "file": "src/containers/adverseEvents/components/EvaluationResults.js",
    "lang": "js",
    "lines": 39,
    "code": "import React from 'react'\nimport { Icon, Collapse } from 'antd'\nimport '../index.scss'\nimport EventTextarea from './common/EventTextarea'\n\nconst { Panel } = Collapse;\n\nfunction ReportBasicCondition() {\n\n  // let context = useContext(EventsContext);\n\n  function Title() {\n    return <React.Fragment>\n      <Icon type=\"star\" className=\"icon-space\" />评价结果\n    </React.Fragment>\n  }\n\n  return (\n    <Collapse>\n      <Panel header={<Title />} forceRender={true}>\n        <EventTextarea\n          itemLabel=\"关联性评价\"\n          itemParam=\"relevanceEval\"\n          onChangeParam=\"setRelevanceEval\"\n          doesNotCurrentValueShowModify={true} />\n\n        <EventTextarea\n          itemLabel=\"事件原因分析\"\n          itemParam=\"evalCauseAnalyze\"\n          onChangeParam=\"setEvalCauseAnalyze\"\n          doesNotCurrentValueShowModify={true} />\n\n      </Panel>\n    </Collapse>\n  )\n}\n\nexport default ReportBasicCondition\n"
  },
  {
    "name": "FalseAlarm",
    "label": "告警中心",
    "dir": "src/containers/adverseEvents/components/FalseAlarm.js",
    "file": "src/containers/adverseEvents/components/FalseAlarm.js",
    "lang": "js",
    "lines": 42,
    "code": "import React from 'react'\nimport { Icon, Collapse } from 'antd'\nimport '../index.scss'\nimport EventRadio from './common/EventRadio'\nimport EventTextarea from './common/EventTextarea'\n\nconst { Panel } = Collapse;\n\nfunction ReportBasicCondition() {\n\n  function Title() {\n    return <React.Fragment>\n      <Icon type=\"question-circle\" className=\"icon-space\" />错报误报\n    </React.Fragment>\n  }\n\n  return (\n    <Collapse>\n      <Panel header={<Title />} forceRender={true}>\n        <EventRadio\n          itemLabel=\"是否错报误报\"\n          itemParam=\"hasFalseReport\"\n          onChangeParam=\"setHasFalseReport\"\n          options={[\n            {value: true, label: '是'},\n            {value: false, label: '否'},\n          ]}\n          doesNotCurrentValueShowModify={true} />\n\n        <EventTextarea\n          itemLabel=\"错报误报原因\"\n          itemParam=\"falseReportCause\"\n          onChangeParam=\"setFalseReportCause\"\n          doesNotCurrentValueShowModify={true} />\n\n      </Panel>\n    </Collapse>\n  )\n}\n\nexport default ReportBasicCondition\n"
  },
  {
    "name": "IncidentInvestigation",
    "label": "IncidentInvestigation",
    "dir": "src/containers/adverseEvents/components/IncidentInvestigation.js",
    "file": "src/containers/adverseEvents/components/IncidentInvestigation.js",
    "lang": "js",
    "lines": 58,
    "code": "import React, { useContext, useState, useEffect } from 'react'\nimport { Icon, Collapse } from 'antd'\nimport '../index.scss'\nimport EventRadio from './common/EventRadio'\nimport EventTextarea from './common/EventTextarea'\nimport ValidateHint from './common/ValidateHint'\nimport { EventsContext } from '../EventsDetail'\n\nconst { Panel } = Collapse;\n\nfunction ReportBasicCondition() {\n  let context = useContext(EventsContext);\n\n  const [activeKey, setActiveKey] = useState([]);\n\n  useEffect(() => {\n    if (context.role) {\n      setActiveKey(context.role === 'approver' ? [\"1\"] : []);\n    }\n  }, [context.role]);\n\n  function Title() {\n    return <React.Fragment>\n      <Icon type=\"file-search\" className=\"icon-space\" />事件调查\n    </React.Fragment>\n  }\n\n  return (\n    <Collapse activeKey={activeKey} onChange={setActiveKey}>\n      <Panel header={\n        (context.getFieldValue('hasSurvey') !== undefined && context.getFieldValue('hasSurvey') !== null) &&\n        (context.getFieldValue('hasSurvey') === false || (context.getFieldValue('hasSurvey') === true && context.getFieldValue('surveySitu')))\n        ? <Title /> : <ValidateHint title={<Title />} />} key=\"1\" forceRender={true}>\n        <EventRadio\n          itemLabel=\"是否展开了调查\"\n          itemParam=\"hasSurvey\"\n          doValidate={true}\n          onChangeParam=\"setHasSurvey\"\n          options={[\n            {value: true, label: '是'},\n            {value: false, label: '否'},\n          ]}\n          doesNotCurrentValueShowModify={true} />\n\n        <EventTextarea\n          itemLabel=\"调查情况\"\n          doValidate={context.getFieldValue('hasSurvey') === true}\n          itemParam=\"surveySitu\"\n          onChangeParam=\"setSurveySitu\"\n          doesNotCurrentValueShowModify={true} />\n\n      </Panel>\n    </Collapse>\n  )\n}\n\nexport default ReportBasicCondition\n"
  },
  {
    "name": "MedicalEquipmentCondition",
    "label": "设备管理",
    "dir": "src/containers/adverseEvents/components/MedicalEquipmentCondition.js",
    "file": "src/containers/adverseEvents/components/MedicalEquipmentCondition.js",
    "lang": "js",
    "lines": 197,
    "code": "import React, { useContext, useEffect, useState } from 'react'\nimport { connect } from 'dva'\nimport { Icon, Collapse, Radio } from 'antd'\nimport { List } from 'antd-mobile'\nimport { EventsContext } from '../EventsDetail'\nimport ValidateHint from './common/ValidateHint'\n\nimport EventInput from './common/EventInput'\nimport EventDatePicker from './common/EventDatePicker'\nimport EventRadio from './common/EventRadio'\n\nimport '../index.scss'\n\nconst { Panel } = Collapse;\n\nfunction MedicalEquipmentCondition(props) {\n\n  const context = useContext(EventsContext);\n  const { myself, scanAssetQrCode, configItem } = props\n\n  const [mainActiveKey, setMainActiveKey] = useState([]);\n  const [subActiveKeys, setSubActiveKeys] = useState([]);\n\n  const isRenjiHospital = myself.userAccount.tenantInfo.customTenant === '1'\n  const isRenjiPurchaserV = isRenjiPurchaser(myself)\n\n  useEffect(() => {\n    // 默认是耗材时候将tab选中“耗材”\n    if (configItem && configItem.setAdverseEventProductType === '3') {\n      context.setAssetType('consumables')\n    }\n  }, [configItem.setAdverseEventProductType])\n\n  useEffect(() => {\n    if (context.role) {\n      setMainActiveKey(context.role === 'approver' ? [\"1\"] : []);\n      setSubActiveKeys(context.role === 'approver' ? [\"1\", \"2\"] : []);\n    }\n  }, [context.role]);\n\n  function Title() {\n    return <React.Fragment>\n      <Icon type=\"laptop\" className=\"icon-space\" />医疗器械情况\n    </React.Fragment>\n  }\n\n  function isMedicalEquipmentNameRequired() {\n    return context.getFieldValue('assetName') && context.getFieldValue('deviceNum')\n  }\n\n  function isProductionInfoRequired() {\n    if (!isRenjiHospital || (isRenjiPurchaserV && context.role === 'purchaser')) {\n      if (context.assetType === 'medicalEquipment') {\n        if (context.getFieldValue('productName')\n          && context.getFieldValue('model')\n          && context.getFieldValue('productNum')\n          && context.getFieldValue('productionDate')\n          && context.getFieldValue('registrationNum')) {\n          return true\n        } else {"
  },
  {
    "name": "PatientInfo",
    "label": "PatientInfo",
    "dir": "src/containers/adverseEvents/components/PatientInfo.js",
    "file": "src/containers/adverseEvents/components/PatientInfo.js",
    "lang": "js",
    "lines": 48,
    "code": "import React from 'react'\nimport { Icon, Collapse } from 'antd'\nimport '../index.scss'\nimport EventRadio from './common/EventRadio'\nimport EventInput from './common/EventInput'\nimport EventDatePicker from './common/EventDatePicker'\nimport EventTextarea from './common/EventTextarea'\n\nconst { Panel } = Collapse;\n\nfunction ReportBasicCondition() {\n\n  function Title() {\n    return <React.Fragment>\n      <Icon type=\"solution\" className=\"icon-space\" />患者信息\n    </React.Fragment>\n  }\n\n  return (\n    <Collapse>\n      <Panel header={<Title />} forceRender={true}>\n        <EventInput itemLabel=\"姓名\" itemParam=\"patientName\" onChangeParam=\"setPatientName\" />\n        <EventDatePicker itemLabel=\"出生日期\" itemParam=\"patientBornDate\" />\n        <Collapse>\n          <Panel header='年龄'>\n            <EventRadio itemLabel=\"年龄类型\" itemParam=\"patientAgeType\" onChangeParam=\"setPatientAgeType\"\n              options={[\n                {value: 1, label: '岁'},\n                {value: 2, label: '月'},\n                {value: 3, label: '日'},\n              ]} />\n            <EventInput itemLabel=\"年龄\" itemParam=\"patientAge\" onChangeParam=\"setPatientAge\" />\n          </Panel>\n        </Collapse>\n        <EventRadio itemLabel=\"性别\" itemParam=\"patientSex\" onChangeParam=\"setPatientSex\"\n          options={[\n            {value: 1, label: '男'},\n            {value: 2, label: '女'},\n          ]} />\n        <EventInput itemLabel=\"病历号\" itemParam=\"medicalCaseNum\" onChangeParam=\"setMedicalCaseNum\" />\n        <EventTextarea itemLabel=\"既往病例\" itemParam=\"medicalHistory\" onChangeParam=\"setMedicalHistory\" />\n      </Panel>\n    </Collapse>\n  )\n}\n\nexport default ReportBasicCondition\n"
  },
  {
    "name": "PrimaryCauseAnalysisAndTreatmentOfIncident",
    "label": "分析",
    "dir": "src/containers/adverseEvents/components/PrimaryCauseAnalysisAndTreatmentOfIncident.js",
    "file": "src/containers/adverseEvents/components/PrimaryCauseAnalysisAndTreatmentOfIncident.js",
    "lang": "js",
    "lines": 53,
    "code": "import React, { useContext } from 'react'\nimport { Icon, Collapse } from 'antd'\nimport { EventsContext } from '../EventsDetail'\nimport '../index.scss'\nimport ValidateHint from './common/ValidateHint'\nimport EventCheckbox from './common/EventCheckbox'\nimport EventTextarea from './common/EventTextarea'\n\nconst { Panel } = Collapse;\n\nfunction ReportBasicCondition() {\n\n  let context = useContext(EventsContext);\n\n  function Title() {\n    return <React.Fragment>\n      <Icon type=\"reconciliation\" className=\"icon-space\" />事件初步原因分析与处置\n    </React.Fragment>\n  }\n\n  return (\n    <Collapse>\n      <Panel header={\n        context.getFieldValue('eventCauseAnalyze') && context.getFieldValue('initDisposeSitu') && context.getFieldValue('eventCauseDesc') ?\n          <Title /> : <ValidateHint title={<Title />} />\n      } forceRender={true}>\n        <EventCheckbox itemLabel=\"事件原因分析\" itemParam=\"eventCauseAnalyze\" doValidate={true}\n          options={[\n            { label: '产品原因（包括说明书等）', value: '1' },\n            { label: '操作原因', value: '2' },\n            { label: '患者自身原因', value: '3' },\n            { label: '无法确定', value: '4' },\n          ]}\n          doesNotCurrentValueShowModify={true}/>\n        <EventTextarea\n          itemLabel=\"事件原因分析描述\"\n          doValidate={true}\n          itemParam=\"eventCauseDesc\"\n          onChangeParam=\"setEventCauseDesc\"\n          doesNotCurrentValueShowModify={true} />\n        <EventTextarea\n          itemLabel=\"初步处置情况\"\n          itemParam=\"initDisposeSitu\"\n          onChangeParam=\"setInitDisposeSitu\"\n          doValidate={true}\n          doesNotCurrentValueShowModify={true} />\n      </Panel>\n    </Collapse>\n  )\n}\n\nexport default ReportBasicCondition\n"
  },
  {
    "name": "ReportApprovalCondition",
    "label": "报表分析",
    "dir": "src/containers/adverseEvents/components/ReportApprovalCondition.js",
    "file": "src/containers/adverseEvents/components/ReportApprovalCondition.js",
    "lang": "js",
    "lines": 59,
    "code": "import React, { useContext, useState, useEffect } from 'react'\nimport { Icon, Collapse } from 'antd'\nimport { EventsContext } from '../EventsDetail'\nimport '../index.scss'\nimport EventRadio from './common/EventRadio'\nimport EventTextarea from './common/EventTextarea'\nimport ValidateHint from './common/ValidateHint'\n\nconst { Panel } = Collapse;\n\nfunction ReportBasicCondition() {\n\n  let context = useContext(EventsContext);\n\n  const [activeKey, setActiveKey] = useState([]);\n\n  useEffect(() => {\n    if (context.role) {\n      setActiveKey(context.role === 'approver' ? [\"1\"] : []);\n    }\n  }, [context.role]);\n\n  function Title() {\n    return <React.Fragment>\n      <Icon type=\"audit\" className=\"icon-space\" />报告审核情况\n    </React.Fragment>\n  }\n\n  return (\n    <Collapse activeKey={activeKey} onChange={setActiveKey}>\n      <Panel header={\n        context.getFieldValue('approvalResult') ?\n          <Title /> : <ValidateHint title={<Title />} />\n      } key=\"1\" forceRender={true}>\n        <EventRadio\n          itemLabel=\"审核结果\"\n          itemParam=\"approvalResult\"\n          doValidate={true}\n          // onChangeParam=\"setApprovalResult\"\n          options={[\n            {value: 1, label: '同意上报'},\n            {value: 2, label: '不同意上报'},\n          ]}\n          doesNotCurrentValueShowModify={true} />\n\n        <EventTextarea\n          itemLabel=\"审核意见\"\n          itemParam=\"approvalOpinion\"\n          // doValidate={true}\n          onChangeParam=\"setApprovalOpinion\"\n          doesNotCurrentValueShowModify={true}\n        />\n      </Panel>\n    </Collapse>\n  )\n}\n\nexport default ReportBasicCondition\n"
  },
  {
    "name": "ReportBasicCondition",
    "label": "报表分析",
    "dir": "src/containers/adverseEvents/components/ReportBasicCondition.js",
    "file": "src/containers/adverseEvents/components/ReportBasicCondition.js",
    "lang": "js",
    "lines": 150,
    "code": "import React, { useContext, useEffect, useState } from 'react'\nimport { connect } from 'dva'\nimport { Icon, Collapse, Drawer, Checkbox } from 'antd'\nimport { InputItem, List } from 'antd-mobile'\nimport { EventsContext } from '../EventsDetail'\nimport '../index.scss'\nimport ValidateHint from './common/ValidateHint'\nimport EventInput from './common/EventInput'\nimport EventDatePicker from './common/EventDatePicker'\nimport EventRadio from './common/EventRadio'\nimport { urls, rest } from '@/constants'\n\nimport { SelectOrgNew } from '../../../components'\nconst { Panel } = Collapse;\n\nfunction ReportBasicCondition(props) {\n\n  let context = useContext(EventsContext);\n  let { myself, configItem } = props\n  const isAdd = new URLSearchParams(location.search).get('eventsState') === 'addReport'\n\n  const [userOrg, setUserOrg] = useState(null)\n  const [randomNum ,setRandomNum] = useState(0.1)\n\n  useEffect(() => {\n    getUserOrg()\n  }, [])\n\n  const getUserOrg = () => {\n\n    if (myself) {\n      const { userAccount: { siteUID } } = myself\n      rest.get(`${urls.org}/visible/${siteUID}`, '', true).then(res => {\n        res && setUserOrg(res)\n      })\n    }\n  }\n\n  useEffect(() => {\n    if(userOrg && context.department) {\n      let currentDepartment = context.department\n      context.setDepartment(currentDepartment)\n      setRandomNum(Math.random()*(10000-1) + 1)\n    }\n  }, [userOrg, context.department])\n\n  const setDepartment = (org, query) => {\n    context.setDepartment(org.clinicalDeptUID)\n  }\n\n  const justHospitalDepartmentEnable = (item) => {\n    return ![4].includes(item.orgType)\n  }\n\n  function Title() {\n    return <React.Fragment>\n      <Icon type=\"user-add\" className=\"icon-space\" />报告基本情况\n    </React.Fragment>\n  }\n"
  },
  {
    "name": "ReportCombine",
    "label": "报表分析",
    "dir": "src/containers/adverseEvents/components/ReportCombine.js",
    "file": "src/containers/adverseEvents/components/ReportCombine.js",
    "lang": "js",
    "lines": 41,
    "code": "import React from 'react'\nimport { Icon, Collapse } from 'antd'\nimport '../index.scss'\nimport EventRadio from './common/EventRadio'\nimport EventInput from './common/EventInput'\n\nconst { Panel } = Collapse;\n\nfunction ReportCombine() {\n\n  function Title() {\n    return <React.Fragment>\n      <Icon type=\"block\" className=\"icon-space\" />报告合并\n    </React.Fragment>\n  }\n\n  return (\n    <Collapse>\n      <Panel header={<Title />} forceRender={true}>\n        <EventRadio itemLabel=\"是否合并报告\"\n          itemParam=\"reportMerge\"\n          onChangeParam=\"setReportMerge\"\n          options={[\n            {value: true, label: '是'},\n            {value: false, label: '否'},\n          ]}\n          doesNotCurrentValueShowModify={true}/>\n\n        <EventInput\n          itemLabel=\"合并报告编码\"\n          itemParam=\"reportMergeCode\"\n          onChangeParam=\"setReportMergeCode\"\n          doesNotCurrentValueShowModify={true} />\n\n      </Panel>\n    </Collapse>\n  )\n}\n\nexport default ReportCombine\n"
  },
  {
    "name": "SecurityIncidentCondition",
    "label": "SecurityIncidentCondition",
    "dir": "src/containers/adverseEvents/components/SecurityIncidentCondition.js",
    "file": "src/containers/adverseEvents/components/SecurityIncidentCondition.js",
    "lang": "js",
    "lines": 276,
    "code": "import React, { useState, useContext, useEffect } from 'react'\nimport { List, Button } from 'antd-mobile'\nimport { Icon, message, Collapse, Upload, Drawer } from 'antd'\nimport { rest, urls, util } from '@/constants'\nimport { EventsContext } from '../EventsDetail'\nimport ValidateHint from './common/ValidateHint'\nimport '../index.scss'\n\nimport EventDatePicker from './common/EventDatePicker'\nimport EventRadio from './common/EventRadio'\nimport EventTextarea from './common/EventTextarea'\nimport EventInput from './common/EventInput'\nimport moment from 'moment'\n\nconst { Panel } = Collapse\n\nconst FILE_TYPE = ['jpeg', 'png', 'jpg', 'docx', 'doc', 'xlsx', 'xls', 'pdf', 'zip', 'rar', 'mp4', 'mov']\n\nfunction ReportBasicCondition() {\n  let context = useContext(EventsContext)\n  let { itemDisabled } = context\n\n  const [mainActiveKey, setMainActiveKey] = useState([])\n  const [subActiveKeys, setSubActiveKeys] = useState([])\n\n  // h5上传参数\n  const [files, setFiles] = useState([])\n  const [drawerShow, setDrawerShow] = useState(false)\n  const [fileUrl, setFileUrl] = useState('')\n\n  function beforeUpload(file) {\n    let fileType = file.name.substring(file.name.lastIndexOf('.') + 1)\n\n    const doesMatchFileType = FILE_TYPE.indexOf(fileType.toLowerCase()) > -1\n    if (!doesMatchFileType) {\n      message.warning(`请上传 ${FILE_TYPE.toString()} 格式的文件`, 4)\n    }\n\n    const isLimitedSize = file.size / 1024 / 1024 < 50\n    if (!isLimitedSize) {\n      message.warning('文件必须小于 50MB!')\n    }\n    return doesMatchFileType && isLimitedSize\n  }\n\n  const uploadFileF = (option, type) => {\n    rest\n      .file(option.file)\n      .then(async res => {\n        // console.log('res456', res)\n        // debugger\n\n        if (res.objectId) {\n          message.success('上传成功')\n\n          if (res.objectName.indexOf('?') > -1) {\n            res.objectName = option.file.name\n          }\n\n          let attachment = { ...res, dateCreated: res.dateCreated }"
  },
  {
    "name": "SentinelDetection",
    "label": "SentinelDetection",
    "dir": "src/containers/adverseEvents/components/SentinelDetection.js",
    "file": "src/containers/adverseEvents/components/SentinelDetection.js",
    "lang": "js",
    "lines": 111,
    "code": "import React, { useContext } from 'react'\nimport { Icon, Collapse } from 'antd'\nimport { EventsContext } from '../EventsDetail'\nimport '../index.scss'\nimport ValidateHint from './common/ValidateHint'\nimport EventRadio from './common/EventRadio'\nimport EventInput from './common/EventInput'\nimport EventDatePicker from './common/EventDatePicker'\nimport EventCheckbox from './common/EventCheckbox'\n\nconst { Panel } = Collapse;\n\nfunction ReportBasicCondition() {\n\n  let context = useContext(EventsContext);\n\n  function Title() {\n    return <React.Fragment>\n      <Icon type=\"safety\" className=\"icon-space\" />哨点监测\n    </React.Fragment>\n  }\n\n\n  let showValidateHint = context.getFieldValue('faultyParts') && context.getFieldValue('potentialRisks') && context.getFieldValue('mayFalHtType')\n  && context.getFieldValue('hasMaintenancePlan') && context.getFieldValue('hasMaintenanceMeasures') && context.getFieldValue('deviceStartDate')\n  && context.getFieldValue('maintenanceOrganization')\n  && context.getFieldValue('processingMode')\n\n  let validateMaintenanceOrganizationInfo = context.getFieldValue('maintenanceOrganization') !== '1' ? showValidateHint && context.getFieldValue('maintenanceOrganizationInfo') : showValidateHint\n  let validateProcessingModeInfo = context.getFieldValue('processingMode') === '3' ? showValidateHint && context.getFieldValue('processingModeInfo') : showValidateHint\n\n  return (\n    <Collapse>\n      <Panel header={\n        validateMaintenanceOrganizationInfo && validateProcessingModeInfo ?\n          <Title /> : <ValidateHint title={<Title />} />\n      } forceRender={true}>\n        <EventInput itemParam=\"faultyParts\" itemLabel=\"故障零部件或结构\" doValidate={true} onChangeParam=\"setFaultyParts\" />\n        <EventInput itemParam=\"potentialRisks\" itemLabel=\"潜在风险（可能导致的临床风险）\" doValidate={true} onChangeParam=\"setPotentialRisks\" />\n        <EventRadio itemLabel=\"可能导致的伤害程度\" itemParam=\"mayFalHtType\" doValidate={true}\n          options={[\n            { label: '死亡', value: '1' },\n            { label: '严重伤害', value: '2' },\n            { label: '其他', value: '3' },\n          ]}\n          doesNotCurrentValueShowModify={true}\n          onChangeParam=\"setMayFalHtType\"\n        />\n        <EventRadio itemLabel=\"是否有维修方案\" itemParam=\"hasMaintenancePlan\" doValidate={true}\n          options={[\n            { label: '是', value: '1' },\n            { label: '否', value: '2' },\n          ]}\n          doesNotCurrentValueShowModify={true}\n          onChangeParam=\"setHasMaintenancePlan\"\n        />\n        <EventInput itemParam=\"maintenancePlanInfo\" itemLabel=\"维修方案具体内容\" doValidate={false} onChangeParam=\"setMaintenancePlanInfo\" />\n        <EventRadio itemLabel=\"是否有有效维护保养措施\" itemParam=\"hasMaintenanceMeasures\" doValidate={true}\n          options={[\n            { label: '是', value: '1' },"
  },
  {
    "name": "UsageCondition",
    "label": "UsageCondition",
    "dir": "src/containers/adverseEvents/components/UsageCondition.js",
    "file": "src/containers/adverseEvents/components/UsageCondition.js",
    "lang": "js",
    "lines": 77,
    "code": "import React, { useContext } from 'react'\nimport { Icon, Collapse } from 'antd'\nimport { EventsContext } from '../EventsDetail'\nimport '../index.scss'\nimport ValidateHint from './common/ValidateHint'\nimport EventTextarea from './common/EventTextarea'\nimport EventRadio from './common/EventRadio'\nimport EventDatePicker from './common/EventDatePicker'\nimport EventInput from './common/EventInput'\nimport moment from 'moment'\n\nconst { Panel } = Collapse;\n\nfunction ReportBasicCondition() {\n\n  let context = useContext(EventsContext);\n\n  function Title() {\n    return <React.Fragment>\n      <Icon type=\"team\" className=\"icon-space\" />使用情况\n    </React.Fragment>\n  }\n\n  return (\n    <Collapse>\n      <Panel header={\n        context.getFieldValue('deviceUsedDate') && context.getFieldValue('usePlace') ?\n          context.role === 'approver' ?\n            context.getFieldValue('useProcess') ? <Title /> : <ValidateHint title={<Title />} />\n            : <Title />\n          : <ValidateHint title={<Title />} />\n      } forceRender={true}>\n        <EventTextarea\n          itemLabel=\"预期治疗疾病或者作用\"\n          itemParam=\"exceptAffect\"\n          onChangeParam=\"setExceptAffect\"\n          doesNotCurrentValueShowModify={true} />\n        <EventDatePicker\n          itemLabel=\"器械使用日期\"\n          itemParam=\"deviceUsedDate\"\n          doValidate={true}\n          maxDate={context.getFieldValue('eventOccurredDate') ? moment(context.getFieldValue('eventOccurredDate')): null}\n          doesNotCurrentValueShowModify={true} />\n        <EventRadio itemParam=\"usePlace\"\n          itemLabel=\"使用场所\"\n          doValidate={true}\n          options={[\n            {value: 1, label: '医疗机构'},\n            {value: 2, label: '家庭'},\n            {value: 3, label: '其他'},\n          ]}\n          doesNotCurrentValueShowModify={true}/>\n        {/*{ context.operator === 3 && <EventInput itemParam=\"usePlaceDesc\" itemLabel=\"\" onChangeParam=\"setUsePlaceDesc\" /> }*/}\n        <EventInput\n          itemLabel=\"场所名称\"\n          itemParam=\"placeName\"\n          onChangeParam=\"setPlaceName\"\n          doesNotCurrentValueShowModify={true} />\n        <EventTextarea\n          itemLabel=\"使用过程\""
  },
  {
    "name": "EventCheckbox",
    "label": "EventCheckbox",
    "dir": "src/containers/adverseEvents/components/common/EventCheckbox.js",
    "file": "src/containers/adverseEvents/components/common/EventCheckbox.js",
    "lang": "js",
    "lines": 77,
    "code": "import React, { useContext, useState } from 'react'\nimport { List } from 'antd-mobile'\nimport { Checkbox, Icon } from 'antd'\nimport { EventsContext } from '../../EventsDetail'\nimport '../../index.scss'\n\nimport { MODIFY_HINT_COLOR } from '../../config'\n\nexport default function EventCheckbox(props) {\n\n  let context = useContext(EventsContext);\n  let { latestEventInfo, itemDisabled, doesNotItemShowModify } = context;\n  let { itemParam, itemLabel, onChangeParam, options, doesNotCurrentValueShowModify, selfEnabled } = props;\n\n  let doesCurrentValueShowModify = !(doesNotItemShowModify || doesNotCurrentValueShowModify)\n\n  let hasItemHaveModifyHistory = context.modifyHistoryInfo\n    && context.modifyHistoryInfo[itemParam]\n    && context.modifyHistoryInfo[itemParam].length > 1\n\n  const showModifyHistory = (item) => {\n    let changeItem = context.modifyHistoryInfo && context.modifyHistoryInfo[item]\n    context.showItemModifyInfo(changeItem)\n  }\n\n  if(props.doValidate) {\n    let currentValue = context.getFieldValue(itemParam) && context.getFieldValue(itemParam).toString(),\n      latestValue = latestEventInfo[itemParam];\n\n    return <div className={(doesCurrentValueShowModify && currentValue != latestValue)\n      || hasItemHaveModifyHistory\n      ? 'modify-value' : ''}>\n      <List.Item>\n        { context.getFieldValue(itemParam) ?\n          <span>\n            * {itemLabel}\n            { hasItemHaveModifyHistory\n            && <Icon type=\"info-circle\"\n              style={{color: MODIFY_HINT_COLOR}}\n              onClick={() => showModifyHistory(itemParam)} />\n            }\n          </span> : <span className=\"hint-color\">* {itemLabel}</span>\n        }\n        {context.getFieldDecorator(itemParam, {\n          rules: [{ required: true}]\n        })(<Checkbox.Group\n          disabled={selfEnabled ? !selfEnabled : itemDisabled}\n          options={options}\n        />)}\n      </List.Item>\n    </div>\n  }else {\n    let currentValue = context[itemParam], latestValue = latestEventInfo[itemParam];\n\n    return <div className={(doesCurrentValueShowModify && currentValue != latestValue)\n      || hasItemHaveModifyHistory\n      ? 'modify-value' : ''}>\n      <List.Item>\n        <span>\n          * {itemLabel}"
  },
  {
    "name": "EventDatePicker",
    "label": "EventDatePicker",
    "dir": "src/containers/adverseEvents/components/common/EventDatePicker.js",
    "file": "src/containers/adverseEvents/components/common/EventDatePicker.js",
    "lang": "js",
    "lines": 62,
    "code": "import React, { useContext, useState, useEffect } from 'react'\nimport { List, DatePicker } from 'antd-mobile'\nimport { Icon } from 'antd'\nimport moment from 'moment'\nimport { EventsContext } from '../../EventsDetail'\nimport '../../index.scss'\n\nimport { MODIFY_HINT_COLOR } from '../../config'\n\nexport default function EventDatePicker(props) {\n  let context = useContext(EventsContext)\n\n  let { latestEventInfo, itemDisabled, doesNotItemShowModify } = context\n  let {\n    itemParam,\n    itemLabel,\n    onChangeParam,\n    doesNotCurrentValueShowModify,\n    mode,\n    format,\n    selfEnabled,\n    minDate,\n    maxDate,\n    onOk,\n    disabled\n  } = props\n\n  let doesCurrentValueShowModify = !(doesNotItemShowModify || doesNotCurrentValueShowModify)\n\n  let hasItemHaveModifyHistory =\n    context.modifyHistoryInfo && context.modifyHistoryInfo[itemParam] && context.modifyHistoryInfo[itemParam].length > 1\n\n  const showModifyHistory = item => {\n    let changeItem = context.modifyHistoryInfo && context.modifyHistoryInfo[item]\n    context.showItemModifyInfo(changeItem)\n  }\n\n  return (\n    <div>\n      {context.getFieldDecorator(itemParam, {\n        rules: [{ required: props.doValidate }]\n      })(\n        <DatePicker\n          mode={mode ? mode : 'date'}\n          format={format ? format : 'YYYY-MM-DD'}\n          minDate={minDate ? new Date(minDate) : new Date(1900, 1, 1)}\n          maxDate={maxDate ? new Date(maxDate) : new Date(2100, 1, 1)}\n          disabled={disabled ? disabled : selfEnabled ? !selfEnabled : itemDisabled}\n          onOk={v => onOk && onOk(v)}\n        >\n          <List.Item arrow=\"horizontal\">\n            <span className={props.doValidate && !context.getFieldValue(itemParam) ? 'hint-color' : ''}>\n              {props.doValidate ? '* ' : ''}\n              {itemLabel}\n            </span>\n          </List.Item>\n        </DatePicker>\n      )}\n    </div>\n  )"
  },
  {
    "name": "EventInput",
    "label": "EventInput",
    "dir": "src/containers/adverseEvents/components/common/EventInput.js",
    "file": "src/containers/adverseEvents/components/common/EventInput.js",
    "lang": "js",
    "lines": 78,
    "code": "import React, { useContext } from 'react'\nimport { InputItem } from 'antd-mobile'\nimport { Icon } from 'antd'\nimport { EventsContext } from '../../EventsDetail'\nimport { MODIFY_HINT_COLOR } from '../../config'\nimport '../../index.scss'\n\nexport default function EventInput(props) {\n\n  let context = useContext(EventsContext);\n  let { latestEventInfo, itemDisabled, doesNotItemShowModify } = context;\n  let { itemParam, itemLabel, onChangeParam, doesNotCurrentValueShowModify, selfEnabled, disabled } = props;\n\n  let doesCurrentValueShowModify = !(doesNotItemShowModify || doesNotCurrentValueShowModify)\n\n  let hasItemHaveModifyHistory = context.modifyHistoryInfo\n    && context.modifyHistoryInfo[itemParam]\n    && context.modifyHistoryInfo[itemParam].length > 1\n\n  const showModifyHistory = (item) => {\n    let changeItem = context.modifyHistoryInfo && context.modifyHistoryInfo[item]\n    context.showItemModifyInfo(changeItem)\n  }\n\n  if(props.doValidate) {\n    return <React.Fragment>\n      {context.getFieldDecorator(itemParam, {\n        rules: [{ required: true}]\n      })(<InputItem\n        type={props.type}\n        placeholder=\"请输入\"\n        style={{\n          color: (doesCurrentValueShowModify\n            && context.getFieldValue(itemParam) != latestEventInfo[itemParam])\n            || hasItemHaveModifyHistory ?\n            MODIFY_HINT_COLOR : 'inherit'\n        }}\n        disabled={disabled ? disabled : (selfEnabled ? !selfEnabled : itemDisabled)}\n      >\n        { context.getFieldValue(itemParam) ?\n          <span>\n          * {itemLabel}\n            { hasItemHaveModifyHistory &&\n              <Icon type=\"info-circle\"\n                style={{color: MODIFY_HINT_COLOR}}\n                onClick={() => showModifyHistory(itemParam)} />\n            }\n          </span> : <span className=\"hint-color\">* {itemLabel}</span>\n        }\n      </InputItem>)}\n    </React.Fragment>\n  }else {\n    return <React.Fragment>\n      <InputItem\n        type={props.type}\n        placeholder=\"请输入\"\n        style={{\n          color: (doesCurrentValueShowModify\n            && context[itemParam] != latestEventInfo[itemParam])\n            || hasItemHaveModifyHistory ?"
  },
  {
    "name": "EventRadio",
    "label": "EventRadio",
    "dir": "src/containers/adverseEvents/components/common/EventRadio.js",
    "file": "src/containers/adverseEvents/components/common/EventRadio.js",
    "lang": "js",
    "lines": 84,
    "code": "import React, { useContext, useState } from 'react'\nimport { List } from 'antd-mobile'\nimport { Icon, Radio } from 'antd'\nimport { EventsContext } from '../../EventsDetail'\nimport '../../index.scss'\n\nimport { MODIFY_HINT_COLOR } from '../../config'\n\nexport default function EventRadio(props) {\n\n  let context = useContext(EventsContext);\n  let { latestEventInfo, itemDisabled, doesNotItemShowModify } = context;\n  let { itemParam, itemLabel, onChangeParam, options, doesNotCurrentValueShowModify, selfEnabled, disabled } = props;\n\n  let doesCurrentValueShowModify = !(doesNotItemShowModify || doesNotCurrentValueShowModify)\n\n  let hasItemHaveModifyHistory = context.modifyHistoryInfo\n    && context.modifyHistoryInfo[itemParam]\n    && context.modifyHistoryInfo[itemParam].length > 1\n\n  const showModifyHistory = (item) => {\n    let changeItem = context.modifyHistoryInfo && context.modifyHistoryInfo[item]\n    context.showItemModifyInfo(changeItem)\n  }\n\n  if(props.doValidate) {\n    let currentValue = context.getFieldValue(itemParam), latestValue = latestEventInfo[itemParam];\n    // console.log('context.getFieldValue(itemParam)', itemParam, context.getFieldValue(itemParam))\n\n    return <div className={(doesCurrentValueShowModify && currentValue != latestValue)\n      || hasItemHaveModifyHistory\n      ? 'modify-value' : ''}>\n      <List.Item>\n        { (context.getFieldValue(itemParam) !== undefined && context.getFieldValue(itemParam) !== null) ?\n          <span>\n            * {itemLabel}\n            { hasItemHaveModifyHistory\n            && <Icon type=\"info-circle\"\n              style={{color: MODIFY_HINT_COLOR}}\n              onClick={() => showModifyHistory(itemParam)} />\n            }\n          </span> : <span className=\"hint-color\">* {itemLabel}</span>\n        }\n        { context.getFieldDecorator(itemParam, {\n          rules: [{ required: true}]\n        })(\n          <Radio.Group disabled={disabled ? disabled : (selfEnabled ? !selfEnabled : itemDisabled)}>\n            {\n              options.map((option, index) => {\n                return <Radio key={index} value={option.value}>{option.label}</Radio>\n              })\n            }\n          </Radio.Group>\n        )}\n      </List.Item>\n    </div>\n  }else {\n    let currentValue = context[itemParam], latestValue = latestEventInfo[itemParam];\n\n    return <div className={(doesCurrentValueShowModify && currentValue != latestValue)"
  },
  {
    "name": "EventTextarea",
    "label": "EventTextarea",
    "dir": "src/containers/adverseEvents/components/common/EventTextarea.js",
    "file": "src/containers/adverseEvents/components/common/EventTextarea.js",
    "lang": "js",
    "lines": 82,
    "code": "import React, { useContext } from 'react'\nimport { List, TextareaItem } from 'antd-mobile'\nimport { Icon } from 'antd'\nimport { EventsContext } from '../../EventsDetail'\nimport { MODIFY_HINT_COLOR } from '../../config'\nimport '../../index.scss'\n\nexport default function EventTextarea(props) {\n\n  let context = useContext(EventsContext);\n  let { latestEventInfo, itemDisabled, doesNotItemShowModify } = context;\n  let { itemParam, itemLabel, onChangeParam, doesNotCurrentValueShowModify, selfEnabled, placeholder } = props;\n\n  let doesCurrentValueShowModify = !(doesNotItemShowModify || doesNotCurrentValueShowModify)\n\n  let hasItemHaveModifyHistory = context.modifyHistoryInfo\n    && context.modifyHistoryInfo[itemParam]\n    && context.modifyHistoryInfo[itemParam].length > 1\n\n  const showModifyHistory = (item) => {\n    let changeItem = context.modifyHistoryInfo && context.modifyHistoryInfo[item]\n    context.showItemModifyInfo(changeItem)\n  }\n\n  if(props.doValidate) {\n    return <React.Fragment>\n      <List renderHeader={() => context.getFieldValue(itemParam) ?\n        <span>\n          * {itemLabel}\n          { hasItemHaveModifyHistory\n          && <Icon type=\"info-circle\"\n            style={{color: MODIFY_HINT_COLOR}}\n            onClick={() => showModifyHistory(itemParam)} />\n          }\n        </span> : <span className=\"hint-color\">* {itemLabel}</span>\n      }>\n        {context.getFieldDecorator(itemParam, {\n          rules: [{ required: true}]\n        })(<TextareaItem\n          placeholder={placeholder || '请填写'}\n          style={{\n            color: (doesCurrentValueShowModify\n              && context.getFieldValue(itemParam) != latestEventInfo[itemParam])\n              || hasItemHaveModifyHistory ?\n              MODIFY_HINT_COLOR : 'inherit'\n          }}\n          rows={4}\n          count={1000}\n          disabled={selfEnabled ? !selfEnabled : itemDisabled}\n        />)}\n      </List>\n    </React.Fragment>\n  }else {\n    return <React.Fragment>\n      <List renderHeader={() => <React.Fragment>\n        {itemLabel}\n        { hasItemHaveModifyHistory &&\n          <Icon type=\"info-circle\"\n            style={{color: MODIFY_HINT_COLOR}}\n            onClick={() => showModifyHistory(itemParam)} />"
  },
  {
    "name": "ToolKit",
    "label": "ToolKit",
    "dir": "src/containers/adverseEvents/components/common/ToolKit.js",
    "file": "src/containers/adverseEvents/components/common/ToolKit.js",
    "lang": "js",
    "lines": 112,
    "code": "import React from 'react'\nimport { Button, Icon } from 'antd'\n\nconst { Group } = Button\nconst ToolKitContainer = {\n  width: '100%',\n  padding: '8px',\n  display: 'flex',\n  justifyContent: 'space-between'\n}\nconst SearchInput = {\n  width: '75vw',\n  paddingLeft: '28px',\n  border: '1px solid lightgray',\n  borderRadius: '3px',\n  lineHeight: '23px'\n}\n\nconst isPrimaryType = isTrue => isTrue ? 'primary' : 'normal'\nexport default class ToolKit extends React.Component {\n  state = {\n    // mode: MODES.card,\n    mode: this.props.mode,\n    status: [this.props.status],\n    keywords: '',\n    showSearch: this.props.showSearch,\n    notShowMode : this.props.notShowMode\n  }\n  componentDidMount() {\n    this.setState({status: this.props.status})\n  }\n\n  showHideSearch = () => {\n    if(this.props.status === 'temporaryStorage') {\n      return\n    }\n    this.setState({ showSearch: !this.state.showSearch })\n  }\n  clearKeywords = () => {\n    if (this.state.keywords) {\n      this.setState({ keywords: '', showSearch: false })\n    }\n  }\n  onChange = () => {\n    if (typeof this.props.onChange === 'function') {\n      this.props.onChange({\n        // mode: this.state.mode,\n        keyword: this.state.keywords,\n        phase: this.state.status\n      })\n      // setTimeout(this.clearKeywords, 500)\n    }\n  }\n  onModeChange = () => {\n    this.setState({ status: this.state.mode }, this.onChange)\n    this.clearKeywords()\n  }\n  onStatusChange = key => {\n    const status = this.state.status[0] === key ? [] : [key]\n    this.setState({ status }, this.onChange)"
  },
  {
    "name": "ValidateHint",
    "label": "ValidateHint",
    "dir": "src/containers/adverseEvents/components/common/ValidateHint.js",
    "file": "src/containers/adverseEvents/components/common/ValidateHint.js",
    "lang": "js",
    "lines": 11,
    "code": "import React from 'react'\nimport '../../index.scss'\n\nexport default function ValidateHint(subProps) {\n  return <React.Fragment>\n    {/*<Icon className=\"hint-color\" type=\"exclamation-circle\" />*/}\n    <span className=\"hint-color\">{subProps.title}</span>\n  </React.Fragment>\n}\n\n"
  },
  {
    "name": "ItemDetail",
    "label": "详情页",
    "dir": "src/containers/gamePlan/components/ItemDetail.js",
    "file": "src/containers/gamePlan/components/ItemDetail.js",
    "lang": "js",
    "lines": 156,
    "code": "import React, { useState, useEffect, useRef } from 'react'\nimport { Icon } from 'antd-mobile'\nimport editImg from './images/edit.png'\nimport './itemDetail.less'\n\nconst ItemDetail = React.memo(props => {\n  const { main, data, editItem } = props\n  const { isShow, setIsShow, TitleObj, DomSize, tempShow, tempHide } = useItemDetail(data, main)\n\n  return data ? (\n    <div\n      className={`item-detail ${main ? 'main-dom' : ''}`}\n      onClick={() => {\n        setIsShow(!isShow)\n      }}\n    >\n      {!main && (\n        <h3 className=\"item-detail-header\">\n          <span\n            style={{\n              color: (TitleObj[data['opportunityType']] && TitleObj[data['opportunityType']]['color']) || 'red'\n            }}\n          >\n            {TitleObj[data['opportunityType']] && (\n              <i style={{ background: TitleObj[data['opportunityType']]['color'] }}>\n                {TitleObj[data['opportunityType']]['text']}\n              </i>\n            )}\n            {(TitleObj[data['opportunityType']] && TitleObj[data['opportunityType']]['full']) ||\n              data['opportunityType']}\n          </span>\n          <img\n            src={editImg}\n            onClick={e => {\n              e.stopPropagation()\n              editItem(props.data)\n            }}\n          />\n        </h3>\n      )}\n      <div className=\"item-detail-cont\">\n        {isShow\n          ? tempShow.concat(tempHide.filter(i => data[i.key])).map((it, index) => {\n            return <Item label={it['label']} data={data[it['key']]} key={index} />\n          })\n          : tempShow.map((it, index) => {\n            return <Item label={it['label']} data={data[it['key']]} key={index} />\n          })}\n      </div>\n      {DomSize.current > 0 ? (\n        <div className=\"item-detail-footer\">\n          <Icon type={`${isShow ? 'up' : 'down'}`} size=\"sm\" />\n        </div>\n      ) : (\n        ''\n      )}\n    </div>\n  ) : (\n    ''\n  )"
  },
  {
    "name": "MonthSelect",
    "label": "MonthSelect",
    "dir": "src/containers/report/quarterlyReport/components/MonthSelect.js",
    "file": "src/containers/report/quarterlyReport/components/MonthSelect.js",
    "lang": "js",
    "lines": 77,
    "code": "import React, { Fragment, useState, useEffect } from 'react'\nimport { Select } from 'antd'\nimport { DeviceList } from './deviceList'\nimport { LinkButton } from '@/containers/report/quarterlyReport/components/components'\nimport moment from 'moment'\n\nconst MonthSelect = props => {\n  const { type, list, button, data } = props\n  const [selectedList, setSelectedList] = useState([])\n  const [dateOption, setDateOption] = useState([])\n  const [date, setDate] = useState('')\n\n  useEffect(() => {\n    if (list && Object.keys(list).length >= 1 ) {\n      const option = Object.keys(list).sort((a, b) => moment(a) - moment(b))\n      if (dateOption.length <= 0) {\n        setDateOption(option)\n      }\n      if (!date) {\n        setDate(option[0])\n      }\n      if (selectedList.length <= 0) {\n        setSelectedList(list[option[0]])\n      }\n    }\n  }, [list])\n\n  const onchange = e => {\n    setDate(e)\n    setSelectedList(list[e])\n  }\n\n  const getAsset = (value) => {\n    const uid = Object.keys(value)[0]\n    const asset = data.filter(v => v.assetuid == uid)\n    return asset\n  }\n\n  const getButton = (asset, num, date) => {\n    return button(asset, num, date)\n  }\n\n  return (\n    <div>\n      <div className=\"month-select\">\n        <div className=\"month-select-left\">\n          <div className=\"month-select-label\">{dateOption.length >= 1 ? '月份:' : ''}</div>\n          <div className=\"month-select-value\">\n            {dateOption.length >= 1 && (\n              <Select getPopupContainer={triggerNode => triggerNode.parentNode} defaultValue={date} onChange={onchange} style={{ width: 150 }}>\n                {dateOption.map(v => {\n                  return (\n                    <Select.Option key={v} value={v}>\n                      {v}\n                    </Select.Option>\n                  )\n                })}\n              </Select>\n            )}\n          </div>"
  },
  {
    "name": "QWEN.md",
    "label": "QWEN（文档）",
    "dir": "QWEN.md",
    "file": "QWEN.md",
    "lang": "text",
    "lines": 337,
    "code": "# Healthcare APM Mobile (sample-mobile)\n\n## Project Overview\n\nThis is a **WeChat/enterprise mobile web application** for healthcare asset management, built with **React** and **DvaJS** (a lightweight framework based on Redux, Redux-Saga, and React Router). The application runs within WeChat, DingTalk (钉钉), and Feishu (飞书) environments, providing asset management, work order handling, device monitoring, and other healthcare facility management features.\n\n### Key Characteristics\n\n- **Platform**: Mobile-first PWA targeting WeChat, DingTalk, and Feishu browser environments\n- **Architecture**: DvaJS (Redux-based) with React Router v3\n- **Dual Backend Support**: Supports two independent backend environments:\n  - **IB (Integrated Business)**: `sample-ib-*` domains\n  - **ACCT (Account)**: `sample-acct-*` domains\n- **Multi-environment**: Development, staging (stg/stg_ib), pre-production (pre/pre_ib), and production (prod/prod_ib)\n\n---\n\n## Tech Stack\n\n### Core Frameworks\n| Category | Technology | Version |\n|----------|------------|---------|\n| UI Framework | React | ^16.8.6 |\n| State Management | DvaJS (Redux-based) | ^2.6.0-beta.20 |\n| Routing | React Router | ^3.2.6 |\n| Build Tool | Webpack | ^4.41.4 |\n\n### UI Libraries\n- **Ant Design** (^3.22.0) - Desktop components\n- **Ant Design Mobile** (^2.3.1) - Mobile components\n- **WeUI** (^1.1.3) - WeChat-native UI components\n- **React WeUI** (^1.2.2)\n\n### Key Dependencies\n- **i18n**: `i18next`, `react-i18next` - Internationalization\n- **HTTP**: `superagent` - API requests\n- **Charts**: `echarts`, `echarts-for-react`\n- **Utils**: `lodash`, `moment`, `classnames`, `jwt-decode`\n- **Native SDKs**: `weixin-js-sdk`, `dingtalk-jsapi`\n\n### Development Tools\n- **Transpilers**: Babel (^7.x), TypeScript (^3.7.4)\n- **Linting**: ESLint (^6.8.0), TSLint\n- **Formatting**: Prettier\n- **CSS Preprocessors**: LESS, SASS\n\n---\n\n## Project Structure\n\n```\napm-mobile/\n├── src/\n│   ├── index.js              # App entry point, Dva initialization\n│   ├── constants/            # Constants, routes, URLs, utilities\n│   │   ├── routes.js         # Route definitions with auth guards\n│   │   ├── urls.js           # API endpoint definitions\n│   │   ├── util.js           # Utility functions (env detection, etc.)\n│   │   └── preload.js        # Preload data configurations\n│   ├── containers/           # Page-level components (Smart Components)"
  },
  {
    "name": "optimization-guide.md",
    "label": "optimization-guide（文档）",
    "dir": "optimization-guide.md",
    "file": "optimization-guide.md",
    "lang": "text",
    "lines": 463,
    "code": "# sample-mobile 构建与性能优化指南\n\n> 基于 2026-06-29 项目工程 Review 整理，按优先级排列。\n\n---\n\n## P0 — 高优先级（首屏体积影响最大）\n\n### 1. echarts 从 vendor 移除 + 按需导入\n\n**现状**：`echarts`（~1MB，gzip ~300KB）被硬编码在 `vendor` entry 中，全量打入初始 bundle。实际只有 4 个文件使用，且都是报表/监控类页面。\n\n**涉及文件**：\n- `webpack.config.js` — vendor entry\n- `src/containers/report/quarterlyReport/components/echartsItem.js`\n- `src/containers/report/health/rose_pie.js`\n- `src/containers/device/DeviceUS.js`\n- `src/containers/device/DeviceMonitor.js`\n\n**步骤**：\n\n1. 从 vendor entry 中移除 `echarts`：\n```js\n// webpack.config.js\nentry: {\n  app: './src/index',\n  vendor: [\n    'react', 'react-dom', 'react-router', 'react-redux', 'redux',\n    'react-weui', 'core-js'\n    // 移除: 'lodash', 'moment', 'echarts'\n  ]\n}\n```\n\n2. 将 4 个文件的全量导入改为按需导入：\n```js\n// 替换\nimport echarts from 'echarts'\n\n// 为（根据实际使用的图表类型调整）\nimport * as echarts from 'echarts/core'\nimport { BarChart, LineChart, PieChart } from 'echarts/charts'\nimport { GridComponent, TooltipComponent, LegendComponent, TitleComponent } from 'echarts/components'\nimport { CanvasRenderer } from 'echarts/renderers'\n\necharts.use([BarChart, LineChart, PieChart, GridComponent, TooltipComponent, LegendComponent, TitleComponent, CanvasRenderer])\n```\n\n3. 或者改为动态 import（推荐，延迟到页面真正需要时再加载）：\n```js\n// echartsItem.js\nlet echarts = null\n\nasync function initChart(dom, option) {\n  if (!echarts) {\n    echarts = await import('echarts')\n  }\n  const chart = echarts.init(dom)\n  chart.setOption(option)\n  return chart"
  },
  {
    "name": "polyfill-globalthis.js",
    "label": "polyfill globalthis",
    "dir": "polyfill-globalthis.js",
    "file": "polyfill-globalthis.js",
    "lang": "js",
    "lines": 4,
    "code": "if (typeof globalThis === 'undefined') {\n  global.globalThis = global\n}\n"
  }
]

export default PROJECT_SOURCES

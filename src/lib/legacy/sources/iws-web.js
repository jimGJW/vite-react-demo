/**
 * lib/legacy/sources/ · iws-web 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 iws-web，正文已在扫描阶段完成脱敏。
 * 共 214 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "AdvancedSearch",
    "label": "检索",
    "dir": "src/pages/AdvancedSearch",
    "file": "src/pages/AdvancedSearch/MenuItems.js",
    "lang": "js",
    "lines": 541,
    "code": "/* eslint-disable prefer-destructuring */\n/* eslint-disable jsx-a11y/alt-text */\nimport React, { Component } from 'react';\nimport { connect } from 'dva';\nimport { Menu, Icon, Tooltip, Tag } from 'antd';\nimport { UnorderedListOutlined } from '@ant-design/icons';\nimport { find } from 'lodash';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport { usingRichTableWorkStation } from '@/utils/workStation';\nimport { examStatus } from '@/entities/Exam';\nimport emitter from '@/utils/emitter';\nimport {\n  RegisterTableType,\n  FollowUpTableType,\n  ReleaseTableType,\n  PrintControlTableType,\n  PPMTableType,\n} from '@/components/RichTableHooks';\nimport { MY_WORKLIST } from '@/utils/constants';\nimport styles from './MenuItems.less';\n\n@connect(\n  ({\n    advancedSearch: { expressSearchList, expressSearchMap },\n    routing,\n    configSearch,\n    richTable,\n    workStationSetting,\n    workStation,\n    ppm,\n  }) => {\n    let collapse = false;\n\n    const { current } = workStation;\n    if (current && current.settingName) {\n      const { settingName } = current;\n      collapse = workStationSetting[settingName].collapse;\n    }\n\n    return {\n      expressSearchMap,\n      expressSearchMapChange: JSON.stringify(expressSearchMap),\n      expressSearchList,\n      location: routing.location,\n      hisConfiguration: configSearch.hisConfiguration,\n      menuType: richTable.menuType,\n      collapse,\n      IsIntegPPMMyWorklist: ppm.IsIntegPPMMyWorklist,\n    };\n  },\n)\nexport default class MenuItems extends Component {\n  updateExamStatus = async statusValue => {\n    const { dispatch } = this.props;\n    await dispatch({\n      type: 'configSearch/updateSearchField',\n      payload: {\n        tableName: RegisterTableType.query,\n        itemName: '检查状态',\n        itemValue: {"
  },
  {
    "name": "Anonymous",
    "label": "Anonymous",
    "dir": "src/pages/Anonymous",
    "file": "src/pages/Anonymous/index.tsx",
    "lang": "tsx",
    "lines": 64,
    "code": "import React, { useEffect, useState } from 'react';\nimport withRouter from 'umi/withRouter';\nimport { connect } from 'dva';\nimport { getAuthInfo } from '@/services/common';\nimport { authorize } from '@/utils/auth';\n\nfunction jumpPage(url: string, setMsg: React.Dispatch<React.SetStateAction<string>>) {\n  if (!url) {\n    setMsg(`无效的Url:${url}!`);\n    return;\n  }\n  try {\n    const { protocol, hostname, port, pathname } = window.location;\n    const path = `${protocol}//${hostname}${port ? `:${port}` : ''}${pathname}#${url}`;\n    window.location.replace(path);\n  } catch (e) {\n    setMsg(`无效的Url:${url}！`);\n  }\n}\n\nasync function fetchAuthInfo(setMsg: React.Dispatch<React.SetStateAction<string>>) {\n  const result = await getAuthInfo();\n  if (result?.data?.status !== 200) {\n    setMsg(result?.data?.msg ?? '获取用户信息失败！');\n    return;\n  }\n\n  const { headers } = result.response;\n  const heardersArr = [...headers.entries()];\n\n  const pwdHeader = heardersArr.find(([h]) => h === 'pwd');\n  const pwdValue = Array.isArray(pwdHeader) ? pwdHeader[1] : undefined;\n  const pwd = window.atob(pwdValue ?? '');\n\n  authorize(heardersArr, pwd);\n  setMsg('跳转中...');\n}\n\nfunction useAuthInfo(url: string, dispatch: any) {\n  const [msg, setMsg] = useState('加载中...');\n  useEffect(() => {\n    fetchAuthInfo(setMsg).then(() => {\n      dispatch({\n        type: 'login/init',\n      });\n      jumpPage(url, setMsg);\n    });\n  }, [url, dispatch]);\n  return msg;\n}\n\nfunction Anonymous({\n  location: {\n    query: { url: rawUrl },\n  },\n  dispatch,\n}: any) {\n  const url = decodeURIComponent(rawUrl || '');\n  const msg = useAuthInfo(url, dispatch);\n  return <div>{msg}</div>;"
  },
  {
    "name": "Authorized",
    "label": "Authorized",
    "dir": "src/pages/Authorized",
    "file": "src/pages/Authorized/index.js",
    "lang": "js",
    "lines": 62,
    "code": "import React, { useEffect, useState } from 'react';\nimport { connect } from 'dva';\nimport { Redirect } from 'dva/router';\nimport emitter from '@/utils/emitter';\nimport { checkFeature } from '@/utils/utils';\nimport { Feature, includeFeature } from '@/entities/Feature';\nimport LicenseManagementMod from '@/components/LicenseManagementMod';\n\nfunction AuthComponent({ licenseManagementVisible, children, location, dispatch }) {\n  const [valid, setValid] = useState(false);\n\n  const { pathname } = location;\n\n  useEffect(() => {\n    dispatch({\n      type: 'workStation/checkPath',\n      payload: { path: pathname },\n    }).then(checkResult => {\n      setValid(checkResult);\n    });\n  }, [pathname, dispatch]);\n\n  useEffect(() => {\n    function showLicenseManagementMod() {\n      dispatch({\n        type: 'login/getLicenseInfo',\n        payload: {},\n      });\n    }\n    emitter.on('licenseManagement', showLicenseManagementMod);\n    return () => {\n      emitter.off('licenseManagement', showLicenseManagementMod);\n    };\n  }, [dispatch]);\n\n  const auth = sessionStorage.getItem('authorization');\n\n  if (!(pathname || '').includes('webvideo') && (auth === null || auth.length === 0)) {\n    return <Redirect to={{ pathname: '/login' }} />;\n  }\n\n  if (/editreport/.test(pathname)) {\n    if (\n      !includeFeature(Feature.CloudRadiationReportReportRead) &&\n      !checkFeature('Report', 'Read')\n    ) {\n      return <Redirect to={{ pathname: '/exception/404' }} />;\n    }\n  }\n\n  return (\n    <>\n      {valid ? children : null}\n      {licenseManagementVisible && <LicenseManagementMod />}\n    </>\n  );\n}\n\nexport default connect(({ login }) => ({\n  licenseManagementVisible: login.licenseManagementVisible,"
  },
  {
    "name": "ConfigSearchBar",
    "label": "配置中心",
    "dir": "src/pages/ConfigSearchBar",
    "file": "src/pages/ConfigSearchBar/index.js",
    "lang": "js",
    "lines": 374,
    "code": "/* eslint-disable react-hooks/exhaustive-deps */\n/* eslint-disable react-hooks/rules-of-hooks */\n/* eslint-disable react/no-unused-state */\nimport React, { useMemo, useEffect, useState } from 'react';\nimport { connect } from 'dva';\nimport { find } from 'lodash';\nimport ConfigSearch from '@/components/ConfigSearch';\nimport { WorkStation, ActionType } from '@/pages/His/constants';\nimport { getDefaultExpressSearchKey } from '@/utils/advancedSearch';\n\nconst mapStateToProps = (\n  { configSearch, advancedSearch, richTable, global, routing, his, scannerModal },\n  ownProps,\n) => {\n  const tableProps = richTable.pool[ownProps.tableName];\n  return {\n    menuNameOut: advancedSearch.menuNameOut,\n    expressSearchList: advancedSearch.expressSearchList,\n    expressSearchMap: advancedSearch.expressSearchMap,\n    searchFields: configSearch.searchFields,\n    hisConfiguration: configSearch.hisConfiguration,\n    risConfiguration: configSearch.risConfiguration,\n    menuType: richTable.menuType,\n    modalityTypes: global.modalityTypes,\n    medicareCardNumber: global.medicareCardNumber,\n    pathname: routing.location && routing.location.pathname,\n    hisExtends: his.hisExtends,\n    moreBtnVisible: scannerModal.moreBtnVisible,\n    selectedRecords: tableProps && tableProps.selectedRecords,\n  };\n};\n\nconst mapDispatchToProps = dispatch => ({\n  onSearch: async (tableName, fieldName) => {\n    const dateRangeMsg = await dispatch({\n      type: 'configSearch/isDateRangeAllowed',\n      payload: {\n        tableName,\n      },\n    });\n    if (!dateRangeMsg) {\n      await dispatch({\n        type: 'configSearch/updateInputField',\n        payload: {\n          tableName,\n          fieldName,\n        },\n      });\n      await dispatch({\n        type: 'configSearch/onSearch',\n        payload: {\n          tableName,\n        },\n      });\n    }\n  },\n  onReset: (tableName, menuType) => {\n    if (menuType !== 'his') {\n      dispatch({\n        type: 'advancedSearch/updateMenuNameOutside',"
  },
  {
    "name": "EditFollowUp",
    "label": "EditFollowUp",
    "dir": "src/pages/EditFollowUp",
    "file": "src/pages/EditFollowUp/FollowUpPane/index.js",
    "lang": "js",
    "lines": 153,
    "code": "/* eslint-disable react-hooks/exhaustive-deps */\nimport React, { useEffect } from 'react';\nimport { connect } from 'dva';\nimport { Input, Form, Radio } from 'antd';\nimport uuid from 'uuid/v4';\nimport { formatMessage } from 'umi-plugin-react/locale';\n\nimport styles from './index.less';\n\nconst { TextArea } = Input;\n\nconst mapStateToProps = ({ editFollowUp, loading }) => ({\n  ...editFollowUp,\n  paneFrameLoading: loading.effects['editFollowUp/getFollowUpEditPanel'],\n});\n\nconst mapDispatchToProps = dispatch => ({\n  getFollowUpEditPanel: () => {\n    dispatch({\n      type: 'editFollowUp/getFollowUpEditPanel',\n    });\n  },\n  updateFields: selectedRecords => {\n    dispatch({\n      type: 'richTable/updateSelectedRecords',\n      payload: {\n        selectedRecords,\n      },\n    });\n    dispatch({\n      type: 'richTable/updateDoubleClickRecord',\n      payload: {\n        record: {},\n      },\n    });\n  },\n  onChange: folloUpInfo => {\n    dispatch({\n      type: 'editFollowUp/changeState',\n      payload: {\n        folloUpInfo,\n      },\n    });\n  },\n  fetchFollowUpReport: () => {\n    dispatch({\n      type: 'editFollowUp/fetchFollowUpReport',\n    });\n  },\n});\n\nconst onValuesChange = (props, changedFields) => {\n  const { folloUpInfo } = props;\n  const changedValues = { ...folloUpInfo, ...changedFields };\n  props.onChange(changedValues);\n};\n\nconst mapPropsToFields = props => {\n  const { folloUpInfo = {}, followUpFields = [] } = props;\n"
  },
  {
    "name": "EditReport",
    "label": "报表分析",
    "dir": "src/pages/EditReport",
    "file": "src/pages/EditReport/ExamPane/HistoryTable/index.js",
    "lang": "js",
    "lines": 565,
    "code": "import React, { PureComponent } from 'react';\nimport { Button, Icon, Modal } from 'antd';\nimport { connect } from 'dva';\nimport Viewer from 'react-viewer';\nimport emitter from '@/utils/emitter';\nimport { TableType, ConnectedRichTable } from '@/components/RichTable';\nimport { getPatient, getDiagnoseAndResult, getFiles, usFilePath } from '@/services/report';\nimport { Tag } from '@/entities/Tag';\nimport { addReportListenerPlugin, getReportRightMenuModel } from '@/entities/ExtendPlugin';\nimport { ReportExtendButtons } from '@/components/ExtendPlugin';\nimport { FileType } from '@/services/localAgent';\nimport { isUs, isEs, getIwsType } from '@/utils/storage';\nimport { TAG_ORIGIN_PREFIX } from '@/utils/constants';\nimport { stringEquals, mergeData } from '@/utils/utils';\nimport { ExamStatus } from '@/entities/ExamStatus';\nimport { ExpandContext } from '@/pages/EditReport/EditReport';\nimport classNames from 'classnames';\nimport { formatMessage } from 'umi/locale';\nimport { Feature, includeFeature } from '@/entities/Feature';\nimport ImgSelector from '../ImgSelector';\nimport styles from './style.less';\nimport { updateExamIdEventName } from '../../ReportApplyFormContainer';\nimport SearchBar from './SearchBar';\nimport DiagnoseResult from '../DiagnoseResult';\nimport MeasureMod from './MeasureMod';\n\nconst isUsOrEs = () => isUs() || isEs();\n\nfunction showEmptyMsg() {\n  Modal.warn({\n    title: formatMessage({ id: 'INFO' }),\n    content: formatMessage({ id: 'report.no-img-tip' }),\n  });\n}\n\nconst originSuidTag = `${TAG_ORIGIN_PREFIX}${Tag.studyUid}`;\n\nexport const extraColumns = [\n  Tag.patientIntraID,\n  Tag.examStatus,\n  Tag.orderId,\n  Tag.accNo,\n  Tag.lockedBy,\n  Tag.reportId,\n  Tag.patientNumber,\n  Tag.examId,\n  Tag.reportDiagnose,\n  Tag.reportResult,\n  Tag.reportOwner,\n  Tag.studyUid,\n];\n\nconst defaultQueryType = 'default';\nconst customQueryType = 'custom';\n\n@connect(({ reportActionsEnable, editReport, measureValList, picFileList }) => ({\n  editEnable: reportActionsEnable.enableStatus.editEnable,\n  examId: editReport.examId,\n  mesaureMap: measureValList.measureMap,\n  picFileList: picFileList.picFileList,"
  },
  {
    "name": "Exception",
    "label": "Exception",
    "dir": "src/pages/Exception",
    "file": "src/pages/Exception/403.js",
    "lang": "js",
    "lines": 8,
    "code": "import React from 'react';\nimport { formatMessage } from 'umi/locale';\nimport Exception from '@/components/Exception';\n\nconst Exception403 = () => <Exception type=\"403\" desc={formatMessage({ id: '403' })} />;\n\nexport default Exception403;\n"
  },
  {
    "name": "ExpandedDivider",
    "label": "ExpandedDivider",
    "dir": "src/pages/ExpandedDivider",
    "file": "src/pages/ExpandedDivider/index.js",
    "lang": "js",
    "lines": 119,
    "code": "/* eslint-disable no-param-reassign */\n/* eslint-disable react-hooks/exhaustive-deps */\nimport React from 'react';\nimport { connect } from 'dva';\nimport { Icon } from 'antd';\nimport styles from './index.less';\n\nconst mapStateToProps = (\n  { workStationSetting, workStation },\n  { expandFieldName = 'expandedSide' },\n) => {\n  let expandedSide = { topSide: false, bottomSide: false };\n\n  const { current } = workStation;\n\n  if (current && current.settingName && workStationSetting[current.settingName][expandFieldName]) {\n    const { settingName } = current;\n    expandedSide = workStationSetting[settingName][expandFieldName];\n  }\n  return {\n    expandedSide,\n  };\n};\n\nconst mapDispatchToProps = (dispatch, props) => ({\n  toggleExpandedSide: (sideName, expandedSide) => {\n    const { expandFieldName = 'expandedSide' } = props;\n    expandedSide = {\n      ...expandedSide,\n      [sideName]: !expandedSide[sideName],\n    };\n\n    dispatch({\n      type: 'workStationSetting/saveCurrentWSSetting',\n      payload: { [expandFieldName]: expandedSide },\n    });\n  },\n});\n\nfunction ExpandedDivider(props) {\n  const { expandedSide, threeStage = false, topSideStyles = {}, bottomSideStyles = {} } = props;\n  // knowbaseType when top bottom part both expaned false, hide down arrow\n  const { topSide: topSideExpanded, bottomSide: bottomSideExpanded } = expandedSide;\n\n  // eslint-disable-next-line no-nested-ternary\n  const topSideDisplay = threeStage ? 'flex' : bottomSideExpanded ? 'none' : 'flex';\n  const bottomSideDisplay = topSideExpanded ? 'none' : 'flex';\n\n  const toggleExpanded = btnSideName => () => {\n    let sideName = '';\n    if (btnSideName === 'left') {\n      if (!topSideExpanded) {\n        sideName = 'bottomSide';\n      } else if (!bottomSideExpanded) {\n        sideName = 'topSide';\n      }\n    } else if (btnSideName === 'right') {\n      if (!bottomSideExpanded) {\n        sideName = 'topSide';\n      } else if (!topSideExpanded) {"
  },
  {
    "name": "ExtendMenu",
    "label": "菜单导航",
    "dir": "src/pages/ExtendMenu",
    "file": "src/pages/ExtendMenu/constants.ts",
    "lang": "ts",
    "lines": 15,
    "code": "export const enum ExtendType {\n  extendListener = 'ExtendListener',\n  extendButton = 'ExtendButton',\n  extendRightMenu = 'ExtendRightMenu',\n}\n\nexport const enum ActionType {\n  showDialog = 'ShowDialog',\n  showIFrame = 'ShowIFrame',\n  newBrowserWindow = 'NewBrowserWindow',\n  readCard = 'ReadCard',\n  callApp = 'CallApp',\n  runApp = 'RunApp',\n}\n"
  },
  {
    "name": "FollowUp",
    "label": "FollowUp",
    "dir": "src/pages/FollowUp",
    "file": "src/pages/FollowUp/ToolBar/index.js",
    "lang": "js",
    "lines": 69,
    "code": "import React from 'react';\nimport { Button } from 'antd';\nimport { connect } from 'dva';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport { FollowUpTableType } from '@/components/RichTableHooks';\nimport { Tag } from '@/entities/Tag';\nimport { Status } from '@/entities/Followup';\nimport ExportFollowUp from './ExportFollowUp';\n\nimport styles from './index.less';\n\nconst mapStateToProps = ({ richTable: { pool }, loading }) => ({\n  selectedRecords: pool[FollowUpTableType.query] && pool[FollowUpTableType.query].selectedRecords,\n  openFollowUpLoading: loading.effects['editFollowUp/getFollowUpReportsById'],\n  cancelFollowupLoading: loading.effects['editFollowUp/cancelFollowup'],\n});\n\nconst mapDispatchToProps = dispatch => ({\n  openFollowUpReport: () => {\n    dispatch({\n      type: 'editFollowUp/getFollowUpReportsById',\n    });\n  },\n  cancelFollowUp: examId => {\n    dispatch({\n      type: 'editFollowUp/cancelFollowup',\n      payload: {\n        examId,\n      },\n    });\n  },\n});\n\nfunction toolBar(props) {\n  const { selectedRecords = [] } = props;\n  const selectedRecordsLen = selectedRecords.length;\n  // 1 == '1'\n  const followUpNeeded =\n    // eslint-disable-next-line eqeqeq\n    selectedRecordsLen === 1 && selectedRecords[0][Tag.originFollowUpStatus] == Status.needFollowup;\n\n  const examId = selectedRecords && selectedRecords[0] && selectedRecords[0][Tag.examId];\n  return (\n    <div className={styles.followUpToolbar}>\n      <Button\n        disabled={selectedRecordsLen < 1}\n        loading={props.openFollowUpLoading}\n        type=\"dashed\"\n        className={styles.operationButton}\n        onClick={props.openFollowUpReport}\n      >\n        {formatMessage({ id: 'followUp.openFollowUp' })}\n      </Button>\n      <Button\n        disabled={!followUpNeeded}\n        loading={props.openFollowUpLoading}\n        type=\"dashed\"\n        className={styles.operationButton}\n        onClick={() => props.cancelFollowUp(examId)}\n      >"
  },
  {
    "name": "His",
    "label": "His",
    "dir": "src/pages/His",
    "file": "src/pages/His/constants.ts",
    "lang": "ts",
    "lines": 21,
    "code": "export const enum WorkStation {\n  register = 'Register',\n  nurse = 'Nurse',\n  followUp = 'FollowUp',\n  release = 'Release',\n}\n\nexport const enum ExtendType {\n  extendListener = 'ExtendListener',\n  extendButton = 'ExtendButton',\n  extendRightMenu = 'ExtendRightMenu',\n}\n\nexport const enum ActionType {\n  showDialog = 'ShowDialog',\n  showIFrame = 'ShowIFrame',\n  newBrowserWindow = 'NewBrowserWindow',\n  readCard = 'ReadCard',\n  runApp = 'RunApp',\n}\n"
  },
  {
    "name": "Login",
    "label": "登录",
    "dir": "src/pages/Login",
    "file": "src/pages/Login/index.js",
    "lang": "js",
    "lines": 262,
    "code": "import React, { Component } from 'react';\nimport { formatMessage } from 'umi/locale';\nimport { connect } from 'dva';\nimport emitter from '@/utils/emitter';\nimport aesHelper from '@/utils/aesHelper';\nimport { Form, Input, Button, Icon, Alert, Modal } from 'antd';\nimport ForceLoginModal from '@/pages/Login/ForceLoginMod/index';\nimport { Logo } from '@/icons';\nimport { getHostInfo, upgradeAgent } from '@/services/localAgent';\nimport ChangePasswordMod from '@/components/ChangePasswordMod';\nimport ResultShowFrame from '@/pages/ExtendMenu/ResultShowFrame';\nimport ResultChooseModal from '@/pages/ExtendMenu/ResultChooseModal';\n\nimport styles from './Login.less';\n\nconst FormItem = Form.Item;\n\nconst currentYear = new Date().getFullYear();\n\n@connect(({ login, sysTitle: { hospitalName } }) => ({\n  login,\n  hospitalName,\n}))\n@Form.create()\nexport default class Login extends Component {\n  state = {\n    type: 'account',\n  };\n\n  componentDidMount() {\n    upgradeAgent();\n    emitter.on('licenseManagement', this.showLicenseManagementMod);\n    emitter.on('userLogin', this.login);\n  }\n\n  componentWillUnmount() {\n    clearInterval(this.interval);\n    emitter.off('licenseManagement', this.showLicenseManagementMod);\n    emitter.off('userLogin', this.login);\n  }\n\n  showLicenseManagementMod = () => {\n    const { dispatch } = this.props;\n    dispatch({\n      type: 'login/getLicenseInfo',\n      payload: {},\n    });\n  };\n\n  onSwitch = key => {\n    this.setState({\n      type: key,\n    });\n  };\n\n  onGetCaptcha = () => {\n    let count = 59;\n    // this.setState({ count });\n    this.interval = setInterval(() => {\n      count -= 1;"
  },
  {
    "name": "MyFavorReports",
    "label": "报表分析",
    "dir": "src/pages/MyFavorReports",
    "file": "src/pages/MyFavorReports/FolderList/index.tsx",
    "lang": "tsx",
    "lines": 106,
    "code": "import React from 'react';\nimport { Empty, Icon, Spin } from 'antd';\nimport { connect } from 'dva';\nimport { ConectedProps } from '@/types';\nimport { IFavorFolder } from '@/models/favorReport';\nimport { IFavorReportsState } from '@/models/favorReport';\nimport Tree, { TreeNodeNormal } from 'antd/lib/tree/Tree';\nimport {\n  ReportSearchBarResetEvent,\n  useEvent,\n  ReportSearchEvent,\n  QueryType,\n} from '@/pages/Reports/utils';\n\nimport ToolBar from './Toolbar';\nimport styles from '../style.less';\n\nexport interface IProps {\n  currentFolder: IFavorFolder;\n  folders: IFavorFolder[];\n  loading1: boolean;\n  loading2: boolean;\n}\n\nfunction FolderList({\n  dispatch,\n  currentFolder,\n  folders,\n  loading1,\n  loading2,\n}: ConectedProps<IProps>) {\n  function onSelect(selectedKeys: string[]) {\n    if (!selectedKeys || !selectedKeys.length) {\n      return;\n    }\n\n    ReportSearchBarResetEvent.emit(undefined);\n\n    dispatch({\n      type: 'favorReport/setCurrentFavorFolderById',\n      payload: selectedKeys[0],\n    });\n  }\n\n  function makeFolderTree(folders: IFavorFolder[]): TreeNodeNormal[] {\n    let result: TreeNodeNormal[] = [];\n    folders.forEach(folder => {\n      let f: TreeNodeNormal = {\n        key: folder.id!,\n        title: folder.name,\n        isLeaf: true,\n      };\n      // if (folder.subfolders && folder.subfolders.length) {\n      //   f.children = makeFolderTree(folder.subfolders);\n      // }\n      result.push(f);\n    });\n\n    return result;\n  }"
  },
  {
    "name": "Nurse",
    "label": "Nurse",
    "dir": "src/pages/Nurse",
    "file": "src/pages/Nurse/Components/medicalRecord/index.js",
    "lang": "js",
    "lines": 304,
    "code": "import React, { useEffect } from 'react';\nimport { connect } from 'dva';\nimport { Row, Col, Form, Input, Collapse } from 'antd';\nimport { Tag } from '@/entities/Tag';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport ToolBar from '@/components/ToolBar';\n\nimport styles from './index.less';\n\nconst { TextArea } = Input;\nconst { Panel } = Collapse;\n\nconst layout = {\n  labelCol: { span: 4 },\n  wrapperCol: { span: 20 },\n};\nconst layoutTextArea = {\n  labelCol: { span: 0 },\n  wrapperCol: { span: 24 },\n};\n\nconst initFormData = (fieldList, fieldData, exam) => {\n  const { hospitalId } = JSON.parse(sessionStorage.getItem('user'));\n  const examID = exam ? exam[Tag.examId] : '';\n  const patientIntraID = exam ? exam[Tag.patientIntraID] : '';\n  const formData = {\n    [`${fieldData.recordID}-symptomsDesc`]: Form.createFormField({ value: fieldData.symptomsDesc }),\n    [`${fieldData.recordID}-renalFunction`]: Form.createFormField({\n      value: fieldData.renalFunction,\n    }),\n    [`${fieldData.recordID}-examID`]: Form.createFormField({ value: fieldData.examID || examID }),\n    [`${fieldData.recordID}-patientIntraID`]: Form.createFormField({\n      value: fieldData.patientIntraID || patientIntraID,\n    }),\n    [`${fieldData.recordID}-hospitalId`]: Form.createFormField({\n      value: fieldData.hospitalId || hospitalId,\n    }),\n  };\n  fieldList.forEach(item => {\n    formData[`${fieldData.recordID}-${item.key}`] = Form.createFormField({\n      value: fieldData[item.key],\n    });\n  });\n  return formData;\n};\n\nconst mapStateToProps = ({ nurse, loading }) => ({\n  userInfoList: nurse.userInfoList,\n  currentMedicalRecord: nurse.currentMedicalRecord,\n  historyMedicalRecordList: nurse.historyMedicalRecordList,\n  queryLoading: loading.effects['nurse/queryMedicalRecords'],\n});\n\nconst mapDispatchToProps = dispatch => ({\n  updateMedicalRecord: payload => {\n    const { selectedRecords, ...restProps } = payload;\n    if (selectedRecords.length === 1) {\n      const examID = selectedRecords[0][Tag.examId] || '';\n      const patientIntraID = selectedRecords[0][Tag.patientIntraID] || '';\n      dispatch({"
  },
  {
    "name": "PPM",
    "label": "PPM",
    "dir": "src/pages/PPM",
    "file": "src/pages/PPM/index.js",
    "lang": "js",
    "lines": 214,
    "code": "/* eslint-disable prefer-destructuring */\n/* eslint-disable react/no-array-index-key */\n/* eslint-disable no-param-reassign */\n/* eslint-disable no-plusplus */\nimport React, { useEffect } from 'react';\nimport { Layout } from 'antd';\nimport { connect } from 'dva';\nimport classNames from 'classnames';\n\nimport PatientHeader from '@/components/PatientHeader';\nimport MenuItems from '@/pages/AdvancedSearch/MenuItems';\nimport SelectExpressSearchListModal from '@/pages/AdvancedSearch/SelectExpressSearchListModal';\nimport ConfigSearchBar from '@/pages/ConfigSearchBar';\nimport AdvancedSearchModal from '@/pages/AdvancedSearch/AdvancedSearchModal';\nimport {\n  EXAM_ID,\n  ORDER_ID,\n  ORIGIN_REBUILD,\n  PREPARE,\n  BUILDING,\n  COMPLETE,\n  REJECTED,\n  PATIENT_INTRA_ID,\n  PAUSED,\n  ORIGIN_REPORT_PAUSE_STATUS,\n} from '@/utils/constants';\nimport { PPMTableType } from '@/components/RichTableHooks/constant';\nimport commonStyles from '@/utils/common.less';\nimport ReportApplyForm from '@/components/ReportApplyForm';\nimport TrackExam from '@/components/TrackExam';\nimport MemoModal from '@/components/Memo';\nimport ExpandedDivider from '@/pages/ExpandedDivider';\n\nimport PPMList from './List';\nimport Operation from './Operation';\nimport Rebuild from './Rebuild';\nimport styles from './index.less';\n\nconst { Sider, Content } = Layout;\n\nconst PPM = ({\n  examId,\n  orderId,\n  patientIntraId,\n  isSameOrder,\n  collapse,\n  isPrepare,\n  isBuilding,\n  isComplete,\n  isRejected,\n  isPaused,\n  isReportPaused,\n  dispatch,\n  menuType,\n  selectedRecords,\n}) => {\n  useEffect(() => {\n    dispatch({\n      type: 'trackExam/updateState',\n      payload: {"
  },
  {
    "name": "PrintControl",
    "label": "PrintControl",
    "dir": "src/pages/PrintControl",
    "file": "src/pages/PrintControl/index.js",
    "lang": "js",
    "lines": 1337,
    "code": "/* eslint-disable react/no-array-index-key */\n/* eslint-disable prefer-destructuring */\n/* eslint-disable no-param-reassign */\nimport React, { Component } from 'react';\nimport {\n  Layout,\n  Button,\n  Modal,\n  Dropdown,\n  Menu,\n  Icon,\n  Popover,\n  notification,\n  Divider,\n  Drawer,\n  Tooltip,\n} from 'antd';\nimport { connect } from 'dva';\nimport classNames from 'classnames';\nimport moment from 'moment';\nimport { formatMessage } from 'umi-plugin-react/locale';\n\nimport MenuItems from '@/pages/AdvancedSearch/MenuItems';\nimport SelectExpressSearchListModal from '@/pages/AdvancedSearch/SelectExpressSearchListModal';\nimport ConfigSearchBar from '@/pages/ConfigSearchBar';\nimport AdvancedSearchModal from '@/pages/AdvancedSearch/AdvancedSearchModal';\nimport ExpandedDivider from '@/pages/ExpandedDivider';\n\nimport {\n  EXAM_ID,\n  PJOB_ID,\n  EXAM_STATUS,\n  APPROVE_DATE,\n  APPROVE_TIME,\n  MODAL,\n} from '@/utils/constants';\nimport { PrintControlTableType } from '@/components/RichTableHooks/constant';\nimport commonStyles from '@/utils/common.less';\n\nimport { ExtendTargetsPC } from '@/entities/ExtendTargetsPC';\nimport ExtendBtnsPC from '@/components/ExtendBtnsPC';\n\nimport { getTableProps } from '@/components/RichTablePC';\nimport { FilmPrintTableType } from '@/components/RichTablePC/constant';\nimport { ExamStatus } from '@/entities/ExamStatus';\nimport { Feature } from '@/entities/Feature';\nimport { getFeatures } from '@/utils/storage';\n\nimport getClientDiffServerTime from '@/utils/getClientDiffServerTime';\nimport BarCode from '@/assets/icons/scan/BarCode.png';\nimport { Tag } from '@/entities/Tag';\nimport fetchDataErrorHandler from '@/utils/fetchDataErrorHandler';\nimport { Tracking } from '@/icons';\nimport TrackExam from '@/components/TrackExam';\nimport { createWatcherDecorator } from '@/utils/userStatus';\nimport Reprint from './reprint';\nimport PrintControlList from './List/index';\nimport ImagePreviewerModal from './imagePreviewerModal';\nimport FilmPrint from './FilmPrint';\nimport RelatedPrinter from './OperationList/RelatedPrinter';"
  },
  {
    "name": "QualityControl",
    "label": "QualityControl",
    "dir": "src/pages/QualityControl",
    "file": "src/pages/QualityControl/ConfigureQCTemplate/index.js",
    "lang": "js",
    "lines": 649,
    "code": "/* eslint no-param-reassign: [\"error\", { \"props\": false }] */\nimport React, { Component } from 'react';\nimport { Button, Modal, Icon, Form, Spin } from 'antd';\nimport { connect } from 'dva';\nimport { formatMessage } from 'umi/locale';\nimport { CopyNodeIcon } from '@/icons/';\nimport { getTreeData, collectTreeId, getTreePathList } from '@/utils/getTreeData';\n// eslint-disable-next-line import/no-named-as-default\nimport QualityControlTemplateTable from './qualityControlTemplateTable';\n// import CreateTemplateModal from './CreateModals/createTemplateModal';\nimport CreateTargetModal from './CreateModals/createTargetModal';\nimport CreateResultModal from './CreateModals/createResultModal';\nimport SetKeyModal from './CreateModals/setKeyModal';\nimport ViewTemplateModal from './CreateModals/viewTemplateModal';\nimport ModalTab from './modalTab';\nimport styles from './index.less';\n\n@Form.create()\n@connect(({ editQCTemplate, loading }) => ({\n  ...editQCTemplate,\n  saveloading: loading.effects['editQCTemplate/updateTemplateVerify'],\n}))\nexport default class EditQCTemplates extends Component {\n  constructor(props) {\n    super(props);\n    this.state = {};\n  }\n\n  componentDidMount() {\n    // const { dispatch } = this.props;\n    // dispatch({\n    //   type: 'editQCTemplate/getProStepNameByModType',\n    //   payload: {\n    //     modalityTypeName: '',\n    //   },\n    // });\n    // dispatch({\n    //   type: 'editQCTemplate/getModalityType',\n    // });\n  }\n\n  onRef = ref => {\n    this.child = ref;\n  };\n\n  qualityControlTitle = () => (\n    <div>\n      <Icon component={CopyNodeIcon} style={{ color: 'var(--common-blue-300)', marginRight: 5 }} />\n      {formatMessage({ id: 'qc.assessWorkList.toolbar.qcTemplateConfig' })}\n    </div>\n  );\n\n  // callback = key => {\n  //   if (key === 'target') {\n  //     this.setState({\n  //       modaltext: 'block',\n  //     });\n  //   } else {\n  //     this.setState({\n  //       modaltext: 'none',"
  },
  {
    "name": "Recalls",
    "label": "Recalls",
    "dir": "src/pages/Recalls",
    "file": "src/pages/Recalls/index.ts",
    "lang": "ts",
    "lines": 10,
    "code": "import { connect } from 'dva';\nimport { IRecallsState } from '@/models/recalls';\nimport Core from './Core';\n\nexport default connect(({ recalls }: { recalls: IRecallsState }) => ({\n  queryParams: recalls.queryParams,\n  selectedRecord: recalls.selected,\n  recallMemo: recalls.recallMemo,\n}))(Core);\n"
  },
  {
    "name": "Redirect",
    "label": "Redirect",
    "dir": "src/pages/Redirect",
    "file": "src/pages/Redirect/index.js",
    "lang": "js",
    "lines": 71,
    "code": "import React, { useEffect, useCallback } from 'react';\nimport router from 'umi/router';\nimport { setExamId } from '@/utils/examId';\nimport { connect } from 'dva';\nimport { getUser } from '@/utils/storage';\nimport { Spin } from 'antd';\nimport { getHostInfo } from '@/services/localAgent';\nimport { accountLogin } from '@/services/login';\nimport aesHelper from '@/utils/aesHelper';\n\nconst Redirector = ({ dispatch, location }) => {\n  const userLogin = useCallback(\n    async (loginName, password) => {\n      const { hostName = '0.0.0.0', ipAddress = 'unknow' } = await getHostInfo();\n      const logRes = await accountLogin({\n        loginName,\n        password: aesHelper.encrypt(password),\n        isForce: true,\n        localIp: ipAddress,\n        localHostName: hostName,\n      });\n      if (logRes && logRes.status === 200) {\n        await dispatch({\n          type: 'login/init',\n        });\n      }\n    },\n    [dispatch],\n  );\n\n  const redirectTo = useCallback(\n    async (url, examId) => {\n      await dispatch({\n        type: 'editReport/setExamId',\n        payload: examId,\n      });\n      await setExamId(examId);\n      await router.push(url);\n    },\n    [dispatch],\n  );\n\n  useEffect(() => {\n    async function redirectToEr() {\n      const { loginName, password, examId } = location.query;\n      if (\n        typeof loginName !== 'undefined' &&\n        typeof password !== 'undefined' &&\n        typeof examId !== 'undefined'\n      ) {\n        const userObj = getUser();\n        if (Object.keys(userObj).length === 0) {\n          userLogin(loginName, password).then(() => {\n            redirectTo('/editreport', examId);\n          });\n        } else {\n          redirectTo('/editreport', examId);\n        }\n      }\n    }"
  },
  {
    "name": "Register",
    "label": "Register",
    "dir": "src/pages/Register",
    "file": "src/pages/Register/MergePatient/PatientsTableTransfer/index.js",
    "lang": "js",
    "lines": 429,
    "code": "import React, { Component } from 'react';\nimport { Transfer, Input, Select, Row, Col, Modal, Spin } from 'antd';\nimport { connect } from 'dva';\nimport { formatMessage } from 'umi/locale';\nimport classNames from 'classnames';\nimport { debounce } from 'lodash';\n\nimport uuid from 'uuid/v4';\nimport {\n  PATIENT_INTRA_ID,\n  EXAM_STATUS,\n  PATIENT_STATUS,\n  DEBOUNCE_TIME,\n  DEBOUNCE_MAX_WAIT,\n} from '@/utils/constants';\nimport emitter from '@/utils/emitter';\nimport FixedTable from '@/components/FixedTable';\n\nimport styles from '../index.less';\n\nconst { Option } = Select;\nconst { Search } = Input;\n\n@connect(({ mergePatient, loading }) => ({\n  data: mergePatient,\n  mergePatientListLoading: loading.effects['mergePatient/getMergePatientList'],\n  mergeDestPatientListLoading: loading.effects['mergePatient/getMergeDestPatientList'],\n  mergeLoading: loading.effects['mergePatient/mergeOrders'],\n}))\nexport default class TableTransfer extends Component {\n  state = {\n    leftSelectedOption: '',\n    rightSelectedOption: '',\n    // disabled: true,\n  };\n\n  transferRef = React.createRef();\n\n  rightOperationButton = null;\n\n  componentDidMount() {\n    // emitter.on('disableMergePatientButton', this.mergePatientButtonDisableHandler);\n\n    // console.log('transferRef: ', this.transferRef);\n\n    this.rightOperationButton = document.querySelector(\n      '.patient-transfer .ant-transfer-operation .ant-btn',\n    );\n\n    // this.transferRef.current.querySelector\n\n    try {\n      this.setState({\n        leftSelectedOption: this.props.data.selectOptions[0].tag,\n        rightSelectedOption: this.props.data.selectOptions[0].tag,\n      });\n\n      this.refreshSelectedItem();\n\n      // eslint-disable-next-line no-empty"
  },
  {
    "name": "Release",
    "label": "Release",
    "dir": "src/pages/Release",
    "file": "src/pages/Release/index.js",
    "lang": "js",
    "lines": 737,
    "code": "/* eslint-disable prefer-destructuring */\n/* eslint-disable react/no-array-index-key */\n/* eslint-disable no-param-reassign */\n/* eslint-disable no-plusplus */\nimport React, { Component } from 'react';\nimport { Layout, Button, Modal, Input, Icon, InputNumber, Tooltip } from 'antd';\nimport { connect } from 'dva';\nimport moment from 'moment';\nimport classNames from 'classnames';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport { debounce } from 'lodash';\n\nimport PatientHeader from '@/components/PatientHeader';\nimport MenuItems from '@/pages/AdvancedSearch/MenuItems';\nimport SelectExpressSearchListModal from '@/pages/AdvancedSearch/SelectExpressSearchListModal';\nimport ConfigSearchBar from '@/pages/ConfigSearchBar';\nimport AdvancedSearchModal from '@/pages/AdvancedSearch/AdvancedSearchModal';\nimport { Tag } from '@/entities/Tag';\nimport getClientDiffServerTime from '@/utils/getClientDiffServerTime';\nimport TrackExamComp from '@/components/TrackExamComp';\nimport TrackExam from '@/components/TrackExam';\nimport updateReleaseExamId from '@/utils/updateReleaseExamId';\nimport {\n  EXAM_STATUS,\n  APPROVE_DATE,\n  APPROVE_TIME,\n  IS_RELEASED,\n  RELEASE_EXAM_ID,\n  RELEASE_FILM_COUNT,\n  RELEASE_CD_COUNT,\n  RELEASE_GET_MAN,\n  EXAM_ID,\n  MODAL,\n  DEBOUNCE_TIME,\n  DEBOUNCE_MAX_WAIT,\n} from '@/utils/constants';\nimport filterReportIds from '@/utils/filterReportIds';\nimport { ReleaseTableType } from '@/components/RichTableHooks/constant';\nimport fetchDataErrorHandler from '@/utils/fetchDataErrorHandler';\nimport commonStyles from '@/utils/common.less';\n// import { url } from '@/utils/utils';\n\nimport ReleaseList from './List/index';\nimport styles from './index.less';\n\nconst { Sider, Content } = Layout;\n\nconst initialState = {\n  examId: undefined,\n  filmCount: undefined,\n  cdCount: undefined,\n  getMan: undefined,\n  showReleaseModal: false,\n};\n\n@connect(\n  ({ release, setting, loading, routing, richTable, workStationSetting, workStation, printer }) => {\n    let collapse = false;\n\n    const { current } = workStation;"
  },
  {
    "name": "Reports",
    "label": "报表分析",
    "dir": "src/pages/Reports",
    "file": "src/pages/Reports/SrSearchView/SearchBar/index.tsx",
    "lang": "tsx",
    "lines": 278,
    "code": "import React, {\n  useMemo,\n  useCallback,\n  useEffect,\n  useRef,\n  forwardRef,\n  useImperativeHandle,\n} from 'react';\nimport { Form, Select, DatePicker, Button, Tooltip, Icon } from 'antd';\nimport { FormComponentProps } from 'antd/lib/form';\nimport ClassName from 'classnames/bind';\nimport { connect } from 'dva';\nimport { formatMessage } from 'umi/locale';\nimport { ConectedProps } from '@/types';\nimport { RangeAgeInput } from '@/components/AgeInput';\nimport createMemoryForm from '@/utils/createMemoryForm';\nimport { Tag } from '@/entities/Tag';\nimport DateFields from './DateFields';\nimport SrSearch from './SrSearch';\nimport { useStore, createFormState, allType, notSetType } from './store';\nimport { SrQueryParam } from '../utils';\nimport style from './style.less';\n\nconst CN = ClassName.bind(style);\n\ninterface IProps extends FormComponentProps {\n  modalityTypes: string[];\n  defaultDateInterval: number;\n  tagDictionary?: any[];\n  onSearch?: (query: SrQueryParam) => void;\n  onReset?: () => void;\n}\n\nconst { Item: FormItem } = Form;\nconst { Option } = Select;\nconst { RangePicker } = DatePicker;\n\nfunction SearchBar(\n  {\n    form,\n    modalityTypes,\n    defaultDateInterval,\n    onSearch,\n    onReset,\n    tagDictionary,\n  }: ConectedProps<IProps>,\n  ref: any,\n) {\n  const [\n    { srSearchVisible, procedureSteps, dateRangePickerVisible, srSearchValue, searchDone },\n    dispatch,\n    update,\n  ] = useStore();\n\n  useImperativeHandle(\n    ref,\n    () => ({\n      completeSearch: (valid: boolean) => {\n        dispatch({\n          type: 'completeSearch',"
  },
  {
    "name": "Scan",
    "label": "扫码",
    "dir": "src/pages/Scan",
    "file": "src/pages/Scan/ScanPane/index.js",
    "lang": "js",
    "lines": 892,
    "code": "/* eslint-disable no-underscore-dangle */\n/* eslint-disable prefer-destructuring */\n/* eslint-disable no-plusplus */\n/* eslint-disable no-param-reassign */\nimport React, { PureComponent } from 'react';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport { connect } from 'dva';\nimport { fabric } from 'fabric';\nimport { notification, Modal, Spin } from 'antd';\nimport { find, debounce } from 'lodash';\nimport emitter from '@/utils/emitter';\nimport { SCANNER_PORT, DEBOUNCE_TIME, DEBOUNCE_MAX_WAIT, WEBCAM } from '@/utils/constants';\nimport IconBtn, { RotateClockWise, RotateCounterClockWise, Refresh } from '@/icons';\nimport handleConnectWebcamFailError from '@/utils/handleConnectWebcamFailError';\nimport { b64toFile } from '@/utils/utils';\nimport styles from './index.less';\n\nconst { protocol } = window.location;\nconst scanURL = `${protocol}//127.0.0.1:${SCANNER_PORT}`;\nconst PicOriginalURL = `${scanURL}/jpeg`;\nlet fetchImgFailedCount = 0;\n\n@connect(({ scanner, setting, workStationSetting, workStation }) => {\n  let canvasWrapperWidth = 500;\n\n  const { current } = workStation;\n  if (current && current.settingName) {\n    const { settingName } = current;\n    canvasWrapperWidth = workStationSetting[settingName].canvasWrapperWidth;\n  }\n\n  return {\n    scanner,\n    prefix: setting.AutosaveFilenameTitle,\n    canvasWrapperWidth,\n    localAgentPlugins: setting.localAgentPlugins,\n  };\n})\nexport default class ScanPane extends PureComponent {\n  canvasElement;\n\n  canvasWrapperElement;\n\n  canvasObj;\n\n  imgObj;\n\n  componentDisposed = false;\n\n  renderCanvasInterval;\n\n  state = {\n    loading: true,\n  };\n\n  componentDidMount() {\n    this.initCanvas();\n    this.loadImg();\n    // this.refreshScanner();\n    window.addEventListener('resize', this.windowResizeHandler);"
  },
  {
    "name": "Schedule",
    "label": "Schedule",
    "dir": "src/pages/Schedule",
    "file": "src/pages/Schedule/WorkList/ReportSchedule/index.js",
    "lang": "js",
    "lines": 1118,
    "code": "/* eslint-disable prefer-destructuring */\n/* eslint-disable no-console */\nimport React, { Component } from 'react';\nimport { Modal, Spin, Icon, Button } from 'antd';\nimport { connect } from 'dva';\nimport _ from 'lodash';\nimport moment from 'moment';\nimport { formatMessage } from 'umi/locale';\nimport ScheduleSearchBar from '../scheduleSearchBar';\nimport ScheduleOperationBar from '../scheduleOperationBar';\nimport ScheduleTable from '../scheduleTable';\nimport RuleTable from './ruleTable';\nimport SchedulePost from '../SchedulePost';\nimport ManualSchedule from '../ManualSchedule';\nimport CopyWeek from '../CopyWeek';\nimport styles from '../schedule.less';\nimport { getScheduleFeature } from '../../constData';\n\n@connect(\n  ({\n    PersonnelMgtSchedule,\n    DictionaryMgtSchedule,\n    PostMgtSchedule,\n    Schedule,\n    loading,\n    workStationSetting,\n    workStation,\n    AdjustScheduleModel,\n  }) => {\n    let expandStatus = 0; // 排班布局的位置[顶:-1, 中:0, 底:1]\n\n    const { current } = workStation;\n    if (current && current.settingName) {\n      const { settingName } = current;\n      expandStatus = workStationSetting[settingName].expandStatus;\n    }\n\n    return {\n      adjustVisible: AdjustScheduleModel.adjustVisible,\n      postData: PostMgtSchedule.tableData,\n      rules: Schedule.rules,\n      scheduleTableData: Schedule.scheduleTableData,\n      scheduleWeekPost: Schedule.scheduleWeekPost,\n      scheduleWeekDate: Schedule.scheduleWeekDate,\n      scheduleDefaultWeekDate: Schedule.scheduleDefaultWeekDate,\n      isDistributed: Schedule.isDistributed,\n      personTableData: PersonnelMgtSchedule.tableData,\n      postPeriodTableData: DictionaryMgtSchedule.postPeriodTableData,\n      iwsTaskType: Schedule.iwsTaskType,\n      initloading:\n        loading.effects['Schedule/setWorkstationType'] ||\n        loading.effects['Schedule/getDate'] ||\n        loading.effects['Schedule/getModalityType'] ||\n        loading.effects['Schedule/getModalityName'] ||\n        loading.effects['Schedule/getProcedureStepName'] ||\n        loading.effects['PostMgtSchedule/getPostTableData'],\n      editloading: loading.effects['Schedule/getDistributed'],\n      publishloading:\n        loading.effects['Schedule/getDistributed'] ||\n        loading.effects['Schedule/setDistribute'] ||"
  },
  {
    "name": "StructureReport",
    "label": "报表分析",
    "dir": "src/pages/StructureReport",
    "file": "src/pages/StructureReport/ToolBar/index.tsx",
    "lang": "tsx",
    "lines": 245,
    "code": "import React, { useState, useEffect } from 'react';\nimport { Select, Button, Popconfirm, Upload, notification } from 'antd';\nimport { connect } from 'dva';\nimport { ISrState } from '@/models/structureReport';\nimport { getFeatures } from '@/utils/storage';\nimport { debounce } from 'lodash';\nimport { ABLE_IMPORT_EXPORT, DEBOUNCE_TIME, DEBOUNCE_MAX_WAIT } from '@/utils/constants';\nimport { formatMessage } from 'umi/locale';\nimport AddTemplate from '../AddTemplate';\nimport styles from './style.less';\n\nconst { Option } = Select;\n\nfunction ToolBar({\n  diseases,\n  selectedTemplate,\n  dispatch,\n  diseaseType,\n  getTemplateLoading,\n  downloading,\n  uploading,\n  deleting,\n}: any) {\n  const [ableUpload, setAbleUpload] = useState(false);\n\n  useEffect(() => {\n    const features = getFeatures();\n    setAbleUpload(features.some(item => item === ABLE_IMPORT_EXPORT));\n  }, []);\n\n  const newTpl = () => {\n    dispatch({\n      type: 'structureReport/updateState',\n      payload: {\n        showNewTemplate: true,\n        isAdd: true,\n      },\n    });\n  };\n\n  const editTpl = () => {\n    dispatch({\n      type: 'structureReport/updateState',\n      payload: {\n        showNewTemplate: true,\n        isAdd: false,\n      },\n    });\n  };\n\n  const deleteTpl = () => {\n    dispatch({\n      type: 'structureReport/deleteTemplate',\n      payload: undefined,\n    });\n  };\n\n  const filterTemplates = (value: string) => {\n    if (value !== diseaseType) {\n      dispatch({"
  },
  {
    "name": "StructureReportEditor",
    "label": "报表分析",
    "dir": "src/pages/StructureReportEditor",
    "file": "src/pages/StructureReportEditor/Header/index.tsx",
    "lang": "tsx",
    "lines": 169,
    "code": "import React from 'react';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport { Button, Icon, Modal, Popconfirm } from 'antd';\nimport { connect } from 'dva';\nimport router from 'umi/router';\nimport withRouter from 'umi/withRouter';\nimport { Dispatch } from '@/types';\nimport commonStyles from '../style.less';\nimport styles from './style.less';\n\nconst menus = [\n  {\n    text: formatMessage({ id: 'sr.edit.template-details' }),\n    path: '/structureReport/editor',\n  },\n  {\n    text: formatMessage({ id: 'sr.edit.rule' }),\n    path: '/structureReport/editor/rule',\n  },\n  {\n    text: formatMessage({ id: 'sr.edit.algo' }),\n    path: '/structureReport/editor/algo',\n  },\n];\n\nconst goTo = (path: string, query: any) => () => {\n  router.push({\n    pathname: path,\n    query,\n  });\n};\n\nconst releaseTpl = (dispatch: Dispatch) => {\n  dispatch({\n    type: 'structureReport/releaseTpl',\n    payload: undefined,\n  });\n};\n\nconst Header = ({\n  location: { pathname, query },\n  dispatch,\n  algoList,\n  nodes,\n  isSaving,\n  isReleasing,\n}: any) => {\n  const oriPathName = `/${String(pathname)\n    .split('/')\n    .filter(s => !!s)\n    .join('/')}`;\n\n  const saveTpl = () =>\n    dispatch({\n      type: 'reportStructure/saveTpl',\n    });\n\n  const goBack = (query: any) => () => {\n    dispatch({\n      type: 'reportStructure/isUpdated',"
  },
  {
    "name": "StructureReportPlugin",
    "label": "报表分析",
    "dir": "src/pages/StructureReportPlugin",
    "file": "src/pages/StructureReportPlugin/LeftPan/index.tsx",
    "lang": "tsx",
    "lines": 222,
    "code": "import React, { useEffect, useMemo } from 'react';\nimport { Popconfirm, Menu, Input, Pagination, Button, Empty, Tooltip } from 'antd';\nimport { ColumnProps } from 'antd/lib/table';\nimport FixedTable from '@/components/FixedTable';\nimport { Template } from '@/entities/StructureReport';\nimport { TplType } from '../TplType';\nimport styles from './style.less';\nimport { Dispatch } from '@/utils/useModel';\nimport { getUser } from '@/utils/storage';\nimport { useStore } from '../store';\n\nconst { Item } = Menu;\nconst { Search } = Input;\n\nconst columns: ColumnProps<Template>[] = [\n  {\n    title: '模板名称',\n    dataIndex: 'name',\n    className: styles.srName,\n    render: (text, record) => (\n      <Tooltip placement=\"topLeft\" title={record.name}>\n        {text}\n      </Tooltip>\n    ),\n  },\n  {\n    title: '快捷键',\n    width: '125px',\n    dataIndex: 'shortcutKey',\n  },\n];\n\nconst personalTplColumns: ColumnProps<Template>[] = [\n  ...columns,\n  {\n    title: '已共享',\n    width: '80px',\n    dataIndex: 'shared',\n    render: (_, { shared }) => {\n      return shared ? '是' : '否';\n    },\n  },\n];\n\nconst tableColumnMap: Record<TplType, ColumnProps<any>[]> = {\n  [TplType.personal]: personalTplColumns,\n  [TplType.public]: columns,\n};\n\nconst onRow = (dispatch: Dispatch) => (record: Template) => ({\n  onClick: () => {\n    dispatch({\n      type: 'setSelectedTpl',\n      payload: record,\n    });\n  },\n});\n\nconst rowClassName = (selectedRecord?: Template, defaultTplId?: number) => (record: Template) => {\n  const cn: string[] = [];"
  },
  {
    "name": "Technician",
    "label": "Technician",
    "dir": "src/pages/Technician",
    "file": "src/pages/Technician/OperationList/index.js",
    "lang": "js",
    "lines": 2195,
    "code": "/* eslint-disable react/no-array-index-key */\n/* eslint-disable no-confusing-arrow */\nimport React, { Component } from 'react';\nimport { connect } from 'dva';\nimport { Button, Modal, Checkbox, Table, notification, Spin, Input, Icon, Popover } from 'antd';\nimport { formatMessage } from 'umi/locale';\nimport { debounce } from 'lodash';\nimport { Tag } from '@/entities/Tag';\nimport MemoModal from '@/components/Memo/index';\nimport { ExchangeRecord } from '@/icons/';\nimport { Feature } from '@/entities/Feature';\nimport { getUser, getFeatures } from '@/utils/storage';\nimport { ExtendTargetsQA } from '@/entities/ExtendTargetsQA';\nimport ExtendBtnsQA from '@/components/ExtendBtnsQA';\nimport emitter from '@/utils/emitter';\nimport { EXAM_ID, MODAL, MODALITY_SCHEDULE_CONFIG } from '@/utils/constants';\nimport BarCode from '@/assets/icons/scan/BarCode.png';\nimport fetchDataErrorHandler from '@/utils/fetchDataErrorHandler';\nimport UnMatchByEa from './unMatchByEa';\nimport UnMatchByCPacs from './unMatchByCPacs';\nimport ExtendCheckModal from './ExtendCheckModal';\nimport styles from './index.less';\n\nconst { TextArea } = Input;\nconst CheckboxGroup = Checkbox.Group;\nconst { confirm } = Modal;\n@connect(({ Technician, ChangeModalityQA, loading, printer, setting }) => ({\n  checkedExamList: ChangeModalityQA.checkedExamList,\n  selectedRows: Technician.selectedRows,\n  examData: ChangeModalityQA.examData,\n  searchServerDataEaOrCPacs: Technician.searchServerDataEaOrCPacs,\n  advancedSearchSelectedRow: Technician.advancedSearchSelectedRow,\n  modalityMenu: ChangeModalityQA.modalityMenu,\n  changeModalityVisible: Technician.changeModalityVisible,\n  modalityData: ChangeModalityQA.modalityData,\n  placeLoading: ChangeModalityQA.placeLoading,\n  cancenReason: Technician.cancenReason,\n  goOnCancel: Technician.goOnCancel,\n  arriveOtherExamsModal: Technician.arriveOtherExamsModal,\n  arriveOtherExamsData: Technician.arriveOtherExamsData,\n  examNoBraked: Technician.examNoBraked,\n  cancelExamVisible: Technician.cancelExamVisible,\n  toolBarButtonAuth: Technician.toolBarButtonAuth,\n  AlertWhenCancel: setting.AlertWhenCancel,\n\n  barcodeCopies: (printer.config || {}).barcodeCopies, // 打印份数\n  operationButtonLoading:\n    loading.effects['ChangeModalityQA/changeModality'] ||\n    loading.effects['Technician/arrival'] ||\n    loading.effects['Technician/cancelArrival'] ||\n    loading.effects['Technician/confirmExamed'] ||\n    loading.effects['Technician/cancelExamed'] ||\n    loading.effects['Technician/checkCancelExam'] ||\n    loading.effects['Technician/goCancelExam'] ||\n    loading.effects['Technician/redoExam'] ||\n    loading.effects['Technician/unMatchGetSameExamStudiesByCpacs'] ||\n    loading.effects['Technician/unMatchGetSameExamStudies'],\n  // loading.effects['Technician/getExamInfo'] ||\n  // loading.effects['Technician/getTechnicianInfo'] ||\n  // loading.effects['Technician/PACS_VERSION'] ||"
  },
  {
    "name": "User",
    "label": "用户 / 账号",
    "dir": "src/pages/User",
    "file": "src/pages/User/Register.js",
    "lang": "js",
    "lines": 273,
    "code": "import React, { Component } from 'react';\nimport { connect } from 'dva';\nimport { Link } from 'dva/router';\nimport { Form, Input, Button, Select, Row, Col, Popover, Progress } from 'antd';\nimport styles from './Register.less';\n\nconst FormItem = Form.Item;\nconst { Option } = Select;\nconst InputGroup = Input.Group;\n\nconst passwordStatusMap = {\n  ok: <div className={styles.success}>强度：强</div>,\n  pass: <div className={styles.warning}>强度：中</div>,\n  pool: <div className={styles.error}>强度：太短</div>,\n};\n\nconst passwordProgressMap = {\n  ok: 'success',\n  pass: 'normal',\n  pool: 'exception',\n};\n\n@connect(state => ({\n  register: state.register,\n}))\n@Form.create()\nexport default class Register extends Component {\n  state = {\n    count: 0,\n    confirmDirty: false,\n    visible: false,\n    help: '',\n  };\n\n  // wat?\n  // componentWillReceiveProps(nextProps) {\n  //   if (nextProps.register.status === 'ok') {\n  //     this.props.dispatch(routerRedux.push('/user/register-result'));\n  //   }\n  // }\n\n  componentWillUnmount() {\n    clearInterval(this.interval);\n  }\n\n  onGetCaptcha = () => {\n    let count = 59;\n    this.setState({ count });\n    this.interval = setInterval(() => {\n      count -= 1;\n      this.setState({ count });\n      if (count === 0) {\n        clearInterval(this.interval);\n      }\n    }, 1000);\n  };\n\n  getPasswordStatus = () => {\n    const { form } = this.props;\n    const value = form.getFieldValue('password');"
  },
  {
    "name": "Webvideo",
    "label": "Webvideo",
    "dir": "src/pages/Webvideo",
    "file": "src/pages/Webvideo/index.js",
    "lang": "js",
    "lines": 85,
    "code": "import React, { useEffect, useCallback } from 'react';\nimport { Button, Spin } from 'antd';\nimport { connect } from 'dva';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport { debounce } from 'lodash';\nimport { DEBOUNCE_TIME, DEBOUNCE_MAX_WAIT, WEB_CAM_CONFIG_CHANGE } from '@/utils/constants';\nimport { createGetLocalAgentSettingsPromise } from '@/utils/getLocalAgentSettingsPromiseFactory';\n// import handleConnectWebcamFailError from '@/utils/handleConnectWebcamFailError';\n\nimport styles from './index.less';\n\nconst Webvideo = ({ videoURL, dispatch, refreshLoading, localAgentPlugins }) => {\n  const restartWebCamFunc = useCallback(() => {\n    dispatch({\n      type: 'webvideo/refreshWebCam',\n    });\n  }, []);\n\n  useEffect(() => {\n    // const handleWindowResize = debounce(() => {\n    //   dispatch({\n    //     type: 'webvideo/updatePosition',\n    //     payload: [window.screenLeft, window.screenTop],\n    //   });\n    // }, 3000);\n\n    const handleLocalStorageChange = ({ key }) => {\n      if (key === WEB_CAM_CONFIG_CHANGE) {\n        restartWebCamFunc();\n      }\n    };\n\n    // window.addEventListener('resize', handleWindowResize);\n    window.addEventListener('storage', handleLocalStorageChange);\n\n    if (Object.keys(localAgentPlugins).length === 0) {\n      createGetLocalAgentSettingsPromise();\n      dispatch({\n        type: 'setting/getLocalAgentSettings',\n      });\n    }\n\n    return () => {\n      // window.removeEventListener('resize', handleWindowResize);\n      window.removeEventListener('storage', handleLocalStorageChange);\n    };\n  }, []);\n\n  const handleImgError = useCallback(() => {\n    restartWebCamFunc();\n    // handleConnectWebcamFailError({ exactContent: formatMessage({ id: 'webcam.img-fail' }) });\n  }, [restartWebCamFunc]);\n\n  return (\n    <Spin spinning={refreshLoading} size=\"large\" wrapperClassName={styles.webcamSpin}>\n      <Button\n        icon=\"reload\"\n        type=\"dashed\"\n        className={styles.refreshButton}\n        size=\"large\""
  },
  {
    "name": "Logo",
    "label": "日志",
    "dir": "src/components/BasicHeader/Logo.tsx",
    "file": "src/components/BasicHeader/Logo.tsx",
    "lang": "tsx",
    "lines": 9,
    "code": "import React from 'react';\nimport { Icon } from 'antd';\nimport { Logo as Lg } from '@/icons';\nimport styles from './index.less';\n\nexport default function Logo() {\n  return <Icon component={Lg} className={styles.blackLogo} />;\n}\n"
  },
  {
    "name": "CategoriesErrorModal",
    "label": "CategoriesErrorModal",
    "dir": "src/components/BatchRegistArriveModal/CategoriesErrorModal.js",
    "file": "src/components/BatchRegistArriveModal/CategoriesErrorModal.js",
    "lang": "js",
    "lines": 142,
    "code": "import React, { useState, useEffect } from 'react';\nimport { connect } from 'dva';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport { Modal } from 'antd';\nimport { debounce } from 'lodash';\nimport { InfoCircleOutlined } from '@ant-design/icons';\nimport batchSaveExamsPromiseFactory from '@/utils/batchSaveExamsPromiseFactory';\nimport ExamConflictsInfor from '@/components/ExamConflictsInfor';\nimport { DEBOUNCE_TIME, DEBOUNCE_MAX_WAIT } from '@/utils/constants';\n\nconst CategoriesErrorModal = ({\n  dispatch,\n  categoriesErrorModalVisible,\n  checkDuplicateBigEquipmentDays,\n  CheckDuplicateExam,\n  CheckBigEquipment,\n  CheckDuplicateCrossTimeExam,\n  returnedSavingResult,\n  continueSaveLoading,\n}) => {\n  let params = {};\n  let arrive = false;\n  let conflictsData = [];\n\n  if (returnedSavingResult && typeof returnedSavingResult === 'object') {\n    params = returnedSavingResult.params || {};\n    arrive = returnedSavingResult.arrive || false;\n    conflictsData = returnedSavingResult.conflictsData || [];\n  }\n\n  const [isOkDisabled, setIsOkDisabled] = useState(false);\n\n  useEffect(() => {\n    if (categoriesErrorModalVisible) {\n      setIsOkDisabled(false);\n    }\n  }, [categoriesErrorModalVisible]);\n\n  const cancelSave = () => {\n    if (!isOkDisabled) {\n      setIsOkDisabled(true);\n\n      dispatch({\n        type: 'batchRegistArrive/updateFields',\n        payload: {\n          isContinueSave: false,\n          categoriesErrorModalVisible: false,\n        },\n      });\n\n      const {\n        promiseCreator: [, batchSaveExamsResolver],\n      } = batchSaveExamsPromiseFactory;\n      batchSaveExamsResolver();\n    }\n  };\n\n  const continueSave = () => {\n    if (!isOkDisabled) {\n      setIsOkDisabled(true);"
  },
  {
    "name": "Content",
    "label": "Content",
    "dir": "src/components/BatchRegistArriveModal/Content.js",
    "file": "src/components/BatchRegistArriveModal/Content.js",
    "lang": "js",
    "lines": 467,
    "code": "/* eslint-disable prefer-destructuring */\nimport React, { useState, useEffect } from 'react';\nimport { connect } from 'dva';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport moment from 'moment';\nimport classNames from 'classnames';\nimport { DatePicker, Select } from 'antd';\nimport getClientDiffServerTime from '@/utils/getClientDiffServerTime';\nimport isModalityException from '@/utils/isModalityException';\nimport { debounce } from 'lodash';\nimport { DEBOUNCE_TIME, DEBOUNCE_MAX_WAIT } from '@/utils/constants';\n\nimport styles from './index.less';\n\nconst { Option } = Select;\n\nconst Content = ({\n  batchDepts,\n  batchDeptModalityMap,\n  modalityScheduleMap,\n  exceptionModalityMap,\n  selectedBatchDept,\n  selectedBatchModality,\n  selectedBatchDate,\n  selectedBatchTime,\n  dispatch,\n  menuType,\n}) => {\n  const [modalityList, setModalityList] = useState([]);\n  const [timeOptions, setTimeOptions] = useState([]);\n\n  useEffect(() => {\n    const initDept = batchDepts[0];\n    const initModalityList = batchDeptModalityMap[(initDept || {}).deptId] || [];\n    setModalityList(initModalityList);\n    const initModality = initModalityList[0];\n\n    dispatch({\n      type: 'batchRegistArrive/updateFields',\n      payload: {\n        selectedBatchDept: initDept,\n        selectedBatchModality: initModality,\n      },\n    });\n  }, [batchDepts, batchDeptModalityMap]);\n\n  const setSelectedItemStyle = (targetId, valueId) => {\n    if (valueId && targetId === valueId) {\n      return styles.selectedItem;\n    }\n\n    return null;\n  };\n\n  const selectModalityDept = modalityDeptParam => {\n    if (modalityDeptParam !== selectedBatchDept) {\n      const { deptId: newDeptId } = modalityDeptParam;\n      const newModalityList = batchDeptModalityMap[newDeptId] || [];\n\n      dispatch({"
  },
  {
    "name": "MergeOrderModal",
    "label": "地图",
    "dir": "src/components/BatchRegistArriveModal/MergeOrderModal.js",
    "file": "src/components/BatchRegistArriveModal/MergeOrderModal.js",
    "lang": "js",
    "lines": 138,
    "code": "import React, { useState, useEffect } from 'react';\nimport { connect } from 'dva';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport { Modal } from 'antd';\nimport { InfoCircleOutlined } from '@ant-design/icons';\nimport MergeOrder from '@/components/MergeOrder';\nimport { debounce } from 'lodash';\nimport { DEBOUNCE_TIME, DEBOUNCE_MAX_WAIT } from '@/utils/constants';\n\nconst MergeOrderModal = ({\n  dispatch,\n  mergeOrderModalVisible,\n  returnedSavingResult,\n  targetMergeOrder,\n  buttonDisabled,\n}) => {\n  let params = {};\n  let arrive = false;\n  let orders = [];\n\n  if (returnedSavingResult && typeof returnedSavingResult === 'object') {\n    params = returnedSavingResult.params || {};\n    arrive = returnedSavingResult.arrive || false;\n    orders = returnedSavingResult.orders || [];\n  }\n\n  const [isOkDisabled, setIsOkDisabled] = useState(true);\n\n  useEffect(() => {\n    if (mergeOrderModalVisible) {\n      setIsOkDisabled(false);\n    }\n  }, [mergeOrderModalVisible]);\n\n  const cancelSave = () => {\n    if (!isOkDisabled) {\n      setIsOkDisabled(true);\n\n      dispatch({\n        type: 'batchRegistArrive/notMergeOrders',\n        payload: {\n          params,\n          arrive,\n        },\n      });\n\n      dispatch({\n        type: 'batchRegistArrive/updateFields',\n        payload: {\n          mergeOrderModalVisible: false,\n        },\n      });\n    }\n  };\n\n  const continueSave = () => {\n    if (!isOkDisabled) {\n      setIsOkDisabled(true);\n\n      dispatch({"
  },
  {
    "name": "PastDateModal",
    "label": "PastDateModal",
    "dir": "src/components/BatchRegistArriveModal/PastDateModal.js",
    "file": "src/components/BatchRegistArriveModal/PastDateModal.js",
    "lang": "js",
    "lines": 108,
    "code": "import React, { useState, useEffect } from 'react';\nimport { connect } from 'dva';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport { Modal } from 'antd';\nimport { InfoCircleOutlined } from '@ant-design/icons';\nimport { PROCEDURE_STEP_NAME_TAG, DEBOUNCE_TIME, DEBOUNCE_MAX_WAIT } from '@/utils/constants';\nimport pastDatePromiseFactory from '@/utils/pastDatePromiseFactory';\nimport { debounce } from 'lodash';\n\nconst PastDateModal = ({ dispatch, pastDateModalVisible, pastExams }) => {\n  const [isOkDisabled, setIsOkDisabled] = useState(true);\n\n  useEffect(() => {\n    if (pastDateModalVisible) {\n      setIsOkDisabled(false);\n    }\n  }, [pastDateModalVisible]);\n\n  const closeModal = () => {\n    if (!isOkDisabled) {\n      setIsOkDisabled(true);\n\n      dispatch({\n        type: 'batchRegistArrive/updateFields',\n        payload: {\n          pastDateModalVisible: false,\n          isContinueSave: false,\n        },\n      });\n\n      const {\n        promiseCreator: [, paseDateResolver],\n      } = pastDatePromiseFactory;\n      paseDateResolver();\n    }\n  };\n\n  const forceSave = () => {\n    if (!isOkDisabled) {\n      setIsOkDisabled(true);\n\n      dispatch({\n        type: 'batchRegistArrive/updateFields',\n        payload: {\n          pastDateModalVisible: false,\n          isContinueSave: true,\n        },\n      });\n\n      const {\n        promiseCreator: [, paseDateResolver],\n      } = pastDatePromiseFactory;\n      paseDateResolver();\n    }\n  };\n\n  const infoContent = `${pastExams.reduce((acc, curr, idx, src) => {\n    let procedureStepName = acc + curr[PROCEDURE_STEP_NAME_TAG];\n    if (idx + 1 !== src.length) {\n      procedureStepName = `${procedureStepName}、`;"
  },
  {
    "name": "CreateComponent",
    "label": "CreateComponent",
    "dir": "src/components/ConfigSearch/CreateComponent.tsx",
    "file": "src/components/ConfigSearch/CreateComponent.tsx",
    "lang": "tsx",
    "lines": 219,
    "code": "import React, { PureComponent } from 'react';\nimport { Select, DatePicker, Button, Input, Tooltip, Icon } from 'antd';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport uuid from 'uuid/v4';\nimport moment from 'moment';\nimport MedicareCard from '@/icons/searchBar/MedicareCard';\nimport { focusNeeded } from './utils';\nimport DrawerSearch from './DrawerSearch';\n\nimport ICreateComponent from './ICreateComponent';\n\nimport styles from './index.less';\n\nexport default class CreateComponent extends PureComponent<ICreateComponent> {\n  render() {\n    let { inputFieldRef } = this.props;\n    const {\n      item,\n      showDateRange,\n      searchValues,\n      args,\n      drawerVisible,\n      tableName,\n      readCardBtn,\n      onReadCard,\n      onGroupFieldKeyChange,\n      onGroupFieldValueChange,\n      onTextFieldChange,\n      onComboBoxChange,\n      onDateChange,\n      onDateRangeChange,\n      onSearch,\n    } = this.props;\n\n    const { RangePicker } = DatePicker;\n    const { Option } = Select;\n\n    const { controlType, options, name, showName, params } = item;\n    const fieldValue = searchValues[name] || {};\n    let field = <></>;\n    const searchKeyOptions: any[] = [];\n    const searchValueOptions: any[] = [];\n    let dateRange = [];\n    let dateValue;\n    const itemNameLength = name && name.length;\n    const selectNameStyle = itemNameLength === 2 ? styles.selectName32 : styles.selectName60;\n    const rowDisplayStyle = drawerVisible ? styles.rowDisplay2 : styles.rowDisplay1;\n    const nameParam = params && params.find((param: any) => param.key === 'nameWidth');\n    const nameWidth = parseInt(nameParam && nameParam.value, 10) || '';\n    const valueParam = params && params.find((param: any) => param.key === 'valueWidth');\n    const valueWidth = parseInt(valueParam && valueParam.value, 10) || '';\n    let focus = false;\n    switch (controlType) {\n      case 'groupField':\n        args.count += 1;\n        focus = focusNeeded(tableName) && args.count === 1;\n        if (options) {\n          options.forEach((searchType: any) => {\n            searchKeyOptions.push(<Option key={searchType.key}>{searchType.value}</Option>);\n          });"
  },
  {
    "name": "DrawerSearch",
    "label": "检索",
    "dir": "src/components/ConfigSearch/DrawerSearch.tsx",
    "file": "src/components/ConfigSearch/DrawerSearch.tsx",
    "lang": "tsx",
    "lines": 43,
    "code": "import React from 'react';\nimport { Button, Icon, Drawer } from 'antd';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport IDrawerSearch from './IDrawerSearch';\n\nimport styles from './index.less';\n\nexport default function DrawerSearch({\n  toggleVisible,\n  configFields,\n  onSearch,\n  onReset,\n  drawerVisible,\n}: IDrawerSearch) {\n  return (\n    <Drawer\n      placement=\"top\"\n      closable={false}\n      maskClosable\n      maskStyle={{ backgroundColor: 'transparent' }}\n      onClose={() => toggleVisible()}\n      visible={drawerVisible}\n      getContainer={false}\n      style={{ position: 'absolute' }}\n      className={styles.searchBarDrawer}\n    >\n      <div className={styles.blockSearchBarDisplay}>\n        {configFields}\n        <div className={styles.rightTop}>\n          <Button type=\"link\" onClick={() => toggleVisible()}>\n            {formatMessage({ id: 'common.collapse' })}\n            <Icon className={styles.drawerBtn} type=\"caret-up\" />\n          </Button>\n        </div>\n        <div className={styles.footerButton}>\n          <Button className={styles.button} icon=\"search\" type=\"primary\" onClick={onSearch} />\n          <Button className={styles.button} icon=\"reload\" onClick={onReset} />\n        </div>\n      </div>\n    </Drawer>\n  );\n}\n"
  },
  {
    "name": "ExtendButtons",
    "label": "ExtendButtons",
    "dir": "src/components/ExtendPlugin/ExtendButtons.tsx",
    "file": "src/components/ExtendPlugin/ExtendButtons.tsx",
    "lang": "tsx",
    "lines": 244,
    "code": "import React, { useCallback, useState, useEffect } from 'react';\nimport { Button } from 'antd';\nimport {\n  getExtendButtonConfig,\n  BaseButton,\n  ApiParamGen,\n  generateApiParam,\n  showIframe,\n  ActionType,\n  ShowIframeButton,\n  ShowDialogButton,\n  NewBrowserWindowButton,\n  CallAppButton,\n  showMessage,\n  closeDialog,\n  toggleLoading,\n  postApiRequest,\n  generateUrl,\n  convertToApiResponse,\n  ExtendButton,\n  getApiRequest,\n  RunAppButton,\n} from '@/entities/ExtendPlugin';\nimport { callRunApp } from '@/entities/ExtendPlugin/utils';\nimport { call } from '@/utils/utils';\n\ntype ModalClosedHandle = () => void;\n\ninterface IProps {\n  scope: string;\n  target: string;\n  apiParam: ApiParamGen;\n  loading?: boolean;\n  disabled?: boolean;\n  onModalClosed?: ModalClosedHandle;\n}\n\ninterface IButtonProps {\n  config: BaseButton;\n  apiParam: ApiParamGen;\n  loading?: boolean;\n  disabled?: boolean;\n  onModalClosed?: ModalClosedHandle;\n}\n\nfunction showIframeHandleFactory(\n  apiParam: ApiParamGen,\n  btnConfig: ShowIframeButton,\n  onModalClosed?: ModalClosedHandle,\n) {\n  return async () => {\n    const { frameWidth, frameHeight, frameTitle = '', url, refreshUi } = btnConfig;\n\n    const param = await generateApiParam(apiParam);\n    if (param) {\n      showIframe(\n        {\n          width: frameWidth,\n          height: frameHeight,\n          src: generateUrl(url, param),"
  },
  {
    "name": "PluginDialog",
    "label": "日志",
    "dir": "src/components/ExtendPlugin/PluginDialog.tsx",
    "file": "src/components/ExtendPlugin/PluginDialog.tsx",
    "lang": "tsx",
    "lines": 55,
    "code": "import React from 'react';\nimport { observer } from 'mobx-react';\nimport { Button, Spin, Icon } from 'antd';\nimport styles from './style.less';\nimport store, { closeDialog } from '@/entities/ExtendPlugin/dialogStore';\n\nfunction PluginDialog() {\n  const {\n    type,\n    loading,\n    visible,\n    message,\n    title,\n    dialogBodyStyle,\n    iframe,\n    buttons,\n    dialogStyle,\n  } = store;\n  const { src } = iframe || {};\n\n  const isMsgDialog = type === 'message';\n  const isIframDialog = type === 'iframe';\n\n  return (\n    <div className={styles.container} style={dialogStyle}>\n      <div className={styles.contentBody} style={dialogBodyStyle}>\n        <div className={styles.header} title={title}>\n          {title}\n          {isIframDialog && (\n            <span onClick={closeDialog} className={styles.close}>\n              <Icon type=\"close\" />\n            </span>\n          )}\n        </div>\n        <div className={styles.body}>\n          {isMsgDialog && message}\n          {isIframDialog && src && <iframe title={title} width=\"100%\" height=\"100%\" src={src} />}\n        </div>\n        {buttons && buttons.length > 0 && (\n          <div className={styles.footer}>\n            {buttons.map((btn, index) => (\n              <Button type={btn.type ?? 'default'} key={String(index)} onClick={btn.onClick}>\n                {btn.text}\n              </Button>\n            ))}\n          </div>\n        )}\n      </div>\n      <Spin spinning={loading && !visible} size=\"large\" />\n    </div>\n  );\n}\n\nexport default observer(PluginDialog);\n"
  },
  {
    "name": "FramePlayer",
    "label": "FramePlayer",
    "dir": "src/components/FramePlayer/FramePlayer.tsx",
    "file": "src/components/FramePlayer/FramePlayer.tsx",
    "lang": "tsx",
    "lines": 231,
    "code": "import React, { PureComponent } from 'react';\nimport { observer } from 'mobx-react';\nimport { Icon, Slider } from 'antd';\nimport styles from './style.less';\nimport Store from './Store';\nimport IProps from './IProps';\nimport { call } from '@/utils/utils';\n\n@observer\nexport default class FramePlayer extends PureComponent<IProps> {\n  private store: Store;\n\n  constructor(props: IProps) {\n    super(props);\n    this.store = new Store(props);\n  }\n\n  componentDidMount() {\n    this.store.load();\n\n    call(this.props.stateRef, this.store.createRef());\n    document.addEventListener('fullscreenchange', this.fullscreenchangeHandle);\n  }\n\n  componentDidUpdate(prevProps: IProps) {\n    const { props } = this;\n    if (props.sources !== prevProps.sources) {\n      const { store } = this;\n\n      this.store = new Store(props);\n      this.store.canvas = store.canvas;\n      call(this.props.stateRef, this.store.createRef());\n\n      store.pause();\n      store.dispose();\n\n      this.store.load();\n      return;\n    }\n    if (props.fps && props.fps !== prevProps.fps) {\n      this.store.setting.fps = props.fps;\n    }\n  }\n\n  componentWillUnmount() {\n    document.removeEventListener('fullscreenchange', this.fullscreenchangeHandle);\n    this.store.dispose();\n  }\n\n  fullscreenchangeHandle = (e: any) => {\n    if (!document.fullscreenElement) {\n      this.store.isFullScreen = false;\n    }\n  };\n\n  canvasRefFunc = (ref: HTMLCanvasElement) => {\n    this.store.canvas = ref;\n  };\n\n  private containerDiv: HTMLDivElement | null = null;"
  },
  {
    "name": "Core",
    "label": "Core",
    "dir": "src/components/ImgCode/Core.tsx",
    "file": "src/components/ImgCode/Core.tsx",
    "lang": "tsx",
    "lines": 58,
    "code": "import React, { useState, useEffect, memo, useRef, useMemo } from 'react';\nimport { postWithJson } from '@/utils/simpleRequest';\n\ninterface IImgCodeProps {\n  width: number;\n  height: number;\n  type: string;\n  value: string;\n  size: string;\n  fromExist?: boolean;\n}\n\nfunction getId(type: string, value: string, size: string) {\n  return `imgcode-${[type, value, size].join('_')}`;\n}\n\nfunction getBase64Code(type: string, value: string, size: string) {\n  return postWithJson<string>('/api/barCodeQrCode/codeImage', { type, value, size });\n}\n\nexport default memo(function ImgCode({ type, value, size, fromExist }: IImgCodeProps) {\n  const [code, setCode] = useState<string>();\n  const ready = useRef(false);\n  const uid = useMemo(() => getId(type, value, size), [type, value, size]);\n  const imgId = fromExist ? `${uid}-copy` : uid;\n\n  useEffect(() => {\n    if (fromExist) {\n      const img = document.getElementById(uid);\n      if (img) {\n        setCode((img as HTMLImageElement).src);\n        return;\n      }\n    }\n\n    getBase64Code(type, value, size).then(imgCode => {\n      if (!ready.current) return;\n\n      setCode(imgCode);\n    });\n  }, [type, value, size, fromExist, uid]);\n\n  useEffect(() => {\n    ready.current = true;\n    return () => {\n      ready.current = false;\n    };\n  }, []);\n\n  if (!code) return null;\n\n  return (\n    <div style={{ display: 'inline-block', textAlign: 'left', width: '100%', height: '100%' }}>\n      <img id={imgId} src={code} style={{ position: 'absolute' }} alt=\"code\" />\n    </div>\n  );\n});\n"
  },
  {
    "name": "ImgLine",
    "label": "ImgLine",
    "dir": "src/components/ImgHolder/ImgLine.js",
    "file": "src/components/ImgHolder/ImgLine.js",
    "lang": "js",
    "lines": 123,
    "code": "import React, { PureComponent } from 'react';\nimport PropTypes from 'prop-types';\nimport { connect } from 'dva';\nimport { fixPicId } from '@/utils/editReport';\nimport { addPrefix, removePrefix } from '@/utils/imgUtils';\n\n@connect(({ reportTableData }) => ({\n  inputInfo: reportTableData.inputInfo,\n}))\nexport default class ImgLine extends PureComponent {\n  static defaultProps = {\n    renderMode: false,\n  };\n\n  imgStyle = () => {\n    const { infoPosition } = this.props;\n    let { height } = this.props;\n    if (infoPosition === 'top' || infoPosition === 'bottom') {\n      height -= 20;\n    }\n    return {\n      height: `${height}px`,\n      // width: `${itemWidth}px`,\n      padding: '0 5px',\n      margin: '0 auto',\n    };\n  };\n\n  itemStyle = width => {\n    const { height } = this.props;\n    return {\n      display: 'table-cell',\n      padding: '2px 0',\n      height: `${height}px`,\n      width,\n      verticalAlign: 'top',\n    };\n  };\n\n  renderModeImg = item => {\n    const imageStyle = {\n      maxHeight: '100%',\n      maxWidth: '100%',\n    };\n    // 包含base64字段为本次上传未提交服务器的图片\n    if (item.base64) {\n      return <img src={item.base64} style={imageStyle} alt={item.uid} />;\n    }\n    let passUrl = item.hasOwnProperty('originPath') ? item.originPath : item.url;\n    passUrl = removePrefix(passUrl);\n    // 从服务器传过来的带后端uid的图片\n    return <img data-src={`\\${${passUrl}}`} style={imageStyle} alt={item.uid} />;\n  };\n\n  renderReadOnlyImg = item => {\n    const imageStyle = {\n      maxHeight: '100%',\n      maxWidth: '100%',\n    };\n    const src = item.url ? addPrefix(item.url) : item.base64;"
  },
  {
    "name": "DraggableImg",
    "label": "DraggableImg",
    "dir": "src/components/ImgHolderEditable/DraggableImg.tsx",
    "file": "src/components/ImgHolderEditable/DraggableImg.tsx",
    "lang": "tsx",
    "lines": 114,
    "code": "import React, { ReactElement, useRef } from 'react';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport { connect } from 'dva';\nimport { Popover, Button } from 'antd';\nimport { useDrag, useDrop } from 'react-dnd';\nimport { Dispatch } from 'redux';\nimport { addPrefix } from '@/utils/imgUtils';\nimport { imgObj } from './index';\nimport ImgInfo from './ImgInfo.tsx';\nimport styles from './style.less';\nimport Img from './Img';\n\ninterface ImgLineProps {\n  item: imgObj;\n  orderIdx: number;\n  infoPosition: string;\n  infoTextAlign: string;\n  height: number;\n  key: number;\n  onDragChange: Function;\n  dispatch: Dispatch;\n}\nconst ImgElementType = 'imgWrap';\n\nconst DraggableImg = ({\n  item,\n  orderIdx,\n  infoPosition,\n  infoTextAlign,\n  height,\n  onDragChange,\n  dispatch,\n}: ImgLineProps): ReactElement => {\n  const ref = useRef(null);\n  const [, drop] = useDrop({\n    accept: ImgElementType,\n    drop(it) {\n      if (!ref.current) {\n        return;\n      }\n\n      const itAny = it as any;\n\n      const dragIndex = itAny.orderIdx;\n      const hoverIndex = orderIdx;\n      // Don't replace items with themselves\n      if (dragIndex === hoverIndex) {\n        return;\n      }\n\n      // Time to actually perform the action\n      onDragChange(dragIndex, hoverIndex);\n      // Note: we're mutating the monitor item here!\n      // Generally it's better to avoid mutations,\n      // but it's good here for the sake of performance\n      // to avoid expensive index searches.\n      itAny.orderIdx = hoverIndex;\n    },\n  });\n"
  },
  {
    "name": "HOCDndProvider",
    "label": "HOCDndProvider",
    "dir": "src/components/ImgHolderEditable/HOCDndProvider.tsx",
    "file": "src/components/ImgHolderEditable/HOCDndProvider.tsx",
    "lang": "tsx",
    "lines": 14,
    "code": "import React, { useRef } from 'react';\nimport { DndProvider, createDndContext } from 'react-dnd';\nimport { HTML5Backend } from 'react-dnd-html5-backend';\n\nconst RNDContext = createDndContext(HTML5Backend);\n\nconst DragAndDropHOC = (props: any) => {\n  // TODO: type defination\n  const manager: any = useRef(RNDContext);\n  return <DndProvider manager={manager.current.dragDropManager}>{props.children}</DndProvider>;\n};\n\nexport default DragAndDropHOC;\n"
  },
  {
    "name": "Img",
    "label": "Img",
    "dir": "src/components/ImgHolderEditable/Img.tsx",
    "file": "src/components/ImgHolderEditable/Img.tsx",
    "lang": "tsx",
    "lines": 40,
    "code": "import React, { memo } from 'react';\nimport { Popover, Button } from 'antd';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport styles from './style.less';\n\ninterface IImgProps {\n  src: string;\n  onDel?: () => void;\n}\n\nfunction Img({ src, onDel }: IImgProps) {\n  const imageStyle = {\n    maxHeight: '100%',\n    maxWidth: '100%',\n  };\n\n  return (\n    <Popover\n      content={\n        <>\n          <Button\n            size=\"small\"\n            type=\"primary\"\n            className={styles.deleteBtn}\n            icon=\"delete\"\n            onClick={onDel}\n          >\n            {formatMessage({ id: 'common.delete' })}\n          </Button>\n        </>\n      }\n      trigger=\"click\"\n    >\n      <img src={src} style={imageStyle} alt={src} />\n    </Popover>\n  );\n}\n\nexport default memo(Img);\n"
  },
  {
    "name": "ImgInfo",
    "label": "ImgInfo",
    "dir": "src/components/ImgHolderEditable/ImgInfo.tsx",
    "file": "src/components/ImgHolderEditable/ImgInfo.tsx",
    "lang": "tsx",
    "lines": 102,
    "code": "import React, { ReactElement, useState } from 'react';\nimport { connect } from 'dva';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport { AutoComplete, Input } from 'antd';\nimport { fixPicId } from '@/utils/editReport';\nimport { Dispatch } from 'redux';\nimport { SelectValue } from 'antd/lib/select';\nimport styles from './style.less';\n\ninterface ImgInfoProps {\n  infoTextAlign: string;\n  uid: number | string;\n  dataSrc: any[];\n  inputInfo: string;\n  dispatch: Dispatch;\n}\n\nconst ImgInfo = ({\n  infoTextAlign,\n  uid,\n  dataSrc = [],\n  inputInfo,\n  dispatch,\n}: ImgInfoProps): ReactElement => {\n  const [openStatus, setOpenStatus] = useState(false);\n\n  const handleFocus = () => {\n    if (Object.keys(dataSrc).length > 0) {\n      setOpenStatus(true);\n    }\n  };\n\n  const handleBlur = () => {\n    setOpenStatus(false);\n  };\n\n  const handleSelect = () => {\n    setOpenStatus(false);\n  };\n\n  const handleChange = (value: SelectValue) => {\n    dispatch({\n      type: 'imgInfo/setInfoThro',\n      payload: { uid, value },\n    });\n  };\n\n  const renderInput = () => {\n    const textAlign: any = infoTextAlign === 'middle' ? 'center' : infoTextAlign;\n\n    return (\n      <Input\n        onClick={handleFocus}\n        className={styles.imgInfoInput}\n        style={{ textAlign }}\n        placeholder={formatMessage({ id: 'report.remark-img' })}\n      />\n    );\n  };\n  const infoKey: any = fixPicId(uid);"
  },
  {
    "name": "DefaultInputSection",
    "label": "DefaultInputSection",
    "dir": "src/components/PictureAnnotation/DefaultInputSection.tsx",
    "file": "src/components/PictureAnnotation/DefaultInputSection.tsx",
    "lang": "tsx",
    "lines": 33,
    "code": "import React from 'react';\nimport DeleteButton from './DeleteButton';\n\nexport interface IDefaultInputSection {\n  value: string;\n  placeholder?: string;\n  onChange: (value: string) => void;\n  onDelete: () => void;\n}\n\nexport default ({\n  value,\n  onChange,\n  onDelete,\n  placeholder = 'INPUT TAG HERE',\n}: IDefaultInputSection) => {\n  const handleChange = (e: any) => onChange(e.target.value);\n  const handleDelete = () => onDelete();\n  return (\n    <div className=\"rp-default-input-section\">\n      <input\n        className=\"rp-default-input-section_input\"\n        placeholder={placeholder}\n        value={value}\n        onChange={handleChange}\n      />\n      <a className=\"rp-default-input-section_delete\" onClick={handleDelete}>\n        <DeleteButton />\n      </a>\n    </div>\n  );\n};\n"
  },
  {
    "name": "DeleteButton",
    "label": "DeleteButton",
    "dir": "src/components/PictureAnnotation/DeleteButton.tsx",
    "file": "src/components/PictureAnnotation/DeleteButton.tsx",
    "lang": "tsx",
    "lines": 15,
    "code": "import React from 'react';\n\nexport default () => {\n  return (\n    <svg className=\"rp-delete\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\">\n      <g data-name=\"Layer 2\">\n        <g data-name=\"trash-2\">\n          <rect width=\"24\" height=\"24\" opacity=\"0\" />\n          <path d=\"M21 6h-5V4.33A2.42 2.42 0 0 0 13.5 2h-3A2.42 2.42 0 0 0 8 4.33V6H3a1 1 0 0 0 0 2h1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8h1a1 1 0 0 0 0-2zM10 16a1 1 0 0 1-2 0v-4a1 1 0 0 1 2 0zm0-11.67c0-.16.21-.33.5-.33h3c.29 0 .5.17.5.33V6h-4zM16 16a1 1 0 0 1-2 0v-4a1 1 0 0 1 2 0z\" />\n        </g>\n      </g>\n    </svg>\n  );\n};\n"
  },
  {
    "name": "ReactPictureAnnotation",
    "label": "ReactPictureAnnotation",
    "dir": "src/components/PictureAnnotation/ReactPictureAnnotation.tsx",
    "file": "src/components/PictureAnnotation/ReactPictureAnnotation.tsx",
    "lang": "tsx",
    "lines": 502,
    "code": "import React, { MouseEventHandler } from 'react';\nimport { IAnnotation } from './Annotation';\nimport { IAnnotationState } from './annotation/AnnotationState';\nimport { DefaultAnnotationState } from './annotation/DefaultAnnotationState';\nimport DefaultInputSection from './DefaultInputSection';\n\nimport { ArrowShape } from './shape/ArrowShape';\nimport { CircleShape } from './shape/CircleShape';\nimport { RectShape } from './shape/RectShape';\nimport {\n  defaultShapeStyle,\n  IShapeBase,\n  IShapeData,\n  IShapeStyle,\n  Shape,\n  ShapeType,\n} from './shape/Shape';\nimport Transformer, { ITransformer } from './Transformer';\n\ninterface IReactPictureAnnotationProps {\n  shapeType: ShapeType;\n  annotationData?: IAnnotation[];\n  selectedId?: string | null;\n  scrollSpeed: number;\n  marginWithInput: number;\n  onChange: (annotationData: IAnnotation[]) => void;\n  onSelect: (id: string | null) => void;\n  width: number;\n  height: number;\n  image: string;\n  annotationStyle: IShapeStyle;\n  defaultAnnotationSize?: number[];\n  inputElement: (\n    value: string,\n    onChange: (value: string) => void,\n    onDelete: () => void,\n  ) => React.ReactElement;\n}\n\ninterface IStageState {\n  scale: number;\n  originX: number;\n  originY: number;\n}\n\nconst defaultState: IStageState = {\n  scale: 1,\n  originX: 0,\n  originY: 0,\n};\n\nexport default class ReactPictureAnnotation extends React.Component<IReactPictureAnnotationProps> {\n  public static defaultProps = {\n    marginWithInput: 10,\n    scrollSpeed: 0.0005,\n    annotationStyle: defaultShapeStyle,\n    inputElement: (value: string, onChange: (value: string) => void, onDelete: () => void) => (\n      <DefaultInputSection value={value} onChange={onChange} onDelete={onDelete} />\n    ),\n    shapeType: ShapeType.rect,"
  },
  {
    "name": "Icon",
    "label": "Icon",
    "dir": "src/components/ReactViewer/Icon.tsx",
    "file": "src/components/ReactViewer/Icon.tsx",
    "lang": "tsx",
    "lines": 26,
    "code": "import * as React from 'react';\n\nexport enum ActionType {\n  zoomIn = 1,\n  zoomOut = 2,\n  prev = 3,\n  next = 4,\n  rotateLeft = 5,\n  rotateRight = 6,\n  reset = 7,\n  close = 8,\n  scaleX = 9,\n  scaleY = 10,\n  download = 11,\n}\n\nexport interface IconProps {\n  type: ActionType;\n}\n\nexport default function Icon(props: IconProps) {\n  let prefixCls = 'react-viewer-icon';\n\n  return <i className={`${prefixCls} ${prefixCls}-${ActionType[props.type]}`} />;\n}\n"
  },
  {
    "name": "Loading",
    "label": "Loading",
    "dir": "src/components/ReactViewer/Loading.tsx",
    "file": "src/components/ReactViewer/Loading.tsx",
    "lang": "tsx",
    "lines": 15,
    "code": "import * as React from 'react';\n\nexport interface LoadingProps {\n  style?: React.CSSProperties;\n}\n\nexport default function Loading(props: LoadingProps) {\n  let cls = 'circle-loading';\n  return (\n    <div className=\"loading-wrap\" style={props.style}>\n      <div className={cls} />\n    </div>\n  );\n}\n"
  },
  {
    "name": "Viewer",
    "label": "Viewer",
    "dir": "src/components/ReactViewer/Viewer.tsx",
    "file": "src/components/ReactViewer/Viewer.tsx",
    "lang": "tsx",
    "lines": 40,
    "code": "import * as React from 'react';\nimport * as ReactDOM from 'react-dom';\nimport ViewerCore from './ViewerCore';\nimport ViewerProps from './ViewerProps';\n\nexport default (props: ViewerProps) => {\n  const defaultContainer = React.useRef<HTMLDivElement | undefined>(undefined);\n  const [container, setContainer] = React.useState(props.container);\n  const [init, setInit] = React.useState(false);\n\n  React.useEffect(() => {\n    defaultContainer.current = document.createElement('div');\n    document.body.appendChild(defaultContainer.current);\n    return () => {\n      if (defaultContainer.current) {\n        document.body.removeChild(defaultContainer.current);\n      }\n    };\n  }, []);\n\n  React.useEffect(() => {\n    if (props.visible && !init) {\n      setInit(true);\n    }\n  }, [props.visible, init]);\n\n  React.useEffect(() => {\n    if (props.container) {\n      setContainer(props.container);\n    } else {\n      setContainer(defaultContainer.current);\n    }\n  }, [props.container]);\n\n  if (!init || !container) {\n    return null;\n  }\n  return ReactDOM.createPortal(<ViewerCore {...props} />, container);\n};\n"
  },
  {
    "name": "ViewerCanvas",
    "label": "ViewerCanvas",
    "dir": "src/components/ReactViewer/ViewerCanvas.tsx",
    "file": "src/components/ReactViewer/ViewerCanvas.tsx",
    "lang": "tsx",
    "lines": 188,
    "code": "import * as React from 'react';\nimport emitter from '@/utils/emitter';\nimport Loading from './Loading';\nimport classnames from 'classnames';\n\nexport interface ViewerCanvasProps {\n  prefixCls: string;\n  imgSrc: string;\n  visible: boolean;\n  width: number;\n  height: number;\n  top: number;\n  left: number;\n  rotate: number;\n  onChangeImgState: (width: number, height: number, top: number, left: number) => void;\n  onResize: () => void;\n  zIndex: number;\n  scaleX: number;\n  scaleY: number;\n  loading: boolean;\n  drag: boolean;\n  container: HTMLElement;\n  onCanvasMouseDown: (e: React.MouseEvent<HTMLDivElement>) => void;\n}\n\nexport interface ViewerCanvasState {\n  isMouseDown?: boolean;\n  mouseX?: number;\n  mouseY?: number;\n}\n\nconst updateContainerEventName = 'UPDATE_CONTAINER';\n\nexport default function ViewerCanvas(props: ViewerCanvasProps) {\n  const isMouseDown = React.useRef(false);\n  const prePosition = React.useRef({\n    x: 0,\n    y: 0,\n  });\n  const [position, setPosition] = React.useState({\n    x: 0,\n    y: 0,\n  });\n\n  React.useEffect(() => {\n    return () => {\n      bindEvent(true);\n      bindWindowResizeEvent(true);\n      emitter.off(updateContainerEventName);\n    };\n  }, []);\n\n  React.useEffect(() => {\n    bindWindowResizeEvent();\n    emitter.on(updateContainerEventName, () => {\n      setTimeout(handleResize, 200);\n    });\n\n    return () => {\n      bindWindowResizeEvent(true);"
  },
  {
    "name": "ViewerCore",
    "label": "ViewerCore",
    "dir": "src/components/ReactViewer/ViewerCore.tsx",
    "file": "src/components/ReactViewer/ViewerCore.tsx",
    "lang": "tsx",
    "lines": 761,
    "code": "import * as React from 'react';\nimport './style/index.less';\nimport ViewerCanvas from './ViewerCanvas';\nimport ViewerNav from './ViewerNav';\nimport ViewerToolbar, { defaultToolbars } from './ViewerToolbar';\nimport ViewerProps, { ImageDecorator, ToolbarConfig } from './ViewerProps';\nimport Icon, { ActionType } from './Icon';\nimport * as constants from './constants';\nimport classnames from 'classnames';\n\nfunction noop() {}\n\n// const transitionDuration = 300;\n\nconst ACTION_TYPES = {\n  setVisible: 'setVisible',\n  setActiveIndex: 'setActiveIndex',\n  update: 'update',\n  clear: 'clear',\n};\n\nfunction createAction(type, payload) {\n  return {\n    type,\n    payload: payload || {},\n  };\n}\n\nexport interface ViewerCoreState {\n  visible?: boolean;\n  visibleStart?: boolean;\n  transitionEnd?: boolean;\n  activeIndex?: number;\n  width?: number;\n  height?: number;\n  top?: number;\n  left?: number;\n  rotate?: number;\n  imageWidth?: number;\n  imageHeight?: number;\n  scaleX?: number;\n  scaleY?: number;\n  loading?: boolean;\n  loadFailed?: boolean;\n  startLoading: boolean;\n}\n\nexport default (props: ViewerProps) => {\n  const {\n    visible = false,\n    onClose = noop,\n    images = [],\n    activeIndex = 0,\n    zIndex = 995,\n    drag = true,\n    attribute = true,\n    zoomable = true,\n    rotatable = true,\n    scalable = true,\n    onMaskClick = noop,"
  },
  {
    "name": "ViewerNav",
    "label": "ViewerNav",
    "dir": "src/components/ReactViewer/ViewerNav.tsx",
    "file": "src/components/ReactViewer/ViewerNav.tsx",
    "lang": "tsx",
    "lines": 47,
    "code": "import * as React from 'react';\nimport { ImageDecorator } from './ViewerProps';\n\nexport interface ViewerNavProps {\n  prefixCls: string;\n  images: ImageDecorator[];\n  activeIndex: number;\n  onChangeImg: (index: number) => void;\n}\n\nexport default function ViewerNav(props: ViewerNavProps) {\n  const { activeIndex = 0 } = props;\n\n  function handleChangeImg(newIndex) {\n    if (activeIndex === newIndex) {\n      return;\n    }\n    props.onChangeImg(newIndex);\n  }\n\n  let marginLeft = `calc(50% - ${activeIndex + 1} * 31px)`;\n  let listStyle = {\n    marginLeft: marginLeft,\n  };\n\n  return (\n    <div className={`${props.prefixCls}-navbar`}>\n      <ul\n        className={`${props.prefixCls}-list ${props.prefixCls}-list-transition`}\n        style={listStyle}\n      >\n        {props.images.map((item, index) => (\n          <li\n            key={index}\n            className={index === activeIndex ? 'active' : ''}\n            onClick={() => {\n              handleChangeImg(index);\n            }}\n          >\n            <img src={item.src} alt={item.alt} />\n          </li>\n        ))}\n      </ul>\n    </div>\n  );\n}\n"
  },
  {
    "name": "ViewerToolbar",
    "label": "ViewerToolbar",
    "dir": "src/components/ReactViewer/ViewerToolbar.tsx",
    "file": "src/components/ReactViewer/ViewerToolbar.tsx",
    "lang": "tsx",
    "lines": 143,
    "code": "import * as React from 'react';\nimport Icon, { ActionType } from './Icon';\nimport { ToolbarConfig } from './ViewerProps';\n\nexport interface ViewerToolbarProps {\n  prefixCls: string;\n  onAction: (config: ToolbarConfig) => void;\n  alt: string;\n  width: number;\n  height: number;\n  attribute: boolean;\n  zoomable: boolean;\n  rotatable: boolean;\n  scalable: boolean;\n  changeable: boolean;\n  downloadable: boolean;\n  noImgDetails: boolean;\n  toolbars: ToolbarConfig[];\n  activeIndex: number;\n  count: number;\n  showTotal: boolean;\n}\n\nexport const defaultToolbars: ToolbarConfig[] = [\n  {\n    key: 'zoomIn',\n    actionType: ActionType.zoomIn,\n  },\n  {\n    key: 'zoomOut',\n    actionType: ActionType.zoomOut,\n  },\n  {\n    key: 'prev',\n    actionType: ActionType.prev,\n  },\n  {\n    key: 'reset',\n    actionType: ActionType.reset,\n  },\n  {\n    key: 'next',\n    actionType: ActionType.next,\n  },\n  {\n    key: 'rotateLeft',\n    actionType: ActionType.rotateLeft,\n  },\n  {\n    key: 'rotateRight',\n    actionType: ActionType.rotateRight,\n  },\n  {\n    key: 'scaleX',\n    actionType: ActionType.scaleX,\n  },\n  {\n    key: 'scaleY',\n    actionType: ActionType.scaleY,\n  },"
  },
  {
    "name": "ConnectedRichTable",
    "label": "ConnectedRichTable",
    "dir": "src/components/RichTable/ConnectedRichTable.tsx",
    "file": "src/components/RichTable/ConnectedRichTable.tsx",
    "lang": "tsx",
    "lines": 318,
    "code": "import React, { useMemo, useCallback, useRef, useEffect } from 'react';\nimport { connect } from 'dva';\nimport moment from 'moment';\nimport { Modal } from 'antd';\nimport { formatMessage } from 'umi/locale';\nimport { Tag } from '@/entities/Tag';\nimport { ExamStatus } from '@/entities/ExamStatus';\nimport { SimpleQueryParam, ISearchItem } from '@/entities/QueryParam';\nimport { mergeSearchItems } from './utils';\nimport { suidTmplFunc, TableType } from '.';\nimport Table, { ITableProp } from './Table';\nimport { TableStateRef } from './Table/TableState';\nimport { ConectedProps, Dispatch } from '@/types';\nimport { call } from '@/utils/utils';\nimport {\n  useExamChange,\n  useExamChangedMsg,\n  useAddTopMessage,\n  useRemoveTopMessage,\n} from '@/services/stomp';\nimport { IQueryParam } from '@/entities/QueryParam';\n\ninterface IConnectedRichTableProps extends ITableProp {\n  /**\n   * 是否开启静默模式，默认为true\n   */\n  silent?: boolean;\n\n  /**\n   * 是否开启自动同步，开启后，会根据jms自动更新\n   */\n  autoSync?: boolean;\n\n  /**\n   * 查询验证后触发的事件\n   */\n  onQueryParamValidated?: (valid: boolean) => void;\n}\n\ninterface IExamStatus {\n  name: string;\n  value: string;\n}\n\ninterface IReduxProps extends IConnectedRichTableProps {\n  examStatuses: IExamStatus[];\n  modalityTypes: string[];\n  advancedSearchInterval: number;\n  advancedSearchDBIndexedColumnTag: string;\n}\n\ntype IProps = ConectedProps<IReduxProps>;\n\nfunction genQueryParam(\n  examStatuses: IExamStatus[],\n  queryParam: IQueryParam,\n  modalityTypes: string[],\n  type: TableType,\n) {\n  const ignoreTableTypes = [TableType.examHistoryTable, TableType.reportEditHistoryTable];"
  },
  {
    "name": "RichTable",
    "label": "RichTable",
    "dir": "src/components/RichTableHooks/RichTable.js",
    "file": "src/components/RichTableHooks/RichTable.js",
    "lang": "js",
    "lines": 603,
    "code": "/* eslint-disable no-shadow */\n/* eslint-disable react-hooks/exhaustive-deps */\n/* eslint-disable prefer-destructuring */\n/* eslint-disable radix */\n/* eslint-disable no-param-reassign */\n/* eslint-disable react/no-unused-state */\nimport React, { useState, useMemo, useCallback, useEffect } from 'react';\nimport { connect } from 'dva';\nimport { formatMessage } from 'umi/locale';\nimport { cloneDeep } from 'lodash';\nimport { DataTable } from 'primereact/datatable';\nimport { Column } from 'primereact/column';\nimport { MultiSelect } from 'primereact/multiselect';\nimport { Icon } from 'antd';\nimport IconBtn, { Markup, ScanRequestNote, FileCircle, LungCircleQC } from '@/icons/';\nimport FixedInput from '@/components/FixedInput';\nimport { Tag } from '@/entities/Tag';\nimport { colorColumnTemplate, wrapRowClassName, richtableRowClassName } from '@/entities/colorRule';\nimport { IS_RELEASED } from '@/utils/constants';\nimport { url } from '@/utils/utils';\nimport { FollowUpTableType } from '@/components/RichTableHooks';\nimport { createHook } from '@/utils/userStatus';\nimport { useStompMsgForExam, useStompToAddTopMessage, useStompToRemoveTopMessage } from './utils';\nimport { calcChangedSortCols } from './SortOrder';\n\nimport styles from './RichTable.less';\n\nconst useWatcher = createHook();\n\nconst multiSelectHeaderFiled = Symbol('multiSelectHeaderFiled').toString();\n\nconst isValidEvent = (e, field) =>\n  e && (Array.isArray(e[field]) ? e[field].every(item => !!item) : !!e[field]);\n\nconst mapStateToProps = ({ richTable, routing }, ownProps) => {\n  const tableProps = richTable.pool[ownProps.tableName];\n  return {\n    tableProps,\n    changed: JSON.stringify(tableProps),\n    pathname: routing.location.pathname,\n  };\n};\n\nconst mapDispatchToProps = dispatch => ({\n  loadTableData: (tableName, colFields = []) => {\n    dispatch({\n      type: 'richTable/loadTableData',\n      payload: {\n        tableName,\n        colFields,\n      },\n    });\n  },\n  pageChange: (tableName, colFields = []) => {\n    dispatch({\n      type: 'richTable/pageChange',\n      payload: {\n        tableName,\n        colFields,\n      },"
  },
  {
    "name": "SortOrder",
    "label": "订单管理",
    "dir": "src/components/RichTableHooks/SortOrder.js",
    "file": "src/components/RichTableHooks/SortOrder.js",
    "lang": "js",
    "lines": 32,
    "code": "/**\n * 排序方式，1表示升序，-1表示降序，0表示不排序\n */\nconst nextStateMap = {\n  1: -1,\n  '-1': 0,\n  0: 1,\n};\n\nexport function nextState(prevState) {\n  const pState = prevState || 0;\n  return nextStateMap[String(pState)];\n}\n\nexport function calcChangedSortCols(newSortCols, currentSortCols) {\n  for (let i = 0, len = newSortCols.length; i < len; i += 1) {\n    const newSortCol = newSortCols[i];\n    const { field, order } = newSortCol;\n    const currSortCol = currentSortCols.find(c => c.field === field);\n    if (currSortCol) {\n      if (order !== currSortCol.order) {\n        newSortCol.order = nextState(currSortCol.order);\n        if (newSortCol.order === 0) {\n          newSortCols.splice(i, 1);\n        }\n        return newSortCols.map(s => ({ ...s }));\n      }\n    }\n  }\n  return newSortCols;\n}\n"
  },
  {
    "name": "NaturalTpl",
    "label": "NaturalTpl",
    "dir": "src/components/SrTemplate/NaturalTpl.tsx",
    "file": "src/components/SrTemplate/NaturalTpl.tsx",
    "lang": "tsx",
    "lines": 11,
    "code": "import React from 'react';\nimport { NaturalTplHtml, INaturalTplProps } from '@/entities/StructureReport';\n\nexport { NaturalTplHtml };\n\nexport function NaturalTpl({ datas, value }: INaturalTplProps) {\n  const txt = NaturalTplHtml({ datas, value });\n\n  return <div dangerouslySetInnerHTML={{ __html: txt }} />;\n}\n"
  },
  {
    "name": "Node",
    "label": "Node",
    "dir": "src/components/SrTemplate/Node.tsx",
    "file": "src/components/SrTemplate/Node.tsx",
    "lang": "tsx",
    "lines": 181,
    "code": "import React, { CSSProperties, useEffect, useMemo } from 'react';\nimport { Button } from 'antd';\nimport Cn from 'classnames';\nimport {\n  CtrlValue,\n  NodeValue,\n  nodeValue2CtrlValue,\n  ReportNodeType,\n  ReportNode,\n  getNodeValidation,\n} from '@/entities/StructureReport';\nimport { call } from '@/utils/utils';\nimport Ctrl from './Ctrl';\nimport { useTemplateValue } from './Store';\nimport { genRepeatKey } from '@/entities/StructureReport/utils';\n\nconst paddingUnit = 1;\n\ninterface IProps {\n  data: ReportNode;\n  level?: number;\n  active?: boolean;\n  highLight?: boolean;\n  repeatNodeId?: string;\n  order?: number;\n  value?: Empty<NodeValue[]>;\n  onChange?: (\n    node: ReportNode,\n    ctrlValues?: Empty<CtrlValue[]>,\n    repeatNodeId?: string,\n    order?: number,\n  ) => void;\n  onRepeatNode?: (node: ReportNode) => void;\n  onRemoveRepeatNode?: (repeatNodeId?: string, order?: number) => void;\n}\n\ninterface IRepeatBtnsProps {\n  node: ReportNode;\n  repeatNodeId?: string;\n  order?: number;\n  onRepeatNode?: (node: ReportNode) => void;\n  onRemoveRepeatNode?: (repeatNodeId?: string, order?: number) => void;\n}\n\nfunction RepeatBtn({ node, repeatNodeId, onRepeatNode }: IRepeatBtnsProps) {\n  const [{ printable, disabled }] = useTemplateValue();\n  const { isRepeatable } = node;\n\n  if (disabled || !isRepeatable || repeatNodeId) {\n    return null;\n  }\n\n  function addRepeatNodeHandle() {\n    call(onRepeatNode, node);\n  }\n\n  return (\n    <div className={Cn({ repeatPart: true, printable })}>\n      <Button onClick={addRepeatNodeHandle} type=\"link\" size=\"small\" icon=\"plus\" />\n    </div>"
  },
  {
    "name": "ShakedTpl",
    "label": "ShakedTpl",
    "dir": "src/components/SrTemplate/ShakedTpl.tsx",
    "file": "src/components/SrTemplate/ShakedTpl.tsx",
    "lang": "tsx",
    "lines": 109,
    "code": "import React, { useMemo } from 'react';\nimport { Empty } from 'antd';\nimport Template from '.';\nimport { nodeValueIsEmpty } from '@/entities/StructureReport';\nimport ReportNode from '@/entities/StructureReport/ReportNode';\nimport {\n  TemplateValue,\n  getNodeValues,\n  genRepeatKey,\n  getRepeatOrdersById,\n} from '@/entities/StructureReport/utils';\n\ninterface ITplProps {\n  datas: ReportNode[];\n  value?: Empty<TemplateValue>;\n  highLights?: string[];\n  printable?: boolean;\n}\n\nfunction treeShaking(\n  trees: ReportNode[],\n  value: Empty<TemplateValue>,\n  repeatNodeId?: string,\n  order?: number,\n): { nodes: ReportNode[]; value: TemplateValue } {\n  const resultTree: ReportNode[] = [];\n  let resultValue: TemplateValue = {};\n\n  if (!trees || trees.length < 1 || !value || Object.keys(value).length < 1) {\n    return { nodes: resultTree, value: resultValue };\n  }\n\n  trees.forEach(node => {\n    const { children, id, isRepeatable } = node;\n    const key = genRepeatKey(id, repeatNodeId, order);\n\n    const newNode: ReportNode = { ...node, id: key, children: [] };\n\n    let valid = false;\n\n    const nodeValue = getNodeValues(value, id, repeatNodeId, order);\n\n    const isEmptyNode = nodeValueIsEmpty(nodeValue);\n    if (!isEmptyNode) {\n      valid = true;\n\n      resultValue[key] = nodeValue;\n    }\n\n    const { nodes: childNode, value: childValue } = treeShaking(\n      children,\n      value,\n      repeatNodeId,\n      order,\n    );\n\n    if (childNode.length > 0) {\n      valid = true;\n      newNode.children = childNode;\n      resultValue = { ...resultValue, ...childValue };"
  },
  {
    "name": "Template",
    "label": "Template",
    "dir": "src/components/SrTemplate/Template.tsx",
    "file": "src/components/SrTemplate/Template.tsx",
    "lang": "tsx",
    "lines": 18,
    "code": "import React from 'react';\nimport './srTemplate.less';\nimport { TemplateValueProvider } from './Store';\nimport Tree, { IContainerProps } from './Tree';\nimport ClassNames from 'classnames';\n\nexport type ITplProps = IContainerProps & { classNames?: string };\n\nexport default function Template({ classNames, ...props }: ITplProps) {\n  return (\n    <div className={ClassNames('srTemplateContainer', classNames)}>\n      <TemplateValueProvider>\n        <Tree {...props} />\n      </TemplateValueProvider>\n    </div>\n  );\n}\n"
  },
  {
    "name": "PrinterSetting",
    "label": "系统设置",
    "dir": "src/components/SystemSetting/PrinterSetting.js",
    "file": "src/components/SystemSetting/PrinterSetting.js",
    "lang": "js",
    "lines": 106,
    "code": "import React, { PureComponent } from 'react';\nimport { Form, InputNumber, Select } from 'antd';\nimport { formatMessage } from 'umi/locale';\nimport styles from './index.less';\n\nconst FormItem = Form.Item;\nconst { Option } = Select;\n\nclass PrinterSetting extends PureComponent {\n  resetFields = () => {\n    this.props.form.resetFields();\n  };\n\n  submit = async () => {\n    const { form } = this.props;\n    form.validateFields((err, fieldsValue) => {\n      if (err) return;\n      this.props.submit(fieldsValue);\n    });\n  };\n\n  render() {\n    const {\n      printers,\n      printerLoadErrMsg,\n      config: {\n        barcodePrinter,\n        reportPrinter,\n        reservationPrinter,\n        reportCopies,\n        barcodeCopies,\n        reservationCopies,\n      },\n      form: { getFieldDecorator },\n    } = this.props;\n    return (\n      <div className={styles.leftRight}>\n        <Form layout=\"vertical\">\n          <FormItem label={formatMessage({ id: 'BARCODE_DEFAULT_PRINTER' })}>\n            {getFieldDecorator('barcodePrinter', {\n              initialValue: barcodePrinter,\n            })(\n              <Select>\n                {printers.map(printerName => (\n                  <Option key={printerName} value={printerName}>\n                    {printerName}\n                  </Option>\n                ))}\n              </Select>,\n            )}\n          </FormItem>\n\n          <FormItem label={formatMessage({ id: 'BARCODE_COPIES' })}>\n            {getFieldDecorator('barcodeCopies', {\n              initialValue: barcodeCopies,\n            })(<InputNumber min={0} step={1} type=\"number\" />)}\n          </FormItem>\n\n          <FormItem label={formatMessage({ id: 'REPORT_DEFAULT_PRINTER' })}>\n            {getFieldDecorator('reportPrinter', {"
  },
  {
    "name": "ScannerSetting",
    "label": "系统设置",
    "dir": "src/components/SystemSetting/ScannerSetting.js",
    "file": "src/components/SystemSetting/ScannerSetting.js",
    "lang": "js",
    "lines": 95,
    "code": "import React, { PureComponent } from 'react';\nimport { Form, Select, Input } from 'antd';\nimport { formatMessage } from 'umi/locale';\nimport styles from './index.less';\n\nconst FormItem = Form.Item;\nconst { Option } = Select;\n\nclass ScannerSetting extends PureComponent {\n  resetFields = () => {\n    this.props.form.resetFields();\n  };\n\n  submit = async () => {\n    const { form } = this.props;\n    form.validateFields((err, fieldsValue) => {\n      if (err) {\n        // console.log('error: ', err);\n        return;\n      }\n      this.props.submit(fieldsValue);\n    });\n  };\n\n  handleScannerChange = value => {\n    this.props.onScannerChange(value);\n  };\n\n  getResolution = (resolution = {}, resolutions) => {\n    if (resolution.id || resolution.id === 0) {\n      return resolution.id;\n    }\n    const selectRcIndex = resolutions.findIndex(\n      re => resolution.width === re.MaxSizeX && resolution.height === re.MaxSizeY,\n    );\n\n    let index = '';\n    if (selectRcIndex !== -1) {\n      index = selectRcIndex + 1;\n    }\n    return index;\n  };\n\n  render() {\n    const {\n      prefix,\n      scanners = [],\n      resolutions = [],\n      config: { currentScanner = {}, resolution = {} },\n      form: { getFieldDecorator },\n    } = this.props;\n    return (\n      <div className={styles.leftRight}>\n        <Form layout=\"vertical\">\n          <FormItem label={formatMessage({ id: 'system.scan.scanner' })}>\n            {getFieldDecorator('scannerId', {\n              initialValue: currentScanner.id,\n            })(\n              <Select onChange={this.handleScannerChange}>\n                {scanners.map(o => ("
  },
  {
    "name": "WebvideoSetting",
    "label": "系统设置",
    "dir": "src/components/SystemSetting/WebvideoSetting.js",
    "file": "src/components/SystemSetting/WebvideoSetting.js",
    "lang": "js",
    "lines": 104,
    "code": "import React, { PureComponent } from 'react';\nimport { Form, Select, InputNumber } from 'antd';\nimport { formatMessage } from 'umi/locale';\nimport styles from './index.less';\n\nconst FormItem = Form.Item;\nconst { Option } = Select;\n\nclass WebvideoSetting extends PureComponent {\n  resetFields = () => {\n    this.props.form.resetFields();\n  };\n\n  submit = async () => {\n    const { form } = this.props;\n    form.validateFields((err, fieldsValue) => {\n      if (err) {\n        // console.log('error: ', err);\n        return;\n      }\n      this.props.submit(fieldsValue);\n    });\n  };\n\n  handleWebcamChange = value => {\n    this.props.onWebcamChange(value);\n  };\n\n  getResolution = (resolution = {}, resolutions) => {\n    if (resolution.id || resolution.id === 0) {\n      return resolution.id;\n    }\n    const selectRcIndex = resolutions.findIndex(\n      re => resolution.width === re.MaxSizeX && resolution.height === re.MaxSizeY,\n    );\n    let index = '';\n    if (selectRcIndex !== -1) {\n      index = selectRcIndex + 1;\n    }\n    return index;\n  };\n\n  render() {\n    const {\n      webcams = [],\n      resolutions = [],\n      config: { currentWebcam = {}, resolution = {}, frameRate },\n      form: { getFieldDecorator },\n    } = this.props;\n    let rate;\n    if (!frameRate) {\n      const target =\n        resolutions.find(\n          rs => rs.MaxSizeX === resolution.width && rs.MaxSizeY === resolution.height,\n        ) || {};\n      rate = target.MaxFPS;\n    }\n    return (\n      <div className={styles.leftRight}>\n        <Form layout=\"vertical\">"
  },
  {
    "name": "BackendTdValue",
    "label": "BackendTdValue",
    "dir": "src/components/TdValue/BackendTdValue.js",
    "file": "src/components/TdValue/BackendTdValue.js",
    "lang": "js",
    "lines": 70,
    "code": "import React, { PureComponent } from 'react';\nimport { connect } from 'dva';\nimport { trans } from './utils';\n\nconst rawPassTemplateDefName = [\n  'postExamApproveDate',\n  'postExamReportDate',\n  'postExamReportTime',\n  'postExamApproveTime',\n];\n@connect(({ reportTableData: { info, inputInfo, ...reportData }, editReport }) => ({\n  templateContentList: info,\n  templateInputList: inputInfo,\n  doubleBlindQc: editReport.doubleBlindQc,\n  reportData,\n}))\nexport default class Tdvalue extends PureComponent {\n  render() {\n    const {\n      item: { value, definedName },\n      templateContentList,\n      templateInputList,\n      doubleBlindQc,\n      renderMode,\n      reportData,\n    } = this.props;\n\n    const contentItem = templateContentList[definedName] || {};\n    const inputItem = templateInputList[definedName] || {};\n\n    const { value: definedContentValue } = contentItem;\n    const { value: definedInputValue } = inputItem;\n\n    let renderValue;\n    let style;\n\n    if (renderMode && rawPassTemplateDefName.indexOf(definedName) > -1) {\n      renderValue = definedContentValue || reportData[definedName] || `\\${${definedName}}`;\n    } else {\n      const itemValue = definedInputValue || definedContentValue;\n\n      renderValue = itemValue === undefined ? value : itemValue;\n\n      style = {\n        display: 'inline-block',\n        wordBreak: 'break-all',\n        whiteSpace: 'pre-wrap',\n      };\n\n      // 默认值dicom标记了此处为测量值，如果没保存过，renderValue没被复写，此处可以通过value === 'dicom' 判断是否为初始测量值字段。\n      if (renderValue === 'dicom') {\n        renderValue = '';\n      } else {\n        renderValue = trans(renderValue);\n      }\n    }\n\n    const doubleBlindTag = doubleBlindQc.includes(definedName) ? definedName : undefined;\n\n    return ("
  },
  {
    "name": "CreateCalm",
    "label": "CreateCalm",
    "dir": "src/pages/Nurse/Components/calm/CreateCalm.js",
    "file": "src/pages/Nurse/Components/calm/CreateCalm.js",
    "lang": "js",
    "lines": 61,
    "code": "import React from 'react';\nimport { connect } from 'dva';\nimport { Button } from 'antd';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport { getPropValues, NurseTableType } from '@/components/RichTableHooks';\nimport { Tag } from '@/entities/Tag';\nimport { ExamStatus } from '@/entities/ExamStatus';\nimport { stringEquals } from '@/utils/utils';\nimport styled from './index.less';\n\nconst mapStateToProps = ({ richTable, routing }) => ({\n  ...richTable,\n  location: routing.location,\n});\n\nconst mapDispatchToProps = dispatch => ({\n  createCalm: () => {\n    dispatch({\n      type: 'nurse/createCalm',\n    });\n  },\n});\n\nconst CreateCalm = props => {\n  const createCalm = () => {\n    props.createCalm();\n  };\n  const { menuType, location, pool, menuNameOut } = props;\n  const { selectedRecords = [] } = getPropValues(\n    location,\n    menuType,\n    pool,\n    menuNameOut,\n    NurseTableType.query,\n    'selectedRecords',\n  );\n\n  let buttonDisabled = selectedRecords.length === 0;\n  if (selectedRecords.length) {\n    const patientIntraID = selectedRecords[0][Tag.patientIntraID];\n    const otherPatientRecord = selectedRecords.find(\n      record => record[Tag.patientIntraID] !== patientIntraID,\n    );\n    const uncheckedExams = selectedRecords.find(\n      record => !stringEquals(record[Tag.originExamStatus], ExamStatus.arrived),\n    );\n    buttonDisabled = !!otherPatientRecord || !!uncheckedExams;\n  }\n  return (\n    <Button\n      className={styled.buttonContainer}\n      disabled={buttonDisabled}\n      onClick={() => createCalm()}\n    >\n      {formatMessage({ id: 'nurse.calm.enter' })}\n    </Button>\n  );\n};\n\nexport default connect(mapStateToProps, mapDispatchToProps)(CreateCalm);"
  },
  {
    "name": "ToolBar",
    "label": "ToolBar",
    "dir": "src/pages/Nurse/Components/medicalRecord/ToolBar.tsx",
    "file": "src/pages/Nurse/Components/medicalRecord/ToolBar.tsx",
    "lang": "tsx",
    "lines": 42,
    "code": "import React, { useCallback, useMemo } from 'react';\nimport { connect } from 'dva';\nimport { formatMessage } from 'umi/locale';\nimport ToolBar from '@/components/ToolBar';\n\nfunction Toolbar({ dispatch }: any) {\n  const onSave = useCallback(() => {\n    dispatch({\n      type: 'nurse/updateMedicalRecord',\n    });\n  }, []);\n  const onNew = useCallback(() => {\n    dispatch({\n      type: 'nurse/updateState',\n      payload: {\n        currentMedicalRecord: {},\n      },\n    });\n  }, []);\n\n  const buttonList = useMemo(() => {\n    const itemList = [\n      {\n        name: formatMessage({ id: 'common.new' }),\n        onClick: onNew,\n        disabled: false,\n      },\n      {\n        name: formatMessage({ id: 'common.save' }),\n        onClick: onSave,\n        disabled: false,\n        type: 'primary',\n      },\n    ];\n    return itemList;\n  }, []);\n\n  return <ToolBar buttonList={buttonList} />;\n}\n\nexport default connect(() => ({}))(Toolbar);\n"
  },
  {
    "name": "ExportBtn",
    "label": "ExportBtn",
    "dir": "src/pages/Reports/components/ExportBtn.tsx",
    "file": "src/pages/Reports/components/ExportBtn.tsx",
    "lang": "tsx",
    "lines": 31,
    "code": "import React, { useCallback } from 'react';\nimport { Feature, includeFeature } from '@/entities/Feature';\nimport ActiveButton from '@/components/ActiveButton';\nimport { exportTable } from '@/pages/Reports/utils';\nimport { TableType } from '@/components/RichTable';\nimport { formatMessage } from 'umi/locale';\n\ninterface IProps {\n  tableType: TableType;\n  forceRender?: boolean;\n}\n\nfunction useExportTable(tableType: TableType) {\n  return useCallback(() => exportTable(tableType), [tableType]);\n}\n\nexport function ExportBtn({ tableType, forceRender = false }: IProps) {\n  const exportTableData = useExportTable(tableType);\n  return includeFeature(Feature.WorkstationQueryExport) || forceRender ? (\n    <ActiveButton\n      type=\"dashed\"\n      activeFunc={exportTableData}\n      activeText={formatMessage({ id: 'report.exporting' })}\n      completeText={formatMessage({ id: 'report.export-complete' })}\n      interval={4}\n    >\n      {formatMessage({ id: 'reprot.export-data' })}\n    </ActiveButton>\n  ) : null;\n}\n"
  },
  {
    "name": "Layout",
    "label": "Layout",
    "dir": "src/pages/Reports/components/Layout.tsx",
    "file": "src/pages/Reports/components/Layout.tsx",
    "lang": "tsx",
    "lines": 45,
    "code": "import React, { useCallback } from 'react';\nimport { connect } from 'dva';\nimport { Dispatch } from '@/types';\nimport UpDownLayout, { IExpendState } from '@/components/UpDownLayout';\n\nconst defaultExpandedSide = {\n  topSide: false,\n  bottomSide: false,\n};\n\ninterface IProps {\n  expandedSide?: IExpendState;\n  dispatch: Dispatch;\n  topSide: JSX.Element;\n  bottomSide: JSX.Element;\n}\n\nfunction useExpandedSideChangeHandle(dispatch: Dispatch) {\n  return useCallback(\n    (expandedSide: IExpendState) => {\n      dispatch({\n        type: 'workStationSetting/saveCurrentWSSetting',\n        payload: { expandedSide },\n      });\n    },\n    [dispatch],\n  );\n}\n\nfunction BaseLayout({ expandedSide, dispatch, topSide, bottomSide }: IProps) {\n  return (\n    <UpDownLayout\n      expandState={expandedSide}\n      onExpandChanged={useExpandedSideChangeHandle(dispatch)}\n      topSide={topSide}\n      bottomSide={bottomSide}\n    />\n  );\n}\n\nexport const Layout = connect(({ workStationSetting, workStation }: any) => ({\n  expandedSide:\n    workStationSetting[workStation.current?.settingName]?.expandedSide ?? defaultExpandedSide,\n}))(BaseLayout);\n"
  },
  {
    "name": "GroupContent",
    "label": "GroupContent",
    "dir": "src/pages/StructureReportEditor/Template/Structure/components/GroupContent.js",
    "file": "src/pages/StructureReportEditor/Template/Structure/components/GroupContent.js",
    "lang": "js",
    "lines": 51,
    "code": "/* eslint-disable no-param-reassign */\nimport React from 'react';\nimport { connect } from 'dva';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport { Checkbox } from 'antd';\n\nimport ItemContent from './ItemContent';\n\nimport styles from './index.less';\n\nconst GroupContent = ({ tempNode, dispatch }) => {\n  const handleChange = (e, field) => {\n    const {\n      target: { checked },\n    } = e;\n\n    const newTempNode = {\n      ...tempNode,\n      [field]: checked,\n    };\n\n    dispatch({\n      type: 'reportStructure/updateState',\n      payload: {\n        tempNode: newTempNode,\n      },\n    });\n  };\n\n  return (\n    <>\n      <div className={styles.rowClass} style={{ justifyContent: 'space-between' }}>\n        <div className={styles.sectionLable}>{formatMessage({ id: 'sr.edit.group-setting' })}</div>\n        <div>\n          <Checkbox checked={tempNode.lineBreak} onChange={e => handleChange(e, 'lineBreak')}>\n            {formatMessage({ id: 'sr.edit.group-new-line' })}\n          </Checkbox>\n          <Checkbox checked={tempNode.isEmptyGroup} onChange={e => handleChange(e, 'isEmptyGroup')}>\n            {formatMessage({ id: 'sr.edit.empty-group' })}\n          </Checkbox>\n        </div>\n      </div>\n      <ItemContent />\n    </>\n  );\n};\n\nexport default connect(({ reportStructure }) => ({\n  tempNode: reportStructure.tempNode,\n}))(GroupContent);\n"
  },
  {
    "name": "GroupSection",
    "label": "GroupSection",
    "dir": "src/pages/StructureReportEditor/Template/Structure/components/GroupSection.js",
    "file": "src/pages/StructureReportEditor/Template/Structure/components/GroupSection.js",
    "lang": "js",
    "lines": 23,
    "code": "import React from 'react';\nimport { connect } from 'dva';\n\nimport { ReportNodeType } from '@/entities/StructureReport/ReportNode';\n\nimport SetGroupParentNode from './SetGroupParentNode';\nimport GroupContent from './GroupContent';\n\nconst GroupSection = ({ tempNode, nodeMap }) => (\n  <>\n    {nodeMap[tempNode.parentId] && nodeMap[tempNode.parentId].type === ReportNodeType.section && (\n      <SetGroupParentNode />\n    )}\n\n    <GroupContent />\n  </>\n);\n\nexport default connect(({ reportStructure: { tempNode, nodeMap } }) => ({\n  tempNode,\n  nodeMap,\n}))(GroupSection);\n"
  },
  {
    "name": "ItemContent",
    "label": "ItemContent",
    "dir": "src/pages/StructureReportEditor/Template/Structure/components/ItemContent.js",
    "file": "src/pages/StructureReportEditor/Template/Structure/components/ItemContent.js",
    "lang": "js",
    "lines": 727,
    "code": "/* eslint-disable no-param-reassign */\nimport React, { useMemo, useState } from 'react';\nimport { connect } from 'dva';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport { Input, Radio, Select, Button, Popconfirm, Checkbox, InputNumber } from 'antd';\nimport classNames from 'classnames';\nimport { uuid } from '@/utils';\n\nimport { ReportNodeType, NodeInputType } from '@/entities/StructureReport/ReportNode';\nimport SupSpan from '@/components/SupSpan';\n\nimport styles from './index.less';\n\nconst { Option } = Select;\n\nconst StateOptions = [\n  {\n    id: 1,\n    label: formatMessage({ id: 'common.normal' }),\n    value: 1,\n  },\n  {\n    id: 2,\n    label: formatMessage({ id: 'common.abnormal' }),\n    value: 2,\n  },\n];\n\nconst ItemContent = ({ tempNode, nodeType, dispatch, showNodeModal, units }) => {\n  const {\n    isEmptyGroup = false,\n    name,\n    medicalTag,\n    inputType = [],\n    inputOptions = [],\n    inputUnit,\n    natureLang,\n    separat,\n    spaceMark,\n    type,\n    groupPrefix = '',\n    groupSuffix = '',\n    presetValueUpper,\n    presetValueLower,\n    srKey,\n    required,\n  } = tempNode;\n\n  const [selectedOption, setSelectedOption] = useState(undefined);\n  const [showEditSection, setShowEditSection] = useState(false);\n  const [isAdd, setIsAdd] = useState(true);\n  const [currentEditOptionInput, setCurrentEditOptionInput] = useState(undefined);\n  const [currentEditOptionState, setCurrentEditOptionState] = useState(undefined);\n  const [currentEditOptionEditable, setCurrentEditOptionEditable] = useState(false);\n  const [currentEditOptionNormalNatureLang, setCurrentEditOptionNormalNatureLang] = useState('');\n  const [isValidSRKey, setIsValidSRKey] = useState(true);\n\n  const handleChange = (key, value, prevInputType) => {\n    if (key) {\n      const newTempNode = {"
  },
  {
    "name": "ItemSection",
    "label": "ItemSection",
    "dir": "src/pages/StructureReportEditor/Template/Structure/components/ItemSection.js",
    "file": "src/pages/StructureReportEditor/Template/Structure/components/ItemSection.js",
    "lang": "js",
    "lines": 8,
    "code": "import React from 'react';\n\nimport ItemContent from './ItemContent';\n\nconst ItemSection = () => <ItemContent />;\n\nexport default ItemSection;\n"
  },
  {
    "name": "NodeModal",
    "label": "示例",
    "dir": "src/pages/StructureReportEditor/Template/Structure/components/NodeModal.js",
    "file": "src/pages/StructureReportEditor/Template/Structure/components/NodeModal.js",
    "lang": "js",
    "lines": 139,
    "code": "import React, { useMemo } from 'react';\nimport { connect } from 'dva';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport { Modal } from 'antd';\nimport { EditOutlined, PlusOutlined } from '@ant-design/icons';\nimport { NewSectionNodeIcon, NewGroupNodeIcon } from '@/icons';\n\nimport { ReportNodeType } from '@/entities/StructureReport/ReportNode';\nimport SectionContent from './SectionContent';\nimport GroupSection from './GroupSection';\nimport ItemSection from './ItemSection';\n\nimport styles from './index.less';\n\nconst NodeModal = ({\n  showNodeModal,\n  isAddNode,\n  nodeType,\n  dispatch,\n  loading,\n  tempNode,\n  isOkDisabled,\n}) => {\n  const closeModal = () => {\n    dispatch({\n      type: 'reportStructure/updateState',\n      payload: {\n        showNodeModal: false,\n      },\n    });\n  };\n\n  const updateNode = () => {\n    dispatch({\n      type: `reportStructure/${isAddNode ? 'add' : 'update'}Node`,\n    });\n\n    closeModal();\n  };\n\n  const modalTitle = useMemo(() => {\n    let title = null;\n    if (isAddNode) {\n      if (nodeType === ReportNodeType.section) {\n        title = (\n          <>\n            <NewSectionNodeIcon className={styles.modalTitleIcon} />\n            &nbsp;&nbsp; {formatMessage({ id: 'sr.edit.new-section' })}\n          </>\n        );\n      } else if (nodeType === ReportNodeType.group) {\n        title = (\n          <>\n            <NewGroupNodeIcon className={styles.modalTitleIcon} />\n            &nbsp;&nbsp; {formatMessage({ id: 'sr.edit.new-group' })}\n          </>\n        );\n      } else if (nodeType === ReportNodeType.item) {\n        title = (\n          <>"
  },
  {
    "name": "SectionContent",
    "label": "SectionContent",
    "dir": "src/pages/StructureReportEditor/Template/Structure/components/SectionContent.js",
    "file": "src/pages/StructureReportEditor/Template/Structure/components/SectionContent.js",
    "lang": "js",
    "lines": 73,
    "code": "/* eslint-disable no-param-reassign */\nimport React from 'react';\nimport { connect } from 'dva';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport classNames from 'classnames';\nimport { Input, Checkbox } from 'antd';\n\nimport styles from './index.less';\n\nconst SectionContent = ({ tempNode, dispatch }) => {\n  const { name, isRepeatable = false } = tempNode;\n\n  const handleChange = (key, value) => {\n    const newTempNode = {\n      ...tempNode,\n      [key]: value,\n    };\n\n    dispatch({\n      type: 'reportStructure/updateState',\n      payload: {\n        tempNode: newTempNode,\n      },\n    });\n  };\n\n  const handleBlur = (key, value) => {\n    if (typeof value === 'string') {\n      value = value.trim();\n    }\n\n    const newTempNode = {\n      ...tempNode,\n      [key]: value,\n    };\n\n    dispatch({\n      type: 'reportStructure/updateState',\n      payload: {\n        tempNode: newTempNode,\n      },\n    });\n  };\n\n  return (\n    <>\n      <div className={styles.rowClass}>\n        <div className={classNames(styles.inputLable, styles.requiredField)}>\n          {formatMessage({ id: 'sr.edit.section-name' })}\n        </div>\n        <Input\n          value={name}\n          onChange={e => handleChange('name', e.target.value)}\n          className={styles.flex}\n          onBlur={e => handleBlur('name', e.target.value)}\n        />\n      </div>\n      <div className={styles.rowClass} style={{ justifyContent: 'flex-end' }}>\n        <Checkbox\n          checked={isRepeatable}"
  },
  {
    "name": "SetGroupParentNode",
    "label": "SetGroupParentNode",
    "dir": "src/pages/StructureReportEditor/Template/Structure/components/SetGroupParentNode.js",
    "file": "src/pages/StructureReportEditor/Template/Structure/components/SetGroupParentNode.js",
    "lang": "js",
    "lines": 61,
    "code": "/* eslint-disable no-param-reassign */\nimport React, { useMemo } from 'react';\nimport { formatMessage } from 'umi-plugin-react/locale';\nimport { connect } from 'dva';\nimport { Select } from 'antd';\n\nimport styles from './index.less';\n\nconst { Option } = Select;\n\nconst SetGroupParentNode = ({ nodes, tempNode, dispatch, nodeMap }) => {\n  const sectionNodes = useMemo(() => {\n    const nodesArr = [];\n    if (Array.isArray(nodes)) {\n      nodes.forEach(item => {\n        nodesArr.push(...item.children);\n      });\n    }\n\n    return nodesArr;\n  }, [nodes]);\n\n  const handleChange = value => {\n    if (tempNode.parentId && tempNode.parentId !== value) {\n      let { treeIndex } = tempNode;\n      const targetNode = nodeMap[value];\n      if (targetNode) {\n        treeIndex = (targetNode.children || []).length;\n      }\n\n      dispatch({\n        type: 'reportStructure/updateState',\n        payload: {\n          tempNode: { ...tempNode, parentId: value, treeIndex },\n        },\n      });\n    }\n  };\n\n  return (\n    <div style={{ borderBottom: '1px solid #B1B3B3' }}>\n      <div className={styles.rowClass}>\n        <div className={styles.inputLable}>{formatMessage({ id: 'sr.edit.parent-section' })}</div>\n        <Select value={tempNode.parentId} onChange={handleChange} className={styles.flex}>\n          {sectionNodes.map(({ id, name }) => (\n            <Option value={id} key={id}>\n              {name}\n            </Option>\n          ))}\n        </Select>\n      </div>\n    </div>\n  );\n};\n\nexport default connect(({ reportStructure: { nodes, tempNode, nodeMap } }) => ({\n  nodes,\n  tempNode,\n  nodeMap,\n}))(SetGroupParentNode);"
  },
  {
    "name": "Accordion",
    "label": "Accordion",
    "dir": "thirdpty/prime-react/components/accordion/Accordion.js",
    "file": "thirdpty/prime-react/components/accordion/Accordion.js",
    "lang": "js",
    "lines": 510,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Accordion = exports.AccordionTab = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _UniqueComponentId = _interopRequireDefault(require('../utils/UniqueComponentId'));\n\nvar _reactTransitionGroup = require('react-transition-group');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "AutoComplete",
    "label": "AutoComplete",
    "dir": "thirdpty/prime-react/components/autocomplete/AutoComplete.js",
    "file": "thirdpty/prime-react/components/autocomplete/AutoComplete.js",
    "lang": "js",
    "lines": 1136,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.AutoComplete = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _InputText = require('../inputtext/InputText');\n\nvar _Button = require('../button/Button');\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nvar _AutoCompletePanel = require('./AutoCompletePanel');\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nvar _UniqueComponentId = _interopRequireDefault(require('../utils/UniqueComponentId'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}"
  },
  {
    "name": "AutoCompletePanel",
    "label": "AutoCompletePanel",
    "dir": "thirdpty/prime-react/components/autocomplete/AutoCompletePanel.js",
    "file": "thirdpty/prime-react/components/autocomplete/AutoCompletePanel.js",
    "lang": "js",
    "lines": 289,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.AutoCompletePanel = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "BreadCrumb",
    "label": "BreadCrumb",
    "dir": "thirdpty/prime-react/components/breadcrumb/BreadCrumb.js",
    "file": "thirdpty/prime-react/components/breadcrumb/BreadCrumb.js",
    "lang": "js",
    "lines": 359,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.BreadCrumb = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "Button",
    "label": "Button",
    "dir": "thirdpty/prime-react/components/button/Button.js",
    "file": "thirdpty/prime-react/components/button/Button.js",
    "lang": "js",
    "lines": 341,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Button = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "Calendar",
    "label": "Calendar",
    "dir": "thirdpty/prime-react/components/calendar/Calendar.js",
    "file": "thirdpty/prime-react/components/calendar/Calendar.js",
    "lang": "js",
    "lines": 4385,
    "code": "'use strict';\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Calendar = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _InputText = require('../inputtext/InputText');\n\nvar _Button = require('../button/Button');\n\nvar _CalendarPanel = require('./CalendarPanel');\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {\n      var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;\n      if (desc && (desc.get || desc.set)) {\n        Object.defineProperty(newObj, key, desc);\n      } else {\n        newObj[key] = obj[key];\n      }\n    }"
  },
  {
    "name": "CalendarPanel",
    "label": "CalendarPanel",
    "dir": "thirdpty/prime-react/components/calendar/CalendarPanel.js",
    "file": "thirdpty/prime-react/components/calendar/CalendarPanel.js",
    "lang": "js",
    "lines": 239,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.CalendarPanel = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "Captcha",
    "label": "Captcha",
    "dir": "thirdpty/prime-react/components/captcha/Captcha.js",
    "file": "thirdpty/prime-react/components/captcha/Captcha.js",
    "lang": "js",
    "lines": 334,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Captcha = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "Card",
    "label": "Card",
    "dir": "thirdpty/prime-react/components/card/Card.js",
    "file": "thirdpty/prime-react/components/card/Card.js",
    "lang": "js",
    "lines": 314,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Card = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "Carousel",
    "label": "Carousel",
    "dir": "thirdpty/prime-react/components/carousel/Carousel.js",
    "file": "thirdpty/prime-react/components/carousel/Carousel.js",
    "lang": "js",
    "lines": 1172,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Carousel = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _UniqueComponentId = _interopRequireDefault(require('../utils/UniqueComponentId'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "Chart",
    "label": "可视化看板",
    "dir": "thirdpty/prime-react/components/chart/Chart.js",
    "file": "thirdpty/prime-react/components/chart/Chart.js",
    "lang": "js",
    "lines": 332,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Chart = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar ChartJS = _interopRequireWildcard(require('chart.js'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "Checkbox",
    "label": "Checkbox",
    "dir": "thirdpty/prime-react/components/checkbox/Checkbox.js",
    "file": "thirdpty/prime-react/components/checkbox/Checkbox.js",
    "lang": "js",
    "lines": 404,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Checkbox = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "Chips",
    "label": "Chips",
    "dir": "thirdpty/prime-react/components/chips/Chips.js",
    "file": "thirdpty/prime-react/components/chips/Chips.js",
    "lang": "js",
    "lines": 653,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Chips = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _InputText = require('../inputtext/InputText');\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }"
  },
  {
    "name": "ColorPicker",
    "label": "ColorPicker",
    "dir": "thirdpty/prime-react/components/colorpicker/ColorPicker.js",
    "file": "thirdpty/prime-react/components/colorpicker/ColorPicker.js",
    "lang": "js",
    "lines": 1015,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.ColorPicker = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _ColorPickerPanel = require('./ColorPickerPanel');\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }"
  },
  {
    "name": "ColorPickerPanel",
    "label": "ColorPickerPanel",
    "dir": "thirdpty/prime-react/components/colorpicker/ColorPickerPanel.js",
    "file": "thirdpty/prime-react/components/colorpicker/ColorPickerPanel.js",
    "lang": "js",
    "lines": 250,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.ColorPickerPanel = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "Column",
    "label": "Column",
    "dir": "thirdpty/prime-react/components/column/Column.js",
    "file": "thirdpty/prime-react/components/column/Column.js",
    "lang": "js",
    "lines": 232,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Column = void 0;\n\nvar _react = require('react');\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _classCallCheck(instance, Constructor) {\n  if (!(instance instanceof Constructor)) {\n    throw new TypeError('Cannot call a class as a function');\n  }\n}\n\nfunction _inherits(subClass, superClass) {\n  if (typeof superClass !== 'function' && superClass !== null) {\n    throw new TypeError('Super expression must either be null or a function');\n  }\n  subClass.prototype = Object.create(superClass && superClass.prototype, {\n    constructor: { value: subClass, writable: true, configurable: true },\n  });\n  if (superClass) _setPrototypeOf(subClass, superClass);\n}\n\nfunction _setPrototypeOf(o, p) {\n  _setPrototypeOf =\n    Object.setPrototypeOf ||\n    function _setPrototypeOf(o, p) {\n      o.__proto__ = p;\n      return o;\n    };\n  return _setPrototypeOf(o, p);\n}\n"
  },
  {
    "name": "ColumnGroup",
    "label": "ColumnGroup",
    "dir": "thirdpty/prime-react/components/columngroup/ColumnGroup.js",
    "file": "thirdpty/prime-react/components/columngroup/ColumnGroup.js",
    "lang": "js",
    "lines": 120,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.ColumnGroup = void 0;\n\nvar _react = require('react');\n\nfunction _classCallCheck(instance, Constructor) {\n  if (!(instance instanceof Constructor)) {\n    throw new TypeError('Cannot call a class as a function');\n  }\n}\n\nfunction _inherits(subClass, superClass) {\n  if (typeof superClass !== 'function' && superClass !== null) {\n    throw new TypeError('Super expression must either be null or a function');\n  }\n  subClass.prototype = Object.create(superClass && superClass.prototype, {\n    constructor: { value: subClass, writable: true, configurable: true },\n  });\n  if (superClass) _setPrototypeOf(subClass, superClass);\n}\n\nfunction _setPrototypeOf(o, p) {\n  _setPrototypeOf =\n    Object.setPrototypeOf ||\n    function _setPrototypeOf(o, p) {\n      o.__proto__ = p;\n      return o;\n    };\n  return _setPrototypeOf(o, p);\n}\n\nfunction _createSuper(Derived) {\n  var hasNativeReflectConstruct = _isNativeReflectConstruct();\n  return function _createSuperInternal() {\n    var Super = _getPrototypeOf(Derived),\n      result;\n    if (hasNativeReflectConstruct) {"
  },
  {
    "name": "ContextMenu",
    "label": "菜单导航",
    "dir": "thirdpty/prime-react/components/contextmenu/ContextMenu.js",
    "file": "thirdpty/prime-react/components/contextmenu/ContextMenu.js",
    "lang": "js",
    "lines": 752,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.ContextMenu = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "DataScroller",
    "label": "DataScroller",
    "dir": "thirdpty/prime-react/components/datascroller/DataScroller.js",
    "file": "thirdpty/prime-react/components/datascroller/DataScroller.js",
    "lang": "js",
    "lines": 495,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.DataScroller = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "BodyCell",
    "label": "BodyCell",
    "dir": "thirdpty/prime-react/components/datatable/BodyCell.js",
    "file": "thirdpty/prime-react/components/datatable/BodyCell.js",
    "lang": "js",
    "lines": 564,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.BodyCell = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _RowRadioButton = require('./RowRadioButton');\n\nvar _RowCheckbox = require('./RowCheckbox');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {"
  },
  {
    "name": "BodyRow",
    "label": "BodyRow",
    "dir": "thirdpty/prime-react/components/datatable/BodyRow.js",
    "file": "thirdpty/prime-react/components/datatable/BodyRow.js",
    "lang": "js",
    "lines": 591,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.BodyRow = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _BodyCell = require('./BodyCell');\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "DataTable",
    "label": "DataTable",
    "dir": "thirdpty/prime-react/components/datatable/DataTable.js",
    "file": "thirdpty/prime-react/components/datatable/DataTable.js",
    "lang": "js",
    "lines": 2416,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.DataTable = void 0;\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _Paginator = require('../paginator/Paginator');\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nvar _FilterUtils = _interopRequireDefault(require('../utils/FilterUtils'));\n\nvar _ScrollableView = require('./ScrollableView');\n\nvar _TableBody = require('./TableBody');\n\nvar _TableFooter = require('./TableFooter');\n\nvar _TableHeader = require('./TableHeader');\n\nvar _TableLoadingBody = require('./TableLoadingBody');\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {"
  },
  {
    "name": "FooterCell",
    "label": "FooterCell",
    "dir": "thirdpty/prime-react/components/datatable/FooterCell.js",
    "file": "thirdpty/prime-react/components/datatable/FooterCell.js",
    "lang": "js",
    "lines": 194,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.FooterCell = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {\n      var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;\n      if (desc && (desc.get || desc.set)) {\n        Object.defineProperty(newObj, key, desc);\n      } else {\n        newObj[key] = obj[key];\n      }\n    }\n  }"
  },
  {
    "name": "HeaderCell",
    "label": "HeaderCell",
    "dir": "thirdpty/prime-react/components/datatable/HeaderCell.js",
    "file": "thirdpty/prime-react/components/datatable/HeaderCell.js",
    "lang": "js",
    "lines": 493,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.HeaderCell = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _InputText = require('../inputtext/InputText');\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _RowCheckbox = require('./RowCheckbox');\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "RowCheckbox",
    "label": "RowCheckbox",
    "dir": "thirdpty/prime-react/components/datatable/RowCheckbox.js",
    "file": "thirdpty/prime-react/components/datatable/RowCheckbox.js",
    "lang": "js",
    "lines": 303,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.RowCheckbox = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "RowRadioButton",
    "label": "RowRadioButton",
    "dir": "thirdpty/prime-react/components/datatable/RowRadioButton.js",
    "file": "thirdpty/prime-react/components/datatable/RowRadioButton.js",
    "lang": "js",
    "lines": 268,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.RowRadioButton = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "RowTogglerButton",
    "label": "RowTogglerButton",
    "dir": "thirdpty/prime-react/components/datatable/RowTogglerButton.js",
    "file": "thirdpty/prime-react/components/datatable/RowTogglerButton.js",
    "lang": "js",
    "lines": 247,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.RowTogglerButton = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "ScrollableView",
    "label": "ScrollableView",
    "dir": "thirdpty/prime-react/components/datatable/ScrollableView.js",
    "file": "thirdpty/prime-react/components/datatable/ScrollableView.js",
    "lang": "js",
    "lines": 617,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.ScrollableView = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "TableBody",
    "label": "TableBody",
    "dir": "thirdpty/prime-react/components/datatable/TableBody.js",
    "file": "thirdpty/prime-react/components/datatable/TableBody.js",
    "lang": "js",
    "lines": 1102,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.TableBody = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _BodyRow = require('./BodyRow');\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nvar _RowTogglerButton = require('./RowTogglerButton');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "TableFooter",
    "label": "TableFooter",
    "dir": "thirdpty/prime-react/components/datatable/TableFooter.js",
    "file": "thirdpty/prime-react/components/datatable/TableFooter.js",
    "lang": "js",
    "lines": 251,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.TableFooter = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _FooterCell = require('./FooterCell');\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {\n      var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;\n      if (desc && (desc.get || desc.set)) {\n        Object.defineProperty(newObj, key, desc);\n      } else {\n        newObj[key] = obj[key];\n      }"
  },
  {
    "name": "TableHeader",
    "label": "TableHeader",
    "dir": "thirdpty/prime-react/components/datatable/TableHeader.js",
    "file": "thirdpty/prime-react/components/datatable/TableHeader.js",
    "lang": "js",
    "lines": 378,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.TableHeader = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _HeaderCell = require('./HeaderCell');\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {\n      var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;\n      if (desc && (desc.get || desc.set)) {\n        Object.defineProperty(newObj, key, desc);\n      } else {\n        newObj[key] = obj[key];\n      }"
  },
  {
    "name": "TableLoadingBody",
    "label": "TableLoadingBody",
    "dir": "thirdpty/prime-react/components/datatable/TableLoadingBody.js",
    "file": "thirdpty/prime-react/components/datatable/TableLoadingBody.js",
    "lang": "js",
    "lines": 229,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.TableLoadingBody = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {\n      var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;\n      if (desc && (desc.get || desc.set)) {\n        Object.defineProperty(newObj, key, desc);\n      } else {\n        newObj[key] = obj[key];\n      }\n    }\n  }"
  },
  {
    "name": "DataView",
    "label": "DataView",
    "dir": "thirdpty/prime-react/components/dataview/DataView.js",
    "file": "thirdpty/prime-react/components/dataview/DataView.js",
    "lang": "js",
    "lines": 767,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.DataView = exports.DataViewLayoutOptions = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _Paginator = require('../paginator/Paginator');\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "DeferredContent",
    "label": "DeferredContent",
    "dir": "thirdpty/prime-react/components/deferredcontent/DeferredContent.js",
    "file": "thirdpty/prime-react/components/deferredcontent/DeferredContent.js",
    "lang": "js",
    "lines": 293,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.DeferredContent = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {\n      var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;\n      if (desc && (desc.get || desc.set)) {"
  },
  {
    "name": "Dialog",
    "label": "日志",
    "dir": "thirdpty/prime-react/components/dialog/Dialog.js",
    "file": "thirdpty/prime-react/components/dialog/Dialog.js",
    "lang": "js",
    "lines": 820,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Dialog = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _UniqueComponentId = _interopRequireDefault(require('../utils/UniqueComponentId'));\n\nvar _reactTransitionGroup = require('react-transition-group');\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {"
  },
  {
    "name": "Dropdown",
    "label": "Dropdown",
    "dir": "thirdpty/prime-react/components/dropdown/Dropdown.js",
    "file": "thirdpty/prime-react/components/dropdown/Dropdown.js",
    "lang": "js",
    "lines": 1224,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Dropdown = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nvar _FilterUtils = _interopRequireDefault(require('../utils/FilterUtils'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _DropdownPanel = require('./DropdownPanel');\n\nvar _DropdownItem = require('./DropdownItem');\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;"
  },
  {
    "name": "DropdownItem",
    "label": "DropdownItem",
    "dir": "thirdpty/prime-react/components/dropdown/DropdownItem.js",
    "file": "thirdpty/prime-react/components/dropdown/DropdownItem.js",
    "lang": "js",
    "lines": 258,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.DropdownItem = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "DropdownPanel",
    "label": "DropdownPanel",
    "dir": "thirdpty/prime-react/components/dropdown/DropdownPanel.js",
    "file": "thirdpty/prime-react/components/dropdown/DropdownPanel.js",
    "lang": "js",
    "lines": 275,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.DropdownPanel = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "Editor",
    "label": "编辑器",
    "dir": "thirdpty/prime-react/components/editor/Editor.js",
    "file": "thirdpty/prime-react/components/editor/Editor.js",
    "lang": "js",
    "lines": 528,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Editor = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _quill = _interopRequireDefault(require('quill'));\n\nrequire('quill/dist/quill.snow.css');\n\nrequire('quill/dist/quill.bubble.css');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {"
  },
  {
    "name": "Fieldset",
    "label": "Fieldset",
    "dir": "thirdpty/prime-react/components/fieldset/Fieldset.js",
    "file": "thirdpty/prime-react/components/fieldset/Fieldset.js",
    "lang": "js",
    "lines": 424,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Fieldset = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _UniqueComponentId = _interopRequireDefault(require('../utils/UniqueComponentId'));\n\nvar _reactTransitionGroup = require('react-transition-group');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "FileUpload",
    "label": "文件管理",
    "dir": "thirdpty/prime-react/components/fileupload/FileUpload.js",
    "file": "thirdpty/prime-react/components/fileupload/FileUpload.js",
    "lang": "js",
    "lines": 965,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.FileUpload = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _Button = require('../button/Button');\n\nvar _Messages = require('../messages/Messages');\n\nvar _ProgressBar = require('../progressbar/ProgressBar');\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }"
  },
  {
    "name": "FullCalendar",
    "label": "FullCalendar",
    "dir": "thirdpty/prime-react/components/fullcalendar/FullCalendar.js",
    "file": "thirdpty/prime-react/components/fullcalendar/FullCalendar.js",
    "lang": "js",
    "lines": 290,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.FullCalendar = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nvar _core = require('@fullcalendar/core');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "Galleria",
    "label": "Galleria",
    "dir": "thirdpty/prime-react/components/galleria/Galleria.js",
    "file": "thirdpty/prime-react/components/galleria/Galleria.js",
    "lang": "js",
    "lines": 614,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Galleria = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _UniqueComponentId = _interopRequireDefault(require('../utils/UniqueComponentId'));\n\nvar _GalleriaPreview = require('./GalleriaPreview');\n\nvar _GalleriaThumbnails = require('./GalleriaThumbnails');\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {"
  },
  {
    "name": "GalleriaPreview",
    "label": "审核",
    "dir": "thirdpty/prime-react/components/galleria/GalleriaPreview.js",
    "file": "thirdpty/prime-react/components/galleria/GalleriaPreview.js",
    "lang": "js",
    "lines": 479,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.GalleriaPreview = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {\n      var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;\n      if (desc && (desc.get || desc.set)) {"
  },
  {
    "name": "GalleriaThumbnails",
    "label": "GalleriaThumbnails",
    "dir": "thirdpty/prime-react/components/galleria/GalleriaThumbnails.js",
    "file": "thirdpty/prime-react/components/galleria/GalleriaThumbnails.js",
    "lang": "js",
    "lines": 851,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.GalleriaThumbnails = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "GMap",
    "label": "地图",
    "dir": "thirdpty/prime-react/components/gmap/GMap.js",
    "file": "thirdpty/prime-react/components/gmap/GMap.js",
    "lang": "js",
    "lines": 442,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.GMap = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {\n      var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;\n      if (desc && (desc.get || desc.set)) {"
  },
  {
    "name": "Growl",
    "label": "Growl",
    "dir": "thirdpty/prime-react/components/growl/Growl.js",
    "file": "thirdpty/prime-react/components/growl/Growl.js",
    "lang": "js",
    "lines": 373,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Growl = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _GrowlMessage = require('./GrowlMessage');\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _reactTransitionGroup = require('react-transition-group');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {"
  },
  {
    "name": "GrowlMessage",
    "label": "消息通知",
    "dir": "thirdpty/prime-react/components/growl/GrowlMessage.js",
    "file": "thirdpty/prime-react/components/growl/GrowlMessage.js",
    "lang": "js",
    "lines": 350,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.GrowlMessage = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "Inplace",
    "label": "Inplace",
    "dir": "thirdpty/prime-react/components/inplace/Inplace.js",
    "file": "thirdpty/prime-react/components/inplace/Inplace.js",
    "lang": "js",
    "lines": 434,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Inplace = exports.InplaceContent = exports.InplaceDisplay = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _Button = require('../button/Button');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "InputMask",
    "label": "InputMask",
    "dir": "thirdpty/prime-react/components/inputmask/InputMask.js",
    "file": "thirdpty/prime-react/components/inputmask/InputMask.js",
    "lang": "js",
    "lines": 901,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.InputMask = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _InputText = require('../inputtext/InputText');\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {"
  },
  {
    "name": "InputNumber",
    "label": "InputNumber",
    "dir": "thirdpty/prime-react/components/inputnumber/InputNumber.js",
    "file": "thirdpty/prime-react/components/inputnumber/InputNumber.js",
    "lang": "js",
    "lines": 1260,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.InputNumber = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _InputText = require('../inputtext/InputText');\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {"
  },
  {
    "name": "InputSwitch",
    "label": "InputSwitch",
    "dir": "thirdpty/prime-react/components/inputswitch/InputSwitch.js",
    "file": "thirdpty/prime-react/components/inputswitch/InputSwitch.js",
    "lang": "js",
    "lines": 424,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.InputSwitch = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "InputText",
    "label": "InputText",
    "dir": "thirdpty/prime-react/components/inputtext/InputText.js",
    "file": "thirdpty/prime-react/components/inputtext/InputText.js",
    "lang": "js",
    "lines": 347,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.InputText = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _KeyFilter = _interopRequireDefault(require('../keyfilter/KeyFilter'));\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }"
  },
  {
    "name": "InputTextarea",
    "label": "InputTextarea",
    "dir": "thirdpty/prime-react/components/inputtextarea/InputTextarea.js",
    "file": "thirdpty/prime-react/components/inputtextarea/InputTextarea.js",
    "lang": "js",
    "lines": 403,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.InputTextarea = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {"
  },
  {
    "name": "KeyFilter",
    "label": "KeyFilter",
    "dir": "thirdpty/prime-react/components/keyfilter/KeyFilter.js",
    "file": "thirdpty/prime-react/components/keyfilter/KeyFilter.js",
    "lang": "js",
    "lines": 202,
    "code": "'use strict';\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.default = void 0;\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _classCallCheck(instance, Constructor) {\n  if (!(instance instanceof Constructor)) {\n    throw new TypeError('Cannot call a class as a function');\n  }\n}\n\nfunction _defineProperties(target, props) {\n  for (var i = 0; i < props.length; i++) {\n    var descriptor = props[i];\n    descriptor.enumerable = descriptor.enumerable || false;\n    descriptor.configurable = true;\n    if ('value' in descriptor) descriptor.writable = true;\n    Object.defineProperty(target, descriptor.key, descriptor);\n  }\n}\n\nfunction _createClass(Constructor, protoProps, staticProps) {\n  if (protoProps) _defineProperties(Constructor.prototype, protoProps);\n  if (staticProps) _defineProperties(Constructor, staticProps);\n  return Constructor;\n}\n\nfunction _defineProperty(obj, key, value) {\n  if (key in obj) {\n    Object.defineProperty(obj, key, {\n      value: value,\n      enumerable: true,\n      configurable: true,\n      writable: true,\n    });\n  } else {\n    obj[key] = value;\n  }\n  return obj;\n}\n\nvar KeyFilter = /*#__PURE__*/ (function() {\n  function KeyFilter() {\n    _classCallCheck(this, KeyFilter);\n  }\n\n  _createClass(KeyFilter, null, [\n    {\n      key: 'isNavKeyPress',\n      value:\n        /* eslint-disable */\n"
  },
  {
    "name": "Lightbox",
    "label": "Lightbox",
    "dir": "thirdpty/prime-react/components/lightbox/Lightbox.js",
    "file": "thirdpty/prime-react/components/lightbox/Lightbox.js",
    "lang": "js",
    "lines": 573,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Lightbox = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "ListBox",
    "label": "列表页",
    "dir": "thirdpty/prime-react/components/listbox/ListBox.js",
    "file": "thirdpty/prime-react/components/listbox/ListBox.js",
    "lang": "js",
    "lines": 689,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.ListBox = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nvar _FilterUtils = _interopRequireDefault(require('../utils/FilterUtils'));\n\nvar _ListBoxItem = require('./ListBoxItem');\n\nvar _ListBoxHeader = require('./ListBoxHeader');\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {"
  },
  {
    "name": "ListBoxHeader",
    "label": "列表页",
    "dir": "thirdpty/prime-react/components/listbox/ListBoxHeader.js",
    "file": "thirdpty/prime-react/components/listbox/ListBoxHeader.js",
    "lang": "js",
    "lines": 256,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.ListBoxHeader = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _InputText = require('../inputtext/InputText');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "ListBoxItem",
    "label": "列表页",
    "dir": "thirdpty/prime-react/components/listbox/ListBoxItem.js",
    "file": "thirdpty/prime-react/components/listbox/ListBoxItem.js",
    "lang": "js",
    "lines": 339,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.ListBoxItem = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "MegaMenu",
    "label": "菜单导航",
    "dir": "thirdpty/prime-react/components/megamenu/MegaMenu.js",
    "file": "thirdpty/prime-react/components/megamenu/MegaMenu.js",
    "lang": "js",
    "lines": 773,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.MegaMenu = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "Menu",
    "label": "菜单导航",
    "dir": "thirdpty/prime-react/components/menu/Menu.js",
    "file": "thirdpty/prime-react/components/menu/Menu.js",
    "lang": "js",
    "lines": 576,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Menu = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "Menubar",
    "label": "菜单导航",
    "dir": "thirdpty/prime-react/components/menubar/Menubar.js",
    "file": "thirdpty/prime-react/components/menubar/Menubar.js",
    "lang": "js",
    "lines": 252,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Menubar = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _MenubarSub = require('./MenubarSub');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "MenubarSub",
    "label": "菜单导航",
    "dir": "thirdpty/prime-react/components/menubar/MenubarSub.js",
    "file": "thirdpty/prime-react/components/menubar/MenubarSub.js",
    "lang": "js",
    "lines": 637,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.MenubarSub = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "Message",
    "label": "消息通知",
    "dir": "thirdpty/prime-react/components/message/Message.js",
    "file": "thirdpty/prime-react/components/message/Message.js",
    "lang": "js",
    "lines": 258,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Message = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "Messages",
    "label": "消息通知",
    "dir": "thirdpty/prime-react/components/messages/Messages.js",
    "file": "thirdpty/prime-react/components/messages/Messages.js",
    "lang": "js",
    "lines": 370,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Messages = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _UIMessage = require('./UIMessage');\n\nvar _reactTransitionGroup = require('react-transition-group');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "UIMessage",
    "label": "消息通知",
    "dir": "thirdpty/prime-react/components/messages/UIMessage.js",
    "file": "thirdpty/prime-react/components/messages/UIMessage.js",
    "lang": "js",
    "lines": 352,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.UIMessage = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "MultiSelect",
    "label": "MultiSelect",
    "dir": "thirdpty/prime-react/components/multiselect/MultiSelect.js",
    "file": "thirdpty/prime-react/components/multiselect/MultiSelect.js",
    "lang": "js",
    "lines": 1074,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.MultiSelect = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nvar _FilterUtils = _interopRequireDefault(require('../utils/FilterUtils'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _MultiSelectPanel = require('./MultiSelectPanel');\n\nvar _MultiSelectItem = require('./MultiSelectItem');\n\nvar _MultiSelectHeader = require('./MultiSelectHeader');\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {"
  },
  {
    "name": "MultiSelectHeader",
    "label": "MultiSelectHeader",
    "dir": "thirdpty/prime-react/components/multiselect/MultiSelectHeader.js",
    "file": "thirdpty/prime-react/components/multiselect/MultiSelectHeader.js",
    "lang": "js",
    "lines": 305,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.MultiSelectHeader = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _InputText = require('../inputtext/InputText');\n\nvar _Checkbox = require('../checkbox/Checkbox');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "MultiSelectItem",
    "label": "MultiSelectItem",
    "dir": "thirdpty/prime-react/components/multiselect/MultiSelectItem.js",
    "file": "thirdpty/prime-react/components/multiselect/MultiSelectItem.js",
    "lang": "js",
    "lines": 297,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.MultiSelectItem = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "MultiSelectPanel",
    "label": "MultiSelectPanel",
    "dir": "thirdpty/prime-react/components/multiselect/MultiSelectPanel.js",
    "file": "thirdpty/prime-react/components/multiselect/MultiSelectPanel.js",
    "lang": "js",
    "lines": 262,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.MultiSelectPanel = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "OrderList",
    "label": "列表页",
    "dir": "thirdpty/prime-react/components/orderlist/OrderList.js",
    "file": "thirdpty/prime-react/components/orderlist/OrderList.js",
    "lang": "js",
    "lines": 479,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.OrderList = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _OrderListControls = require('./OrderListControls');\n\nvar _OrderListSubList = require('./OrderListSubList');\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }"
  },
  {
    "name": "OrderListControls",
    "label": "列表页",
    "dir": "thirdpty/prime-react/components/orderlist/OrderListControls.js",
    "file": "thirdpty/prime-react/components/orderlist/OrderListControls.js",
    "lang": "js",
    "lines": 413,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.OrderListControls = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _Button = require('../button/Button');\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "OrderListSubList",
    "label": "列表页",
    "dir": "thirdpty/prime-react/components/orderlist/OrderListSubList.js",
    "file": "thirdpty/prime-react/components/orderlist/OrderListSubList.js",
    "lang": "js",
    "lines": 500,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.OrderListSubList = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "OrganizationChart",
    "label": "可视化看板",
    "dir": "thirdpty/prime-react/components/organizationchart/OrganizationChart.js",
    "file": "thirdpty/prime-react/components/organizationchart/OrganizationChart.js",
    "lang": "js",
    "lines": 650,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.OrganizationChart = exports.OrganizationChartNode = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "OverlayPanel",
    "label": "OverlayPanel",
    "dir": "thirdpty/prime-react/components/overlaypanel/OverlayPanel.js",
    "file": "thirdpty/prime-react/components/overlaypanel/OverlayPanel.js",
    "lang": "js",
    "lines": 432,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.OverlayPanel = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "CurrentPageReport",
    "label": "报表分析",
    "dir": "thirdpty/prime-react/components/paginator/CurrentPageReport.js",
    "file": "thirdpty/prime-react/components/paginator/CurrentPageReport.js",
    "lang": "js",
    "lines": 235,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.CurrentPageReport = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {\n      var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;\n      if (desc && (desc.get || desc.set)) {"
  },
  {
    "name": "FirstPageLink",
    "label": "FirstPageLink",
    "dir": "thirdpty/prime-react/components/paginator/FirstPageLink.js",
    "file": "thirdpty/prime-react/components/paginator/FirstPageLink.js",
    "lang": "js",
    "lines": 230,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.FirstPageLink = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "LastPageLink",
    "label": "LastPageLink",
    "dir": "thirdpty/prime-react/components/paginator/LastPageLink.js",
    "file": "thirdpty/prime-react/components/paginator/LastPageLink.js",
    "lang": "js",
    "lines": 230,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.LastPageLink = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "NextPageLink",
    "label": "NextPageLink",
    "dir": "thirdpty/prime-react/components/paginator/NextPageLink.js",
    "file": "thirdpty/prime-react/components/paginator/NextPageLink.js",
    "lang": "js",
    "lines": 230,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.NextPageLink = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "PageLinks",
    "label": "PageLinks",
    "dir": "thirdpty/prime-react/components/paginator/PageLinks.js",
    "file": "thirdpty/prime-react/components/paginator/PageLinks.js",
    "lang": "js",
    "lines": 259,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.PageLinks = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "Paginator",
    "label": "Paginator",
    "dir": "thirdpty/prime-react/components/paginator/Paginator.js",
    "file": "thirdpty/prime-react/components/paginator/Paginator.js",
    "lang": "js",
    "lines": 506,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Paginator = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _FirstPageLink = require('./FirstPageLink');\n\nvar _NextPageLink = require('./NextPageLink');\n\nvar _PrevPageLink = require('./PrevPageLink');\n\nvar _LastPageLink = require('./LastPageLink');\n\nvar _PageLinks = require('./PageLinks');\n\nvar _RowsPerPageDropdown = require('./RowsPerPageDropdown');\n\nvar _CurrentPageReport = require('./CurrentPageReport');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {"
  },
  {
    "name": "PrevPageLink",
    "label": "PrevPageLink",
    "dir": "thirdpty/prime-react/components/paginator/PrevPageLink.js",
    "file": "thirdpty/prime-react/components/paginator/PrevPageLink.js",
    "lang": "js",
    "lines": 230,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.PrevPageLink = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "RowsPerPageDropdown",
    "label": "RowsPerPageDropdown",
    "dir": "thirdpty/prime-react/components/paginator/RowsPerPageDropdown.js",
    "file": "thirdpty/prime-react/components/paginator/RowsPerPageDropdown.js",
    "lang": "js",
    "lines": 232,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.RowsPerPageDropdown = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _Dropdown = require('../dropdown/Dropdown');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "Panel",
    "label": "Panel",
    "dir": "thirdpty/prime-react/components/panel/Panel.js",
    "file": "thirdpty/prime-react/components/panel/Panel.js",
    "lang": "js",
    "lines": 409,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Panel = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _UniqueComponentId = _interopRequireDefault(require('../utils/UniqueComponentId'));\n\nvar _reactTransitionGroup = require('react-transition-group');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "PanelMenu",
    "label": "菜单导航",
    "dir": "thirdpty/prime-react/components/panelmenu/PanelMenu.js",
    "file": "thirdpty/prime-react/components/panelmenu/PanelMenu.js",
    "lang": "js",
    "lines": 614,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.PanelMenu = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _reactTransitionGroup = require('react-transition-group');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "Password",
    "label": "Password",
    "dir": "thirdpty/prime-react/components/password/Password.js",
    "file": "thirdpty/prime-react/components/password/Password.js",
    "lang": "js",
    "lines": 447,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Password = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _InputText = require('../inputtext/InputText');\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }"
  },
  {
    "name": "PickList",
    "label": "列表页",
    "dir": "thirdpty/prime-react/components/picklist/PickList.js",
    "file": "thirdpty/prime-react/components/picklist/PickList.js",
    "lang": "js",
    "lines": 495,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.PickList = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _PickListSubList = require('./PickListSubList');\n\nvar _PickListControls = require('./PickListControls');\n\nvar _PickListTransferControls = require('./PickListTransferControls');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {"
  },
  {
    "name": "PickListControls",
    "label": "列表页",
    "dir": "thirdpty/prime-react/components/picklist/PickListControls.js",
    "file": "thirdpty/prime-react/components/picklist/PickListControls.js",
    "lang": "js",
    "lines": 434,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.PickListControls = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _Button = require('../button/Button');\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "PickListItem",
    "label": "列表页",
    "dir": "thirdpty/prime-react/components/picklist/PickListItem.js",
    "file": "thirdpty/prime-react/components/picklist/PickListItem.js",
    "lang": "js",
    "lines": 270,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.PickListItem = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "PickListSubList",
    "label": "列表页",
    "dir": "thirdpty/prime-react/components/picklist/PickListSubList.js",
    "file": "thirdpty/prime-react/components/picklist/PickListSubList.js",
    "lang": "js",
    "lines": 446,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.PickListSubList = void 0;\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nvar _PickListItem = require('./PickListItem');\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "PickListTransferControls",
    "label": "列表页",
    "dir": "thirdpty/prime-react/components/picklist/PickListTransferControls.js",
    "file": "thirdpty/prime-react/components/picklist/PickListTransferControls.js",
    "lang": "js",
    "lines": 416,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.PickListTransferControls = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _Button = require('../button/Button');\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "ProgressBar",
    "label": "ProgressBar",
    "dir": "thirdpty/prime-react/components/progressbar/ProgressBar.js",
    "file": "thirdpty/prime-react/components/progressbar/ProgressBar.js",
    "lang": "js",
    "lines": 311,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.ProgressBar = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "ProgressSpinner",
    "label": "ProgressSpinner",
    "dir": "thirdpty/prime-react/components/progressspinner/ProgressSpinner.js",
    "file": "thirdpty/prime-react/components/progressspinner/ProgressSpinner.js",
    "lang": "js",
    "lines": 253,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.ProgressSpinner = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "RadioButton",
    "label": "RadioButton",
    "dir": "thirdpty/prime-react/components/radiobutton/RadioButton.js",
    "file": "thirdpty/prime-react/components/radiobutton/RadioButton.js",
    "lang": "js",
    "lines": 393,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.RadioButton = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "Rating",
    "label": "Rating",
    "dir": "thirdpty/prime-react/components/rating/Rating.js",
    "file": "thirdpty/prime-react/components/rating/Rating.js",
    "lang": "js",
    "lines": 410,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Rating = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "Row",
    "label": "Row",
    "dir": "thirdpty/prime-react/components/row/Row.js",
    "file": "thirdpty/prime-react/components/row/Row.js",
    "lang": "js",
    "lines": 214,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Row = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {\n      var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;\n      if (desc && (desc.get || desc.set)) {"
  },
  {
    "name": "ScrollPanel",
    "label": "ScrollPanel",
    "dir": "thirdpty/prime-react/components/scrollpanel/ScrollPanel.js",
    "file": "thirdpty/prime-react/components/scrollpanel/ScrollPanel.js",
    "lang": "js",
    "lines": 467,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.ScrollPanel = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "SelectButton",
    "label": "SelectButton",
    "dir": "thirdpty/prime-react/components/selectbutton/SelectButton.js",
    "file": "thirdpty/prime-react/components/selectbutton/SelectButton.js",
    "lang": "js",
    "lines": 529,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.SelectButton = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nvar _SelectButtonItem = require('./SelectButtonItem');\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {"
  },
  {
    "name": "SelectButtonItem",
    "label": "SelectButtonItem",
    "dir": "thirdpty/prime-react/components/selectbutton/SelectButtonItem.js",
    "file": "thirdpty/prime-react/components/selectbutton/SelectButtonItem.js",
    "lang": "js",
    "lines": 340,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.SelectButtonItem = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "Sidebar",
    "label": "Sidebar",
    "dir": "thirdpty/prime-react/components/sidebar/Sidebar.js",
    "file": "thirdpty/prime-react/components/sidebar/Sidebar.js",
    "lang": "js",
    "lines": 493,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Sidebar = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "SlideMenu",
    "label": "菜单导航",
    "dir": "thirdpty/prime-react/components/slidemenu/SlideMenu.js",
    "file": "thirdpty/prime-react/components/slidemenu/SlideMenu.js",
    "lang": "js",
    "lines": 725,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.SlideMenu = exports.SlideMenuSub = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "Slider",
    "label": "Slider",
    "dir": "thirdpty/prime-react/components/slider/Slider.js",
    "file": "thirdpty/prime-react/components/slider/Slider.js",
    "lang": "js",
    "lines": 622,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Slider = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "Spinner",
    "label": "Spinner",
    "dir": "thirdpty/prime-react/components/spinner/Spinner.js",
    "file": "thirdpty/prime-react/components/spinner/Spinner.js",
    "lang": "js",
    "lines": 763,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Spinner = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _InputText = require('../inputtext/InputText');\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }"
  },
  {
    "name": "SplitButton",
    "label": "SplitButton",
    "dir": "thirdpty/prime-react/components/splitbutton/SplitButton.js",
    "file": "thirdpty/prime-react/components/splitbutton/SplitButton.js",
    "lang": "js",
    "lines": 456,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.SplitButton = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _Button = require('../button/Button');\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _SplitButtonItem = require('./SplitButtonItem');\n\nvar _SplitButtonPanel = require('./SplitButtonPanel');\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nvar _UniqueComponentId = _interopRequireDefault(require('../utils/UniqueComponentId'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;"
  },
  {
    "name": "SplitButtonItem",
    "label": "SplitButtonItem",
    "dir": "thirdpty/prime-react/components/splitbutton/SplitButtonItem.js",
    "file": "thirdpty/prime-react/components/splitbutton/SplitButtonItem.js",
    "lang": "js",
    "lines": 266,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.SplitButtonItem = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "SplitButtonPanel",
    "label": "SplitButtonPanel",
    "dir": "thirdpty/prime-react/components/splitbutton/SplitButtonPanel.js",
    "file": "thirdpty/prime-react/components/splitbutton/SplitButtonPanel.js",
    "lang": "js",
    "lines": 258,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.SplitButtonPanel = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "Steps",
    "label": "Steps",
    "dir": "thirdpty/prime-react/components/steps/Steps.js",
    "file": "thirdpty/prime-react/components/steps/Steps.js",
    "lang": "js",
    "lines": 374,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Steps = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _UniqueComponentId = _interopRequireDefault(require('../utils/UniqueComponentId'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "TabMenu",
    "label": "菜单导航",
    "dir": "thirdpty/prime-react/components/tabmenu/TabMenu.js",
    "file": "thirdpty/prime-react/components/tabmenu/TabMenu.js",
    "lang": "js",
    "lines": 345,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.TabMenu = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "TabView",
    "label": "TabView",
    "dir": "thirdpty/prime-react/components/tabview/TabView.js",
    "file": "thirdpty/prime-react/components/tabview/TabView.js",
    "lang": "js",
    "lines": 435,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.TabView = exports.TabPanel = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _UniqueComponentId = _interopRequireDefault(require('../utils/UniqueComponentId'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "TieredMenu",
    "label": "菜单导航",
    "dir": "thirdpty/prime-react/components/tieredmenu/TieredMenu.js",
    "file": "thirdpty/prime-react/components/tieredmenu/TieredMenu.js",
    "lang": "js",
    "lines": 403,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.TieredMenu = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _reactDom = _interopRequireDefault(require('react-dom'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _TieredMenuSub = require('./TieredMenuSub');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {"
  },
  {
    "name": "TieredMenuSub",
    "label": "菜单导航",
    "dir": "thirdpty/prime-react/components/tieredmenu/TieredMenuSub.js",
    "file": "thirdpty/prime-react/components/tieredmenu/TieredMenuSub.js",
    "lang": "js",
    "lines": 577,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.TieredMenuSub = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "ToggleButton",
    "label": "ToggleButton",
    "dir": "thirdpty/prime-react/components/togglebutton/ToggleButton.js",
    "file": "thirdpty/prime-react/components/togglebutton/ToggleButton.js",
    "lang": "js",
    "lines": 415,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.ToggleButton = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "Toolbar",
    "label": "Toolbar",
    "dir": "thirdpty/prime-react/components/toolbar/Toolbar.js",
    "file": "thirdpty/prime-react/components/toolbar/Toolbar.js",
    "lang": "js",
    "lines": 228,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Toolbar = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "Tooltip",
    "label": "Tooltip",
    "dir": "thirdpty/prime-react/components/tooltip/Tooltip.js",
    "file": "thirdpty/prime-react/components/tooltip/Tooltip.js",
    "lang": "js",
    "lines": 440,
    "code": "'use strict';\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.default = void 0;\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _classCallCheck(instance, Constructor) {\n  if (!(instance instanceof Constructor)) {\n    throw new TypeError('Cannot call a class as a function');\n  }\n}\n\nfunction _defineProperties(target, props) {\n  for (var i = 0; i < props.length; i++) {\n    var descriptor = props[i];\n    descriptor.enumerable = descriptor.enumerable || false;\n    descriptor.configurable = true;\n    if ('value' in descriptor) descriptor.writable = true;\n    Object.defineProperty(target, descriptor.key, descriptor);\n  }\n}\n\nfunction _createClass(Constructor, protoProps, staticProps) {\n  if (protoProps) _defineProperties(Constructor.prototype, protoProps);\n  if (staticProps) _defineProperties(Constructor, staticProps);\n  return Constructor;\n}\n\nvar Tooltip = /*#__PURE__*/ (function() {\n  function Tooltip(props) {\n    _classCallCheck(this, Tooltip);\n\n    this.target = props.target;\n    this.targetContainer = props.targetContainer;\n    this.content = props.content;\n    this.options = props.options || {};\n    this.options.event = this.options.event || 'hover';\n    this.options.position = this.options.position || 'right';\n    this.bindEvents();\n  }\n\n  _createClass(Tooltip, [\n    {\n      key: 'bindEvents',\n      value: function bindEvents() {\n        if (this.options.event === 'hover') {\n          this.mouseEnterListener = this.onMouseEnter.bind(this);\n          this.mouseLeaveListener = this.onMouseLeave.bind(this);\n          this.clickListener = this.onClick.bind(this);\n          this.target.addEventListener('mouseenter', this.mouseEnterListener);\n          this.target.addEventListener('mouseleave', this.mouseLeaveListener);\n          this.target.addEventListener('click', this.clickListener);\n        } else if (this.options.event === 'focus') {"
  },
  {
    "name": "Tree",
    "label": "Tree",
    "dir": "thirdpty/prime-react/components/tree/Tree.js",
    "file": "thirdpty/prime-react/components/tree/Tree.js",
    "lang": "js",
    "lines": 921,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.Tree = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nvar _UITreeNode = require('./UITreeNode');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "UITreeNode",
    "label": "UITreeNode",
    "dir": "thirdpty/prime-react/components/tree/UITreeNode.js",
    "file": "thirdpty/prime-react/components/tree/UITreeNode.js",
    "lang": "js",
    "lines": 1277,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.UITreeNode = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "TreeTable",
    "label": "TreeTable",
    "dir": "thirdpty/prime-react/components/treetable/TreeTable.js",
    "file": "thirdpty/prime-react/components/treetable/TreeTable.js",
    "lang": "js",
    "lines": 1805,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.TreeTable = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nvar _FilterUtils = _interopRequireDefault(require('../utils/FilterUtils'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _Paginator = require('../paginator/Paginator');\n\nvar _TreeTableHeader = require('./TreeTableHeader');\n\nvar _TreeTableBody = require('./TreeTableBody');\n\nvar _TreeTableFooter = require('./TreeTableFooter');\n\nvar _TreeTableScrollableView = require('./TreeTableScrollableView');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}"
  },
  {
    "name": "TreeTableBody",
    "label": "TreeTableBody",
    "dir": "thirdpty/prime-react/components/treetable/TreeTableBody.js",
    "file": "thirdpty/prime-react/components/treetable/TreeTableBody.js",
    "lang": "js",
    "lines": 347,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.TreeTableBody = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _TreeTableRow = require('./TreeTableRow');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "TreeTableBodyCell",
    "label": "TreeTableBodyCell",
    "dir": "thirdpty/prime-react/components/treetable/TreeTableBodyCell.js",
    "file": "thirdpty/prime-react/components/treetable/TreeTableBodyCell.js",
    "lang": "js",
    "lines": 355,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.TreeTableBodyCell = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _ObjectUtils = _interopRequireDefault(require('../utils/ObjectUtils'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "TreeTableFooter",
    "label": "TreeTableFooter",
    "dir": "thirdpty/prime-react/components/treetable/TreeTableFooter.js",
    "file": "thirdpty/prime-react/components/treetable/TreeTableFooter.js",
    "lang": "js",
    "lines": 306,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.TreeTableFooter = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {\n      var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;\n      if (desc && (desc.get || desc.set)) {"
  },
  {
    "name": "TreeTableHeader",
    "label": "TreeTableHeader",
    "dir": "thirdpty/prime-react/components/treetable/TreeTableHeader.js",
    "file": "thirdpty/prime-react/components/treetable/TreeTableHeader.js",
    "lang": "js",
    "lines": 715,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.TreeTableHeader = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _InputText = require('../inputtext/InputText');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "TreeTableNode",
    "label": "TreeTableNode",
    "dir": "thirdpty/prime-react/components/treetable/TreeTableNode.js",
    "file": "thirdpty/prime-react/components/treetable/TreeTableNode.js",
    "lang": "js",
    "lines": 216,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.UITreeTableNode = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;\n  for (var key in obj) {\n    if (Object.prototype.hasOwnProperty.call(obj, key)) {"
  },
  {
    "name": "TreeTableRow",
    "label": "TreeTableRow",
    "dir": "thirdpty/prime-react/components/treetable/TreeTableRow.js",
    "file": "thirdpty/prime-react/components/treetable/TreeTableRow.js",
    "lang": "js",
    "lines": 1043,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.TreeTableRow = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _TreeTableBodyCell = require('./TreeTableBodyCell');\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "TreeTableScrollableView",
    "label": "TreeTableScrollableView",
    "dir": "thirdpty/prime-react/components/treetable/TreeTableScrollableView.js",
    "file": "thirdpty/prime-react/components/treetable/TreeTableScrollableView.js",
    "lang": "js",
    "lines": 482,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.TreeTableScrollableView = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }\n  var newObj = {};\n  var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;"
  },
  {
    "name": "TriStateCheckbox",
    "label": "TriStateCheckbox",
    "dir": "thirdpty/prime-react/components/tristatecheckbox/TriStateCheckbox.js",
    "file": "thirdpty/prime-react/components/tristatecheckbox/TriStateCheckbox.js",
    "lang": "js",
    "lines": 381,
    "code": "'use strict';\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.TriStateCheckbox = void 0;\n\nvar _react = _interopRequireWildcard(require('react'));\n\nvar _propTypes = _interopRequireDefault(require('prop-types'));\n\nvar _classnames = _interopRequireDefault(require('classnames'));\n\nvar _DomHandler = _interopRequireDefault(require('../utils/DomHandler'));\n\nvar _Tooltip = _interopRequireDefault(require('../tooltip/Tooltip'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _getRequireWildcardCache() {\n  if (typeof WeakMap !== 'function') return null;\n  var cache = new WeakMap();\n  _getRequireWildcardCache = function _getRequireWildcardCache() {\n    return cache;\n  };\n  return cache;\n}\n\nfunction _interopRequireWildcard(obj) {\n  if (obj && obj.__esModule) {\n    return obj;\n  }\n  if (obj === null || (_typeof(obj) !== 'object' && typeof obj !== 'function')) {\n    return { default: obj };\n  }\n  var cache = _getRequireWildcardCache();\n  if (cache && cache.has(obj)) {\n    return cache.get(obj);\n  }"
  },
  {
    "name": "DomHandler",
    "label": "DomHandler",
    "dir": "thirdpty/prime-react/components/utils/DomHandler.js",
    "file": "thirdpty/prime-react/components/utils/DomHandler.js",
    "lang": "js",
    "lines": 713,
    "code": "'use strict';\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.default = void 0;\n\nfunction _createForOfIteratorHelper(o, allowArrayLike) {\n  var it;\n  if (typeof Symbol === 'undefined' || o[Symbol.iterator] == null) {\n    if (\n      Array.isArray(o) ||\n      (it = _unsupportedIterableToArray(o)) ||\n      (allowArrayLike && o && typeof o.length === 'number')\n    ) {\n      if (it) o = it;\n      var i = 0;\n      var F = function F() {};\n      return {\n        s: F,\n        n: function n() {\n          if (i >= o.length) return { done: true };\n          return { done: false, value: o[i++] };\n        },\n        e: function e(_e) {\n          throw _e;\n        },\n        f: F,\n      };\n    }\n    throw new TypeError(\n      'Invalid attempt to iterate non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',\n    );\n  }\n  var normalCompletion = true,\n    didErr = false,\n    err;\n  return {\n    s: function s() {\n      it = o[Symbol.iterator]();\n    },\n    n: function n() {\n      var step = it.next();\n      normalCompletion = step.done;\n      return step;\n    },\n    e: function e(_e2) {\n      didErr = true;\n      err = _e2;\n    },\n    f: function f() {\n      try {\n        if (!normalCompletion && it.return != null) it.return();\n      } finally {\n        if (didErr) throw err;\n      }\n    },\n  };\n}\n"
  },
  {
    "name": "FilterUtils",
    "label": "工具函数",
    "dir": "thirdpty/prime-react/components/utils/FilterUtils.js",
    "file": "thirdpty/prime-react/components/utils/FilterUtils.js",
    "lang": "js",
    "lines": 380,
    "code": "'use strict';\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.default = void 0;\n\nvar _ObjectUtils = _interopRequireDefault(require('./ObjectUtils'));\n\nfunction _interopRequireDefault(obj) {\n  return obj && obj.__esModule ? obj : { default: obj };\n}\n\nfunction _createForOfIteratorHelper(o, allowArrayLike) {\n  var it;\n  if (typeof Symbol === 'undefined' || o[Symbol.iterator] == null) {\n    if (\n      Array.isArray(o) ||\n      (it = _unsupportedIterableToArray(o)) ||\n      (allowArrayLike && o && typeof o.length === 'number')\n    ) {\n      if (it) o = it;\n      var i = 0;\n      var F = function F() {};\n      return {\n        s: F,\n        n: function n() {\n          if (i >= o.length) return { done: true };\n          return { done: false, value: o[i++] };\n        },\n        e: function e(_e) {\n          throw _e;\n        },\n        f: F,\n      };\n    }\n    throw new TypeError(\n      'Invalid attempt to iterate non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',\n    );\n  }\n  var normalCompletion = true,\n    didErr = false,\n    err;\n  return {\n    s: function s() {\n      it = o[Symbol.iterator]();\n    },\n    n: function n() {\n      var step = it.next();\n      normalCompletion = step.done;\n      return step;\n    },\n    e: function e(_e2) {\n      didErr = true;\n      err = _e2;\n    },\n    f: function f() {\n      try {\n        if (!normalCompletion && it.return != null) it.return();\n      } finally {"
  },
  {
    "name": "ObjectUtils",
    "label": "工具函数",
    "dir": "thirdpty/prime-react/components/utils/ObjectUtils.js",
    "file": "thirdpty/prime-react/components/utils/ObjectUtils.js",
    "lang": "js",
    "lines": 251,
    "code": "'use strict';\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.default = void 0;\n\nfunction _typeof(obj) {\n  '@babel/helpers - typeof';\n  if (typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol') {\n    _typeof = function _typeof(obj) {\n      return typeof obj;\n    };\n  } else {\n    _typeof = function _typeof(obj) {\n      return obj &&\n        typeof Symbol === 'function' &&\n        obj.constructor === Symbol &&\n        obj !== Symbol.prototype\n        ? 'symbol'\n        : typeof obj;\n    };\n  }\n  return _typeof(obj);\n}\n\nfunction _classCallCheck(instance, Constructor) {\n  if (!(instance instanceof Constructor)) {\n    throw new TypeError('Cannot call a class as a function');\n  }\n}\n\nfunction _defineProperties(target, props) {\n  for (var i = 0; i < props.length; i++) {\n    var descriptor = props[i];\n    descriptor.enumerable = descriptor.enumerable || false;\n    descriptor.configurable = true;\n    if ('value' in descriptor) descriptor.writable = true;\n    Object.defineProperty(target, descriptor.key, descriptor);\n  }\n}\n\nfunction _createClass(Constructor, protoProps, staticProps) {\n  if (protoProps) _defineProperties(Constructor.prototype, protoProps);\n  if (staticProps) _defineProperties(Constructor, staticProps);\n  return Constructor;\n}\n\nvar ObjectUtils = /*#__PURE__*/ (function() {\n  function ObjectUtils() {\n    _classCallCheck(this, ObjectUtils);\n  }\n\n  _createClass(ObjectUtils, null, [\n    {\n      key: 'equals',\n      value: function equals(obj1, obj2, field) {\n        if (field && obj1 && _typeof(obj1) === 'object' && obj2 && _typeof(obj2) === 'object')\n          return this.resolveFieldData(obj1, field) === this.resolveFieldData(obj2, field);\n        else return this.deepEquals(obj1, obj2);"
  },
  {
    "name": "UniqueComponentId",
    "label": "UniqueComponentId",
    "dir": "thirdpty/prime-react/components/utils/UniqueComponentId.js",
    "file": "thirdpty/prime-react/components/utils/UniqueComponentId.js",
    "lang": "js",
    "lines": 14,
    "code": "'use strict';\n\nObject.defineProperty(exports, '__esModule', {\n  value: true,\n});\nexports.default = _default;\nvar lastId = 0;\n\nfunction _default() {\n  var prefix = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'pr_id_';\n  lastId++;\n  return ''.concat(prefix).concat(lastId);\n}\n"
  },
  {
    "name": "genLocales.js",
    "label": "genLocales",
    "dir": "scripts/genLocales.js",
    "file": "scripts/genLocales.js",
    "lang": "js",
    "lines": 15,
    "code": "const fse = require('fs-extra');\nconst { zhCN, zhTW, enUS } = require('iws-locales');\n\nfunction getLangContent(obj) {\n  return JSON.stringify(obj, undefined, 2);\n}\n\nconst dist = './public/assets/locale';\n\nfse.ensureDir(dist);\n\nfse.writeFileSync(`${dist}/zh-CN.json`, getLangContent(zhCN));\nfse.writeFileSync(`${dist}/zh-TW.json`, getLangContent(zhTW));\nfse.writeFileSync(`${dist}/en-US.json`, getLangContent(enUS));\n"
  },
  {
    "name": "generateMock.js",
    "label": "generateMock",
    "dir": "scripts/generateMock.js",
    "file": "scripts/generateMock.js",
    "lang": "js",
    "lines": 4,
    "code": "const generateMock = require('merge-umi-mock-data');\nconst path = require('path');\ngenerateMock(path.join(__dirname, '../mock'), path.join(__dirname, '../lambda/mock/index.js'));\n"
  },
  {
    "name": "getPrettierFiles.js",
    "label": "文件管理",
    "dir": "scripts/getPrettierFiles.js",
    "file": "scripts/getPrettierFiles.js",
    "lang": "js",
    "lines": 24,
    "code": "const glob = require('glob');\n\nconst getPrettierFiles = () => {\n  let files = [];\n  const jsFiles = glob.sync('src/**/*.js*', { ignore: ['**/node_modules/**', 'build/**'] });\n  const tsFiles = glob.sync('src/**/*.ts*', { ignore: ['**/node_modules/**', 'build/**'] });\n  const configFiles = glob.sync('config/**/*.js*', { ignore: ['**/node_modules/**', 'build/**'] });\n  const scriptFiles = glob.sync('scripts/**/*.js');\n  const lessFiles = glob.sync('src/**/*.less*', { ignore: ['**/node_modules/**', 'build/**'] });\n  const mdFiles = glob.sync('src/**/*.md*', { ignore: ['**/node_modules/**', 'build/**'] });\n  files = files.concat(jsFiles);\n  files = files.concat(tsFiles);\n  files = files.concat(configFiles);\n  files = files.concat(scriptFiles);\n  files = files.concat(lessFiles);\n  files = files.concat(mdFiles);\n  if (!files.length) {\n    return;\n  }\n  return files;\n};\n\nmodule.exports = getPrettierFiles;\n"
  },
  {
    "name": "lint-prettier.js",
    "label": "lint prettier",
    "dir": "scripts/lint-prettier.js",
    "file": "scripts/lint-prettier.js",
    "lang": "js",
    "lines": 51,
    "code": "/**\n * copy to https://github.com/facebook/react/blob/master/scripts/prettier/index.js\n * prettier api doc https://prettier.io/docs/en/api.html\n *----------*****--------------\n *  lint file is prettier\n *----------*****--------------\n */\n\nconst prettier = require('prettier');\nconst fs = require('fs');\nconst chalk = require('chalk');\nconst prettierConfigPath = require.resolve('../.prettierrc');\n\nconst files = process.argv.slice(2);\n\nlet didError = false;\n\nfiles.forEach(file => {\n  Promise.all([\n    prettier.resolveConfig(file, {\n      config: prettierConfigPath,\n    }),\n    prettier.getFileInfo(file),\n  ])\n    .then(resolves => {\n      const [options, fileInfo] = resolves;\n      if (fileInfo.ignored) {\n        return;\n      }\n      const input = fs.readFileSync(file, 'utf8');\n      const withParserOptions = {\n        ...options,\n        parser: fileInfo.inferredParser,\n      };\n      const output = prettier.format(input, withParserOptions);\n      if (output !== input) {\n        fs.writeFileSync(file, output, 'utf8');\n        console.log(chalk.green(`${file} is prettier`));\n      }\n    })\n    .catch(e => {\n      didError = true;\n    })\n    .finally(() => {\n      if (didError) {\n        process.exit(1);\n      }\n      console.log(chalk.hex('#1890FF')('prettier success!'));\n    });\n});\n"
  },
  {
    "name": "prettier.js",
    "label": "prettier",
    "dir": "scripts/prettier.js",
    "file": "scripts/prettier.js",
    "lang": "js",
    "lines": 47,
    "code": "/**\n * copy to https://github.com/facebook/react/blob/master/scripts/prettier/index.js\n * prettier api doc https://prettier.io/docs/en/api.html\n *----------*****--------------\n *  prettier all js and all ts.\n *----------*****--------------\n */\n\nconst prettier = require('prettier');\nconst fs = require('fs');\nconst getPrettierFiles = require('./getPrettierFiles');\nconst prettierConfigPath = require.resolve('../.prettierrc');\nconst chalk = require('chalk');\n\nlet didError = false;\n\nconst files = getPrettierFiles();\n\nfiles.forEach(file => {\n  const options = prettier.resolveConfig.sync(file, {\n    config: prettierConfigPath,\n  });\n  const fileInfo = prettier.getFileInfo.sync(file);\n  if (fileInfo.ignored) {\n    return;\n  }\n  try {\n    const input = fs.readFileSync(file, 'utf8');\n    const withParserOptions = {\n      ...options,\n      parser: fileInfo.inferredParser,\n    };\n    const output = prettier.format(input, withParserOptions);\n    if (output !== input) {\n      fs.writeFileSync(file, output, 'utf8');\n      console.log(chalk.green(`${file} is prettier`));\n    }\n  } catch (e) {\n    didError = true;\n  }\n});\n\nif (didError) {\n  process.exit(1);\n}\nconsole.log(chalk.hex('#1890FF')('prettier success!'));\n"
  },
  {
    "name": "theme.js",
    "label": "theme",
    "dir": "scripts/theme.js",
    "file": "scripts/theme.js",
    "lang": "js",
    "lines": 33,
    "code": "const { watch } = require('fs');\nconst { execSync } = require('child_process');\nconst { debounce } = require('lodash');\nconst lessc = require('../src/themes/.gen/lessc');\n\nfunction compileTheme() {\n  lessc()\n    .then(() => {\n      execSync('yarn gen-theme');\n      console.info('theme compiled successfully.\\n');\n    })\n    .catch(err => {\n      console.error('theme error:\\n', err);\n    });\n}\n\ncompileTheme();\n\nconst args = process.argv.slice(2);\n\nif (args.includes('-w')) {\n  watch(\n    './src/themes',\n    { recursive: true },\n    debounce((_, fileName) => {\n      if (!/^.*\\.less$/.test(fileName) || /^(.*[\\\\,\\/])?(all|variables)\\.less$/.test(fileName)) {\n        return;\n      }\n      compileTheme();\n    }, 800),\n  );\n}\n"
  },
  {
    "name": "typings.d.ts",
    "label": "typings.d",
    "dir": "typings.d.ts",
    "file": "typings.d.ts",
    "lang": "ts",
    "lines": 26,
    "code": "declare module '*';\ndeclare module '*.css';\ndeclare module '*.png';\n\ndeclare module '*.less' {\n  const content: any;\n  export default content;\n}\n\ndeclare module 'fabric' {\n  // eslint-disable-next-line import/no-unresolved\n  import fabric from 'fabric/fabric-impl';\n  export { fabric };\n}\n\ndeclare interface FlattenObject {\n  [key: string]: any;\n}\n\ndeclare type Empty<T> = T | null | undefined;\n\n/**\n *  predefined env\n */\ndeclare const __COMMIT_HASH__: string;\n"
  }
]

export default PROJECT_SOURCES

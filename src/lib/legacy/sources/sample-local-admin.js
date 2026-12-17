/**
 * lib/legacy/sources/ · sample-local-admin 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 sample-local-admin，正文已在扫描阶段完成脱敏。
 * 共 14 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "Login",
    "label": "登录",
    "dir": "src/pages/Login",
    "file": "src/pages/Login.jsx",
    "lang": "jsx",
    "lines": 121,
    "code": "/** @format */\n\nimport React, { useState, useContext } from \"react\"\nimport { useForm } from \"react-hook-form\"\nimport { useLocation, useNavigate } from \"react-router-dom\"\nimport { ActionButton, ActivityIndicator, StaticIcon, Textbox, SystemNotification, Panel } from \"@internal-ux/eds-react\"\nimport { myContext } from \"@/context/index\"\nimport { login } from \"@/service/index\"\n\nimport \"./login.scss\"\nfunction Login() {\n\tconst { setUserInfo } = useContext(myContext)\n\tconst location = useLocation()\n\tconst navigate = useNavigate()\n\tconsole.log(location, \"Login-location\")\n\tconst {\n\t\tregister,\n\t\thandleSubmit,\n\t\tformState: { errors },\n\t\twatch,\n\t} = useForm({\n\t\tmode: \"onSubmit\",\n\t\tdefaultValues: {\n\t\t\tloginName: \"\",\n\t\t\tpassword: \"\",\n\t\t},\n\t})\n\n\tconst [loading, setLoading] = useState(false)\n\tconst [error, setError] = useState(null)\n\tconst useLogin = async ({ loginName, password }) => {\n\t\tconst params = {\n\t\t\tloginName,\n\t\t\tpassword,\n\t\t}\n\n\t\tsetLoading(true)\n\t\tlet useData = await login(params)\n\t\tif (useData) {\n\t\t\tconst { jwtToken } = useData\n\t\t\tif (jwtToken) {\n\t\t\t\tconst { id_token } = jwtToken\n\t\t\t\tlocalStorage.setItem(\"sample-token\", id_token)\n\t\t\t\tsetUserInfo(useData.userProfile)\n\t\t\t\tif (location.pathname == \"/\" || !location.state) {\n\t\t\t\t\tnavigate(\"/admin/home\", { replace: true })\n\t\t\t\t} else {\n\t\t\t\t\tnavigate(`${location.state.pathname}`, { replace: true })\n\t\t\t\t}\n\t\t\t}\n\t\t} else {\n\t\t\tsetError(\"此账号无权限\")\n\t\t}\n\t\tsetLoading(false)\n\t}\n\n\treturn (\n\t\t<div className=\"login\">\n\t\t\t{error && (\n\t\t\t\t<Panel className=\"box--fix-top box--min-height\">"
  },
  {
    "name": "accountConfig",
    "label": "配置中心",
    "dir": "src/pages/accountConfig",
    "file": "src/pages/accountConfig/AccountConfig.jsx",
    "lang": "jsx",
    "lines": 411,
    "code": "/** @format */\n\nimport React, {\n  Fragment,\n  useEffect,\n  useContext,\n  useRef,\n  useReducer,\n} from \"react\";\nimport { Datagrid, Pagination } from \"@internal-ux/eds-react\";\nimport { Modal, message, Empty, Switch } from \"antd\";\nimport { accountReducer, INITIAL_STATE, ACTION_TYPE } from \"./accountReducer\";\nimport { MyForm } from \"@/components/MyForm\";\nimport {\n  getAdminList,\n  getRoleList,\n  adminAdd,\n  adminUpdate,\n  adminLock,\n} from \"@/service/index\";\nimport { myContext } from \"@/context/index\";\nimport \"./index.scss\";\n\nconst AccountConfig = () => {\n  const {\n    state,\n    dispatch,\n    columns,\n    accountConfigForm,\n    editAdminItemData,\n    swtchItemState,\n  } = accountConfigData();\n  const accountConfigFormRef = useRef();\n  return (\n    <div className=\"account-config\">\n      {state.loading && (\n        <div className=\"indicator indicator--animate\">\n          <div className=\"indicator__bar\">\n            <div className=\"indicator__element\" aria-label=\"Loading...\"></div>\n          </div>\n        </div>\n      )}\n\n      <div className=\"cont\">\n        <div className=\"create-account\">\n          <button\n            type=\"button\"\n            aria-pressed=\"false\"\n            className=\"button button--secondary\"\n            onClick={() => {\n              dispatch({\n                type: ACTION_TYPE.SET_MODAL_STATE,\n                payload: {\n                  modalState: true,\n                  title: \"新增管理员\",\n                  editItem: null,\n                },\n              });\n              accountConfigFormRef.current?.resetData();\n            }}"
  },
  {
    "name": "alarmLog",
    "label": "告警中心",
    "dir": "src/pages/alarmLog",
    "file": "src/pages/alarmLog/AlarmLog.jsx",
    "lang": "jsx",
    "lines": 228,
    "code": "/** @format */\n\nimport React, { useEffect, useState, useContext, useReducer, Fragment } from \"react\"\nimport dayjs from \"dayjs\"\nimport { Datagrid, Pagination } from \"@internal-ux/eds-react\"\nimport { Empty, Input } from \"antd\"\nimport { alarmLogReducer, INITIAL_STATE, ACTION_TYPE } from \"./alarmLogReducer\"\nimport { getAlarmLog } from \"@/service/index\"\nimport { myContext } from \"@/context/index\"\n\nimport \"./index.scss\"\n\nfunction AlarmLog() {\n\tconst { searchValue, setSearchValue, state, dispatch, columns } = alarmLogData()\n\tconst [pageshow, setpageshow] = useState(true)\n\treturn (\n\t\t<div className=\"alarm-log\">\n\t\t\t{state.loading && (\n\t\t\t\t<div className=\"indicator indicator--animate\">\n\t\t\t\t\t<div className=\"indicator__bar\">\n\t\t\t\t\t\t<div className=\"indicator__element\" aria-label=\"Loading...\"></div>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t)}\n\n\t\t\t<div className=\"top\">\n\t\t\t\t<div className=\"search-box\">\n\t\t\t\t\t<div>\n\t\t\t\t\t\t设备编号\n\t\t\t\t\t\t<Input\n\t\t\t\t\t\t\tvalue={searchValue}\n\t\t\t\t\t\t\tonChange={(e) => {\n\t\t\t\t\t\t\t\tif (e.target.value) {\n\t\t\t\t\t\t\t\t\tsetSearchValue(e.target.value)\n\t\t\t\t\t\t\t\t} else {\n\t\t\t\t\t\t\t\t\tsetSearchValue(null)\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t}}\n\t\t\t\t\t\t\tplaceholder=\"请输入设备编号\"\n\t\t\t\t\t\t/>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t\t<div className=\"btn-wrap\">\n\t\t\t\t\t<button\n\t\t\t\t\t\ttype=\"button\"\n\t\t\t\t\t\taria-pressed=\"false\"\n\t\t\t\t\t\tclassName=\"button button--secondary\"\n\t\t\t\t\t\tonClick={() => {\n\t\t\t\t\t\t\tsetpageshow(false)\n\t\t\t\t\t\t\tsetTimeout(() => {\n\t\t\t\t\t\t\t\tsetpageshow(true)\n\t\t\t\t\t\t\t}, 50)\n\t\t\t\t\t\t\tdispatch({ type: ACTION_TYPE.SET_SEARCH_VALUE, payload: searchValue })\n\t\t\t\t\t\t\tdispatch({ type: ACTION_TYPE.SET_PAGE, payload: 0 })\n\t\t\t\t\t\t}}>\n\t\t\t\t\t\t查询\n\t\t\t\t\t</button>\n\n\t\t\t\t\t<button\n\t\t\t\t\t\ttype=\"button\""
  },
  {
    "name": "backUp",
    "label": "backUp",
    "dir": "src/pages/backUp",
    "file": "src/pages/backUp/BackUp.jsx",
    "lang": "jsx",
    "lines": 162,
    "code": "/** @format */\nimport React, { useState, useEffect, useContext, useMemo } from \"react\"\nimport { ActionButton, Textbox } from \"@internal-ux/eds-react\"\nimport { message, Modal } from \"antd\"\nimport { backupAddress, backupData, backupSettingUp, saveLog } from \"@/service/index\"\nimport { log } from \"@/utils/util\"\nimport { MyForm } from \"@/components/MyForm\"\nimport { myContext } from \"@/context/index\"\nimport \"./index.scss\"\nfunction BackUp() {\n\tconst { backUpForm, loading, modalState, setmodalState, formData, updateBackup } = backUpData()\n\n\treturn (\n\t\t<div className=\"back-up\">\n\t\t\t{loading && (\n\t\t\t\t<div className=\"indicator indicator--animate\">\n\t\t\t\t\t<div className=\"indicator__bar\">\n\t\t\t\t\t\t<div className=\"indicator__element\" aria-label=\"Loading...\"></div>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t)}\n\t\t\t<div className=\"cont\">\n\t\t\t\t<div className=\"automation\">\n\t\t\t\t\t<h4>自动备份管理</h4>\n\n\t\t\t\t\t<div className=\"cont-list\">\n\t\t\t\t\t\t<label>\n\t\t\t\t\t\t\t<span>目标存储地址</span>\n\t\t\t\t\t\t\t<Textbox disabled value={formData.address}></Textbox>\n\t\t\t\t\t\t</label>\n\t\t\t\t\t\t<label>\n\t\t\t\t\t\t\t<span>更新频率</span>\n\t\t\t\t\t\t\t<span>{formData.frequency}天</span>\n\t\t\t\t\t\t</label>\n\n\t\t\t\t\t\t<label>\n\t\t\t\t\t\t\t<span>数据存储时长</span>\n\t\t\t\t\t\t\t<span>{formData.store_time}天</span>\n\t\t\t\t\t\t</label>\n\n\t\t\t\t\t\t<ActionButton\n\t\t\t\t\t\t\tclassName=\"button button--secondary u--1/8 flex--center\"\n\t\t\t\t\t\t\tonClick={() => {\n\t\t\t\t\t\t\t\tsetmodalState(true)\n\t\t\t\t\t\t\t}}>\n\t\t\t\t\t\t\t配置\n\t\t\t\t\t\t</ActionButton>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\n\t\t\t\t<div className=\"manual-operation\">\n\t\t\t\t\t<h4>手工备份</h4>\n\t\t\t\t\t<div className=\"cont-list\">\n\t\t\t\t\t\t{formData.address && (\n\t\t\t\t\t\t\t<label>\n\t\t\t\t\t\t\t\t<span>拷贝地址</span>\n\t\t\t\t\t\t\t\t<Textbox disabled value={formData.address}></Textbox>\n\t\t\t\t\t\t\t</label>\n\t\t\t\t\t\t)}\n\t\t\t\t\t\t<p>建议每30天手工拷贝一份至本地存储</p>"
  },
  {
    "name": "emailConfig",
    "label": "配置中心",
    "dir": "src/pages/emailConfig",
    "file": "src/pages/emailConfig/EmailConfig.jsx",
    "lang": "jsx",
    "lines": 670,
    "code": "/** @format */\n\nimport React, { useState, useEffect, useContext, useRef } from \"react\"\nimport { Datagrid, Pagination } from \"@internal-ux/eds-react\"\nimport { Select, Modal, Input, message, Empty } from \"antd\"\nimport { MyForm } from \"@/components/MyForm\"\nimport { getEmailList, emailDictionary, emailCreate, emailUpdate, emailDelete, emailAssets, emailConfig, emailSaveConfig, saveLog } from \"@/service/index\"\nimport { log } from \"@/utils/util\"\n\nimport { myContext } from \"@/context/index\"\nimport \"./index.scss\"\nfunction EmailConfig() {\n\tconst {\n\t\tuserAccount,\n\t\temailConfigForm,\n\t\temailAssetForm,\n\t\tcolumns,\n\t\tmodalTitle,\n\t\tsetmodalTitle,\n\t\tmodalState,\n\t\tsetmodalState,\n\t\teditAssetForm,\n\t\tsetEditAssetForm,\n\t\trowData,\n\t\tdepartmentData,\n\t\tpositionData,\n\t\torgId,\n\t\tsetOrgId,\n\t\tposition,\n\t\tsetPosition,\n\t\tsearchValue,\n\t\tsetSearchValue,\n\t\tpage,\n\t\tsetPage,\n\t\ttotalPage,\n\t\tgetEmail,\n\t\temailItemDataEdit,\n\t\tpageDataInit,\n\t\tservermodalState,\n\t\tsetServermodalState,\n\t\tsaveEmailConfig,\n\t\temailData,\n\t} = emailConfigData()\n\n\tconst emailAssetFormRef = useRef()\n\tconst [pageshow, setpageshow] = useState(true)\n\n\treturn (\n        <div className=\"email-config\">\n            <div className=\"config-box\">\n                {emailData && (\n                    <div className=\"config-list\">\n                        <h3>邮箱服务器配置</h3>\n                        <ul>\n                            {Object.keys(emailData).map((item, index) => {\n                                return item == \"id\" ? null : item == \"password\" ? (\n                                    <li key={index}>\n                                        <span>{item}</span>\n                                        <p>******</p>\n                                    </li>"
  },
  {
    "name": "home",
    "label": "首页 / 工作台",
    "dir": "src/pages/home",
    "file": "src/pages/home/home.jsx",
    "lang": "jsx",
    "lines": 198,
    "code": "/** @format */\n\nimport React, { useState, useEffect, useContext, useReducer, Fragment } from \"react\"\nimport dayjs from \"dayjs\"\nimport { Datagrid, Pagination } from \"@internal-ux/eds-react\"\nimport { Empty, Input } from \"antd\"\nimport { assetReducer, INITIAL_STATE, ACTION_TYPE } from \"./assetReducer\"\nimport { getAssetinfos } from \"@/service/index\"\nimport { myContext } from \"@/context/index\"\n\nimport \"./index.scss\"\n\nconst Home = () => {\n\tconst { serachValue, setSerachValue, state, dispatch, columns } = assetinfosData()\n\tconst [pageshow, setpageshow] = useState(true)\n\treturn (\n\t\t<div className=\"home\">\n\t\t\t{state.loading && (\n\t\t\t\t<div className=\"indicator indicator--animate\">\n\t\t\t\t\t<div className=\"indicator__bar\">\n\t\t\t\t\t\t<div className=\"indicator__element\" aria-label=\"Loading...\"></div>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t)}\n\n\t\t\t<div className=\"top\">\n\t\t\t\t<div className=\"search-box\">\n\t\t\t\t\t<div>\n\t\t\t\t\t\t搜索\n\t\t\t\t\t\t<Input\n\t\t\t\t\t\t\tvalue={serachValue}\n\t\t\t\t\t\t\tonChange={(e) => {\n\t\t\t\t\t\t\t\tif (e.target.value) {\n\t\t\t\t\t\t\t\t\tsetSerachValue(e.target.value)\n\t\t\t\t\t\t\t\t} else {\n\t\t\t\t\t\t\t\t\tsetSerachValue(null)\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t}}\n\t\t\t\t\t\t\tplaceholder=\"设备名称/设备编号/科室\"\n\t\t\t\t\t\t/>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t\t<div className=\"btn-wrap\">\n\t\t\t\t\t<button\n\t\t\t\t\t\ttype=\"button\"\n\t\t\t\t\t\taria-pressed=\"false\"\n\t\t\t\t\t\tclassName=\"button button--secondary\"\n\t\t\t\t\t\tonClick={() => {\n\t\t\t\t\t\t\tconsole.log(\"查询\")\n\t\t\t\t\t\t\tdispatch({ type: ACTION_TYPE.SET_SEARCH_VALUE, payload: serachValue })\n\t\t\t\t\t\t\tdispatch({ type: ACTION_TYPE.SET_PAGE, payload: 0 })\n\t\t\t\t\t\t}}>\n\t\t\t\t\t\t查询\n\t\t\t\t\t</button>\n\t\t\t\t\t<button\n\t\t\t\t\t\ttype=\"button\"\n\t\t\t\t\t\taria-pressed=\"false\"\n\t\t\t\t\t\tclassName=\"button button--alt-tertiary\"\n\t\t\t\t\t\tonClick={() => {\n\t\t\t\t\t\t\tsetpageshow(false)"
  },
  {
    "name": "icon",
    "label": "icon",
    "dir": "src/pages/icon",
    "file": "src/pages/icon/iconArry.js",
    "lang": "js",
    "lines": 647,
    "code": "/** @format */\n\nlet iconArry = [\n\t\"color\",\n\t\"flag\",\n\t\"error\",\n\t\"alert\",\n\t\"key\",\n\t\"location\",\n\t\"height\",\n\t\"search\",\n\t\"filter\",\n\t\"scroll\",\n\t\"patient\",\n\t\"contrast\",\n\t\"security\",\n\t\"image\",\n\t\"reset\",\n\t\"document\",\n\t\"group\",\n\t\"link\",\n\t\"copy\",\n\t\"move\",\n\t\"qrcode\",\n\t\"freeze\",\n\t\"3dcube\",\n\t\"3drotate\",\n\t\"90degreerotate-left\",\n\t\"90degreerotate-right\",\n\t\"abdominal\",\n\t\"ablation-cryo\",\n\t\"ablation-rf\",\n\t\"acknowledgement-iso\",\n\t\"add-circle\",\n\t\"add-network\",\n\t\"addfolder\",\n\t\"addprofile\",\n\t\"addviewport\",\n\t\"ai\",\n\t\"ai-chat\",\n\t\"ai-image\",\n\t\"ai-layout\",\n\t\"ai-measurement\",\n\t\"ai-report\",\n\t\"alarm-acknowledge-iso\",\n\t\"alarm-general-iso\",\n\t\"alarm-high-severity-iso\",\n\t\"alarm-inhibit-iso\",\n\t\"alarm-low-severity-iso\",\n\t\"alarm-moderate-severity-iso\",\n\t\"alarm-muted-iso\",\n\t\"alternatingcurrent-iso\",\n\t\"annotatedistance\",\n\t\"annotatefreehand\",\n\t\"annotation\",\n\t\"apple\",\n\t\"applist\",\n\t\"area-zoom\",\n\t\"arrow-down\",\n\t\"arrow-left\","
  },
  {
    "name": "operationlog",
    "label": "日志",
    "dir": "src/pages/operationlog",
    "file": "src/pages/operationlog/Operationlog.jsx",
    "lang": "jsx",
    "lines": 133,
    "code": "/** @format */\n\nimport React, { useEffect, useContext, useReducer, Fragment } from \"react\"\nimport dayjs from \"dayjs\"\nimport { Datagrid, Pagination } from \"@internal-ux/eds-react\"\nimport { Empty } from \"antd\"\nimport { logReducer, INITIAL_STATE, ACTION_TYPE } from \"./logReducer\"\nimport { getlogList } from \"@/service/index\"\nimport { myContext } from \"@/context/index\"\nimport \"./index.scss\"\n\nconst Operationlog = () => {\n\tconst { state, dispatch, columns } = operationLogData()\n\treturn (\n\t\t<div className=\"operation-log\">\n\t\t\t{state.loading && (\n\t\t\t\t<div className=\"indicator indicator--animate\">\n\t\t\t\t\t<div className=\"indicator__bar\">\n\t\t\t\t\t\t<div className=\"indicator__element\" aria-label=\"Loading...\"></div>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t)}\n\t\t\t<div className=\"cont\">\n\t\t\t\t<div className=\"table-box\">\n\t\t\t\t\t{state.rowData && (\n\t\t\t\t\t\t<Datagrid\n\t\t\t\t\t\t\tisUtilityContainerHidden\n\t\t\t\t\t\t\ttableClass=\"datagrid__small\"\n\t\t\t\t\t\t\tcolumns={columns}\n\t\t\t\t\t\t\trows={state.rowData}\n\t\t\t\t\t\t\thide-pagination-dropdown=\"true\"\n\t\t\t\t\t\t\tenableHeaderCellBorder\n\t\t\t\t\t\t\tenableHorizontalScroll\n\t\t\t\t\t\t\tisMultiLine\n\t\t\t\t\t\t\tfooterHeight=\"20\"\n\t\t\t\t\t\t\temptyStateSlot={<Empty description=\"暂无数据\" />}\n\t\t\t\t\t\t\tshowingText=\"\"\n\t\t\t\t\t\t\trowPerPageText=\"每页显示行数\"\n\t\t\t\t\t\t\tpreviousText=\"上一页\"\n\t\t\t\t\t\t\tnextText=\"下一页\"\n\t\t\t\t\t\t\trowCountOptions={[\n\t\t\t\t\t\t\t\t{\n\t\t\t\t\t\t\t\t\tdefault: true,\n\t\t\t\t\t\t\t\t\tlabel: \"10\",\n\t\t\t\t\t\t\t\t\tvalue: \"10\",\n\t\t\t\t\t\t\t\t},\n\t\t\t\t\t\t\t]}\n\t\t\t\t\t\t\trowText=\"row of\"\n\t\t\t\t\t\t\ttableSize=\"small\">\n\t\t\t\t\t\t\t{state.rowData &&\n\t\t\t\t\t\t\t\tstate.rowData.map((item, index) => {\n\t\t\t\t\t\t\t\t\treturn (\n\t\t\t\t\t\t\t\t\t\t<Fragment key={index}>\n\t\t\t\t\t\t\t\t\t\t\t<span key={`createdDate-${index}`} className=\"datagrid-slot\" slot={`createdDate-${index}`}>\n\t\t\t\t\t\t\t\t\t\t\t\t{dayjs(item.createdDate).format(\"YYYY-MM-DD HH:mm\")}\n\t\t\t\t\t\t\t\t\t\t\t</span>\n\t\t\t\t\t\t\t\t\t\t</Fragment>\n\t\t\t\t\t\t\t\t\t)\n\t\t\t\t\t\t\t\t})}\n\t\t\t\t\t\t</Datagrid>"
  },
  {
    "name": "page404",
    "label": "page404",
    "dir": "src/pages/page404",
    "file": "src/pages/page404.jsx",
    "lang": "jsx",
    "lines": 31,
    "code": "/** @format */\n\nimport React from \"react\"\nimport { useNavigate } from \"react-router-dom\"\nimport { Button, Result } from \"antd\"\n\nconst Page404 = (props) => {\n\tconst navigate = useNavigate()\n\n\treturn (\n\t\t<div className=\"home\">\n\t\t\t<Result\n\t\t\t\tstatus=\"404\"\n\t\t\t\ttitle=\"页面不存在\"\n\t\t\t\tsubTitle=\"您访问了不存在的页面.\"\n\t\t\t\textra={\n\t\t\t\t\t<Button\n\t\t\t\t\t\tonClick={() => {\n\t\t\t\t\t\t\tnavigate(\"/admin/home\", { replace: true })\n\t\t\t\t\t\t}}\n\t\t\t\t\t\ttype=\"primary\">\n\t\t\t\t\t\t返回首页\n\t\t\t\t\t</Button>\n\t\t\t\t}\n\t\t\t/>\n\t\t</div>\n\t)\n}\n\nexport default Page404\n"
  },
  {
    "name": "version",
    "label": "version",
    "dir": "src/pages/version",
    "file": "src/pages/version/Version.jsx",
    "lang": "jsx",
    "lines": 27,
    "code": "/** @format */\nimport React, { useState, useEffect } from \"react\"\nimport { getVersion } from \"@/service\"\nimport \"./index.scss\"\n\nfunction Version() {\n\tconst [data, setData] = useState()\n\tuseEffect(() => {\n\t\tgetVersion().then((data) => {\n\t\t\tsetData(data)\n\t\t})\n\t\treturn () => {}\n\t}, [])\n\treturn (\n\t\t<>\n\t\t\t{data && (\n\t\t\t\t<div className=\"version\">\n\t\t\t\t\t版本号：{data.version} <br /> <br />\n\t\t\t\t\t部署时间：{data.date}\n\t\t\t\t</div>\n\t\t\t)}\n\t\t</>\n\t)\n}\n\nexport default Version\n"
  },
  {
    "name": "Menu",
    "label": "菜单导航",
    "dir": "src/components/Menu.jsx",
    "file": "src/components/Menu.jsx",
    "lang": "jsx",
    "lines": 85,
    "code": "/** @format */\nimport { useLocation, useNavigate } from \"react-router-dom\";\nimport { useMemo, useCallback } from \"react\";\nimport { SideNav, StaticIcon } from \"@internal-ux/eds-react\";\nimport { routes } from \"../routers/routes\";\nexport default function Menu() {\n  const location = useLocation();\n  const routerMap = routes[0][\"children\"];\n  const navigate = useNavigate();\n\n  const creatMenuObj = (object = routerMap) => {\n    console.log(object, \"creatMenuObjobject\");\n    return object.map((item) => {\n      const obj = {\n        label: item.meta.title,\n        path: item.path,\n        isSelected: location.pathname.includes(item.path),\n        isOpened: location.pathname.includes(item.path),\n      };\n\n      if (item.children) {\n        obj.children = createMenuObj(item.children);\n      }\n\n      return obj;\n    });\n  };\n  const toPage = useCallback((data) => {\n    console.log(data, \"toPage-data\");\n    let pagePath = \"\";\n    if (data.children) {\n      pagePath = `./${data[\"path\"]}/${data.children[0][\"path\"]}`;\n    } else if (data.parents) {\n      pagePath = `./${data.parents[0][\"path\"]}/${data[\"item\"][\"path\"]}`;\n    } else {\n      pagePath = `./${data[\"path\"]}`;\n    }\n    console.log(location.pathname, \"location.pathname\");\n    console.log(pagePath, \"toPagepagePath\");\n    location.pathname !== pagePath ? navigate(pagePath) : \"\";\n  });\n  const menu = useMemo(() => creatMenuObj(), [location.pathname]);\n\n  const loginout = () => {\n    localStorage.removeItem(\"sample-token\");\n    navigate(\"/admin/login\", { replace: true });\n  };\n  return (\n    <div className=\"menu\">\n      {menu && (\n        <SideNav\n          expandItems\n          hideChevrons\n          className=\"SideNavcls\"\n          items={menu}\n          onMainItemSelected={(e) => {\n            console.log(e, 1);\n            toPage(e);\n          }}\n          onItemSelected={(e) => {"
  },
  {
    "name": "MyForm",
    "label": "表单",
    "dir": "src/components/MyForm.jsx",
    "file": "src/components/MyForm.jsx",
    "lang": "jsx",
    "lines": 204,
    "code": "/** @format */\n\nimport React, { useEffect, useImperativeHandle, forwardRef } from \"react\"\nimport { useForm, Controller } from \"react-hook-form\"\nimport { StaticIcon } from \"@internal-ux/eds-react\"\nimport { Select, Input, InputNumber } from \"antd\"\nimport \"./formstyle.scss\"\n\nexport const MyForm = forwardRef((props, ref) => {\n\tconst { data, options, onSubmit } = props\n\tconst { control, handleSubmit, reset } = useForm()\n\n\tuseEffect(() => {\n\t\tif (data) {\n\t\t\treset(data)\n\t\t} else {\n\t\t\treset({})\n\t\t}\n\t}, [props])\n\n\tuseImperativeHandle(ref, () => ({\n\t\tresetData: () => {\n\t\t\treset({})\n\t\t},\n\t}))\n\n\treturn (\n\t\t<form onSubmit={handleSubmit(onSubmit)}>\n\t\t\t{creatItem(control, options)}\n\t\t\t<div className=\"btn-group flex flex--nowrap flex--row\">\n\t\t\t\t<button\n\t\t\t\t\ttype=\"button\"\n\t\t\t\t\tonClick={() => {\n\t\t\t\t\t\tprops.oncancel && props.oncancel()\n\t\t\t\t\t\treset({})\n\t\t\t\t\t}}\n\t\t\t\t\taria-pressed=\"false\"\n\t\t\t\t\tclassName=\"button button--alt-tertiary\">\n\t\t\t\t\t取消\n\t\t\t\t</button>\n\t\t\t\t<button type=\"submit\" aria-pressed=\"false\" className=\"button button--secondary\">\n\t\t\t\t\t提交\n\t\t\t\t</button>\n\t\t\t</div>\n\t\t</form>\n\t)\n})\n\nexport const FormInput = ({ name, control, otherAttribute }) => {\n\treturn (\n\t\t<Controller\n\t\t\tname={name}\n\t\t\tcontrol={control}\n\t\t\trules={otherAttribute?.rule}\n\t\t\trender={({ field, fieldState: { error } }) => {\n\t\t\t\treturn (\n\t\t\t\t\t<div className=\"input-box\">\n\t\t\t\t\t\t{otherAttribute.label && (\n\t\t\t\t\t\t\t<label htmlFor=\"name\" className=\"u-mr-- form__label label__container u-mt--- form__label--bottom\">\n\t\t\t\t\t\t\t\t<span>"
  },
  {
    "name": "PageHeader",
    "label": "PageHeader",
    "dir": "src/components/PageHeader.jsx",
    "file": "src/components/PageHeader.jsx",
    "lang": "jsx",
    "lines": 59,
    "code": "/** @format */\nimport { useLocation } from \"react-router-dom\"\nimport { useMemo, useContext } from \"react\"\nimport { Masthead, Breadcrumb, Icon, ActivityIndicator, Panel } from \"@internal-ux/eds-react\"\nimport { myContext } from \"@/context/index\"\nimport \"./layout.scss\"\nimport { routes } from \"../routers/routes\"\n\nexport default function PageHeader() {\n\tconst { model } = useContext(myContext)\n\tconst { userAccount, webLoading } = model\n\tconst location = useLocation()\n\tconst routerMap = routes[0][\"children\"]\n\n\tconst creatBreadcrumb = (data = routerMap) => {\n\t\tlet newArry = []\n\t\tlet patharry = location.pathname.split(\"/\")\n\t\tpatharry.shift()\n\t\tdata.map((item) => {\n\t\t\tif (~patharry.indexOf(item.path)) {\n\t\t\t\tlet Obj = { href: item[\"path\"], name: item[\"meta\"][\"title\"] }\n\t\t\t\tnewArry.push(Obj)\n\t\t\t\tif (item.children) {\n\t\t\t\t\titem.children.map((it) => {\n\t\t\t\t\t\tif (~patharry.indexOf(it.path)) {\n\t\t\t\t\t\t\tlet chaidObj = { href: it[\"path\"], name: it[\"meta\"][\"title\"] }\n\t\t\t\t\t\t\tnewArry.push(chaidObj)\n\t\t\t\t\t\t}\n\t\t\t\t\t})\n\t\t\t\t}\n\t\t\t}\n\t\t})\n\t\treturn newArry\n\t}\n\n\tconst breadcrumbData = useMemo(() => creatBreadcrumb())\n\n\treturn (\n\t\t<div className=\"page-header\">\n\t\t\t{webLoading && (\n\t\t\t\t<Panel className=\"box--fix-top box--min-height\">\n\t\t\t\t\t<ActivityIndicator></ActivityIndicator>\n\t\t\t\t</Panel>\n\t\t\t)}\n\n\t\t\t<Masthead className=\"masthead\" name=\"远程守护设备管理端\" isSidenavCollapsible>\n\t\t\t\t<div slot=\"left-content\" className=\"left-content\">\n\t\t\t\t\t<Breadcrumb items={breadcrumbData} />\n\t\t\t\t</div>\n\n\t\t\t\t<div slot=\"utilities\" className=\"utilities\">\n\t\t\t\t\t<Icon filename=\"ico-placeholderavatar-24\" loadMethod=\"name\" />\n\t\t\t\t\t<span>{userAccount && userAccount.name}</span>\n\t\t\t\t</div>\n\t\t\t</Masthead>\n\t\t</div>\n\t)\n}\n"
  },
  {
    "name": "index.html",
    "label": "首页 / 工作台",
    "dir": "index.html",
    "file": "index.html",
    "lang": "html",
    "lines": 16,
    "code": "<!DOCTYPE html>\n<html lang=\"en\">\n\n<head>\n  <meta charset=\"UTF-8\" />\n  <link rel=\"icon\" type=\"image/svg+xml\" href=\"/favicon.ico\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n  <title>远程守护设备管理</title>\n</head>\n\n<body>\n  <div id=\"root\"></div>\n  <script type=\"module\" src=\"/src/main.jsx\"></script>\n</body>\n\n</html>"
  }
]

export default PROJECT_SOURCES

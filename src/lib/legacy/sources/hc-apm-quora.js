/**
 * lib/legacy/sources/ · hc-apm-quora 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 hc-apm-quora，正文已在扫描阶段完成脱敏。
 * 共 11 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "Login",
    "label": "登录",
    "dir": "src/views/Login",
    "file": "src/views/Login.js",
    "lang": "js",
    "lines": 151,
    "code": "import React, { Component } from 'react';\nimport Particles from 'react-particles-js';\nimport { Form, Icon, Input, Button } from 'antd';\nimport { connect } from 'react-redux';\nimport { setUserInfo } from '@/redux/actions/userInfo';\nimport '@/assets/css/login';\nimport Storage from '@/utils/storage';\nimport $axios from '@/utils/$axios';\n\nconst loginurl = '/api/sample/security/userAccounts/authenticateBasic';\n\nconst FormItem = Form.Item;\nconst KEYS = {\n\tENTER: 13\n};\nclass Login extends Component {\n\tstate = {\n\t\tclientHeight: document.documentElement.clientHeight || document.body.clientHeight,\n\t\tloading: false,\n\t\tloginHint: ''\n\t};\n\tconstructor(props) {\n\t\tsuper(props);\n\t\tthis.onResize = this.onResize.bind(this);\n\t}\n\tlogin = e => {\n\t\te.preventDefault();\n\n\t\tthis.props.form.validateFields((err, values) => {\n\t\t\tif (!err) {\n\t\t\t\tlet params = { loginName: values.userName.trim(), password: values.password.trim() };\n\t\t\t\tthis.setState({loading: true});\n\t\t\t\t$axios\n\t\t\t\t\t.post(loginurl, params)\n\t\t\t\t\t.then(res => {\n\t\t\t\t\t\t// console.log('res',res);\n\t\t\t\t\t\tthis.setState({loading: false});\n\t\t\t\t\t\tif (res.status === 200 && res.data.bizStatusCode === 'OK' && res.data.data.jwtToken) {\n\t\t\t\t\t\t\tlet userRoleList = res.data.data.userProfile.userRoleList.map(item => item.name);\n\t\t\t\t\t\t\tlocalStorage.setItem('sample-token', res.data.data.jwtToken.id_token);\n\t\t\t\t\t\t\tStorage.set('userInfo', JSON.stringify({ userAccount: res.data.data.userProfile.userAccount }));\n\n\t\t\t\t\t\t\tif(userRoleList.indexOf(\"OperationalRole\") > -1) {\n\t\t\t\t\t\t\t\tStorage.set('userRole', \"OperationalRole\");\n\t\t\t\t\t\t\t}else if(userRoleList.indexOf(\"BigCoffeeRole\") > -1) {\n\t\t\t\t\t\t\t\tStorage.set('userRole', \"BigCoffeeRole\");\n\t\t\t\t\t\t\t}else if(userRoleList.indexOf(\"CustomerRole\") > -1) {\n\t\t\t\t\t\t\t\tStorage.set('userRole', \"CustomerRole\");\n\t\t\t\t\t\t\t}else {\n\t\t\t\t\t\t\t\tthis.setState({ loginHint: '您不是大咖或者云上大咖管理员' });\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\tthis.props.history.push('/cloudExpert');\n\t\t\t\t\t\t}else {\n\t\t\t\t\t\t\tthis.setState({ loginHint: '此账号无权限' });\n\t\t\t\t\t\t}\n\t\t\t\t\t})\n\t\t\t\t\t.catch(err => {\n\t\t\t\t\t\tthis.setState({loading: false, loginHint: '登录失败'});\n\t\t\t\t\t\tStorage.remove('sample-token');\n\t\t\t\t\t\tStorage.remove('userRole');"
  },
  {
    "name": "auth",
    "label": "auth",
    "dir": "src/views/auth",
    "file": "src/views/auth/AuthRouter.js",
    "lang": "js",
    "lines": 16,
    "code": "import React from 'react';\nimport { withRouter } from 'react-router';\nimport { Route, Redirect } from 'react-router-dom';\nimport Storage from '@/utils/storage';\nimport { allUserRoles } from '../../router/menus';\n\nconst AuthRouter = ({ component: Component, ...rest }) => {\n\t// Storage.set('userRole', 'CustomerRole');\n\tlet userRole = Storage.get('userRole');\n\n\tconst isLogged = Storage.get('sample-token') && userRole && (allUserRoles.indexOf(userRole) > -1) ? true : false;\n\treturn <Route {...rest} render={props => (isLogged ? <Component {...props} /> : <Redirect to={'/login'} />)} />;\n};\n\nexport default withRouter(AuthRouter);\n"
  },
  {
    "name": "cloudExpert",
    "label": "cloudExpert",
    "dir": "src/views/cloudExpert",
    "file": "src/views/cloudExpert/index.js",
    "lang": "js",
    "lines": 103,
    "code": "import React, { PureComponent  } from 'react';\nimport { Tabs } from 'antd';\nimport { withRouter } from 'react-router-dom';\nimport Storage from '@/utils/storage';\nimport { getQueryVariable } from '@/utils/common';\nimport QuestionsAndAnswers from '@/components/QuestionsAndAnswers'\nconst { TabPane } = Tabs;\n\nconst questionStatusArr = [\n\t{\n\t\tstatus: \"unfiltered\",\n\t\tlabel: \"未过滤\"\n\t},\n\t{\n\t\tstatus: \"waitingForAnswer\",\n\t\tlabel: \"待解答\"\n\t},\n\t{\n\t\tstatus: \"reject\",\n\t\tlabel: \"已拒绝\"\n\t},\n\t{\n\t\tstatus: \"answered\",\n\t\tlabel: \"已答复\"\n\t},\n\t// {\n\t// \tstatus: \"recycleBin\",\n\t// \tlabel: \"垃圾箱\"\n\t// }\n];\n\nclass CloudExpert extends PureComponent  {\n\tstate = {\n\t\tcurrentRow: null,\n\t\tactiveKey: '',\n\t\tcurrentUserRole: '',\n\t\tnum1: '',\n\t\tnum2: ''\n\t};\n\n\tcomponentDidMount() {\n\t\tlet userRole = Storage.get('userRole');\n\t\tlet questionStatus = getQueryVariable('questionStatus');\n\t\tif(questionStatus) {\n\t\t\tthis.setState({\n\t\t\t\tactiveKey: questionStatus,\n\t\t\t\tcurrentUserRole: userRole,\n\t\t\t})\n\t\t}else {\n\t\t\tthis.setState({\n\t\t\t\tactiveKey: userRole === \"BigCoffeeRole\" ? \"waitingForAnswer\" : \"unfiltered\" ,\n\t\t\t\tcurrentUserRole: userRole,\n\t\t\t})\n\t\t}\n\t}\n\n\tcomponentWillUnmount() {\n\t}\n\thandleChangeTab = (key) => {\n\t\tthis.setState({ activeKey: key })"
  },
  {
    "name": "error",
    "label": "error",
    "dir": "src/views/error",
    "file": "src/views/error/Error404.js",
    "lang": "js",
    "lines": 27,
    "code": "import React from 'react';\nimport { Button, Row, Col } from 'antd';\nimport { withRouter } from 'react-router-dom';\nimport '@/assets/css/error';\n\nconst Error404 = props => {\n\tconst goback = () => {\n\t\tprops.history.push('/');\n\t};\n\treturn (\n\t\t<Row className=\"wrap-404\">\n\t\t\t<Col offset={4} sm={10} className=\"img-box\" xs={20} />\n\t\t\t<Col offset={1} sm={10} className=\"content-error\" xs={20}>\n\t\t\t\t<h1>404</h1>\n\t\t\t\t<p className=\"desc\">抱歉，你访问的页面不存在</p>\n\t\t\t\t<div>\n\t\t\t\t\t<Button onClick={goback} type=\"primary\">\n\t\t\t\t\t\t返回首页\n\t\t\t\t\t</Button>\n\t\t\t\t</div>\n\t\t\t</Col>\n\t\t</Row>\n\t);\n};\n\nexport default withRouter(Error404);\n"
  },
  {
    "name": "hotQuestionManage",
    "label": "hotQuestionManage",
    "dir": "src/views/hotQuestionManage",
    "file": "src/views/hotQuestionManage/index.js",
    "lang": "js",
    "lines": 355,
    "code": "import React, { useEffect, useState, useLayoutEffect, useRef } from 'react';\nimport { withRouter } from 'react-router-dom';\n// import { connect } from 'react-redux';\nimport {\n\tTabs,\n\tTable,\n\tSwitch,\n\tmessage,\n\tPopconfirm,\n\tButton,\n\tAlert,\n\tCol,\n\tSelect,\n\tRow,\n\tDatePicker,\n\tInput,\n\tBadge\n} from 'antd';\nimport {\n\tgetQuestionList,\n\tsetQuestionSample,\n\tsetQuestionStatus,\n\tgetDeviceOrQuestionType\n} from '@/service/index';\nimport moment from 'moment';\nimport \"./index.scss\";\n\nimport QuestionDetailBoard from '@/components/QuestionDetailBoard'\nimport locale from 'antd/es/date-picker/locale/zh_CN';\n\nconst { TabPane } = Tabs;\nconst { RangePicker } = DatePicker;\nconst { Search } = Input;\nconst { Option} = Select;\n\nconst defaultPagination = { current: 1, pageSize: 10, total: 0 };\nconst tabStatusObj = {\n\t\"published\": '',\n\t\"recycleBin\": 4,\n\t\"draft\": 5\n}\n\nconst statusTextObj = {\n\t0: { label: '未处理', color: '#90c0f0' },\n\t1: { label: '进行中', color: '#EED729' },\n\t2: { label: '未采纳', color: '#C5C7C9' },\n\t3: { label: '已答复', color: '#97C69B' },\n\t4: { label: '已删除', color: '#aaaaaa' },\n}\n\nfunction NestedTable(props) {\n\tconst columns = [\n\t\t{\n\t\t\ttitle: '问题',\n\t\t\tdataIndex: 'content',\n\t\t},\n\t\t{\n\t\t\ttitle: '适用科室',\n\t\t\tdataIndex: 'modality',\n\t\t\twidth: 100,"
  },
  {
    "name": "hotQuestionPublish",
    "label": "hotQuestionPublish",
    "dir": "src/views/hotQuestionPublish",
    "file": "src/views/hotQuestionPublish/index.js",
    "lang": "js",
    "lines": 452,
    "code": "import React, { useEffect, useState } from 'react';\nimport { withRouter } from 'react-router-dom';\nimport { message, Button, Row, Col, Form, Input, Select, Upload, Icon, Modal  } from 'antd';\nimport moment from 'moment';\nimport RichTextEditor from '@/components/RichTextEditor';\nimport \"./index.scss\"\n\nimport {\n\tgetDeviceOrQuestionType,\n\tpublishQuestion,\n\tuploadFile,\n\tsetQuestionStatus\n} from '@/service/index';\n\nconst { TextArea } = Input;\nconst { Option } = Select;\n\nfunction getBase64(file) {\n\treturn new Promise((resolve, reject) => {\n\t\tconst reader = new FileReader();\n\t\treader.readAsDataURL(file);\n\t\treader.onload = () => resolve(reader.result);\n\t\treader.onerror = error => reject(error);\n\t});\n};\n\nconst HotQuestionPublish = (props) => {\n\n\tconst [deviceTypeList, setDeviceTypeList] = useState([]);\n\tconst [questionTypeList, setQuestionTypeList] = useState([]);\n\n\tconst [question, setQuestion] = useState('');\n\tconst [deviceType, setDeviceType] = useState('');\n\tconst [model, setModel] = useState('');\n\tconst [deviceNumber, setDeviceNumber] = useState('');\n\tconst [questionType, setQuestionType] = useState('');\n\t// const [link, setlink] = useState('');\n\tconst [loading, setLoading] = useState(false);\n\n\t//upload pictures\n\tconst [uploadingImg, setUpLoadingImg] = useState(false);\n\tconst [previewVisible, setPreviewVisible] = useState(false);\n\tconst [previewImage, setPreviewImage] = useState('');\n\tconst [images, setImages] = useState([]);\n\tconst [imageList, setImageList] = useState([]);\n\tconst { getFieldDecorator } = props.form;\n\n\t//upload attachments\n\tconst [uploading, setUpLoading] = useState(false);\n\tconst [files, setFiles] = useState([]);\n\tconst [attachmentList, setAttachmentList] = useState([]);\n\tconst [answer, setAnswer] = useState('');\n\n\tuseEffect(() => {\n\t\tgetDeviceOrQuestionTypeF('modalityType');\n\t\tgetDeviceOrQuestionTypeF('questionType');\n\t},[]);\n\n\n\tconst uploadButton = ("
  },
  {
    "name": "FullScreen",
    "label": "FullScreen",
    "dir": "src/components/FullScreen.js",
    "file": "src/components/FullScreen.js",
    "lang": "js",
    "lines": 67,
    "code": "import React from 'react';\nimport { Icon } from 'antd';\n\nexport default class FullScreen extends React.Component {\n\tstate = { isFullScreen: false };\n\n\tcomponentDidMount() {\n\t\tthis.watchFullScreen();\n\t}\n\n\thandleFullScrren = () => {\n\t\t!this.state.isFullScreen ? this.requestFullScreen() : this.exitFullscreen();\n\t};\n\n\t// 进入全屏\n\trequestFullScreen = () => {\n\t\tlet de = document.documentElement;\n\t\tif (de.requestFullscreen) {\n\t\t\tde.requestFullscreen();\n\t\t} else if (de.mozRequestFullScreen) {\n\t\t\tde.mozRequestFullScreen();\n\t\t} else if (de.webkitRequestFullScreen) {\n\t\t\tde.webkitRequestFullScreen();\n\t\t}\n\t};\n\t// 退出全屏\n\texitFullscreen = () => {\n\t\tlet de = document;\n\t\tif (de.exitFullscreen) {\n\t\t\tde.exitFullscreen();\n\t\t} else if (de.mozCancelFullScreen) {\n\t\t\tde.mozCancelFullScreen();\n\t\t} else if (de.webkitCancelFullScreen) {\n\t\t\tde.webkitCancelFullScreen();\n\t\t}\n\t};\n\n\t// 监听fullscreenchange事件\n\twatchFullScreen = () => {\n\t\tdocument.addEventListener(\n\t\t\t'fullscreenchange',\n\t\t\t() => {\n\t\t\t\tthis.setState({ isFullScreen: document.fullscreen });\n\t\t\t},\n\t\t\tfalse\n\t\t);\n\t\tdocument.addEventListener(\n\t\t\t'mozfullscreenchange',\n\t\t\t() => {\n\t\t\t\tthis.setState({ isFullScreen: document.mozFullScreen });\n\t\t\t},\n\t\t\tfalse\n\t\t);\n\t\tdocument.addEventListener(\n\t\t\t'webkitfullscreenchange',\n\t\t\t() => {\n\t\t\t\tthis.setState({ isFullScreen: document.webkitIsFullScreen });\n\t\t\t},\n\t\t\tfalse\n\t\t);"
  },
  {
    "name": "NoData",
    "label": "NoData",
    "dir": "src/components/NoData.js",
    "file": "src/components/NoData.js",
    "lang": "js",
    "lines": 6,
    "code": "import React from 'react';\n\nconst NoData = props => <div className=\"no-data\" style={{textAlign:'center',padding:'10px'}}>{props.text || '暂无数据'}</div>;\n\nexport default NoData;\n"
  },
  {
    "name": "build.js",
    "label": "build",
    "dir": "scripts/build.js",
    "file": "scripts/build.js",
    "lang": "js",
    "lines": 192,
    "code": "'use strict';\n\n// Do this as the first thing so that any code reading it knows the right env.\nprocess.env.BABEL_ENV = 'production';\nprocess.env.NODE_ENV = 'production';\n\n// Makes the script crash on unhandled rejections instead of silently\n// ignoring them. In the future, promise rejections that are not handled will\n// terminate the Node.js process with a non-zero exit code.\nprocess.on('unhandledRejection', err => {\n  throw err;\n});\n\n// Ensure environment variables are read.\nrequire('../config/env');\n\n\nconst path = require('path');\nconst chalk = require('react-dev-utils/chalk');\nconst fs = require('fs-extra');\nconst webpack = require('webpack');\nconst configFactory = require('../config/webpack.config');\nconst paths = require('../config/paths');\nconst checkRequiredFiles = require('react-dev-utils/checkRequiredFiles');\nconst formatWebpackMessages = require('react-dev-utils/formatWebpackMessages');\nconst printHostingInstructions = require('react-dev-utils/printHostingInstructions');\nconst FileSizeReporter = require('react-dev-utils/FileSizeReporter');\nconst printBuildError = require('react-dev-utils/printBuildError');\n\nconst measureFileSizesBeforeBuild =\n  FileSizeReporter.measureFileSizesBeforeBuild;\nconst printFileSizesAfterBuild = FileSizeReporter.printFileSizesAfterBuild;\nconst useYarn = fs.existsSync(paths.yarnLockFile);\n\n// These sizes are pretty large. We'll warn for bundles exceeding them.\nconst WARN_AFTER_BUNDLE_GZIP_SIZE = 512 * 1024;\nconst WARN_AFTER_CHUNK_GZIP_SIZE = 1024 * 1024;\n\nconst isInteractive = process.stdout.isTTY;\n\n// Warn and crash if required files are missing\nif (!checkRequiredFiles([paths.appHtml, paths.appIndexJs])) {\n  process.exit(1);\n}\n\n// Generate configuration\nconst config = configFactory('production');\n\n// We require that you explicitly set browsers and do not fall back to\n// browserslist defaults.\nconst { checkBrowsers } = require('react-dev-utils/browsersHelper');\ncheckBrowsers(paths.appPath, isInteractive)\n  .then(() => {\n    // First, read the current file sizes in build directory.\n    // This lets us display how much they changed later.\n    return measureFileSizesBeforeBuild(paths.appBuild);\n  })\n  .then(previousFileSizes => {\n    // Remove all content but keep the directory so that\n    // if you're in it, you don't end up in Trash"
  },
  {
    "name": "start.js",
    "label": "start",
    "dir": "scripts/start.js",
    "file": "scripts/start.js",
    "lang": "js",
    "lines": 146,
    "code": "\n\n// Do this as the first thing so that any code reading it knows the right env.\nprocess.env.BABEL_ENV = 'development';\nprocess.env.NODE_ENV = 'development';\n\n// Makes the script crash on unhandled rejections instead of silently\n// ignoring them. In the future, promise rejections that are not handled will\n// terminate the Node.js process with a non-zero exit code.\nprocess.on('unhandledRejection', err => {\n  throw err;\n});\n\n// Ensure environment variables are read.\nrequire('../config/env');\n\n\nconst fs = require('fs');\nconst chalk = require('react-dev-utils/chalk');\nconst webpack = require('webpack');\nconst WebpackDevServer = require('webpack-dev-server');\nconst clearConsole = require('react-dev-utils/clearConsole');\nconst checkRequiredFiles = require('react-dev-utils/checkRequiredFiles');\nconst {\n  choosePort,\n  createCompiler,\n  prepareProxy,\n  prepareUrls,\n} = require('react-dev-utils/WebpackDevServerUtils');\nconst openBrowser = require('react-dev-utils/openBrowser');\nconst paths = require('../config/paths');\nconst configFactory = require('../config/webpack.config');\nconst createDevServerConfig = require('../config/webpackDevServer.config');\n\nconst useYarn = fs.existsSync(paths.yarnLockFile);\nconst isInteractive = process.stdout.isTTY;\n\n// Warn and crash if required files are missing\nif (!checkRequiredFiles([paths.appHtml, paths.appIndexJs])) {\n  process.exit(1);\n}\n\n// Tools like Cloud9 rely on this.\nconst DEFAULT_PORT = parseInt(process.env.PORT, 10) || 3000;\nconst HOST = process.env.HOST || '0.0.0.0';\n\nif (process.env.HOST) {\n  console.log(\n    chalk.cyan(\n      `Attempting to bind to HOST environment variable: ${chalk.yellow(\n        chalk.bold(process.env.HOST)\n      )}`\n    )\n  );\n  console.log(\n    `If this was unintentional, check that you haven't mistakenly set it in your shell.`\n  );\n  console.log(\n    `Learn more here: ${chalk.yellow('https://bit.ly/CRA-advanced-config')}`\n  );"
  },
  {
    "name": "test.js",
    "label": "测试",
    "dir": "scripts/test.js",
    "file": "scripts/test.js",
    "lang": "js",
    "lines": 53,
    "code": "'use strict';\n\n// Do this as the first thing so that any code reading it knows the right env.\nprocess.env.BABEL_ENV = 'test';\nprocess.env.NODE_ENV = 'test';\nprocess.env.PUBLIC_URL = '';\n\n// Makes the script crash on unhandled rejections instead of silently\n// ignoring them. In the future, promise rejections that are not handled will\n// terminate the Node.js process with a non-zero exit code.\nprocess.on('unhandledRejection', err => {\n  throw err;\n});\n\n// Ensure environment variables are read.\nrequire('../config/env');\n\n\nconst jest = require('jest');\nconst execSync = require('child_process').execSync;\nlet argv = process.argv.slice(2);\n\nfunction isInGitRepository() {\n  try {\n    execSync('git rev-parse --is-inside-work-tree', { stdio: 'ignore' });\n    return true;\n  } catch (e) {\n    return false;\n  }\n}\n\nfunction isInMercurialRepository() {\n  try {\n    execSync('hg --cwd . root', { stdio: 'ignore' });\n    return true;\n  } catch (e) {\n    return false;\n  }\n}\n\n// Watch unless on CI or explicitly running all tests\nif (\n  !process.env.CI &&\n  argv.indexOf('--watchAll') === -1\n) {\n  // https://github.com/facebook/create-react-app/issues/5210\n  const hasSourceControl = isInGitRepository() || isInMercurialRepository();\n  argv.push(hasSourceControl ? '--watch' : '--watchAll');\n}\n\n\njest.run(argv);\n"
  }
]

export default PROJECT_SOURCES

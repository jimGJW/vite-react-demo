/**
 * lib/legacy/sources/ · sample-training 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 sample-training，正文已在扫描阶段完成脱敏。
 * 共 18 个模块带源码片段。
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
    "lines": 147,
    "code": "import React, { Component } from 'react';\nimport Particles from 'react-particles-js';\nimport { Form, Icon, Input, Button, message } from 'antd';\nimport { connect } from 'react-redux';\nimport { setUserInfo } from '@/redux/actions/userInfo';\nimport '@/assets/css/login';\nimport Storage from '@/utils/storage';\nimport $axios from '@/utils/$axios';\n\nconst loginurl = '/api/sample/security/userAccounts/authenticateBasic';\n\nconst FormItem = Form.Item;\nconst KEYS = {\n\tENTER: 13\n};\nclass Login extends Component {\n\tstate = {\n\t\tclientHeight: document.documentElement.clientHeight || document.body.clientHeight,\n\t\tshowtips: false\n\t};\n\tconstructor(props) {\n\t\tsuper(props);\n\t\tthis.onResize = this.onResize.bind(this);\n\t}\n\tlogin = e => {\n\t\te.preventDefault();\n\n\t\tthis.props.form.validateFields((err, values) => {\n\t\t\tif (!err) {\n\t\t\t\tlet params = { loginName: values.userName.trim(), password: values.password.trim() };\n\t\t\t\t$axios\n\t\t\t\t\t.post(loginurl, params)\n\t\t\t\t\t.then(res => {\n\t\t\t\t\t\t// console.log('res',res);\n\t\t\t\t\t\tif (res.status === 200 && res.data.bizStatusCode === 'OK' && res.data.data.jwtToken) {\n\t\t\t\t\t\t\tif (res.data.data.userProfile.userRoleList) {\n\t\t\t\t\t\t\t\tconst d = res.data.data.userProfile.userRoleList.filter(v => v.name === 'RemoteTrainingAdmin');\n\t\t\t\t\t\t\t\t// console.log(d);\n\t\t\t\t\t\t\t\tif (d.length >= 1) {\n\t\t\t\t\t\t\t\t\tlocalStorage.setItem('sample-token', res.data.data.jwtToken.id_token);\n\t\t\t\t\t\t\t\t\t// Storage.set('sample-token', res.data.data.jwtToken.id_token);\n\t\t\t\t\t\t\t\t\tStorage.set('userInfo', JSON.stringify({ userName: values.userName }));\n\t\t\t\t\t\t\t\t\tStorage.set('userRole', JSON.stringify({ role: d[0] }));\n\t\t\t\t\t\t\t\t\tthis.setState({ showtips: false });\n\t\t\t\t\t\t\t\t\tthis.props.history.push('/course');\n\t\t\t\t\t\t\t\t} else {\n\t\t\t\t\t\t\t\t\tmessage.error('此账号无权限');\n\t\t\t\t\t\t\t\t\tthis.setState({ showtips: true });\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t} else {\n\t\t\t\t\t\t\t\tmessage.error('此账号无权限');\n\t\t\t\t\t\t\t\tthis.setState({ showtips: true });\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\t\t\t\t\t})\n\t\t\t\t\t.catch(err => {\n\t\t\t\t\t\tStorage.remove('sample-token');\n\t\t\t\t\t\tStorage.remove('userRole');\n\t\t\t\t\t\tStorage.remove('userInfo');\n\t\t\t\t\t\tthis.setState({ showtips: true });"
  },
  {
    "name": "Main",
    "label": "Main",
    "dir": "src/views/Main",
    "file": "src/views/Main/main.js",
    "lang": "js",
    "lines": 18,
    "code": "import React, { Component } from 'react';\n\nclass Main extends Component {\n\n\trender() {\n\t\tconst { t } = this.props\n\t\treturn (\n\t\t\t<div className=\"shadow-radius\">\n\t\t\t\t{t('home')}\n\t\t\t\t</div>\n\t\t);\n\t}\n}\n\nexport default Main;\n\n\n"
  },
  {
    "name": "applySum",
    "label": "applySum",
    "dir": "src/views/applySum",
    "file": "src/views/applySum.js",
    "lang": "js",
    "lines": 130,
    "code": "import React, { useState, useEffect } from 'react'\nimport { Table, Button, Upload, message } from 'antd'\nimport moment from 'moment'\nimport $axios from '@/utils/$axios'\n\nconst baseurl = `/sampletrainingservice/api/sample/trainingservice/registration`\nconst token = localStorage.get('sample-token')\nconst date = new Date().toJSON().slice(0, 10)\n\nconst ApplySum = () => {\n\tconst [list, setList] = useState([])\n\tconst pageSize = 10\n\tconst [pageCurrent, setPageCurrent] = useState(0)\n\tconst [total, setTotal] = useState(0)\n\n\tuseEffect(() => {\n\t\tgetCourseTable(pageCurrent)\n\t}, [pageCurrent])\n\n\tconst getCourseTable = async pageCurrent => {\n\t\tconst res = await $axios.get(`${baseurl}?page=${pageCurrent}&size=${pageSize}`)\n\t\tif (res.data.data) {\n\t\t\tsetTotal(res.data.data.totalElements || 0)\n\t\t\tsetList(res.data.data.content || [])\n\t\t}\n\t}\n\tconst columns = [\n\t\t{\n\t\t\ttitle: '课程ID',\n\t\t\tdataIndex: 'courseId',\n\t\t},\n\t\t{\n\t\t\ttitle: '课程主题',\n\t\t\tdataIndex: 'summary',\n\t\t},\n\t\t{\n\t\t\ttitle: '上课老师',\n\t\t\tdataIndex: 'trainerName',\n\t\t},\n\t\t{\n\t\t\ttitle: '学员姓名',\n\t\t\tdataIndex: 'name',\n\t\t},\n\t\t{\n\t\t\ttitle: '是否参与课程',\n\t\t\tdataIndex: 'participateCourse',\n\t\t},\n\t\t{\n\t\t\ttitle: '是否参与考试',\n\t\t\tdataIndex: 'takeExam',\n\t\t},\n\t\t{\n\t\t\ttitle: '是否通过',\n\t\t\tdataIndex: 'passed',\n\t\t},\n\t]\n\n\tconst uploadProps = {\n\t\tname: 'file',\n\t\taccept: \".xls,.xlsx\","
  },
  {
    "name": "auth",
    "label": "auth",
    "dir": "src/views/auth",
    "file": "src/views/auth/AuthRouter.js",
    "lang": "js",
    "lines": 12,
    "code": "import React from 'react';\nimport { withRouter } from 'react-router';\nimport { Route, Redirect } from 'react-router-dom';\nimport Storage from '@/utils/storage';\n\nconst AuthRouter = ({ component: Component, ...rest }) => {\n\tconst isLogged = Storage.get('sample-token') && Storage.get('userRole') && JSON.parse(Storage.get('userRole')).role.name === 'RemoteTrainingAdmin' ? true : false;\n\treturn <Route {...rest} render={props => (isLogged ? <Component {...props} /> : <Redirect to={'/login'} />)} />;\n};\n\nexport default withRouter(AuthRouter);\n"
  },
  {
    "name": "course",
    "label": "course",
    "dir": "src/views/course",
    "file": "src/views/course/courseCreate.js",
    "lang": "js",
    "lines": 858,
    "code": "import React from 'react';\nimport { Form, Input, Select, Button, DatePicker, InputNumber, Switch, message, Upload, Icon, Modal, Spin } from 'antd';\nimport moment from 'moment';\nimport style from './courseCreate.module.scss';\nimport locale from 'antd/es/date-picker/locale/zh_CN';\nimport { getCourseTableById, postData, putData, uploadImage, TemplateAll } from '@/service/course';\nimport { withRouter } from 'react-router-dom';\nimport { SketchPicker } from 'react-color';\nimport { connect } from 'react-redux';\n\nconst { Option } = Select;\nconst { RangePicker } = DatePicker;\nconst { TextArea } = Input;\n\nconst courseType = [\n\t{\n\t\tvalue: 'ACEO',\n\t\tlabel: 'ACEO'\n\t},\n\t{\n\t\tvalue: 'BME',\n\t\tlabel: 'BME'\n\t},\n\t{\n\t\tvalue: 'Application-Onsite-CT',\n\t\tlabel: 'Application-Onsite-CT'\n\t},\n\t{\n\t\tvalue: 'Application-Onsite-MR',\n\t\tlabel: 'Application-Onsite-MR'\n\t},\n\t{\n\t\tvalue: 'Application-Onsite-IGS',\n\t\tlabel: 'Application-Onsite-IGS'\n\t},\n\t{\n\t\tvalue: 'Application-Onsite-ULS',\n\t\tlabel: 'Application-Onsite-ULS'\n\t},\n\t{\n\t\tvalue: 'Application-Classroom',\n\t\tlabel: 'Application-Classroom'\n\t},\n\t{\n\t\tvalue: 'IHFE-CT',\n\t\tlabel: 'IHFE-CT'\n\t},\n\t{\n\t\tvalue: 'IHFE-MR',\n\t\tlabel: 'IHFE-MR'\n\t},\n\t{\n\t\tvalue: 'IHFE-IGS',\n\t\tlabel: 'IHFE-IGS'\n\t},\n\t{\n\t\tvalue: 'IHFE-DXR',\n\t\tlabel: 'IHFE-DXR'\n\t},\n\t{"
  },
  {
    "name": "courseImport",
    "label": "courseImport",
    "dir": "src/views/courseImport",
    "file": "src/views/courseImport/index.js",
    "lang": "js",
    "lines": 230,
    "code": "import React, { useState, useEffect } from 'react';\nimport { Table, message, Button, Upload, Tabs } from 'antd';\nimport $axios from '@/utils/$axios';\nimport moment from 'moment';\nconst { TabPane } = Tabs;\nconst baseurl = `/sampletrainingservice/api/sample/trainingservice/course`\nconst token = localStorage.get('sample-token')\nconst date = new Date().toJSON().slice(0, 10)\n\n\nconst CourseImport = () => {\n\tconst pageSize = 10\n\tconst [list, setList] = useState([])\n\tconst [current, setCurrent] = useState(1)\n\tconst [total, setTotal] = useState(0)\n\tconst [activeKey, setActiveKey] = useState('courseImport')\n\tconst columnsImport = [\n\t\t{\n\t\t\ttitle: 'SR Number',\n\t\t\tdataIndex: 'srNumber',\n\t\t\twidth: '50px',\n\t\t},\n\t\t{\n\t\t\ttitle: '医院名称',\n\t\t\tdataIndex: 'hospitalName',\n\t\t\twidth: '80px',\n\t\t},\n\t\t{\n\t\t\ttitle: 'System ID',\n\t\t\tdataIndex: 'systemId',\n\t\t\twidth: '50px',\n\t\t},\n\t\t{\n\t\t\ttitle: '客户期望时间',\n\t\t\tdataIndex: 'customerExpectedTime',\n\t\t\twidth: '40px',\n\t\t\trender: time => time && moment(time).format('YYYY-MM-DD HH:mm:ss'),\n\t\t},\n\t\t{\n\t\t\ttitle: '负责人',\n\t\t\tdataIndex: 'principal',\n\t\t\twidth: '50px',\n\t\t},\n\t\t{\n\t\t\ttitle: '导入时间',\n\t\t\tdataIndex: 'createdTime',\n\t\t\twidth: '40px',\n\t\t\trender: time => time && moment(time).format('YYYY-MM-DD HH:mm:ss'),\n\t\t},\n\t]\n\n\tconst columnsContract = [\n\t\t{\n\t\t\ttitle: 'UniqueID',\n\t\t\tdataIndex: 'uniqueId',\n\t\t\twidth: '50px',\n\t\t},\n\t\t{\n\t\t\ttitle: '密钥',\n\t\t\tdataIndex: 'secretKey',"
  },
  {
    "name": "credit",
    "label": "credit",
    "dir": "src/views/credit",
    "file": "src/views/credit/constants.js",
    "lang": "js",
    "lines": 90,
    "code": "\nexport const selectType = [\n\t{\n\t\tlabel: '全部',\n\t\tvalue: 'all'\n\t},\n\t{\n\t\tlabel: '通过',\n\t\tvalue: 'APPROVED'\n\t},\n\t{\n\t\tlabel: '拒绝',\n\t\tvalue: 'REJECTED'\n\t}\n]\n\nexport const radioType = [\n\t{\n\t\tlabel: '通过',\n\t\tvalue: 'APPROVED'\n\t},\n\t{\n\t\tlabel: '拒绝',\n\t\tvalue: 'REJECTED'\n\t}\n]\n\nexport const uploadColumns = [\n\t{\n\t\ttitle: '序号',\n\t\tdataIndex: 'index',\n\t\twidth: '40px'\n\t},\n\t{\n\t\ttitle: '姓名',\n\t\tdataIndex: 'userName',\n\t\twidth: '72px'\n\t},\n\t{\n\t\ttitle: '手机号',\n\t\tdataIndex: 'userPhone',\n\t\twidth: '72px'\n\t},\n\t{\n\t\ttitle: '失败原因',\n\t\tdataIndex: 'errorMsg',\n\t\twidth: '150px'\n\t}\n]\n\nexport const statusArr = ['APPROVED', 'REJECTED']\n\n// 补零操作\nconst addZero = (num) => {\n\tlet result = 0\n\tif (num < 10) {\n\t\tresult = `0${num}`\n\t} else {\n\t\tresult = num\n\t}"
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
    "name": "feedback",
    "label": "feedback",
    "dir": "src/views/feedback",
    "file": "src/views/feedback/index.js",
    "lang": "js",
    "lines": 113,
    "code": "import React, { useState, useEffect } from 'react';\nimport { Table, message, Button } from 'antd';\nimport $axios from '@/utils/$axios';\nimport moment from 'moment';\nconst baseurl = `/sampletrainingservice/api/sample/trainingservice/feedback`\nconst date = new Date().toJSON().slice(0, 10)\n\nconst Feedback = () => {\n\tconst pageSize = 10\n\tconst [list, setList] = useState([])\n\tconst [current, setCurrent] = useState(1)\n\tconst [total, setTotal] = useState(0)\n\tuseEffect(() => {\n\t\tgetList()\n\t}, [current])\n\n\tconst getList = async () => {\n\t\tconst res = await $axios.get(`${baseurl}/getFeedbackByPage?page=${current - 1}&size=${pageSize}`)\n\t\tif (res && res.data && res.data.data) {\n\t\t\tsetList(res.data.data.content || [])\n\t\t\tsetTotal(res.data.data.totalElements)\n\t\t}\n\t}\n\n\tconst columns = [\n\t\t{\n\t\t\ttitle: 'SR Number',\n\t\t\tdataIndex: 'srNumber',\n\t\t\twidth: '70px',\n\t\t},\n\t\t{\n\t\t\ttitle: '医院名称',\n\t\t\tdataIndex: 'hospitalName',\n\t\t\twidth: '100px',\n\t\t},\n\t\t{\n\t\t\ttitle: 'System ID',\n\t\t\tdataIndex: 'systemId',\n\t\t\twidth: '60px',\n\t\t},\n\t\t{\n\t\t\ttitle: '客户期望时间',\n\t\t\tdataIndex: 'customerExpectedTime',\n\t\t\twidth: '60px',\n\t\t\trender: time => time && moment(time).format('YYYY-MM-DD HH:mm:ss'),\n\n\t\t},\n\t\t{\n\t\t\ttitle: '负责人',\n\t\t\tdataIndex: 'principal',\n\t\t\twidth: '50px',\n\t\t},\n\t\t{\n\t\t\ttitle: '评分',\n\t\t\tdataIndex: 'grade',\n\t\t\twidth: '20px',\n\t\t},\n\t\t{\n\t\t\ttitle: '建议',\n\t\t\tdataIndex: 'suggest',"
  },
  {
    "name": "form",
    "label": "表单",
    "dir": "src/views/form",
    "file": "src/views/form/FormCreate.js",
    "lang": "js",
    "lines": 450,
    "code": "import React, { Component } from 'react';\nimport { Icon, Form, Input, Select, Button, DatePicker, message, Radio, Checkbox, Upload, Spin } from 'antd';\nimport { withRouter } from 'react-router-dom';\nimport style from './FormCreate.module.scss';\nimport locale from 'antd/es/date-picker/locale/zh_CN';\nimport { saveTemplate, getDetailById } from '../../service/createForm'\n\nconst { Option } = Select;\nconst { RangePicker } = DatePicker;\nconst { TextArea } = Input;\n\nlet id = 0;\n\nclass FormCreate extends Component {\n\tstate = {\n\t\tdata: {},\n\t\tname: '',\n\t\ttemplateArr: [],\n\t\tloading: false\n\t};\n\n\tcomponentDidMount() {\n\t\tif (this.props.match.params) {\n\t\t\tconst id = this.props.match.params.id;\n\t\t\tif (id) {\n\t\t\t\tthis.setState({ loading: true })\n\t\t\t\tgetDetailById(id).then(res => {\n\t\t\t\t\tif (res && res.status === 200 && res.data.bizStatusCode === \"OK\") {\n\t\t\t\t\t\tthis.setState({ id: res.data.data.id, templateArr: res.data.data.unstructuredTemplateFields, name: res.data.data.name, description:res.data.data.description, loading: false });\n\t\t\t\t\t} else {\n\t\t\t\t\t\tmessage.error('获取信息失败')\n\t\t\t\t\t\tthis.setState({ loading: false })\n\t\t\t\t\t}\n\t\t\t\t}).catch(() => {\n\t\t\t\t\tmessage.error('获取信息失败')\n\t\t\t\t\tthis.setState({ loading: false })\n\t\t\t\t})\n\t\t\t\tthis.setState({ id });\n\t\t\t}\n\t\t}\n\t}\n\n\tcomponentWillUnmount() {\n\t\t// componentWillMount进行异步操作时且在callback中进行了setState操作时，需要在组件卸载时清除state\n\t\tthis.setState = () => {\n\t\t\treturn;\n\t\t};\n\t}\n\tremove = k => {\n\t\tconst { form } = this.props;\n\t\t// can use data-binding to get\n\t\tconst keys = form.getFieldValue('keys');\n\t\t// can use data-binding to set\n\t\tform.setFieldsValue({\n\t\t\tkeys: keys.filter(key => key !== k)\n\t\t});\n\t};\n\n\tadd = () => {\n\t\tconst { form } = this.props;"
  },
  {
    "name": "one",
    "label": "one",
    "dir": "src/views/one",
    "file": "src/views/one/OneList.js",
    "lang": "js",
    "lines": 258,
    "code": "import React, { Component } from 'react';\nimport { Table, Modal, message, Button, Row, Form, Input, Icon } from 'antd';\nimport { withRouter } from 'react-router-dom';\nimport style from './OneList.module.scss';\nimport { getTable, searchBykey } from '../../service/oneService';\nimport moment from 'moment';\nconst { confirm } = Modal;\nconst { Search } = Input;\n\nclass OneList extends Component {\n\tstate = {\n\t\tdata: [],\n\t\tpagination: {\n\t\t\tpageSize: 10,\n\t\t\tcurrent: 1\n\t\t},\n\t\tloading: false,\n\t\tselectedRowKeys: [],\n\t\tcurrentRow: null,\n\t\tsearchKey: '',\n\t};\n\tcolumns = [\n\t\t{\n\t\t\ttitle: 'SystemId',\n\t\t\tdataIndex: 'systemId',\n\t\t\tclassName: 'tableHead',\n\t\t},\n\t\t{\n\t\t\ttitle: 'Modality',\n\t\t\tdataIndex: 'modality',\n\t\t\tclassName: 'tableHead'\n\t\t},\n\t\t{\n\t\t\ttitle: '临床问题',\n\t\t\tdataIndex: 'clinicalProblem',\n\t\t\tclassName: 'tableHead',\n\t\t},\n\t\t{\n\t\t\ttitle: '故障描述',\n\t\t\tdataIndex: 'faultDescription',\n\t\t\tclassName: 'tableHead'\n\t\t},\n\t\t{\n\t\t\ttitle: '联系人姓名',\n\t\t\tdataIndex: 'contractName',\n\t\t\tclassName: 'tableHead',\n\t\t},\n\t\t{\n\t\t\ttitle: '联系电话',\n\t\t\tdataIndex: 'contractTel',\n\t\t\tclassName: 'tableHead'\n\t\t},\n\t\t{\n\t\t\ttitle: '创建时间',\n\t\t\tdataIndex: 'createdDate',\n\t\t\twidth: '60px',\n\t\t\trender: createdDate => createdDate && moment(createdDate).format('YYYY-MM-DD HH:mm:ss'),\n\t\t},\n\n\t\t// {"
  },
  {
    "name": "register",
    "label": "register",
    "dir": "src/views/register",
    "file": "src/views/register/audithistory.js",
    "lang": "js",
    "lines": 760,
    "code": "import React, { Component } from 'react';\nimport { Table, Modal, message, Button, Row, Col, Form, Input, Select, Icon, Tag, Spin, DatePicker, Radio, Popover} from 'antd';\nimport { withRouter } from 'react-router-dom';\nimport style from './audithistory.module.scss';\nimport $axios from '@/utils/$axios';\nimport moment from 'moment';\nimport locale from 'antd/es/date-picker/locale/zh_CN';\nimport { getAuditTable, filter_History, changeStatus, getHospitalList, getCourseList, getDetail } from '../../service/register';\nconst { Option } = Select;\nconst { Search } = Input;\nconst { TextArea } = Input;\nconst { RangePicker } = DatePicker;\n\nconst reasons = [\n\t{\n\t\tkey: 'A',\n\t\tlabel: '课程改期，仍在等待最新的排期。',\n\t\tvalue: '课程改期，仍在等待最新的排期。'\n\t},\n\t{\n\t\tkey: 'B',\n\t\tlabel: '贵医院培训名额已经用完',\n\t\tvalue: '贵医院培训名额已经用完'\n\t},\n\t{\n\t\tkey: 'C',\n\t\tlabel: '您选定的课程与合同列出的课程不一致。',\n\t\tvalue: '您选定的课程与合同列出的课程不一致。'\n\t}\n];\nclass AuditHistory extends Component {\n\tstate = {\n\t\texpRowKey: null,\n\t\tdata: [],\n\t\tpagination: {\n\t\t\tpageSize: 10,\n\t\t\tcurrent: 1\n\t\t},\n\t\tloading: false,\n\t\tselectedRowKeys: [],\n\t\tcurrentRow: null,\n\t\tapprovalStatus: 'APPROVED',\n\t\tcourseId: '',\n\t\tfilterStatus: 'APPROVED,REJECTED,CANCELED',\n\t\tsearchKey: '',\n\t\thospitalUid: '',\n\t\tcourseStartDate: '',\n\t\tcourseEndDate: '',\n\t\tfetching: false,\n\t\tRadioVal: '课程改期，仍在等待最新的排期。',\n\t\tshowReason: true,\n\t\tsubData: [],\n\t\tsubloading: false,\n\t\tpreviewVisible: false\n\t};\n\tcolumns = [\n\t\t{\n\t\t\ttitle: '课程ID',\n\t\t\tdataIndex: 'courseIdentifier',\n\t\t\t// fixed: 'left',"
  },
  {
    "name": "teacherCalendar",
    "label": "teacherCalendar",
    "dir": "src/views/teacherCalendar",
    "file": "src/views/teacherCalendar/index.js",
    "lang": "js",
    "lines": 231,
    "code": "import React, { useState, useEffect } from 'react';\nimport { Table, message, Button, Upload, DatePicker, Modal } from 'antd';\nimport $axios from '@/utils/$axios';\nimport moment from 'moment';\nconst { confirm } = Modal;\nconst { MonthPicker } = DatePicker;\nconst baseurl = `/sampletrainingservice/api/sample/trainingservice/trainer/calendar`\nconst token = localStorage.get('sample-token')\n\n\nconst TeacherCalendar = () => {\n\tconst pageSize = 10\n\tconst [list, setList] = useState([])\n\tconst [current, setCurrent] = useState(1)\n\tconst [total, setTotal] = useState(0)\n\tconst [date, setDate] = useState(moment(new Date()).format('YYYY-MM'))\n\n\tconst columns = [\n\t\t{\n\t\t\ttitle: '开放日期',\n\t\t\tdataIndex: 'openDate',\n\t\t\twidth: '50px',\n\t\t\trender: time => time && moment(time).format('YYYY-MM-DD'),\n\t\t},\n\t\t{\n\t\t\ttitle: 'SSO',\n\t\t\tdataIndex: 'sso',\n\t\t\twidth: '40px',\n\t\t},\n\t\t{\n\t\t\ttitle: 'Modality',\n\t\t\tdataIndex: 'modality',\n\t\t\twidth: '40px',\n\t\t},\n\t\t{\n\t\t\ttitle: '老师姓名',\n\t\t\tdataIndex: 'trainerName',\n\t\t\twidth: '40px',\n\t\t},\n\t\t{\n\t\t\ttitle: '授课类型',\n\t\t\tdataIndex: 'bigCourseName',\n\t\t\twidth: '40px',\n\t\t},\n\t\t{\n\t\t\ttitle: 'CatNo',\n\t\t\tdataIndex: 'catNo',\n\t\t\twidth: '40px',\n\t\t},\n\t\t{\n\t\t\ttitle: '时间段1',\n\t\t\tdataIndex: 'startTime1',\n\t\t\twidth: '40px',\n\t\t\trender: (cur, r) => cur && `${cur}-${r.endTime1}`\n\t\t},\n\t\t{\n\t\t\ttitle: '时间段2',\n\t\t\tdataIndex: 'startTime2',\n\t\t\twidth: '40px',\n\t\t\trender: (cur, r) => cur && `${cur}-${r.endTime2}`"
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

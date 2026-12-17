/**
 * lib/legacy/sources/ · sample-ole 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 sample-ole，正文已在扫描阶段完成脱敏。
 * 共 9 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "add",
    "label": "add",
    "dir": "src/routes/add",
    "file": "src/routes/add/index.js",
    "lang": "js",
    "lines": 247,
    "code": "import React, { useState, useEffect } from 'react'\nimport ReactDOM from 'react-dom';\nimport anime from 'animejs';\nimport { connect, useDispatch } from 'dva-react-hook';\nimport { getItem, sendMsg } from './search.js'\nimport Loading from '@/components/loading';\nimport style from './index.less';\nimport { message, Popover } from 'antd';\nimport { colors, ibstatus } from '@/routes/pages/mr/common';\nimport t from '@/utils/en-zh';\nimport Table from '@/components/table';\n\nconst Popcard = (props) => {\n    const [items, setItems] = useState([]);\n    const [state, setState] = useState({ loading: false });\n    const queryCustomer = useDispatch({ type: 'resend/queryCustomer' });\n    const columns = [\n        { title: 'Name', notFlow: true, dataIndex: 'name' },\n        { title: 'Tel', notFlow: true, dataIndex: 'telephone' },\n    ]\n    useEffect(() => {\n        setState({ loading: true });\n        queryCustomer(props.uid).then(data => {\n            setItems(data);\n            setState({ loading: false });\n        })\n    }, [])\n    return <div style={{ position: 'relative', fontSize: '2em', width: '10em', height: '7em' }}>{state.loading && <Loading />}<Table columns={columns} dataSource={items} /></div>\n}\n\n@connect('mr', { name: 'tracking', action: { type: 'resend/eventTracking' } })\n@connect('', { name: 'queryCustomer', action: { type: 'resend/queryCustomer' } })\nclass Add extends React.Component {\n    state = { item: {}, loading: false, error: '', rocket: false }\n    container_ref\n    insertLoading = () => {\n        this.container_ref && ReactDOM.render(React.createElement(Loading), this.container_ref);\n    }\n    removeLoading = () => {\n        this.container_ref && ReactDOM.render(React.createElement(function(){return null}), this.container_ref);\n    }\n    componentDidMount() {\n        setTimeout(() => {\n            anime({\n                targets: this.notice,\n                translateX: '0%',\n                easing: 'spring(1, 80, 10, 0)'\n            })\n        }, 0)\n    }\n    searchByID = () => {\n        this.setState({ error: '', item: {} });\n        const id = this.sysInput.value.trim();\n        if (id.length === 0) {\n            this.setState({ error: '请输入sysID' });\n            setTimeout(() => {\n                this.setState({ error: '' });\n            }, 3000)\n            return;\n        }"
  },
  {
    "name": "home",
    "label": "首页 / 工作台",
    "dir": "src/routes/home",
    "file": "src/routes/home.js",
    "lang": "js",
    "lines": 45,
    "code": "import React from 'react';\nimport { Route, Switch } from 'react-router-dom';\nimport Private from './private';\nimport { Dynamic } from 'dva-react-hook';\nimport Menu from '../config/menu.js';\nimport Login from './login';\nimport Layout from './layout';\nimport NotFound from './notfound';\nimport Welcome from './welcome';\nimport Audit from './pages/audit';\nimport Report from './pages/report';\nimport style from './home.less';\nimport { useModel } from 'dva-react-hook';\n\nfunction Home(props) {\n        // const [ { value: role }, setRole ] = useModel('role')\n        const role = localStorage.getItem('roleList') || []\n        const isFE = role.includes('FE')\n        const isAssetStaff = role.includes('AssetStaff')\n        const isAPMRole = role.includes('APMRole')\n        const isOleApprove = role.includes('oleApprove')\n        const isSuper = role.includes('super')\n\n        return <div className={style['home-container']}>\n            <Welcome />\n            <Route exact path='/login' component={Login} />\n            <Private>\n                <Layout menu={Menu}>\n                    <Switch>\n                        {\n                            ((!isFE && isAssetStaff || isAPMRole) || isSuper) && Menu.map(it => {\n                                return <Route key={it.path} path={it.path} render={props => <Dynamic component={it.component} {...props} children={it.children} models={it.models} />} />\n                            })\n                        }\n                        { ((!isFE && isOleApprove || isAPMRole) || isSuper) && <Route path='/audit' component={Audit} />}\n                        { (isAssetStaff || isAPMRole || isFE || isSuper) && <Route path='/report' component={Report} />}\n                        <Route  path='/*' component={NotFound} />\n                    </Switch>\n                </Layout>\n            </Private>\n        </div>\n    \n}\n\nexport default Home;"
  },
  {
    "name": "login",
    "label": "登录",
    "dir": "src/routes/login",
    "file": "src/routes/login/index.js",
    "lang": "js",
    "lines": 83,
    "code": "import React,{useState,useRef} from 'react';\nimport {useDispatch, useModel} from 'dva-react-hook';\nimport { message } from 'antd';\nimport Loading from '@/components/loading';\nimport Style from './index.less';\nimport t from '@/utils/en-zh';\nimport { validateRole } from '@/utils/utils.js'\n\nconst KEYS = {\n    ENTER:13\n}\n\nfunction Login(props) {\n    const [loading,setLoading] = useState(false);\n    const [{value:history}] = useModel('history');\n    const loginForm = useRef(null);\n    const username = useRef(null);\n    const password = useRef(null);\n    const loginaction = useDispatch({ type:'login/login'});\n    const [ { value: role }, setRole ] = useModel('role')\n    const loginClick = () => {\n        let loginName = username.current.value.trim();\n        let passwords = password.current.value.trim();\n        if (loginName.length === 0) {\n            message.error(t('username needed'));\n            return;\n        }\n        if (passwords.length === 0) {\n            message.error(t('password needed'));\n            return;\n        }\n        setLoading(true);\n        loginaction({loginName,passwords}).then(data => {\n            setLoading(false)\n            if(data.status === 'ok'){\n                //校验角色\n                validateRole(data.data.userProfile, setRole)\n                if (history.location.state && history.location.state !== '/') {\n                    history.push({ pathname: history.location.state })\n                } else {\n                    history.push({ pathname: '/mr' })\n                }\n            }else{\n                message.error(data);\n                loginForm.current.classList.remove(Style['error-shake'])\n                setTimeout(() => {\n                        loginForm.current.classList.add(Style['error-shake'])\n                }, 0)\n            }\n        }).catch(error => {\n            message.error(error.message)\n            setLoading(false)\n        })\n    }\n    const onKeyUp = (val) => {\n        switch (val.keyCode) {\n            case KEYS.ENTER:\n                loginClick();\n                break;\n            default: null;"
  },
  {
    "name": "notfound",
    "label": "notfound",
    "dir": "src/routes/notfound",
    "file": "src/routes/notfound/index.js",
    "lang": "js",
    "lines": 9,
    "code": "import React from 'react'\nimport style from './index.less'\nfunction NotFound() {\n    return <div className={style['not-found']}>\n        <i className=\"ge-iconfont ge-logo\" />\n    </div>\n}\n\nexport default NotFound;"
  },
  {
    "name": "pages",
    "label": "pages",
    "dir": "src/routes/pages",
    "file": "src/routes/pages/mr/server/index.js",
    "lang": "js",
    "lines": 473,
    "code": "import React, { useEffect, useState, useRef, createRef } from 'react';\nimport ReactDOM from 'react-dom';\nimport { Select, Popover } from 'antd';\nimport { useDispatch, useModel } from 'dva-react-hook';\nimport Table from '@/components/table';\nimport Loading from '@/components/loading';\nimport { message } from 'antd';\nimport { colors, ibstatus } from '../common';\nimport style from './index.less';\nimport { _headStyle, _bodyStyle } from '@/routes/pages/table_common_style';\n\nconst { Option } = Select;\nconst configType = {\n    153: \"heLevel\",\n    154: \"hePressure\",\n    155: \"coldHeadRuo\",\n    156: \"heaterDutyCycle\",\n    157: \"shieldTemp\"\n}\n\nfunction Mrlist() {\n    const [{ value: total }] = useModel('mr/server/total');\n    const [{ value: page }, setPage] = useModel('mr/server/page');\n    const [{ value: pageSize }] = useModel('mr/server/pageSize');\n    const [{ value: data }] = useModel('mr/server/data');\n    const fetchList = useDispatch({ type: 'mr/fetchSerList' });\n    const pushMessage = useDispatch({ type: 'resend/pushMsg' });\n    const pushStatus = useDispatch({ type: 'mr/pushStatus' });\n    const queryCustomer = useDispatch({ type: 'resend/queryCustomer' });\n    const eventTracking = useDispatch({ type: 'resend/eventTracking' });\n    const bulkTracking = useDispatch({ type: 'mr/bulkTracking' });\n    const textareas = useRef({});\n    const uids = useRef({});\n    const container_ref = useRef(null);\n    const insertLoading = () => {\n        container_ref.current && ReactDOM.render(React.createElement(Loading), container_ref.current);\n    }\n    const removeLoading = () => {\n        container_ref.current && ReactDOM.render(React.createElement(function () { return null }), container_ref.current);\n    }\n    const Popcard = (props) => {\n        const [state, setState] = useState({ loading: false })\n        const [items, setItems] = useState([]);\n        const columns = [\n            {\n                title: 'Name',\n                headStyle: { borderBottom: '1px solid rgba(200,200,200,1)', paddingBottom: '.5em' },\n                dataIndex: 'name'\n            },\n            { title: 'Tel', headStyle: { borderBottom: '1px solid rgba(200,200,200,1)', paddingBottom: '.5em' }, dataIndex: 'telephone' },\n        ]\n        useEffect(() => {\n            setState({ loading: true })\n            queryCustomer(props.uid).then(data => {\n                setItems(data);\n                setState({ loading: false })\n            })\n        }, [])\n        return <div style={{ position: 'relative', fontSize: '2em', width: '10em', height: '7em' }}>{state.loading && <Loading />}<Table rowHeight=\"2em\" columns={columns} dataSource={items} /></div>\n    }"
  },
  {
    "name": "private",
    "label": "private",
    "dir": "src/routes/private",
    "file": "src/routes/private/index.js",
    "lang": "js",
    "lines": 17,
    "code": "import React from 'react';\nimport { useDispatch, useModel } from 'dva-react-hook';\n\nfunction Private(props) {\n    const [{value:history}] = useModel('history');\n    const my = useDispatch({ type:'myself/myselfs' });\n    React.useEffect(() => {\n        if (history.location.pathname !== '/login') {\n            my()\n         }\n    },[])\n    return <div style={{ width: '100%', height: '100%', position: 'relative' }}>\n        {props.children}\n    </div>\n}\n\nexport default Private;"
  },
  {
    "name": "resend",
    "label": "resend",
    "dir": "src/routes/resend",
    "file": "src/routes/resend/multi/index.js",
    "lang": "js",
    "lines": 808,
    "code": "import React, { useState, useRef, useEffect, useMemo } from 'react';\nimport { useDispatch } from 'dva-react-hook';\nimport { message, Tooltip, Popconfirm, Select } from 'antd';\nimport uid from 'uuid/v1';\nimport Table from '@/components/table';\nimport { colors, ibstatus } from '@/routes/pages/mr/common';\nimport Modal from '@/components/modal';\nimport style from './index.less';\nimport { BlockPicker } from 'react-color';\nimport spRule, { addedCategory } from '../specialRule';\n\nconst geDeviceType = {\n    2: 'CT',\n    21: 'CT',\n    22: 'CT',\n    23: 'CT',\n    24: 'CT',\n    1: 'MR',\n    5: 'PET',\n    6: 'NM',\n    4: 'IGS',\n    3: 'US',\n    31: 'US',\n    32: 'US',\n    33: 'US',\n    7: 'X-ray',\n    8: 'Mammo',\n}\nconst staticColor = ['#f481e8', '#fc556e', '#40e8ad', '#0bb6e4', '#e6bb3b', '#e86522', '#2ebfda', '#488cf9'];\n\nconst getDescription = (m) => {\n    let _r = '';\n    m.forEach(it => {\n        const i = it.split('&');\n        _r += `${i[1]}\\n`\n    })\n    return _r;\n\n}\nfunction Multi(props) {\n    const setPushBtn = props.setPushBtn\n    const pushBtn = props.pushBtn\n    const setCharNum = props.setCharNum;\n    const charNum = props.charNum\n    const items = props.items;\n    const keys = Object.keys(items);\n    const insertLoading = props.insertLoading;\n    const removeLoading = props.removeLoading;\n    const setMsg = props.setMsg;\n    const btnhidden = props.btnhidden;\n    const setBtnH = props.setBtnH;\n    const loading = props.loading;\n    const sysParams = props.sysParams;\n    const setSysParams = props.setSysParams;\n    const setItems = props.setItems;\n    const rule = props.rule;\n    const ruleList = props.ruleList;\n    const availableSys = useMemo(() => [], [items]);\n    const inavailableSys = useMemo(() => [].concat(sysParams.sysInputVal.split(',')), [items]);\n    const noWeChatSys = useMemo(() => [], [items]);"
  },
  {
    "name": "welcome",
    "label": "welcome",
    "dir": "src/routes/welcome",
    "file": "src/routes/welcome/index.js",
    "lang": "js",
    "lines": 38,
    "code": "import React,{useRef,useEffect} from 'react';\nimport {useModel} from 'dva-react-hook';\nimport Canvas from '@/components/canvas';\nimport registClick from './fun.js'\nimport Storage from '@/utils/storage.js';\nimport config from '@/config';\nimport style from './index.less';\n\nfunction Welcome() {\n        const canvas = useRef(null);\n        const welcome = useRef(null);\n        const [{value:hasIn},setHasIn] = useModel('hasIn');\n        useEffect(()=>{\n            if (canvas.current.canvas) {\n                registClick(canvas.current.canvas)\n            }\n        },[]);\n        useEffect(() => {\n            if (welcome.current) {\n                    hasIn && (welcome.current.style.transform = 'translateY(-100%)');\n                    !hasIn && (welcome.current.style.transform = 'translateY(0%)');\n            }\n        },[hasIn]);\n        const goIn = () => {\n            setHasIn(true);\n            Storage.set(config.HASIN, true);\n        };\n        return <div ref={welcome} className={style['welcome-container']} >\n            <i className={`${style['welcome-logo']} ge-iconfont ge-logo`} />\n            <span className={style['welcome-text']} >General Electric</span>\n            <span onClick={goIn} className={style['enter-text']}>点击进入</span>\n            <div className={style['anime-click']}>\n                <Canvas ref={canvas} style={{ display: hasIn ? 'none' : 'block' }} />\n            </div>\n        </div>\n}\n\nexport default Welcome;"
  },
  {
    "name": "PreviewImage",
    "label": "审核",
    "dir": "src/routes/pages/audit/components/PreviewImage.js",
    "file": "src/routes/pages/audit/components/PreviewImage.js",
    "lang": "js",
    "lines": 34,
    "code": "import React from \"react\"\nimport { Modal, Carousel } from \"antd\"\n\nfunction Preview(props) {\n  const { previewSrc, previewVisible, setPreviewVisible, setPreviewSrc} = props\n  const url = `/gateway/sampleobjecthubservice/api/sample/objectHub/objects`\n\n  return (\n    <Modal\n    visible={previewVisible}\n    footer={null}\n    onCancel={() => {setPreviewVisible(false), setPreviewSrc([])}}\n    className=\"auditList\"\n  >\n    <Carousel dotPosition='top'>\n      {previewSrc &&\n        previewSrc.map((v, i) => {\n          return (\n            <div key={i} className='previewImage'>\n              <img\n                alt=\"previewImage\"\n                style={{ width: \"100%\" }}\n                src={`${url}/${v.objectStorageId}`}\n              />\n            </div>\n          )\n        })}\n    </Carousel>\n  </Modal>\n  )\n}\n\nexport default Preview\n"
  }
]

export default PROJECT_SOURCES

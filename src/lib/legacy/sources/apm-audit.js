/**
 * lib/legacy/sources/ · apm-audit 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 apm-audit，正文已在扫描阶段完成脱敏。
 * 共 6 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "dashboard",
    "label": "仪表盘",
    "dir": "src/routes/dashboard",
    "file": "src/routes/dashboard/index.js",
    "lang": "js",
    "lines": 79,
    "code": "import React, { useState, useEffect } from 'react'\nimport style from './index.less'\n// import axios from '../../utils/request'\nimport { Spin, message } from 'antd'\nimport Storage from '../../utils/storage'\nimport config from '../../config'\nimport Circle from '../../components/circle/circle'\nimport { useDispatch, useModel } from 'dva-react-hook'\n\nfunction DashBoard () {\n  const getSummary = useDispatch({type: 'dashboard/getSummary'})\n  const [{value: data}, setItems] = useModel('dashboard/data')\n  const [{value: loading}, setLoad] = useModel('dashboard/loading')\n  const [{null: menuList}, setMenuList] = useModel('module/menuList')\n\n  useEffect(() => {\n    getSummary().then(res => {\n      console.log('summary', res.data)\n    })\n  }, [])\n\n  const exportExcel = () => {\n    console.log('excel')\n    const token = Storage.get(config.TOKEN)\n    const xhr = new XMLHttpRequest()\n    xhr.responseType = 'arraybuffer'\n    xhr.open('GET',\n      `/gateway/samplemasterdataservice/api/sample/masterData/audit/export`,\n      true)\n    xhr.setRequestHeader('Authorization', token)\n    xhr.onreadystatechange = () => {\n      // readyState 改变(0~4)，就会触发onreadystatechange\n      if (xhr.readyState === 4) {\n        if (xhr.status === 200 && xhr.response) {\n          const data = xhr.response\n          const blob = new Blob([data], {\n            type: 'application/msexcel',\n          })\n          const link = document.createElement('a')\n          link.style.display = 'none'\n          link.href = URL.createObjectURL(blob)\n          link.download = '医学装备管理自评系统总表.xlsx' //下载的文件名\n          document.body.appendChild(link)\n          link.click()\n          document.body.removeChild(link)\n        } else {\n          message.error('导出失败')\n        }\n      }\n    }\n    xhr.send()\n  }\n\n  return (\n    <div style={ {height: '100%'} } className={style.homeback}>\n      <div className={style.top}></div>\n      <span onClick={ () => exportExcel() } className={ style.excel }><img\n        src={ require('./ic_excel_label_48.png') }\n        style={ {display: 'block', width: '48px', height: '48px'} } alt=\"\"/>下载资质评审总表</span>\n      <div className={ style['dashboard'] }>"
  },
  {
    "name": "home",
    "label": "首页 / 工作台",
    "dir": "src/routes/home",
    "file": "src/routes/home.js",
    "lang": "js",
    "lines": 18,
    "code": "import React from 'react';\nimport { Route, Switch } from 'react-router-dom';\nimport NotFound from './notfound';\n// import Welcome from './welcome';\n\nimport style from './home.less';\n// import DashBoard from './dashboard/index'\n\nfunction Home(props) {\n        return <div className={style['home-container']}>\n            {/*<Welcome />*/}\n            <Route path='*' component={NotFound} />\n        </div>\n\n}\n\nexport default Home;\n"
  },
  {
    "name": "login",
    "label": "登录",
    "dir": "src/routes/login",
    "file": "src/routes/login/index.js",
    "lang": "js",
    "lines": 76,
    "code": "import React,{useState,useRef} from 'react';\nimport {useDispatch, useModel} from 'dva-react-hook';\nimport { message } from 'antd';\n\nimport Style from './index.less';\nimport Storage from \"../../utils/storage\";\nimport config from '../../config'\n\n\n\nconst KEYS = {\n  ENTER: 13,\n};\nfunction Login(props) {\n  const loginForm = useRef(null);\n  const username = useRef(null);\n  const password = useRef(null);\n  const [messages, setmessage] = useState(false)\n\n  const loginaction = useDispatch({ type:'login/login'});\n  const loginClick = () => {\n\n    let loginName = username.current.value.trim();\n    let passwords = password.current.value.trim();\n\n\n    if (loginName.length === 0) {\n      message.error('请输入用户名');\n      return;\n    }\n    if (passwords.length === 0) {\n      message.error('请输入密码');\n      return;\n    }\n\n    loginaction({loginName,passwords}).then(data => {\n        let rule= data.some(item=>item.roleDesc.indexOf('评审老师')>-1)\n        console.log(rule)\n        if(rule){\n          props.history.push('/dashboard')\n        }else{\n          setmessage(true)\n        }\n    })\n  }\n  const onKeyUp = (val) => {\n    switch (val.keyCode) {\n      case KEYS.ENTER:\n        loginClick();\n        break;\n      default: null;\n    }\n  }\n  return <div className={Style['login-container']}>\n\n    <div ref={loginForm} className={Style['login-form']}>\n      <div className={Style['text']}>登录</div>\n      <div>\n        <input onKeyUp={onKeyUp} ref={username} type=\"text\" placeholder=\"username\" />\n      </div>"
  },
  {
    "name": "module",
    "label": "module",
    "dir": "src/routes/module",
    "file": "src/routes/module/index.js",
    "lang": "js",
    "lines": 304,
    "code": "import React, { useState, useRef, useEffect } from \"react\";\n\nimport {\n  ArrowLeftOutlined,\n  CheckCircleTwoTone,\n  FileDoneOutlined,\n  PlusOutlined,\n  UploadOutlined,\n  CloseCircleOutlined,\n  HomeOutlined,\n  SnippetsOutlined,\n} from \"@ant-design/icons\";\n\nimport {\n  Spin,\n  Row,\n  Col,\n  Progress,\n  Menu,\n  Checkbox,\n  Upload,\n  Button,\n  DatePicker,\n  Input,\n  message,\n} from \"antd\";\nimport moment from \"moment\";\nimport { useDispatch, useModel } from \"dva-react-hook\";\n\nimport style from \"./index.less\";\nimport \"./box.css\";\nimport ModuleLeft from \"../../components/moduleDetails/moduleLeft\";\nimport ModuleRightTitle from \"../../components/moduleDetails/moduleRightTitle\";\nimport ModuleRightBody from \"../../components/moduleDetails/moduleRightBody\";\nimport axios from \"../../utils/request\";\n\nconst { SubMenu } = Menu;\n\nlet count = 0;\n\nconst props2 = {\n  action: \"https://www.mocky.io/v2/5cc8019d300000980a055e76\",\n  // listType: 'picture',\n  // defaultFileList: [...fileList],\n  className: \"upload-list-inline\",\n  showUploadList: false,\n};\n\nconst moduleChoice = \"/samplemasterdataservice/api/sample/masterData/audit/module/\";\nfunction Moudle(props) {\n  const [color, setcolor] = useState(\"\");\n  const [imgs, setimgs] = useState(\"\");\n  const [title, settitle] = useState(\"\");\n  const [sum, setSum] = useState();\n  const [tenantEdition, setTenantEdition] = useState(\"\");\n\n  const [loadingGolbal, setloadingGolbal] = useState(false);\n  const menuAdd = useDispatch({ type: \"module/menuAdd\" });\n  const demo = useDispatch({ type: \"module/demo\" });\n  const getTenantEdition = useDispatch({ type: \"module/getTenantEdition\" });"
  },
  {
    "name": "notfound",
    "label": "notfound",
    "dir": "src/routes/notfound",
    "file": "src/routes/notfound/index.js",
    "lang": "js",
    "lines": 10,
    "code": "import React from 'react'\nimport style from './index.less'\nfunction NotFound() {\n    return <div className={style['not-found']}>\n        <i className=\"ge-iconfont ge-logo\" />\n    </div>\n}\n\nexport default NotFound;\n"
  },
  {
    "name": "welcome",
    "label": "welcome",
    "dir": "src/routes/welcome",
    "file": "src/routes/welcome/index.js",
    "lang": "js",
    "lines": 49,
    "code": "import React,{useRef,useEffect} from 'react';\nimport {withRouter} from 'react-router-dom'\nimport anime from 'animejs';\nimport { useModel } from 'dva-react-hook';\nimport Canvas from '../../components/canvas';\nimport registClick from './fun.js'\nimport style from './index.less';\n\nfunction Welcome(props) {\n        const canvas = useRef(null);\n        const welcome = useRef(null);\n        const [{value:hasIn},setHasIn] = useModel('isIn');\n        useEffect(()=>{\n            if (canvas.current.canvas) {\n                registClick(canvas.current.canvas)\n            }\n        },[]);\n        useEffect(() => {\n            if (welcome.current) {\n                    hasIn && anime({\n                        targets: welcome.current,\n                        translateY: '-100%',\n                        duration: 2000,\n                        easing: 'spring(1, 80, 10, 0)'\n                    })\n                    !hasIn && anime({\n                        targets: welcome.current,\n                        translateY: '0%',\n                        duration: 2000,\n                        easing: 'spring(1, 80, 10, 0)'\n                    })\n            }\n        },[hasIn]);\n        const goIn = () => {\n            setHasIn(true);\n            // props.history.push('/login')\n        };\n        return <div ref={welcome} className={style['welcome-container']} >\n            <i className={`${style['welcome-logo']} ge-iconfont ge-logo`} />\n            <span className={style['welcome-text']} >General Electric</span>\n            <span onClick={goIn} className={style['enter-text']}>点击进入</span>\n            <div className={style['anime-click']}>\n                <Canvas ref={canvas} />\n            </div>\n        </div>\n        }\n\nexport default withRouter(Welcome);\n"
  }
]

export default PROJECT_SOURCES

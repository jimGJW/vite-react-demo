/**
 * lib/legacy/sources/ · iot-rcc-dashboard 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 iot-rcc-dashboard，正文已在扫描阶段完成脱敏。
 * 共 5 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "content",
    "label": "content",
    "dir": "src/routes/content",
    "file": "src/routes/content/mr-scan-distribution/model/index.js",
    "lang": "js",
    "lines": 81,
    "code": "import { groupBy } from 'lodash-es';\nimport getData from '../service';\nimport colors from '@/utils/color';\n\nexport default {\n    name: 'mr-scan-distribution',\n    init: {\n        color_group: {},\n        data: {}\n    },\n    effects: {\n        fetch: async (param,{ setState }) => {\n            const data = await getData(param);\n            // const data = JSON.parse('{\"columnList\":[{\"index\":0,\"aggType\":null,\"name\":\"location\",\"alias\":null},{\"index\":1,\"aggType\":null,\"name\":\"target_region\",\"alias\":null},{\"index\":2,\"aggType\":\"count\",\"name\":\"local_study_id\",\"alias\":null}],\"data\":[[\"十舍7机房\",\"其他部位\",\"123\"],[\"十舍73机房\",\"其他部位\",\"123\"],[\"十舍75机房\",\"其他部位\",\"123\"],[\"十舍7gghjjkkkkk机房\",\"其他部位\",\"123\"],[\"十舍8机房\",\"其他部位\",\"123\"],[\"十舍9机房\",\"其他部位\",\"123\"],[\"十舍944机房\",\"其他部位\",\"123\"],[\"十舍2349机房\",\"其他部位\",\"123\"],[\"十舍ttyu机房\",\"其他部位\",\"123\"],[\"十舍ttyghju机房\",\"其他部位\",\"123\"],[\"十舍hjttyu机房\",\"其他部位\",\"123\"]]}');\n            const fillArray = [['equip', 'Brain', ''],\n            ['equip', 'Neck', ''],\n            ['equip', 'Limber spine', ''],\n            ['equip', 'Chest', ''],\n            ['equip', 'Abdomen', ''],\n            ['equip', 'Knee', ''],\n            ['equip', 'Shoulder', ''],\n            ['equip', 'ABDOMEN', ''],\n            ];\n            let list = [];\n            if (data && data.data && data.data.length > 0) {\n                list = data.data;\n                const obj = {};\n                list.reduce((acc, cur) => {\n                    if (acc[cur[1]] === undefined) {\n                        acc[cur[1]] = 0;\n                    }\n                    acc[cur[1]] += parseInt(cur[2]);\n                    return acc;\n                }, obj);\n                // store keys\n                let arr = [];\n                for (let i in obj) {\n                    arr.push({ k: i, v: obj[i] })\n\n                };\n                arr = arr.sort((a, b) => b.v - a.v).slice(0, 8).reduce((acc, cur) => {\n                    acc.push(cur['k']);\n                    return acc;\n                }, []);\n                list = list.filter(i => {\n                    if (arr.indexOf(i[1]) !== -1) {\n                        i[2] = parseInt(i[2]);\n                        return i;\n                    }\n                });\n                //长度不够8，补充\n                if (arr.length < 8) {\n                    list = list.concat(fillArray.slice(0, 8 - arr.length));\n                }\n            } else {\n                list = fillArray;\n            }\n            const grouped = groupBy(list, d => d[1]);\n            const keys = Object.keys(grouped);\n            let _c = 0;"
  },
  {
    "name": "header",
    "label": "header",
    "dir": "src/routes/header",
    "file": "src/routes/header/time/menu/design/layout/index.js",
    "lang": "js",
    "lines": 419,
    "code": "/** @format */\n\nimport React, { useEffect, useRef, useCallback } from \"react\"\nimport { useModel } from \"dva-react-hook\"\nimport { Slider, Switch } from \"antd\"\nimport { getAddress, kpiMap } from \"@/config/kpi\"\nimport { toStyleObj, calcHeight, calcWidth, calcTop, calcLeft } from \"@/utils/tool\"\nimport style from \"./index.less\"\nimport i18n from \"@/i18n\"\n\nfunction getDrag(el) {\n\tif (!el.parentElement) return\n\tif (el.parentElement && el.parentElement.classList.contains(style[\"layout-selected-item\"])) {\n\t\treturn el.parentElement\n\t} else {\n\t\treturn getDrag(el.parentElement)\n\t}\n}\n\nconst colnum = 3\nconst covered = 90\n\nfunction Layout() {\n\tconst srctarget = useRef(null)\n\tconst doms = useRef([])\n\tconst domMovedIn = useRef(null)\n\tconst cloneDOM = useRef(null)\n\tconst draggable = useRef(false)\n\tconst downX = useRef(null)\n\tconst downY = useRef(null)\n\n\tconst sizeDownX = useRef(null)\n\tconst sizeDownY = useRef(null)\n\tconst originWidth = useRef(null)\n\tconst originHeight = useRef(null)\n\tconst selectedContainer = useRef(null)\n\tconst sizeDraggable = useRef(null)\n\tconst sizeTarget = useRef(null)\n\tconst _adjust = useRef(false)\n\n\tconst performref = useRef({})\n\tconst [{ value: design }, setDesign] = useModel(\"design\")\n\tconst layout = useModel(\"layout\")[0].value\n\n\t_adjust.current = design.ifAdjust\n\n\tdoms.current = []\n\tconst countChange = (count) => {\n\t\tdesign.count = count\n\t\tsetDesign(design)\n\t}\n\n\tconst judgeBorder = (x, y) => {\n\t\tif (doms.current.length) {\n\t\t\tfor (let i = 0; i < doms.current.length; i += 1) {\n\t\t\t\tlet item = doms.current[i]\n\t\t\t\tif (item) {\n\t\t\t\t\tlet rect = item.getBoundingClientRect()\n\t\t\t\t\tif (x > rect.left && x < rect.right && y > rect.top && y < rect.bottom) {\n\t\t\t\t\t\titem.style.background = \"rgba(60,190,110,0.3)\""
  },
  {
    "name": "home",
    "label": "首页 / 工作台",
    "dir": "src/routes/home",
    "file": "src/routes/home.js",
    "lang": "js",
    "lines": 72,
    "code": "import React, { useEffect, useRef } from 'react';\nimport { useDispatch, useModel } from 'dva-react-hook';\nimport Header from './header';\nimport Content from './content';\nimport Storage from '../utils/storage';\nimport { checkScreen } from '../config/kpi';\nimport Config from '../config/key';\nimport style from './home.less';\nimport { blue_back } from '@/config/base64';\nimport { getScale } from '@/utils/tool';\n\nconst setRem = (width, height, dom) => {\n    dom.style.width = `${width}px`;\n    dom.style.height = `${height}px`;\n    dom.style.transformOrigin = \"left top\";\n\n    const basicSize = window.innerWidth / 100;\n    const _scale = getScale(1920, 1080, window.innerWidth, window.innerHeight);\n    let fontSize = basicSize * _scale;\n    dom.style.transform = `scale(${_scale}) translate(-50%, -50%)`;\n    document.querySelector('#root').style.fontSize = fontSize + 'px';\n}\n\nfunction Home() {\n    const root = useRef(null);\n    const getTime = useDispatch({ type: 'time/getTime' });\n    const setScreen = useModel('screen', true)[1];\n    const [{ value: carsoul }, setCarsoul] = useModel('carsoul', true);\n    const [{ value: layout }, setLayout] = useModel('layout');\n    const setCarsoulInterval = useDispatch({ type: 'screen/setCarsoulInterval' });\n    const getHospital = useDispatch({ type: 'global/getHospital' });\n    const getDefaultScreens = useDispatch({ type: \"screen/getDefaultScreens\" })\n    useEffect(() => {\n        setRem(1920, 1080, root.current);\n        window.addEventListener('resize', () => {\n            setRem(1920, 1080, root.current);\n        })\n        getTime();\n        getHospital();\n        setInterval(() => { getTime() }, 10000);\n\n        let s = Storage.get(Config.MULTISCREENS);\n        getDefaultScreens().then(res => {\n            s = checkScreen(s, res);\n            setScreen(s);\n            s && s.items[s.rendered] && setLayout(s.items[s.rendered]);\n        })\n        \n        let i = Storage.get(Config.SCREENINTERVAL);\n        if (i) {\n            setCarsoul(i);\n            setCarsoulInterval(i);\n        } else {\n            setCarsoulInterval(carsoul);\n            Storage.set(Config.SCREENINTERVAL, carsoul);\n        }\n    }, [])\n    return <div style={{ backgroundImage: `url(${layout.theme.background || blue_back})` }} className={style['home-container']}>\n        <div style={{ position: 'absolute', top: '50%', left: '50%' }} ref={root}>\n            <div className={style['home-wrapped']}>"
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
    "name": "copy.js",
    "label": "copy",
    "dir": "copy.js",
    "file": "copy.js",
    "lang": "js",
    "lines": 4,
    "code": "var fs = require('fs-extra')\nfs.emptyDirSync('../hc-rcc-cboard/src/main/webapp/dashboard');\nfs.copySync('./dashboard','../hc-rcc-cboard/src/main/webapp/dashboard');\nconsole.log('完成拷贝')"
  }
]

export default PROJECT_SOURCES

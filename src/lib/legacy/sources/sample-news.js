/**
 * lib/legacy/sources/ · sample-news 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 sample-news，正文已在扫描阶段完成脱敏。
 * 共 6 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "content",
    "label": "content",
    "dir": "src/routes/content",
    "file": "src/routes/content/index.js",
    "lang": "js",
    "lines": 89,
    "code": "import React, { useEffect } from 'react';\n//import { Route, Switch, Redirect } from 'react-router-dom';\nimport { Dynamic, useModel } from 'dva-react-hook';\nimport Tabs from './tabs';\nimport style from './index.less';\nimport { Sharing, OfficeAccount } from '../../components/mask'\n\nconst Content = React.forwardRef((props, ref) => {\n    let d = 0;\n    let intervalstep = 0;\n    const refs = [];\n    const [currentPath] = useModel('pathhash');\n    const [{ value: sharing }, setSharing] = useModel('showSharing');\n    const [{ value: oa }, setOa] = useModel('showOfficeAccount');\n    const [{ value: list }] = useModel('global/list');\n    if (list.length < 1) {\n        Tabs[1].name = ''\n    } else {\n        Tabs[1].name = 'GE在行动'\n    }\n    const tabClick = (path) => {\n        beginScroll(path);\n    }\n    function beginScroll(path) {\n        const index = Number(path);\n        let _h = 0;\n        const _header = parseFloat(getComputedStyle(document.getElementsByName('home-header')[0]).height);\n        for (let i = 0; i < index; i += 1) {\n            _h += parseFloat(getComputedStyle(refs[i]).height);\n        }\n        if (_h !== 0) {\n            _h += (_header + 10);\n        }\n        scrollIn(_h);\n    }\n    function scrollIn(_d) {\n        intervalstep = (_d - props.homedom.current.scrollTop) / 10;\n        scrolling();\n    }\n    function scrolling() {\n        props.homedom.current.scrollTop += intervalstep;\n        d += 1;\n        if (d < 10) {\n            requestAnimationFrame(scrolling);\n        } else {\n            d = 0;\n            intervalstep = 0;\n        }\n    }\n    useEffect(() => {\n        const _hash = url.hash;\n        (_hash === '#action') && (beginScroll(1))\n    }, [list.length])\n    return <div className={style['container']}>\n        {sharing && <Sharing onClose={() => setSharing(false)} />}\n        {oa && <OfficeAccount onClose={() => setOa(false)} />}\n        <div name={'tab-header'} ref={ref} className={style['menu']}>\n            {\n                Tabs.map((it) => {\n                    const active = it.path == currentPath.value;"
  },
  {
    "name": "footer",
    "label": "footer",
    "dir": "src/routes/footer",
    "file": "src/routes/footer/index.js",
    "lang": "js",
    "lines": 6,
    "code": "import React from 'react';\nimport style from './index.less';\nfunction Footer(props) {\n    return <div className={style['container']}>Footer</div>\n}\nexport default Footer;"
  },
  {
    "name": "full",
    "label": "full",
    "dir": "src/routes/full",
    "file": "src/routes/full.js",
    "lang": "js",
    "lines": 28,
    "code": "import React, { useEffect } from 'react'\nimport { getCount } from '../models/global'\n\nfunction setScale(yesOrNo) {\n    const viewport = document.querySelector(\"meta[name=viewport]\")\n    const content = yesOrNo === 'yes'\n        ? viewport.getAttribute('content').replace('user-scalable=no', 'user-scalable=yes')\n        : viewport.getAttribute('content').replace('user-scalable=yes', 'user-scalable=no')\n    viewport.setAttribute('content', content)\n}\n\nexport default props => {\n    const { title, url } = props\n    \n    if (title && url) {\n        useEffect(() => {\n            document.title = title\n            setScale('yes')\n            getCount(`sample-picture::${title}`).then()\n        }, [])\n        return <div style={{ height: '100%', overflow: 'auto' }}><img src={url} style={{ width: '100%' }} /></div>\n\n    } else {\n        return <PageNotFound />\n    }\n}\n\nconst PageNotFound = () => <div style={{ fontSize: '3em' }}>Page not found</div>"
  },
  {
    "name": "head",
    "label": "head",
    "dir": "src/routes/head",
    "file": "src/routes/head/index.js",
    "lang": "js",
    "lines": 21,
    "code": "import React, { useState, useEffect } from 'react';\nimport { useModel, useDispatch } from 'dva-react-hook'\nimport style from './index.less';\n\nexport default React.forwardRef((props, ref) => {\n    const [{ value: counter }] = useModel('global/counter')\n    const [{ value: banner }] = useModel('global/banner')\n    const count = useDispatch({ type: 'global/count' })\n    const src = banner && banner.url ? banner.url : null\n    \n    useEffect(() => {\n        count()\n    }, [])\n    \n    return (\n        <div name={'home-header'} ref={ref} className={style['container']}>\n            <img src={src} alt={banner && banner.title} />\n            <div>已浏览人次:<span>{counter}</span></div>\n        </div>\n    )\n});"
  },
  {
    "name": "home",
    "label": "首页 / 工作台",
    "dir": "src/routes/home",
    "file": "src/routes/home.js",
    "lang": "js",
    "lines": 62,
    "code": "import React, { useRef, useEffect } from 'react';\nimport { useDispatch, useModel } from 'dva-react-hook'\nimport Head from './head';\nimport Content from './content';\nimport style from './home.less';\n\nfunction Home(props) {\n    const tabscloned = useRef(null);\n    const header = useRef(null);\n    const container = useRef(null);\n    const tabs = useRef(null);\n    const setPath = useModel('pathhash')[1];\n    const [pathheight, setPathHeight] = useModel('pathheight');\n    const load = useDispatch({ type: 'global/load' })\n    const register = useDispatch({ type: 'global/register' })\n\n    useEffect(() => {\n        const code = url.searchParams.get(\"code\") || 'any'\n        register({ code })\n        load()\n    }, [])\n\n    const scroll = (e) => {\n        if (e.target === container.current) {\n            const top = e.target.scrollTop;\n            const h = parseFloat(window.getComputedStyle(header.current).height);\n            const vals = Object.values(pathheight.value);\n            let sum = 0;\n            const _w = []\n            for (let i = 0; i < vals.length; i += 1) {\n                sum += parseFloat(getComputedStyle(document.getElementsByClassName(pathheight.value[i])[0]).height);\n                sum += h;\n                _w.push(sum);\n            }\n            for (let i = 0; i < vals.length; i += 1) {\n                if (top >= 0 && top < _w[0]) {\n                    setPath('0')\n                } else if (top >= _w[i] && top < _w[i + 1]) {\n                    setPath(i + 1)\n                }\n            }\n\n            if (top > h && !tabscloned.current) {\n                tabscloned.current = tabs.current.cloneNode(true);\n                tabs.current.classList.add(style['header-show']);\n                tabs.current.parentNode.insertBefore(tabscloned.current, tabs.current.parentNode.firstChild);\n            }\n            if (top <= h && tabscloned.current) {\n                tabs.current.classList.remove(style['header-show']);\n                tabs.current.parentNode.removeChild(tabscloned.current);\n                tabscloned.current = null\n            }\n        }\n    }\n    return <div name=\"ge-home-container\" ref={container} onScroll={scroll} className={style['home-container']}>\n        <Head ref={header} />\n        <Content ref={tabs} homedom={container} />\n    </div>\n\n}"
  },
  {
    "name": "page",
    "label": "page",
    "dir": "src/routes/page",
    "file": "src/routes/page.js",
    "lang": "js",
    "lines": 36,
    "code": "import React, { useEffect } from 'react'\n\nfunction setScale(yesOrNo) {\n    const viewport = document.querySelector(\"meta[name=viewport]\")\n    const content = yesOrNo === 'yes'\n        ? viewport.getAttribute('content').replace('user-scalable=no', 'user-scalable=yes')\n        : viewport.getAttribute('content').replace('user-scalable=yes', 'user-scalable=no')\n    viewport.setAttribute('content', content)\n}\n\nexport default props => {\n    const { location: { state } } = props\n    \n    if (state && state.direct) {\n        location.href = state.direct\n\n    } else if (state && state.url) {\n        useEffect(() => {\n            const prevTitle = document.title\n            if (state && state.title) {\n                document.title = state.title\n            }\n            setScale('yes')\n            return () => {\n                setScale('no')\n                document.title = prevTitle\n            }\n        }, [])\n        return <div style={{ height: '100%', overflow: 'auto' }}><img src={state.url} style={{ width: '100%' }} /></div>\n\n    } else {\n        return <PageNotFound />\n    }\n}\n\nconst PageNotFound = () => <div style={{ fontSize: '3em' }}>Page not found</div>"
  }
]

export default PROJECT_SOURCES

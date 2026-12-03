/**
 * lib/legacy/sources/ · hc-apm-geops 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 hc-apm-geops，正文已在扫描阶段完成脱敏。
 * 共 35 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "advertisement",
    "label": "advertisement",
    "dir": "src/js/containers/advertisement",
    "file": "src/js/containers/advertisement/index.js",
    "lang": "js",
    "lines": 5,
    "code": "import dynamic from 'dva/dynamic'\nexport default dynamic({\n  component: () => import(/* webpackChunkName: \"Advertisement\" */ './Advertisement')\n})\n"
  },
  {
    "name": "aiKeyWords",
    "label": "aiKeyWords",
    "dir": "src/js/containers/aiKeyWords",
    "file": "src/js/containers/aiKeyWords/index.js",
    "lang": "js",
    "lines": 8,
    "code": "import dynamic from 'dva/dynamic'\n\nexport default ({ app }) =>\n  dynamic({\n    app,\n    component: () => import(/* webpackChunkName: \"aiKeysWords\" */ './main.jsx')\n  })\n"
  },
  {
    "name": "aiMaxKb",
    "label": "aiMaxKb",
    "dir": "src/js/containers/aiMaxKb",
    "file": "src/js/containers/aiMaxKb/index.js",
    "lang": "js",
    "lines": 15,
    "code": "import React from \"react\";\nimport dynamic from 'dva/dynamic'\n\nconst src = location.hostname === 'localhost'\n  ? 'http://localhost:3000/kui/dataset'\n  : '/kui/dataset'\n\nconst iframe = () => <iframe src={src} style={{ border: 'none', width: '100%', height: '100%' }} />\n\nexport default ({ app }) => dynamic({\n  app,\n  models: () => [],\n  component: () => iframe,\n})\n"
  },
  {
    "name": "aiPromptSlide",
    "label": "aiPromptSlide",
    "dir": "src/js/containers/aiPromptSlide",
    "file": "src/js/containers/aiPromptSlide/index.js",
    "lang": "js",
    "lines": 7,
    "code": "import dynamic from 'dva/dynamic'\nexport default ({ app }) => dynamic({\n    app,\n    models: () => [import(/* webpackChunkName: \"CustomslideShow-model\" */'./model')],\n    component: () => import(/* webpackChunkName: \"CustomslideShow\" */'./main'),\n})\n"
  },
  {
    "name": "apmServicedesk",
    "label": "服务层",
    "dir": "src/js/containers/apmServicedesk",
    "file": "src/js/containers/apmServicedesk/index.js",
    "lang": "js",
    "lines": 6,
    "code": "import dynamic from 'dva/dynamic'\nexport default ({ app }) => dynamic({\n    app,\n    models: () => [import(/* webpackChunkName: \"APMServicedesk\" */'./model'),],\n    component: () => import(/* webpackChunkName: \"APMServicedesk-entry\" */'./APMServiceDesk'),\n})"
  },
  {
    "name": "applog",
    "label": "日志",
    "dir": "src/js/containers/applog",
    "file": "src/js/containers/applog/index.js",
    "lang": "js",
    "lines": 6,
    "code": "import dynamic from 'dva/dynamic'\nexport default ({ app }) => dynamic({\n    app,\n    models: () => [],\n    component: () => import(/* webpackChunkName: \"AppLog\" */'./Applog'),\n})"
  },
  {
    "name": "approval",
    "label": "approval",
    "dir": "src/js/containers/approval",
    "file": "src/js/containers/approval/index.js",
    "lang": "js",
    "lines": 5,
    "code": "import dynamic from 'dva/dynamic'\nexport default dynamic({\n    component: () => import(/* webpackChunkName: \"Approval-page\" */'./ApprovalMain'),\n})\n"
  },
  {
    "name": "customslideShow",
    "label": "customslideShow",
    "dir": "src/js/containers/customslideShow",
    "file": "src/js/containers/customslideShow/index.js",
    "lang": "js",
    "lines": 7,
    "code": "import dynamic from 'dva/dynamic'\nexport default ({ app }) => dynamic({\n    app,\n    models: () => [import(/* webpackChunkName: \"CustomslideShow-model\" */'./model')],\n    component: () => import(/* webpackChunkName: \"CustomslideShow\" */'./main'),\n})\n"
  },
  {
    "name": "ehr",
    "label": "ehr",
    "dir": "src/js/containers/ehr",
    "file": "src/js/containers/ehr/index.js",
    "lang": "js",
    "lines": 7,
    "code": "import dynamic from 'dva/dynamic'\nexport default ({ app }) => dynamic({\n    app,\n    models: () => [],\n    component: () => import(/* webpackChunkName: \"Icons-entry\" */'./Ehrequipment'),\n})\n"
  },
  {
    "name": "ibAdmin",
    "label": "后台管理",
    "dir": "src/js/containers/ibAdmin",
    "file": "src/js/containers/ibAdmin/index.js",
    "lang": "js",
    "lines": 11,
    "code": "import dynamic from 'dva/dynamic'\nexport default ({ app }) => dynamic({\n    app,\n    models: () => [import(/* webpackChunkName: \"IBAdmin-model\" */'./model'),\n    import(/* webpackChunkName: \"IBAdmin-systemIdSelector-model\" */'./systemIdSelector/model'),\n    import(/* webpackChunkName: \"IBAdmin-systemIdTokens-model\" */'./systemIdTokens/model'),\n    ],\n    component: () => import(/* webpackChunkName: \"IBAdmin-page\" */'./IBAdmin'),\n})\n\n"
  },
  {
    "name": "ibConfig",
    "label": "配置中心",
    "dir": "src/js/containers/ibConfig",
    "file": "src/js/containers/ibConfig/index.js",
    "lang": "js",
    "lines": 5,
    "code": "import dynamic from 'dva/dynamic'\nexport default dynamic({\n    component: () => import(/* webpackChunkName: \"RuleList-page\" */'./RuleList'),\n})\n"
  },
  {
    "name": "icons",
    "label": "icons",
    "dir": "src/js/containers/icons",
    "file": "src/js/containers/icons/index.js",
    "lang": "js",
    "lines": 7,
    "code": "import dynamic from 'dva/dynamic'\nexport default ({ app }) => dynamic({\n    app,\n    models: () => [],\n    component: () => import(/* webpackChunkName: \"Icons-entry\" */'./Icons'),\n})\n"
  },
  {
    "name": "login",
    "label": "登录",
    "dir": "src/js/containers/login",
    "file": "src/js/containers/login/index.jsx",
    "lang": "jsx",
    "lines": 138,
    "code": "import * as React from 'react'\nimport service from './service'\nimport { connect } from 'dva'\nimport cssName from './index.less'\nimport { menus, recursionF, flatMenu, setMenu } from '../layout/menuData'\nimport { saveToken, getRegionAndPosition } from '../../utils/auth'\nclass Login extends React.PureComponent {\n  state = {\n    message: '',\n    loading: false\n  }\n\n  bindEnter = e => {\n    if (e.keyCode === 13) {\n      this.login()\n    }\n  }\n\n  login = async () => {\n    let loginName = this.username.value.trim()\n    let password = this.password.value.trim()\n    if (loginName && password) {\n      this.setState({ message: '', loading: true })\n      let userAccount\n      try {\n        const res = await service.login(loginName, password)\n        // 保存token\n        const { id_token, expiredSeconds } = res.jwtToken\n        saveToken(id_token, expiredSeconds)\n        //保存userAccount\n        userAccount = res && res.userProfile.userAccount\n        localStorage.setItem('userAccount', JSON.stringify(userAccount))\n        // regions\n        getRegionAndPosition()\n      } catch (error) {\n        if (error && error.response) {\n          let msg = error.response.data.message\n          this.setState({ message: msg, loading: false })\n        }\n        return\n      }\n\n      let defaultRouter = ''\n      // 非管理人员按权限显示菜单\n      if (userAccount && !userAccount.isGeOp) {\n        let permissions = await service.permissions(userAccount.id)\n        permissions = permissions.value ? permissions.value : JSON.stringify([])\n        localStorage.setItem('permissions', permissions)\n        permissions = JSON.parse(permissions)\n        //更新menus权限决定是否显示\n        setMenu(\n          menus.map(i => {\n            if (i.children && i.children.length > 0) {\n              i.children.map(j => {\n                if (permissions && permissions.indexOf(j.path) > -1) {\n                  j.authorized = true\n                }\n                return j\n              })\n              if (i.children.some(k => k.authorized)) {"
  },
  {
    "name": "mediaposts",
    "label": "mediaposts",
    "dir": "src/js/containers/mediaposts",
    "file": "src/js/containers/mediaposts/index.js",
    "lang": "js",
    "lines": 52,
    "code": "import dynamic from 'dva/dynamic'\nexport const GeOpsMediaPosts = ({ app }) => dynamic({\n    app,\n    models: () => [\n    import(/* webpackChunkName: \"MediaPost-model\" */'../ibAdmin/model.js'),\n    import(/* webpackChunkName: \"IBAdmin-systemIdSelector-model\" */'../ibAdmin/systemIdSelector/model'),\n    import(/* webpackChunkName: \"GeOpsMediaPosts-model\" */'./model'),\n    import(/* webpackChunkName: \"MediaPost-model\" */'../wechatexternal/sendOptionsModel.js'),\n    import(/* webpackChunkName: \"mediaposts\" */'./mediaPostHistory/model'),\n    import(/* webpackChunkName: \"GeOpsMediaPosts-ib-model\" */'./IBMessages/model'),\n    import(/* webpackChunkName: \"mediaposts\" */'../monthlyreport/model'),\n\n    // import(/* webpackChunkName: \"GeOpsMediaPosts-tenantSelector-model\" */'./tenantSelector/model')\n    ],\n    component: () => import(/* webpackChunkName: \"GeOpsMediaPosts-page\" */'./GeOpsMediaPosts'),\n})\n\nexport const MediaPost = ({ app }) => dynamic({\n    app,\n    models: () => [\n      import(/* webpackChunkName: \"MediaPost-model\" */'./model'),\n      import(/* webpackChunkName: \"MediaPost-model\" */'../wechatexternal/sendOptionsModel.js'),\n      import(/* webpackChunkName: \"MediaPost-model\" */'../ibAdmin/model.js'),\n    ],\n    component: () => import(/* webpackChunkName: \"MediaPost-page\" */'./MediaPost'),\n})\nexport const MediaPostHistory = ({ app }) => dynamic({\n    app,\n    models: () => [import(/* webpackChunkName: \"MediaPostHistory-model\" */'./mediaPostHistory/model')],\n    component: () => import(/* webpackChunkName: \"MediaPostHistory-page\" */'./mediaPostHistory/MediaPostHistory'),\n})\nexport const TextMessageCreate = ({ app }) => dynamic({\n    app,\n    models: () => [import(/* webpackChunkName: \"TextMessageCreate-model\" */'./textMessage/model')],\n    component: () => import(/* webpackChunkName: \"TextMessageCreate-page\" */'./textMessage/TextMessageCreate'),\n})\nexport const TextMessageList = ({ app }) => dynamic({\n    app,\n    models: () => [import(/* webpackChunkName: \"TextMessageList-model\" */'./textMessage/model')],\n    component: () => import(/* webpackChunkName: \"TextMessageList-page\" */'./textMessage/TextMessageList'),\n})\n\nexport const AutoResponseList = ({ app }) => dynamic({\n    app,\n    models: () => [import(/* webpackChunkName: \"AutoResponseList-model\" */'./autoResponse/model')],\n    component: () => import(/* webpackChunkName: \"AutoResponseList-page\" */'./autoResponse/AutoResponseList'),\n})\nexport const AutoResponseEdit = ({ app }) => dynamic({\n    app,\n    models: () => [import(/* webpackChunkName: \"AutoResponseEdit-model\" */'./autoResponse/model')],\n    component: () => import(/* webpackChunkName: \"AutoResponseEdit-page\" */'./autoResponse/AutoResponseEdit'),\n})"
  },
  {
    "name": "mission",
    "label": "mission",
    "dir": "src/js/containers/mission",
    "file": "src/js/containers/mission/index.js",
    "lang": "js",
    "lines": 6,
    "code": "import dynamic from 'dva/dynamic'\nexport default ({ app }) => dynamic({\n    app,\n    models: () => [import(/* webpackChunkName: \"Mission-model\" */'./model'),],\n    component: () => import(/* webpackChunkName: \"Mission-page\" */'./Main'),\n})"
  },
  {
    "name": "monthlyreport",
    "label": "报表分析",
    "dir": "src/js/containers/monthlyreport",
    "file": "src/js/containers/monthlyreport/index.js",
    "lang": "js",
    "lines": 12,
    "code": "import dynamic from 'dva/dynamic'\n\nexport const TipList = ({ app }) => dynamic({\n    app,\n    models: () => [import(/* webpackChunkName: \"monthlyreport-model\" */'./model'),],\n    component: () => import(/* webpackChunkName: \"monthlyreport-page\" */'./TipList'),\n})\nexport const TipEdit = ({ app }) => dynamic({\n    app,\n    models: () => [import(/* webpackChunkName: \"monthlyreport-model\" */'./model'),],\n    component: () => import(/* webpackChunkName: \"monthlyreport-edit-page\" */'./TipEdit'),\n})"
  },
  {
    "name": "mvsPosts",
    "label": "mvsPosts",
    "dir": "src/js/containers/mvsPosts",
    "file": "src/js/containers/mvsPosts/index.js",
    "lang": "js",
    "lines": 10,
    "code": "import dynamic from 'dva/dynamic'\n\nexport default ({ app }) => dynamic({\n    app,\n    models: () => [import(/* webpackChunkName: \"GeOpsMvsPosts-model\" */'./model'),\n    import(/* webpackChunkName: \"UserSelector-model\" */'./userSelector/model'),\n    import(/* webpackChunkName: \"TenantSelector-model\" */'../mediaposts/tenantSelector/model'),],\n    component: () => import(/* webpackChunkName: \"GeOpsMvsPosts-page\" */'./GeOpsMvsPosts'),\n})\n"
  },
  {
    "name": "myCroton",
    "label": "myCroton",
    "dir": "src/js/containers/myCroton",
    "file": "src/js/containers/myCroton/index.js",
    "lang": "js",
    "lines": 32,
    "code": "import dynamic from 'dva/dynamic'\n\nexport const CourseManage = ({ app }) => dynamic({\n    app,\n    models: () => [import(/* webpackChunkName: \"CourseManage-model\" */'./courseManage/model'),\n    import(/* webpackChunkName: \"PublishCourse-model\" */'./publishCourse/model'),\n    import(/* webpackChunkName: \"croton-model\" */'./model'),\n\n],\n    component: () => import(/* webpackChunkName: \"CourseManage-page\" */'./courseManage/courseManage'),\n})\nexport const PublishCourse = ({ app }) => dynamic({\n    app,\n    models: () => [\n    import(/* webpackChunkName: \"croton-model\" */'./model'),\n    import(/* webpackChunkName: \"PublishCourse-model\" */'./publishCourse/model'),\n    import(/* webpackChunkName: \"MediaPost-model\" */'../ibAdmin/model.js'),\n    import(/* webpackChunkName: \"IBAdmin-systemIdSelector-model\" */'../ibAdmin/systemIdSelector/model'),\n    import(/* webpackChunkName: \"GeOpsMediaPosts-model\" */'../mediaposts/model'),\n    import(/* webpackChunkName: \"MediaPost-model\" */'../wechatexternal/sendOptionsModel.js'),\n    import(/* webpackChunkName: \"mediaposts\" */'../mediaposts/mediaPostHistory/model'),\n    import(/* webpackChunkName: \"GeOpsMediaPosts-ib-model\" */'../mediaposts/IBMessages/model'),\n    import(/* webpackChunkName: \"monthlyreport-model\" */'../monthlyreport/model'),\n],\n    component: () => import(/* webpackChunkName: \"PublishCourse-page\" */'./publishCourse/publishCourse'),\n})\nexport const HotSearch = ({ app }) => dynamic({\n    app,\n    models: () => [import(/* webpackChunkName: \"HotSearch-model\" */'./hotSearch/model'),],\n    component: () => import(/* webpackChunkName: \"HotSearch-page\" */'./hotSearch/hotSearch'),\n})\n"
  },
  {
    "name": "notFound",
    "label": "notFound",
    "dir": "src/js/containers/notFound",
    "file": "src/js/containers/notFound/NotFound.jsx",
    "lang": "jsx",
    "lines": 6,
    "code": "import * as React from 'react'\nimport styles from './notFound.less'\nimport { Link } from 'react-router-dom'\nexport default ({ text }) => <div className={styles['not-found-page']} >\n  <span>{text}</span><span><Link to=\"/login\">{'，跳转到登录页'}</Link></span>\n</div>"
  },
  {
    "name": "permission",
    "label": "permission",
    "dir": "src/js/containers/permission",
    "file": "src/js/containers/permission/Permission.jsx",
    "lang": "jsx",
    "lines": 73,
    "code": "import React, { useState } from 'react'\nimport { Checkbox, Input, Button, message } from 'antd'\nimport styles from './permission.less'\nimport service from './service'\nimport { menus } from '../layout/menuData'\n\nexport default () => {\n    const [selected, setSelected] = useState([])\n    const [name, setName] = useState('')\n    const [id, setId] = useState('')\n    let pathArrys = []\n    const getPath = (obj)=>{\n      obj.map(item=>{\n        pathArrys.push(item.path)\n        if(item.children){\n          getPath(item.children)\n        }\n      })\n    }\n\n    const changed = (key, e) => {\n        const temp = new Set(selected)\n        if (e.target.checked) {\n            temp.add(key)\n        } else {\n            temp.delete(key)\n        }\n        setSelected([...temp])\n    }\n    const look = async () => {\n        setSelected([])\n        const info = await service.getUser(name)\n        if (info && info.isGeOp) {\n            message.success('此是管理人员账户，无需分配权限')\n            return\n        }\n        if (info.id) {\n            setId(info.id)\n            const res = await service.getPermissionByPerson(info.id)\n            if (res.value) {\n                getPath(menus)\n                let permissionPath = JSON.parse(res.value)\n                let setPermissionPath = permissionPath.filter(i => pathArrys.indexOf(i)>=0 )  \n                setSelected(setPermissionPath)\n            }\n            message.success('查找成功！')\n        } else {\n            message.error('查无此人')\n        }\n    }\n    const save = async () => {\n      const postPermission = await service.postPermissionByPerson(id, JSON.stringify(selected))\n      message.success('已保存！')\n    }\n    return <div className={styles['permission']}>\n        <div className={styles['panel']}>\n            <Input className={styles['user-input']} value={name} onChange={e => setName(e.target.value)} />\n            <Button onClick={look} type=\"primary\">查看</Button>\n            <Button style={{ marginLeft: 10 }} onClick={save} type=\"primary\">保存</Button>\n        </div>"
  },
  {
    "name": "qrcodeconfig",
    "label": "配置中心",
    "dir": "src/js/containers/qrcodeconfig",
    "file": "src/js/containers/qrcodeconfig/index.js",
    "lang": "js",
    "lines": 7,
    "code": "import dynamic from 'dva/dynamic'\nexport default ({ app }) => dynamic({\n    app,\n    models: () => [import(/* webpackChunkName: \"qrcodeconfig-model\" */'./model'),],\n    component: () => import(/* webpackChunkName: \"qrcodeconfig-page\" */'./QRCodeConfig'),\n})\n"
  },
  {
    "name": "usIcons",
    "label": "usIcons",
    "dir": "src/js/containers/usIcons",
    "file": "src/js/containers/usIcons/index.js",
    "lang": "js",
    "lines": 8,
    "code": "import dynamic from 'dva/dynamic'\n\nexport default ({ app }) => dynamic({\n    app,\n    models: () => [import(/* webpackChunkName: \"usIcons-model\" */'./model'),],\n    component: () => import(/* webpackChunkName: \"usIcons-page\" */'./UsIcons'),\n})\n"
  },
  {
    "name": "wechatexternal",
    "label": "wechatexternal",
    "dir": "src/js/containers/wechatexternal",
    "file": "src/js/containers/wechatexternal/index.js",
    "lang": "js",
    "lines": 12,
    "code": "import dynamic from 'dva/dynamic'\n\nexport const WechatExternal = ({ app }) => dynamic({\n    app,\n    models: () => [\n      import(/* webpackChunkName: \"WechatExternal-model\" */'../mediaposts/model'),\n      import(/* webpackChunkName: \"WechatExternal-sendOptions-model\" */'./sendOptionsModel'),\n      import(/* webpackChunkName: \"mediaposts\" */'../mediaposts/mediaPostHistory/model'),\n    ],\n    component: () => import(/* webpackChunkName: \"WechatExternal-entry\" */'./WechatExternal'),\n})\n"
  },
  {
    "name": "Article",
    "label": "Article",
    "dir": "src/js/components/Article",
    "file": "src/js/components/Article.jsx",
    "lang": "jsx",
    "lines": 9,
    "code": "import React from 'react'\nimport styles from './Article.less'\n\nconst Article = ({ content }) => (\n  <div className={styles.article} dangerouslySetInnerHTML={{ __html: content }} />\n)\n\nexport default Article\n"
  },
  {
    "name": "LazyImage",
    "label": "LazyImage",
    "dir": "src/js/components/LazyImage",
    "file": "src/js/components/LazyImage.jsx",
    "lang": "jsx",
    "lines": 88,
    "code": "import React, { PureComponent } from 'react'\nimport throttle from 'lodash/throttle'\nimport styles from './LazyImage.less'\nimport _blank from '../../assets/img/_blank.png'\n\nclass LazyImage extends PureComponent {\n  state = {\n    isInView: false,\n    isLoading: true,\n  }\n\n  onWindowScroll = throttle(() => {\n    if (this.state.isInView) {\n      return\n    }\n\n    const offsetTop = this.imageEl.getBoundingClientRect().top\n    if (window.innerHeight > offsetTop && offsetTop > 0) {\n      this.setState({ isInView: true })\n      document.removeEventListener('scroll', this.onWindowScroll)\n    }\n  }, 100, { trailing: false })\n\n  onParentScroll = throttle(() => {\n    if (this.state.isInView) {\n      return\n    }\n\n    const parentHeight = this.imageEl.parentElement.clientHeight\n    const offsetHeight = this.imageEl.offsetTop - this.imageEl.parentElement.scrollTop\n    const clientHeight = this.imageEl.clientHeight\n    const isTopInParent = 0 < offsetHeight && offsetHeight < parentHeight\n    const isBottomInParent = 0 < offsetHeight + clientHeight && offsetHeight + clientHeight < parentHeight\n    if (isTopInParent || isBottomInParent) {\n      this.setState({ isInView: true })\n      document.removeEventListener('scroll', this.onParentScroll)\n    }\n  }, 100, { trailing: false })\n\n  componentDidMount() {\n    if (this.props.eager) {\n      return\n    }\n\n    if (this.props.innerScroll) {\n      this.imageEl.parentElement.addEventListener('scroll', this.onParentScroll, { passive: true })\n      this.onParentScroll()\n    } else {\n      document.addEventListener('scroll', this.onWindowScroll, { passive: true })\n      this.onWindowScroll()\n    }\n  }\n\n  onImageLoaded = () => {\n    this.setState({ isLoading: false })\n  }\n\n  renderClassName = () => {\n    return `${this.props.className || ''} ${styles.lazyImage} ${this.state.isLoading ? styles.loading : ''}`\n  }"
  },
  {
    "name": "RegionSelector",
    "label": "RegionSelector",
    "dir": "src/js/components/RegionSelector",
    "file": "src/js/components/RegionSelector.jsx",
    "lang": "jsx",
    "lines": 32,
    "code": "import React, { PureComponent } from 'react'\nimport { Select } from 'antd'\n\nconst Option = Select.Option\n\nexport default class RegionSelector extends PureComponent {\n  labels = {\n    region: '选择地区(至少选择一个地区)'\n  }\n\n  render() {\n    const { onChange, className, value } = this.props\n    let regions = localStorage.getItem('region')\n    regions = regions ? JSON.parse(regions) : []\n    return (\n      <Select\n        className={className}\n        mode=\"tags\"\n        placeholder={this.labels.region}\n        onChange={onChange}\n        value={value}\n      >\n        {regions.map(r => (\n          <Option key={r.msgKey} value={r.msgKey}>\n            {r.valueZh}\n          </Option>\n        ))}\n      </Select>\n    )\n  }\n}\n"
  },
  {
    "name": "SearchFilter",
    "label": "检索",
    "dir": "src/js/components/SearchFilter",
    "file": "src/js/components/SearchFilter.jsx",
    "lang": "jsx",
    "lines": 41,
    "code": "import React, { Component } from 'react'\nimport { Input, Button } from 'antd'\nimport styles from './SearchFilter.less'\n\nclass SearchFilter extends Component {\n  state = {\n    inputText: '',\n  }\n\n  onFilterSearch = () => {\n    this.props.onSearch(this.state.inputText)\n  }\n\n  onFilterReset = () => {\n    this.setState({ inputText: '' }, () => this.props.onSearch(''))\n  }\n\n  onInputChange = (event) => {\n    this.setState({ inputText: event.target.value })\n  }\n\n  render() {\n    const { placeholder } = this.props\n\n    return (\n      <div className={styles.searchFilter}>\n        <Input\n          placeholder={placeholder}\n          value={this.state.inputText}\n          onChange={this.onInputChange}\n          onPressEnter={this.onFilterSearch}\n        />\n        <Button type=\"primary\" onClick={this.onFilterSearch}>搜索</Button>\n        <Button type=\"primary\" onClick={this.onFilterReset}>取消</Button>\n      </div>\n    )\n  }\n}\n\nexport default SearchFilter\n"
  },
  {
    "name": "Tags",
    "label": "Tags",
    "dir": "src/js/components/Tags",
    "file": "src/js/components/Tags.jsx",
    "lang": "jsx",
    "lines": 114,
    "code": "import React from 'react'\nimport { connect } from 'dva'\nimport { Tag, Input, Icon } from 'antd'\nimport { TweenOneGroup } from 'rc-tween-one'\n\nclass EditableTagGroup extends React.Component {\n    state = {\n        tags: this.props.tags,\n        inputVisible: false,\n        inputValue: '',\n    }\n    input = null\n\n    UNSAFE_componentWillReceiveProps(nextProps) {\n        this.setState({ tags: nextProps.tags })\n    }\n\n    handleClose = removedTag => {\n        const tags = this.state.tags.filter(tag => tag !== removedTag);\n        console.log(tags);\n        this.setState({ tags }, () => {\n            this.props.saveTags(tags)\n        });\n    };\n\n    showInput = () => {\n        this.setState({ inputVisible: true }, () => this.input && this.input.focus());\n    };\n\n    handleInputChange = e => {\n        this.setState({ inputValue: e.target.value });\n    };\n\n    handleInputConfirm = () => {\n        const { inputValue } = this.state;\n        let { tags } = this.state;\n        if (inputValue && !/^\\s*$/.test(inputValue) && tags.indexOf(inputValue) === -1) {\n            tags = [...tags, inputValue];\n            this.props.saveTags(tags)\n        }\n        this.setState({\n            tags,\n            inputVisible: false,\n            inputValue: '',\n        });\n    };\n\n    saveInputRef = input => (this.input = input);\n\n    forMap = (tag, index) => {\n        const tagElem = (\n            <Tag\n                closable\n                onClose={e => {\n                    e.preventDefault();\n                    this.handleClose(tag);\n                }}\n            >\n                {tag}\n            </Tag>"
  },
  {
    "name": "Voice",
    "label": "Voice",
    "dir": "src/js/components/Voice",
    "file": "src/js/components/Voice.jsx",
    "lang": "jsx",
    "lines": 102,
    "code": "import React, { Component } from 'react'\nimport { Icon, Slider } from 'antd'\nimport styles from './Voice.less'\n\n\nclass Voice extends Component {\n  state = {\n    loading: true,\n    duration: 0,\n    current: 0,\n    playing: false,\n  }\n\n  labels = {\n    playing: '播放',\n    pause: '暂停',\n  }\n\n  progressInterval = null\n\n  audio = new Audio(this.props.src)\n\n  componentDidMount() {\n    this.audio.addEventListener('loadedmetadata', () => {\n      this.setState({\n        loading: false,\n        current: this.audio.currentTime,\n        duration: this.audio.duration,\n      })\n    })\n    this.audio.addEventListener('ended', () => {\n      this.setState({ playing: false })\n      clearInterval(this.progressInterval)\n    })\n  }\n\n  startProgress = () => {\n    clearInterval(this.progressInterval)\n    this.setState({ current: this.audio.currentTime })\n    this.progressInterval = setInterval(\n      () => this.setState({ current: this.audio.currentTime }),\n      500,\n    )\n  }\n\n  onPlayClick = () => {\n    this.setState({ playing: true })\n    this.audio.play()\n    this.startProgress()\n  }\n\n  onPauseClick = () => {\n    this.audio.pause()\n    this.setState({ playing: false })\n    clearInterval(this.progressInterval)\n  }\n\n  onProgressChange = (value) => {\n    if (value >= this.state.duration) {\n      return"
  },
  {
    "name": "Article",
    "label": "Article",
    "dir": "src/js/components/Article.jsx",
    "file": "src/js/components/Article.jsx",
    "lang": "jsx",
    "lines": 9,
    "code": "import React from 'react'\nimport styles from './Article.less'\n\nconst Article = ({ content }) => (\n  <div className={styles.article} dangerouslySetInnerHTML={{ __html: content }} />\n)\n\nexport default Article\n"
  },
  {
    "name": "LazyImage",
    "label": "LazyImage",
    "dir": "src/js/components/LazyImage.jsx",
    "file": "src/js/components/LazyImage.jsx",
    "lang": "jsx",
    "lines": 88,
    "code": "import React, { PureComponent } from 'react'\nimport throttle from 'lodash/throttle'\nimport styles from './LazyImage.less'\nimport _blank from '../../assets/img/_blank.png'\n\nclass LazyImage extends PureComponent {\n  state = {\n    isInView: false,\n    isLoading: true,\n  }\n\n  onWindowScroll = throttle(() => {\n    if (this.state.isInView) {\n      return\n    }\n\n    const offsetTop = this.imageEl.getBoundingClientRect().top\n    if (window.innerHeight > offsetTop && offsetTop > 0) {\n      this.setState({ isInView: true })\n      document.removeEventListener('scroll', this.onWindowScroll)\n    }\n  }, 100, { trailing: false })\n\n  onParentScroll = throttle(() => {\n    if (this.state.isInView) {\n      return\n    }\n\n    const parentHeight = this.imageEl.parentElement.clientHeight\n    const offsetHeight = this.imageEl.offsetTop - this.imageEl.parentElement.scrollTop\n    const clientHeight = this.imageEl.clientHeight\n    const isTopInParent = 0 < offsetHeight && offsetHeight < parentHeight\n    const isBottomInParent = 0 < offsetHeight + clientHeight && offsetHeight + clientHeight < parentHeight\n    if (isTopInParent || isBottomInParent) {\n      this.setState({ isInView: true })\n      document.removeEventListener('scroll', this.onParentScroll)\n    }\n  }, 100, { trailing: false })\n\n  componentDidMount() {\n    if (this.props.eager) {\n      return\n    }\n\n    if (this.props.innerScroll) {\n      this.imageEl.parentElement.addEventListener('scroll', this.onParentScroll, { passive: true })\n      this.onParentScroll()\n    } else {\n      document.addEventListener('scroll', this.onWindowScroll, { passive: true })\n      this.onWindowScroll()\n    }\n  }\n\n  onImageLoaded = () => {\n    this.setState({ isLoading: false })\n  }\n\n  renderClassName = () => {\n    return `${this.props.className || ''} ${styles.lazyImage} ${this.state.isLoading ? styles.loading : ''}`\n  }"
  },
  {
    "name": "RegionSelector",
    "label": "RegionSelector",
    "dir": "src/js/components/RegionSelector.jsx",
    "file": "src/js/components/RegionSelector.jsx",
    "lang": "jsx",
    "lines": 32,
    "code": "import React, { PureComponent } from 'react'\nimport { Select } from 'antd'\n\nconst Option = Select.Option\n\nexport default class RegionSelector extends PureComponent {\n  labels = {\n    region: '选择地区(至少选择一个地区)'\n  }\n\n  render() {\n    const { onChange, className, value } = this.props\n    let regions = localStorage.getItem('region')\n    regions = regions ? JSON.parse(regions) : []\n    return (\n      <Select\n        className={className}\n        mode=\"tags\"\n        placeholder={this.labels.region}\n        onChange={onChange}\n        value={value}\n      >\n        {regions.map(r => (\n          <Option key={r.msgKey} value={r.msgKey}>\n            {r.valueZh}\n          </Option>\n        ))}\n      </Select>\n    )\n  }\n}\n"
  },
  {
    "name": "SearchFilter",
    "label": "检索",
    "dir": "src/js/components/SearchFilter.jsx",
    "file": "src/js/components/SearchFilter.jsx",
    "lang": "jsx",
    "lines": 41,
    "code": "import React, { Component } from 'react'\nimport { Input, Button } from 'antd'\nimport styles from './SearchFilter.less'\n\nclass SearchFilter extends Component {\n  state = {\n    inputText: '',\n  }\n\n  onFilterSearch = () => {\n    this.props.onSearch(this.state.inputText)\n  }\n\n  onFilterReset = () => {\n    this.setState({ inputText: '' }, () => this.props.onSearch(''))\n  }\n\n  onInputChange = (event) => {\n    this.setState({ inputText: event.target.value })\n  }\n\n  render() {\n    const { placeholder } = this.props\n\n    return (\n      <div className={styles.searchFilter}>\n        <Input\n          placeholder={placeholder}\n          value={this.state.inputText}\n          onChange={this.onInputChange}\n          onPressEnter={this.onFilterSearch}\n        />\n        <Button type=\"primary\" onClick={this.onFilterSearch}>搜索</Button>\n        <Button type=\"primary\" onClick={this.onFilterReset}>取消</Button>\n      </div>\n    )\n  }\n}\n\nexport default SearchFilter\n"
  },
  {
    "name": "Tags",
    "label": "Tags",
    "dir": "src/js/components/Tags.jsx",
    "file": "src/js/components/Tags.jsx",
    "lang": "jsx",
    "lines": 114,
    "code": "import React from 'react'\nimport { connect } from 'dva'\nimport { Tag, Input, Icon } from 'antd'\nimport { TweenOneGroup } from 'rc-tween-one'\n\nclass EditableTagGroup extends React.Component {\n    state = {\n        tags: this.props.tags,\n        inputVisible: false,\n        inputValue: '',\n    }\n    input = null\n\n    UNSAFE_componentWillReceiveProps(nextProps) {\n        this.setState({ tags: nextProps.tags })\n    }\n\n    handleClose = removedTag => {\n        const tags = this.state.tags.filter(tag => tag !== removedTag);\n        console.log(tags);\n        this.setState({ tags }, () => {\n            this.props.saveTags(tags)\n        });\n    };\n\n    showInput = () => {\n        this.setState({ inputVisible: true }, () => this.input && this.input.focus());\n    };\n\n    handleInputChange = e => {\n        this.setState({ inputValue: e.target.value });\n    };\n\n    handleInputConfirm = () => {\n        const { inputValue } = this.state;\n        let { tags } = this.state;\n        if (inputValue && !/^\\s*$/.test(inputValue) && tags.indexOf(inputValue) === -1) {\n            tags = [...tags, inputValue];\n            this.props.saveTags(tags)\n        }\n        this.setState({\n            tags,\n            inputVisible: false,\n            inputValue: '',\n        });\n    };\n\n    saveInputRef = input => (this.input = input);\n\n    forMap = (tag, index) => {\n        const tagElem = (\n            <Tag\n                closable\n                onClose={e => {\n                    e.preventDefault();\n                    this.handleClose(tag);\n                }}\n            >\n                {tag}\n            </Tag>"
  },
  {
    "name": "Voice",
    "label": "Voice",
    "dir": "src/js/components/Voice.jsx",
    "file": "src/js/components/Voice.jsx",
    "lang": "jsx",
    "lines": 102,
    "code": "import React, { Component } from 'react'\nimport { Icon, Slider } from 'antd'\nimport styles from './Voice.less'\n\n\nclass Voice extends Component {\n  state = {\n    loading: true,\n    duration: 0,\n    current: 0,\n    playing: false,\n  }\n\n  labels = {\n    playing: '播放',\n    pause: '暂停',\n  }\n\n  progressInterval = null\n\n  audio = new Audio(this.props.src)\n\n  componentDidMount() {\n    this.audio.addEventListener('loadedmetadata', () => {\n      this.setState({\n        loading: false,\n        current: this.audio.currentTime,\n        duration: this.audio.duration,\n      })\n    })\n    this.audio.addEventListener('ended', () => {\n      this.setState({ playing: false })\n      clearInterval(this.progressInterval)\n    })\n  }\n\n  startProgress = () => {\n    clearInterval(this.progressInterval)\n    this.setState({ current: this.audio.currentTime })\n    this.progressInterval = setInterval(\n      () => this.setState({ current: this.audio.currentTime }),\n      500,\n    )\n  }\n\n  onPlayClick = () => {\n    this.setState({ playing: true })\n    this.audio.play()\n    this.startProgress()\n  }\n\n  onPauseClick = () => {\n    this.audio.pause()\n    this.setState({ playing: false })\n    clearInterval(this.progressInterval)\n  }\n\n  onProgressChange = (value) => {\n    if (value >= this.state.duration) {\n      return"
  }
]

export default PROJECT_SOURCES

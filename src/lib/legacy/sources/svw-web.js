/**
 * lib/legacy/sources/ · SVW-WEB 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 SVW-WEB，正文已在扫描阶段完成脱敏。
 * 共 96 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "AboutLogin",
    "label": "日志",
    "dir": "app/containers/AboutLogin",
    "file": "app/containers/AboutLogin/ThirdLogin/index.js",
    "lang": "js",
    "lines": 346,
    "code": "/*\n *\n * ThirdLogin\n *\n */\n\nimport React, { PropTypes } from 'react';\nimport { connect } from 'react-redux';\nimport { FormattedMessage } from 'react-intl';\nimport { createStructuredSelector } from 'reselect';\nimport messages from './messages';\nimport {postRequest, getRequest} from '../../../config/service'\n// import './style.scss';\nimport Header from '../../../components/Header1';\nimport {push} from 'react-router-redux';\nimport LoginFooter from '../../../components/LoginFooter';\nimport Copyright from '../../../components/Copyright';\nimport { message } from 'antd';\nimport LoadingIndicator from '../../../components/LoadingIndicator';\nimport {SVW_TITLE} from '../../../config/CONSTANT';\nimport PageTitle from '../../../components/PageTitle';\nexport class ThirdLogin extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    this.state = {\n      code: '',\n      wraphide: false,\n      codeText: '获取验证码',\n      flag: true,\n      btnUsable: false,\n      tel: '',\n    }\n  }\n  componentDidMount() {\n    // console.log('this.props.params.code', this.props.location.query.code)\n    if (this.props.location.query.type) {\n      this.getbindingStatus(this.props.location.query.type)\n    } else {\n      this.setState({isShowForm: '回调url中无法获取code参数'});\n    }\n  }\n\n  getbindingStatus = function (type) {\n    if (type == 'wx'){\n      getRequest(`/Thirdlogin/wechat/callback?device=p&code=${this.props.location.query.code}`).then((Data) => {\n        // console.log(Data);\n        this.wxloginCallback(Data)\n      })\n    }else if(type == 'weibo'){\n      getRequest(`/Thirdlogin/weibo/callback?device=p&code=${this.props.location.query.code}`).then((Data)=> {\n        if (Data.retCode != 200) {\n          message.info(Data.retMessage,1)\n        }\n        if (Data.retData != null) {\n          this.setState({isShowForm: Data.retData.code});\n          this.setState({accessToken: Data.retData.accessToken});\n          this.setState({openId: Data.retData.openId});\n          this.setState({params: {openId:Data.retData.openId, accessToken:Data.retData.accessToken}})\n          if (Data.retData.code == 0) {\n            sessionStorage.setItem('userId', sessionStorage.token);"
  },
  {
    "name": "AboutPage",
    "label": "AboutPage",
    "dir": "app/containers/AboutPage",
    "file": "app/containers/AboutPage/AboutPagephideon/index.js",
    "lang": "js",
    "lines": 206,
    "code": "/**\n *\n * AboutPagephideon\n *\n */\n\nimport React from \"react\";\n\nclass AboutPagephideon extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n    constructor() {\n        super();\n        this.state = {\n            flag: false\n        }\n    }\n\n    componentDidMount() {\n        let search = document.createElement('span');\n        search.innerHTML = '查看详情 >'\n        let service = document.getElementsByClassName('service')[0];\n        service.getElementsByClassName(\"phideon-title\")[0].appendChild(search)\n        search.addEventListener('click', () => {\n            this.serviceListShow()\n        })\n    }\n\n    serviceListShow() {\n        this.setState({flag: true}, (e) => {\n            let scrollWidth = (window.innerWidth - document.body.clientWidth) / 2;\n            document.getElementsByClassName(\"ant-affix\")[0].style.marginLeft = scrollWidth + 'px';\n            document.body.style.overflow = 'hidden';\n        })\n    }\n\n    serviceListHidden() {\n        this.setState({flag: false}, () => {\n            document.body.style.overflow = 'auto';\n            document.getElementsByClassName(\"ant-affix\")[0].style.marginLeft = '';\n        })\n    }\n\n    serviceList() {\n        return (\n            <article>\n                <section>\n                    <h3>售后服务</h3>\n\n                    <h4>延保服务</h4>\n                    <p>辉昂全系车型独享4年/12万公里质量担保服务*</p>\n                    <p>*在享受3年/10万公里质量担保服务的同时再享受1年延长质量担保服务或累计12万公里的质量担保服务。</p>\n                    <p>*上述时间和里程数均以先到者为准。</p>\n\n                    <h4>专属服务</h4>\n                    <p>提前与辉昂专属服务顾问预约进店，可尊享专属服务顾问接待、专属接车位、客户休息区预留位、专属维修工位和专属交车位。更可视需要预约15公里内免费取送车服务。</p>\n\n                    <h4>金融服务</h4>\n                    <p>我们为您提供快速、高效、有吸引力的金融服务。在您购买新车的同时，为您提供多种增值类、售后类、 产品叠加的个性化定制金融方案，更有36期零利率金融服务，首付低至30%，让您畅享车生活。\n                    </p>\n\n                    <h4>保险服务</h4>"
  },
  {
    "name": "App",
    "label": "App",
    "dir": "app/containers/App",
    "file": "app/containers/App/index.js",
    "lang": "js",
    "lines": 50,
    "code": "/**\n *\n * App\n *\n * This component is the skeleton around the actual pages, and should only\n * contain code that should be seen on all pages. (e.g. navigation bar)\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { Helmet } from 'react-helmet';\nimport styled from 'styled-components';\n\nimport Header from 'components/Header';\nimport Footer from 'components/Footer';\nimport withProgressBar from 'components/ProgressBar';\nimport './index.scss'\nimport images from  'config/images/images'\nimport getAMapKey from 'config/Utility'\n\nconst AppWrapper = styled.div`\n  margin: 0 auto;\n  display: flex;\n  min-height: 100%;\n  padding: 0 16px;\n  flex-direction: column;\n`;\n\nexport function App(props) {\n  return (\n    <AppWrapper>\n      {/*<Helmet*/}\n        {/*titleTemplate=\"%s - React.js Boilerplate\"*/}\n        {/*defaultTitle=\"React.js Boilerplate\"*/}\n      {/*>*/}\n        {/*<meta name=\"description\" content=\"A React.js Boilerplate application\" />*/}\n      {/*</Helmet>*/}\n      {/*<Header />*/}\n      {React.Children.toArray(props.children)}\n      {/*<Footer />*/}\n    </AppWrapper>\n  );\n}\n\nApp.propTypes = {\n  children: PropTypes.node,\n};\n\nexport default withProgressBar(App);\n"
  },
  {
    "name": "AppRoot",
    "label": "AppRoot",
    "dir": "app/containers/AppRoot",
    "file": "app/containers/AppRoot/index.js",
    "lang": "js",
    "lines": 32,
    "code": "/*\n *\n * AppRoot\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { Provider } from 'react-redux';\nimport LanguageProvider from 'containers/LanguageProvider';\n\nclass AppRoot extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  static propTypes = {\n    store: PropTypes.object.isRequired,\n    messages: PropTypes.object.isRequired,\n    children: PropTypes.node.isRequired,\n  }\n\n  render() {\n    const { store, messages, children } = this.props;\n    return (\n      <Provider store={store} locale=\"en\">\n        <LanguageProvider messages={messages}>\n          {React.Children.only(children)}\n        </LanguageProvider>\n      </Provider>\n    );\n  }\n}\n\nexport default AppRoot;\n"
  },
  {
    "name": "CarList",
    "label": "列表页",
    "dir": "app/containers/CarList",
    "file": "app/containers/CarList/index.js",
    "lang": "js",
    "lines": 248,
    "code": "/*\n *\n * CarList\n *\n */\n\nimport React from \"react\";\nimport {connect} from \"react-redux\";\nimport {createStructuredSelector} from \"reselect\";\nimport images from \"../../config/images/images\";\n// import \"./carlist.scss\";\nimport {Anchor, BackTop,Button } from \"antd\";\nimport HeaderLogin from '../../components/HeaderLogin';\nimport HomePageNav from '../../components/HomePageNav';\nimport LoginFooter from '../../components/LoginFooter';\nimport Copyright from '../../components/Copyright';\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nconst {Link} = Anchor;\n\nexport class CarList extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    this.state = {\n      BrandType: [{\n        menuId: 'two',\n        carList: [{\n          id: 'polo',\n          title: 'Polo',\n          price: '75,900元起',\n          imageUrl: images.carList.newPolo\n        }, {\n          id: 'pologti',\n          title: 'Polo GTI',\n          price: '146,900元起',\n          imageUrl: images.carList.poloGti\n        }, {\n          id: 'crosspolo',\n          title: 'Cross Polo',\n          price: '84,900元起',\n          imageUrl: images.carList.crossPolo\n        }, {\n          id: 'granlavida',\n          title: '朗行',\n          price: '112,900元起',\n          imageUrl: images.carList.granLavida\n        }, {\n          id: 'crosslavida',\n          title: '朗行Cross版',\n          price: '148,900元起',\n          imageUrl: images.carList.crossLavida\n        },\n          //     {\n          //     id: 'CrossSantana',\n          //     title: 'Cross Santana',\n          //     price: '102,900元起',\n          //     imageUrl: images.carList.CrossSantana\n          // }, {\n          //     id: 'GranSantana',\n          //     title: '桑塔纳·浩纳',"
  },
  {
    "name": "CollectCoupon",
    "label": "CollectCoupon",
    "dir": "app/containers/CollectCoupon",
    "file": "app/containers/CollectCoupon/index.js",
    "lang": "js",
    "lines": 110,
    "code": "/*\n *\n * CollectCoupon\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { connect } from 'react-redux';\nimport { FormattedMessage } from 'react-intl';\nimport { createStructuredSelector } from 'reselect';\nimport HeaderLogin from '../../components/HeaderLogin'\nimport makeSelectCollectCoupon from './selectors';\nimport messages from './messages';\nimport {makeSelectCoup} from './selectors';\nimport Images from '../../config/images/images';\nimport HomePageNav from '../../components/HomePageNav';\nimport CollectCouponBody from './CollectCouponBody';\nimport LoginFooter from '../../components/LoginFooter';\nimport Copyright from '../../components/Copyright';\nimport { coilAction } from './actions';\nimport {postRequest} from '../../config/service';\nimport {checkIsPropertyExistInResData} from '../../config/Utility';\nimport { message } from 'antd';\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nexport class CollectCoupon extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props){\n    super(props);\n    // this.pageSize = 10;\n    // this.curPageNO = 1;\n    this.state={\n      index:''\n    }\n  }\n\n  componentWillMount() {\n    this.props.coilAction({});\n  }\n  upToTop = ()=> {\n    document.body.scrollTop = document.documentElement.scrollTop = 0;\n  }\n  ClickInfo = (couponId) => {\n    const requestURL = '/api/svwservices/myCoupon/receive'\n    const params = {\n      couponId: couponId\n    }\n    postRequest(requestURL,params).then((res) => {\n      if(checkIsPropertyExistInResData(res, ['retData'])){\n        parseInt(res.retCode) !== 200 ? message.info(res.retMessage,2) : message.success('领取成功,可去“我的优惠劵”查看',2);\n        this.props.coilAction({})\n      }\n    })\n  };\n  render() {\n    const {couponCenters} = this.props;\n    console.log(this.props.couponCenters,\"===========\")\n    const title_suffix = \"优惠活动\" + SVW_TITLE\n    return (\n      <div className=\"collect-coupon\">"
  },
  {
    "name": "Dealer",
    "label": "Dealer",
    "dir": "app/containers/Dealer",
    "file": "app/containers/Dealer/index.js",
    "lang": "js",
    "lines": 213,
    "code": "/*\n *\n * Dealer\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { connect } from 'react-redux';\nimport { FormattedMessage } from 'react-intl';\nimport { createStructuredSelector } from 'reselect';\nimport HeaderLogin from '../../components/HeaderLogin';\nimport DealerNav from '../../components/Dealer/DealerNav';\nimport LoginFooter from '../../components/LoginFooter';\nimport Copyright from '../../components/Copyright';\nimport DealerList from '../../components/Dealer/DealerList';\nimport DealerMap from '../../components/Dealer/DealerMap';\nimport {getShopDealerListAction,getAreaAction,getCityAction} from './actions';\nimport {getRequest} from '../../config/service';\nimport {makeSelectListInfo,makeSelectAreaList,makeSelectCityList} from './selectors';\nimport messages from './messages';\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nexport class Dealer extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props){\n    super(props);\n    this.state = {\n      showList: false,\n      cityList: false,\n      selectedCity: process.env.BROWSER?sessionStorage.getItem('cityName'):'',\n      selectedCityId: process.env.BROWSER?sessionStorage.getItem('cityId'):'',\n      selectedAreaId: null,\n      key: null,\n      allshop:false,\n    }\n  }\n  componentDidMount() {\n    let cityId = process.env.BROWSER?sessionStorage.getItem('cityId'):'';\n    this.props.getArea(cityId);\n    this.props.getCity();\n  }\n\n  componentWillReceiveProps(nextProps) {\n    this.setState({\n      listInfo: nextProps,\n    })\n  }\n  // 切换列表\n  changeList = ()=>{\n    this.setState({\n      showList: !this.state.showList,\n    })\n  }\n  // render map or list\n  renderMapOrList = ()=> {\n    if (this.state.showList) {\n      return (<DealerList cityId={this.state.selectedCityId} areaId={this.state.selectedAreaId} keyword={this.state.key}></DealerList>)\n    }else {\n      return (<DealerMap cityId={this.state.selectedCityId} areaId={this.state.selectedAreaId} keyword={this.state.key}></DealerMap>)\n    }"
  },
  {
    "name": "DealerIntroduction",
    "label": "DealerIntroduction",
    "dir": "app/containers/DealerIntroduction",
    "file": "app/containers/DealerIntroduction/index.js",
    "lang": "js",
    "lines": 121,
    "code": "/*\n *\n * DealerIntroduction\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { connect } from 'react-redux';\nimport { FormattedMessage } from 'react-intl';\nimport { createStructuredSelector } from 'reselect';\nimport HeaderLogin from '../../components/HeaderLogin';\nimport DealerNav from '../../components/Dealer/DealerNav';\nimport LoginFooter from '../../components/LoginFooter';\nimport Copyright from '../../components/Copyright';\nimport DealerTextDetail from '../../components/Dealer/DealerTextDetail';\nimport {getDetailAction,addCollectAction,cancelCollectAction} from './actions';\nimport {makeSelectDetailInfo, makeSelectCollect} from './selectors';\n\nimport makeSelectDealerIntroduction from './selectors';\nimport messages from './messages';\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nexport class DealerIntroduction extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props){\n    super(props);\n    this.state = {\n      collected: '',\n    }\n  }\n\n  componentDidMount() {\n    console.log(this.state.collected,'collected', this);\n    let lng = process.env.BROWSER?localStorage.getItem('lng'):'';\n    let lat = process.env.BROWSER?localStorage.getItem('lat'):'';\n    let shopId = this.props.location.query.shopId;\n    let params = {\n      longitude: lng,\n      latitude: lat,\n      shopId:shopId,\n    }\n    this.props.getDetail(params);\n  }\n  collectOrNot = ()=> {\n    let shopId = this.props.DetailInfo.shopId;\n    let userId = process.env.BROWSER?sessionStorage.getItem('userId'):'';\n\n    if(this.props.collect){\n      let params = {\n        ids: shopId,\n        userId: userId,\n      }\n      this.props.cancelCollect(params);\n    } else{\n      let params= {\n        shopId: shopId,\n        userId: userId,\n      }\n      this.props.addCollect(params);\n    }"
  },
  {
    "name": "FeaturePage",
    "label": "FeaturePage",
    "dir": "app/containers/FeaturePage",
    "file": "app/containers/FeaturePage/index.js",
    "lang": "js",
    "lines": 84,
    "code": "/*\n * FeaturePage\n *\n * List all the features\n */\nimport React from 'react';\nimport { Helmet } from 'react-helmet';\nimport { FormattedMessage } from 'react-intl';\n\nimport H1 from 'components/H1';\nimport messages from './messages';\nimport List from './List';\nimport ListItem from './ListItem';\nimport ListItemTitle from './ListItemTitle';\n\nexport default class FeaturePage extends React.Component { // eslint-disable-line react/prefer-stateless-function\n\n  // Since state and props are static,\n  // there's no need to re-render this component\n  shouldComponentUpdate() {\n    return false;\n  }\n\n  render() {\n    return (\n      <div>\n        <Helmet>\n          <title>Feature Page</title>\n          <meta name=\"description\" content=\"Feature page of React.js Boilerplate application\" />\n        </Helmet>\n        <H1>\n          <FormattedMessage {...messages.header} />\n        </H1>\n        <List>\n          <ListItem>\n            <ListItemTitle>\n              <FormattedMessage {...messages.scaffoldingHeader} />\n            </ListItemTitle>\n            <p>\n              <FormattedMessage {...messages.scaffoldingMessage} />\n            </p>\n          </ListItem>\n\n          <ListItem>\n            <ListItemTitle>\n              <FormattedMessage {...messages.feedbackHeader} />\n            </ListItemTitle>\n            <p>\n              <FormattedMessage {...messages.feedbackMessage} />\n            </p>\n          </ListItem>\n\n          <ListItem>\n            <ListItemTitle>\n              <FormattedMessage {...messages.routingHeader} />\n            </ListItemTitle>\n            <p>\n              <FormattedMessage {...messages.routingMessage} />\n            </p>\n          </ListItem>"
  },
  {
    "name": "Finance",
    "label": "Finance",
    "dir": "app/containers/Finance",
    "file": "app/containers/Finance/index.js",
    "lang": "js",
    "lines": 374,
    "code": "/*\n *\n * Finance\n *\n */\n\nimport React, {PropTypes} from 'react';\nimport {connect} from 'react-redux';\nimport {FormattedMessage} from 'react-intl';\nimport {createStructuredSelector} from 'reselect';\nimport makeSelectFinance from './selectors';\nimport HomePageNav from '../../components/HomePageNav'\nimport HeaderLogin from '../../components/HeaderLogin'\n// import LoginFooter from '../../components/LoginFooter';\n// import Copyright from '../../components/Copyright';\nimport Images from '../../config/images/images'\nimport messages from './messages';\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\n// import './finance.scss'\nimport {Cascader,message} from 'antd';\n// const InputGroup = Input.Group;\n// const Option = Select.Option;\n\nconst options = [\n  {\n    value: 'all',\n    label: '全系',\n  },\n  {\n    value: 'two',\n    label: '两厢',\n    children: [\n      {value: 'All', label: '全系',},\n      {value: 'Cross Polo', label: 'Cross Polo',},\n      {value: 'New Polo', label: 'New Polo',},\n      {value: 'Polo GTI', label: 'Polo GTI',},\n      {value: 'Cross Santana', label: 'Cross Santana',},\n    ],\n  },\n  {\n    value: 'three',\n    label: '三厢',\n    children: [\n      {value: 'All', label: '全系',},\n      {value: 'Cross Lavida 全新朗境', label: 'Cross Lavida 全新朗境',},\n      {value: 'Gran Lavida 全新朗行', label: 'Gran Lavida 全新朗行',},\n      {value: 'lamando 凌渡', label: 'lamando 凌渡',},\n      {value: 'lamando GTS 凌渡GTS', label: 'lamando GTS 凌渡GTS',},\n      {value: 'lavida 朗逸', label: 'lavida 朗逸',},\n      {value: 'New Lavida 全新朗逸', label: 'New Lavida 全新朗逸',},\n      {value: 'New Passat 全新帕萨特', label: 'New Passat 全新帕萨特',},\n      {value: 'New Santana 新桑塔纳', label: 'New Santana 新桑塔纳',},\n      {value: 'PHIDEON 辉昂', label: 'PHIDEON 辉昂',},\n      // {value: 'Teramont 途昂', label: 'Teramont 途昂',},\n      // {value: 'Tiguan 途观', label: 'Tiguan 途观',},\n      // {value: 'Tiguan Silk Road 途观丝绸之路版', label: 'Tiguan Silk Road 途观丝绸之路版',},\n      // {value: 'Touran 途安', label: 'Touran 途安',},\n    ],\n  },"
  },
  {
    "name": "HomePage",
    "label": "HomePage",
    "dir": "app/containers/HomePage",
    "file": "app/containers/HomePage/HomePageSwiper/index.js",
    "lang": "js",
    "lines": 239,
    "code": "/**\n *\n * HomePageSwiper\n *\n */\n\nimport React from 'react';\nimport Images from 'config/images/images';\nimport {Carousel} from 'antd'\nimport {getRequest} from  'config/service'\nimport EvaluateStar from 'components/EvaluateStar'\nimport changeNumber from 'components/ChangeStringNumber'\nimport ssr from 'config/ssr'\nimport {checkIsPropertyExistInResData} from 'config/Utility';\nconst sessionStorage = ssr.sessionStorage;\nconst localStorage = ssr.localStorage;\nconst constrant = require('config/CONSTANT');\nconst homePath = constrant.base_image_url;\n\nimport {FormattedMessage} from 'react-intl';\nimport messages from './messages';\n\nclass HomePageSwiper extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    this.swiper = null;\n    this.state = {\n      activeIndex: 0,\n      imgUrl: '',\n      navChose:'left'\n    }\n    this.data = {\n      cityId: 0,\n    }\n  }\n\n  componentWillUpdate(nextProps, nextState) {\n    !(nextProps.cityId === this.data.cityId) && this.getLocaltion();\n  }\n\n  async getLocaltion() {\n    let {location} = this.props;\n    let lat = location.lat,\n      lng = location.lng,\n      cityId = this.props.cityId;\n    await getRequest(`shopDealer/list?longitude=${lng}&latitude=${lat}&cityid=${cityId}&curPageNO=1&pageSize=1&orderBy=range`).then((data) => {\n      this.createMap(data.retData.list[0].longitude, data.retData.list[0].latitude)\n      this.setState({distrocite: data.retData.list[0]});\n      this.data.cityId = cityId;\n    })\n  }\n\n  createMap(lng, lat) {\n    var map = new AMap.Map('container', {\n      resizeEnable: true,\n      zoom: 15,\n      center: [lng, lat]\n    });\n    new AMap.Marker({\n      map: map,"
  },
  {
    "name": "LanguageProvider",
    "label": "LanguageProvider",
    "dir": "app/containers/LanguageProvider",
    "file": "app/containers/LanguageProvider/tests/index.test.js",
    "lang": "js",
    "lines": 50,
    "code": "import React from 'react';\r\nimport { shallow, mount } from 'enzyme';\r\nimport { FormattedMessage, defineMessages } from 'react-intl';\r\nimport { Provider } from 'react-redux';\r\nimport { browserHistory } from 'react-router';\r\n\r\nimport ConnectedLanguageProvider, { LanguageProvider } from '../index';\r\nimport configureStore from '../../../store';\r\n\r\nimport { translationMessages } from '../../../i18n';\r\n\r\nconst messages = defineMessages({\r\n  someMessage: {\r\n    id: 'some.id',\r\n    defaultMessage: 'This is some default message',\r\n    en: 'This is some en message',\r\n  },\r\n});\r\n\r\ndescribe('<LanguageProvider />', () => {\r\n  it('should render its children', () => {\r\n    const children = (<h1>Test</h1>);\r\n    const renderedComponent = shallow(\r\n      <LanguageProvider messages={messages} locale=\"en\">\r\n        {children}\r\n      </LanguageProvider>\r\n    );\r\n    expect(renderedComponent.contains(children)).toBe(true);\r\n  });\r\n});\r\n\r\ndescribe('<ConnectedLanguageProvider />', () => {\r\n  let store;\r\n\r\n  beforeAll(() => {\r\n    store = configureStore({}, browserHistory);\r\n  });\r\n\r\n  it('should render the default language messages', () => {\r\n    const renderedComponent = mount(\r\n      <Provider store={store}>\r\n        <ConnectedLanguageProvider messages={translationMessages}>\r\n          <FormattedMessage {...messages.someMessage} />\r\n        </ConnectedLanguageProvider>\r\n      </Provider>\r\n    );\r\n    expect(renderedComponent.contains(<FormattedMessage {...messages.someMessage} />)).toBe(true);\r\n  });\r\n});\r\n"
  },
  {
    "name": "LocaleToggle",
    "label": "LocaleToggle",
    "dir": "app/containers/LocaleToggle",
    "file": "app/containers/LocaleToggle/tests/index.test.js",
    "lang": "js",
    "lines": 61,
    "code": "import React from 'react';\nimport { Provider } from 'react-redux';\nimport { browserHistory } from 'react-router';\nimport { shallow, mount } from 'enzyme';\n\nimport LocaleToggle, { mapDispatchToProps } from '../index';\nimport { changeLocale } from '../../LanguageProvider/actions';\nimport LanguageProvider from '../../LanguageProvider';\n\nimport configureStore from '../../../store';\nimport { translationMessages } from '../../../i18n';\n\ndescribe('<LocaleToggle />', () => {\n  let store;\n\n  beforeAll(() => {\n    store = configureStore({}, browserHistory);\n  });\n\n  it('should render the default language messages', () => {\n    const renderedComponent = shallow(\n      <Provider store={store}>\n        <LanguageProvider messages={translationMessages}>\n          <LocaleToggle />\n        </LanguageProvider>\n      </Provider>\n    );\n    expect(renderedComponent.contains(<LocaleToggle />)).toBe(true);\n  });\n\n  it('should present the default `en` english language option', () => {\n    const renderedComponent = mount(\n      <Provider store={store}>\n        <LanguageProvider messages={translationMessages}>\n          <LocaleToggle />\n        </LanguageProvider>\n      </Provider>\n    );\n    expect(renderedComponent.contains(<option value=\"en\">en</option>)).toBe(true);\n  });\n\n  describe('mapDispatchToProps', () => {\n    describe('onLocaleToggle', () => {\n      it('should be injected', () => {\n        const dispatch = jest.fn();\n        const result = mapDispatchToProps(dispatch);\n        expect(result.onLocaleToggle).toBeDefined();\n      });\n\n      it('should dispatch changeLocale when called', () => {\n        const dispatch = jest.fn();\n        const result = mapDispatchToProps(dispatch);\n        const locale = 'de';\n        const evt = { target: { value: locale } };\n        result.onLocaleToggle(evt);\n        expect(dispatch).toHaveBeenCalledWith(changeLocale(locale));\n      });\n    });\n  });\n});"
  },
  {
    "name": "My",
    "label": "My",
    "dir": "app/containers/My",
    "file": "app/containers/My/index.js",
    "lang": "js",
    "lines": 522,
    "code": "/*\n *\n * My\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport {connect} from 'react-redux';\nimport {createStructuredSelector} from 'reselect';\nimport { push } from 'react-router-redux';\nimport LeftMenu from '../../components/UserCenter/LeftMenu';\nimport HeaderMenu from '../../components/UserCenter/HeaderMenu';\nimport UserCenterNav from '../../components/UserCenter/UserCenterNav';\nimport HeaderLogin from '../../components/HeaderLogin';\nimport LoginFooter from '../../components/LoginFooter';\nimport Copyright from '../../components/Copyright';\nimport Images from \"../../config/images/images\";\nimport {loadHomeInfoAction} from './actions';\nimport {makeSelectMyInfo} from './selectors';\nimport constant from \"../../config/CONSTANT\";\nimport {Input, Dropdown, Button, Icon, Menu, Modal, message} from 'antd';\nvar QRCode = require('qrcode.react');\nimport {Encryption} from '../../config/Utility';\nimport Payment from 'components/Payment'\nconst confirm = Modal.confirm;\nimport {postRequest} from '../../config/service';\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nexport class My extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props)\n    this.state = {\n      paymentShow: false,\n      orderParams: {type: 'myCenter'},\n    }\n  }\n\n  componentWillMount() {\n    // if(process.env.BROWSER&&sessionStorage.token!=null&&sessionStorage.token!=''&&sessionStorage.userId!=null&&sessionStorage.userId!=''&&(sessionStorage.token===sessionStorage.userId)){\n    // this.props.getHomeInfo();\n    // }\n  }\n  componentDidMount() {\n    this.props.getHomeInfo();\n  }\n\n\n  payNow(order) {\n    let {HomeInfo} = this.props,\n      {orderParams} = this.state;\n    HomeInfo && this.setState({\n      orderParams: Object.assign(orderParams, {\n        orderId: order.id,\n        payMoney: order.total,\n        orderNum: order.subNum\n      }), paymentShow: true\n    })\n  }\n"
  },
  {
    "name": "MyAddress",
    "label": "MyAddress",
    "dir": "app/containers/MyAddress",
    "file": "app/containers/MyAddress/SaveAddress/index.js",
    "lang": "js",
    "lines": 265,
    "code": "/**\n*\n* SaveAddress\n*\n*/\n\nimport React from 'react';\n// import styled from 'styled-components';\n\nimport { FormattedMessage } from 'react-intl';\nimport messages from './messages';\nimport Images from \"../../../config/images/images\";\nimport {Cascader,message} from 'antd';\nimport {getRequest, postRequest} from \"../../../config/service\";\nimport {checkIsPropertyExistInResData} from \"../../../config/Utility\";\nimport ssr from '../../../config/ssr';\nconst sessionStorage = ssr.sessionStorage;\nclass SaveAddress extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    this.state = {\n      options: [],\n      province: [],\n      areas: [],\n      flag:false,\n      flag1:false,\n      commonAddr:\"\"\n    }\n  }\n  componentDidMount() {\n    let provincesArr = [],\n      provincesObj = {}\n    getRequest('location/provinces').then((data) => {\n      if (checkIsPropertyExistInResData(data, ['retCode']) && data.retCode == '200'\n        && checkIsPropertyExistInResData(data, ['retData'])) {\n        for (let a = 0; a < data.retData.length; a++) {\n          provincesObj = {value: data.retData[a].key, label: data.retData[a].value, isLeaf: false,};\n          provincesArr.push(provincesObj);\n        }\n        this.setState({options:provincesArr})\n      }\n    })\n  }\n  //调取城市接口\n  getCity(value) {\n    getRequest('/location/citys/' + value).then((data) => {\n      if (checkIsPropertyExistInResData(data, ['retCode']) && data.retCode == '200'\n        && checkIsPropertyExistInResData(data, ['retData'])) {\n        let citysArr = [],\n          citysObj = {};\n        data.retData.forEach((item, index) => {\n          citysObj = {value: item.key, label: item.value, isLeaf: false,};\n          citysArr.push(citysObj);\n        })\n        this.setState({citys: citysArr});\n      }\n    })\n  }\n  //调取区域接口\n  getArea(value) {"
  },
  {
    "name": "MyCarConfigList",
    "label": "配置中心",
    "dir": "app/containers/MyCarConfigList",
    "file": "app/containers/MyCarConfigList/index.js",
    "lang": "js",
    "lines": 272,
    "code": "/*\n *\n * MyCarConfigList\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { connect } from 'react-redux';\nimport { createStructuredSelector } from 'reselect';\nimport LeftMenu from '../../components/UserCenter/LeftMenu';\nimport HeaderMenu from '../../components/UserCenter/HeaderMenu';\nimport UserCenterNav from '../../components/UserCenter/UserCenterNav';\nimport HeaderLogin from '../../components/HeaderLogin';\nimport LoginFooter from '../../components/LoginFooter';\nimport Copyright from '../../components/Copyright';\nimport { Checkbox, Row, Col, Pagination, message, Modal } from 'antd';\nimport Images from \"../../config/images/images\";\nimport constant from \"../../config/CONSTANT\";\nimport { getCarListAction} from './actions';\nimport {deleteRequestForConfigList} from '../../config/service';\n\nimport { makeSelectMyCarConfigListData } from './selectors';\nconst confirm = Modal.confirm;\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nimport Indicator from '../../components/LoadingIndicator';\nexport class MyCarConfigList extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n\n  constructor(props){\n    super(props);\n    this.state = {\n      pageSize: 4,\n      showType: 1,\n    }\n    this.curPageNo = 1;\n    this.ccName = 'all';\n  }\n  componentWillMount(){\n    // this.getData();\n  }\n  componentDidMount(){\n    this.getData();\n  }\n  getData = () => {\n    let params = {};\n    if(this.ccName === 'all'){\n      params = {curPageNO: this.curPageNo, pageSize: this.state.pageSize};\n    }else{\n      params = {curPageNO: this.curPageNo, pageSize: this.state.pageSize, ccName: this.ccName};\n    }\n    this.props.getCarList(params)\n  };\n  onChange = function(checkedValues) {\n    let _this = this;\n    if(checkedValues.length === 1){\n      _this.ccName = checkedValues[0];\n    }else {\n      _this.ccName = 'all';\n    }"
  },
  {
    "name": "MyFavoritesList",
    "label": "列表页",
    "dir": "app/containers/MyFavoritesList",
    "file": "app/containers/MyFavoritesList/index.js",
    "lang": "js",
    "lines": 266,
    "code": "/*\n *\n * MyFavoritesList\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport {connect} from 'react-redux';\nimport {createStructuredSelector} from 'reselect';\nimport LeftMenu from '../../components/UserCenter/LeftMenu';\nimport HeaderMenu from '../../components/UserCenter/HeaderMenu';\nimport UserCenterNav from '../../components/UserCenter/UserCenterNav';\nimport HeaderLogin from '../../components/HeaderLogin';\nimport LoginFooter from '../../components/LoginFooter';\nimport Copyright from '../../components/Copyright';\nimport Indicator from '../../components/LoadingIndicator';\nimport Images from \"../../config/images/images\";\nimport {Pagination, Modal } from 'antd';\nimport {getFavProdAction, getFavShopAction} from './actions';\nimport {makeSelectMyFavProd, makeSelectMyFavShop} from './selectors';\nimport constant from \"../../config/CONSTANT\";\nimport {postRequest} from '../../config/service';\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nconst confirm = Modal.confirm;\nexport class MyFavoritesList extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    this.state = {\n      pageSize: 20,\n      topCategoryIdState:-1,\n    }\n    this.favoriteType = 0;\n    this.prodPageN = 1;\n    this.shopPageN = 1;\n    this.topCategoryId = -1;\n  }\n\n  componentWillMount() {\n    // this.getData();\n  }\n  componentDidMount(){\n    this.getData();\n  }\n\n  getData = () => {\n    if (this.favoriteType == 1) {\n      let rangeUser = {lng: process.env.BROWSER?localStorage.getItem('lng'):0, lat: process.env.BROWSER?localStorage.getItem('lat'):0, curPageNO: this.shopPageN, pageSize: this.state.pageSize}\n      this.props.getShopData(rangeUser)\n    } else {\n      if (this.topCategoryId === -1){\n        this.props.getProData({curPageNO: this.prodPageN, pageSize: this.state.pageSize})\n      }else{\n        this.props.getProData({curPageNO: this.prodPageN, pageSize: this.state.pageSize, topCategoryId: this.topCategoryId})\n      }\n    }\n  };\n\n  changeFavoriteType = function (type) {"
  },
  {
    "name": "MyMessage",
    "label": "消息通知",
    "dir": "app/containers/MyMessage",
    "file": "app/containers/MyMessage/MessageContent/index.js",
    "lang": "js",
    "lines": 253,
    "code": "/**\n *\n * MessageContent\n *\n */\n\nimport React from 'react';\nimport Indicator from '../../../components/LoadingIndicator';\nimport images from '../../../config/images/images';\nimport {Menu, Dropdown} from 'antd';\nimport {checkIsPropertyExistInResData} from '../../../config/Utility';\nimport {base_image_url} from '../../../config/CONSTANT'\nclass MessageContent extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    this.state = {\n      flag1: true,\n      edit: \"编辑\",\n      arr: [],\n      list: [],\n      setIndex: null,\n      checked: false,\n      checkedaArr: [],\n      status:\"\"\n    }\n    this.delete = this.delete.bind(this);\n  }\n  componentWillReceiveProps(){\n    this.setState({checkedaArr: []})\n  }\n  clickedit() {\n    if (this.state.flag1) {\n      this.setState({edit: '完成'})\n    } else {\n      this.setState({edit: '编辑'})\n    }\n    this.state.flag1 = !this.state.flag1\n  }\n\n  formatDate(now) {\n    if (new Date(now).toDateString() === new Date().toDateString()) {\n      now = new Date(now);\n      var hour = now.getHours();\n      var minute = now.getMinutes();\n      minute = minute >= 10 ? minute : '0' + minute;\n      var time=\"今天\" +  + hour + \":\" + minute\n      return  time.substring(0,2)+\" \" + time.substring(2);\n    } else if (new Date(now) < new Date()) {\n      now = new Date(now)\n      var hour = now.getHours();\n      var minute = now.getMinutes();\n      var year = now.getFullYear();\n      var month = now.getMonth() + 1;\n      month = month >= 10 ? month : '0' + month;\n      minute = minute >= 10 ? minute : '0' + minute;\n      var date = now.getDate();\n      date = date >= 10 ? date : '0' + date;\n      var time=year + \"年\" + month + \"月\" + date + \"日\" +  + hour + \":\" + minute;\n      return  time.substring(0,11)+\" \" + time.substring(11);\n    }"
  },
  {
    "name": "MyMessageDetail",
    "label": "详情页",
    "dir": "app/containers/MyMessageDetail",
    "file": "app/containers/MyMessageDetail/index.js",
    "lang": "js",
    "lines": 168,
    "code": "/*\n *\n * MyMessageDetail\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { connect } from 'react-redux';\nimport { FormattedMessage } from 'react-intl';\nimport { createStructuredSelector } from 'reselect';\nimport HeaderMenu from '../../components/UserCenter/HeaderMenu';\nimport HeaderLogin from '../../components/HeaderLogin';\nimport makeSelectMyMessageDetail from './selectors';\nimport { makeSelectLogInbox } from './selectors';\nimport { messAction } from './actions';\nimport messages from './messages';\nimport MessageTop from '../MyMessage/MessageTop';\nimport Images from '../../config/images/images';\nimport MessageLeft from '../MyMessage/MessageLeft';\nimport {base_image_url} from '../../config/CONSTANT';\nimport { getRequest} from '../../config/service';\nimport { checkIsPropertyExistInResData } from 'config/Utility';\nimport { message } from 'antd';\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nexport class MyMessageDetail extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    this.state = {\n      flag: false,\n    }\n  }\n  componentWillMount() {\n    // if(checkIsPropertyExistInResData(this.props,['messAction'])) {\n    //   const path = this.props.location.pathname.split(\"/\")\n    //   const pid = path[path.length - 1];\n    //   console.log(pid)\n    //   this.props.messAction(pid)\n    // }\n  }\n  componentDidMount(){\n    if(checkIsPropertyExistInResData(this.props,['messAction'])) {\n      const path = this.props.location.pathname.split(\"/\")\n      const pid = path[path.length - 1];\n      console.log(pid)\n      this.props.messAction(pid)\n    }\n  }\n  deleteInfo = (params) => {\n    const requestURL = `${'msg/inbox/delete?ids=' }${params}`;\n    getRequest(requestURL).then((res) => {\n      if(checkIsPropertyExistInResData(res, ['retCode']) &&  res.retCode ===\"200\"){\n        message.success(\"删除成功\",2)\n        this.setState({flag:false})\n        setTimeout(()=>{\n          location.href=\"/mymessage\";\n        },500)\n      }\n    })"
  },
  {
    "name": "MyOrderDetail",
    "label": "详情页",
    "dir": "app/containers/MyOrderDetail",
    "file": "app/containers/MyOrderDetail/index.js",
    "lang": "js",
    "lines": 97,
    "code": "/*\n *\n * MyOrderDetail\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport {connect} from 'react-redux';\nimport {FormattedMessage} from 'react-intl';\nimport {createStructuredSelector} from 'reselect';\nimport HeaderMenu from '../../components/UserCenter/HeaderMenu';\nimport UserCenterNav from '../../components/UserCenter/UserCenterNav';\nimport HeaderLogin from '../../components/HeaderLogin';\nimport LoginFooter from '../../components/LoginFooter';\nimport Copyright from '../../components/Copyright';\nimport Progress from '../../components/OrderDetails/Progress';\nimport OrderDetailList from '../../components/OrderDetails/OrderDetailList';\nimport OrderInformation from '../../components/OrderDetails/OrderInformation';\nimport Logistics from '../../components/OrderDetails/Logistics';\nimport {getDetailAction} from './actions';\nimport {makeSelectOrderDetail} from './selectors';\nimport {push} from 'react-router-redux';\nimport makeSelectMyOrderDetail from './selectors';\nimport messages from './messages';\n\nexport class MyOrderDetail extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  componentDidMount() {\n    this.props.getDetail(this.props.location.query.id);\n  }\n\n  render() {\n    console.log(this.props.OrderDetail, 'OrderDetail');\n    let status = this.props.OrderDetail && this.props.OrderDetail.order ? this.props.OrderDetail.order.status : 1\n    return (\n      <div className=\"myorderdetail\">\n        <div className='top-bg'><HeaderLogin/></div>\n        <HeaderMenu title='个人中心'/>\n        <UserCenterNav activyIndex={0}/>\n        {\n          this.props.OrderDetail ? <div>\n            <div className=\"screen-outer\">\n              <div className=\"title\">\n                <div className=\"fc-grey\">\n                  <span className=\"fc-grey point spanhover\" onClick={() => this.props.pushUrl(\"/my\")}>个人中心</span>/\n                  <span className=\"fc-grey point spanhover\" onClick={() => this.props.pushUrl(\"/orderlist\")}>我的订单</span>/\n                  <span className=\"fc-black\">订单详情</span>\n                </div>\n                <div className=\"fc-black\">订单号：{this.props.location.query.id}</div>\n              </div>\n              <Progress status={status} order={this.props.OrderDetail.order}></Progress>\n            </div>\n            <div className=\"content\">\n              <div className=\"screen-outer\" data-flex=\"main:left\">\n                <div>\n                  {status === 3 ? <Logistics delivery={this.props.OrderDetail.order.delivery}\n                                             isVirtual={this.props.OrderDetail.order.isVirtual}\n                                             subNum={this.props.OrderDetail.order.subNum}></Logistics> :\n                    <div></div>}\n                  <OrderDetailList detailList={this.props.OrderDetail.order.subOrderItemDtos} status={status}"
  },
  {
    "name": "MySystem",
    "label": "MySystem",
    "dir": "app/containers/MySystem",
    "file": "app/containers/MySystem/SystemContent/index.js",
    "lang": "js",
    "lines": 257,
    "code": "/**\n*\n* SystemContent\n*\n*/\n\nimport React from 'react';\n// import styled from 'styled-components';\nimport Indicator from '../../../components/LoadingIndicator';\nimport { FormattedMessage } from 'react-intl';\nimport messages from './messages';\nimport images from '../../../config/images/images';\nimport {Menu, Dropdown} from 'antd';\nimport {checkIsPropertyExistInResData} from '../../../config/Utility';\nimport {base_image_url} from '../../../config/CONSTANT';\nclass SystemContent extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    this.state = {\n      flag1: true,\n      edit: \"编辑\",\n      arr: [],\n      list: [],\n      setIndex: null,\n      checked: false,\n      checkedaArr: [],\n      status:\"\"\n    }\n    this.delete = this.delete.bind(this);\n  }\n  componentWillReceiveProps(){\n    this.setState({checkedaArr: []})\n  }\n  clickedit() {\n    if (this.state.flag1) {\n      this.setState({edit: '完成'})\n    } else {\n      this.setState({edit: '编辑'})\n    }\n    this.state.flag1 = !this.state.flag1\n  }\n\n  formatDate(now) {\n    if (new Date(now).toDateString() === new Date().toDateString()) {\n      now = new Date(now);\n      var hour = now.getHours();\n      var minute = now.getMinutes();\n      minute = minute >= 10 ? minute : '0' + minute;\n      return \"今天\" + \"\" + hour + \":\" + minute\n    } else if (new Date(now) < new Date()) {\n      now = new Date(now)\n      var hour = now.getHours();\n      var minute = now.getMinutes();\n      var year = now.getFullYear();\n      var month = now.getMonth() + 1;\n      month = month >= 10 ? month : '0' + month;\n      minute = minute >= 10 ? minute : '0' + minute;\n      var date = now.getDate();\n      date = date >= 10 ? date : '0' + date;\n      var time=year + \"年\" + month + \"月\" + date + \"日\" +  + hour + \":\" + minute;"
  },
  {
    "name": "MySystemDetail",
    "label": "详情页",
    "dir": "app/containers/MySystemDetail",
    "file": "app/containers/MySystemDetail/index.js",
    "lang": "js",
    "lines": 168,
    "code": "/*\n *\n * MySystemDetail\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { connect } from 'react-redux';\nimport { FormattedMessage } from 'react-intl';\nimport { createStructuredSelector } from 'reselect';\nimport MessageTop from '../MyMessage/MessageTop';\nimport Images from '../../config/images/images';\nimport MessageLeft from '../MyMessage/MessageLeft';\nimport {base_image_url} from '../../config/CONSTANT';\nimport HeaderMenu from '../../components/UserCenter/HeaderMenu';\nimport HeaderLogin from '../../components/HeaderLogin';\nimport makeSelectMySystemDetail from './selectors';\nimport makeSelectLogSystem from './selectors';\nimport messages from './messages';\nimport { checkIsPropertyExistInResData } from 'config/Utility';\nimport { systemDetailDoneAction } from './actions';\nimport { getRequest} from '../../config/service';\nimport { message } from 'antd';\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nexport class MySystemDetail extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    this.state = {\n      flag: false,\n    }\n  }\n  componentWillMount() {\n    // if(checkIsPropertyExistInResData(this.props,['systemDetailDoneAction'])) {\n    //   const path = this.props.location.pathname.split(\"/\")\n    //   const pid = path[path.length - 1];\n    //   console.log(pid)\n    //   this.props.systemDetailDoneAction(pid)\n    // }\n  }\n  componentDidMount(){\n    if(checkIsPropertyExistInResData(this.props,['systemDetailDoneAction'])) {\n      const path = this.props.location.pathname.split(\"/\")\n      const pid = path[path.length - 1];\n      console.log(pid)\n      this.props.systemDetailDoneAction(pid)\n    }\n  }\n  formatDate(now) {\n    if (new Date(now).toDateString() === new Date().toDateString()) {\n      now = new Date(now);\n      var hour = now.getHours();\n      var minute = now.getMinutes();\n      minute = minute >= 10 ? minute : '0' + minute;\n      var time=\"今天\" +  + hour + \":\" + minute\n      return  time.substring(0,2)+\" \" + time.substring(2);\n    } else if (new Date(now) < new Date()) {\n      now = new Date(now)\n      var hour = now.getHours();"
  },
  {
    "name": "Myaccount",
    "label": "用户 / 账号",
    "dir": "app/containers/Myaccount",
    "file": "app/containers/Myaccount/index.js",
    "lang": "js",
    "lines": 317,
    "code": "/*\n *\n * Myaccount\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport {connect} from 'react-redux';\nimport {FormattedMessage} from 'react-intl';\nimport {createStructuredSelector} from 'reselect';\nimport HeaderLogin from '../../components/HeaderLogin'\nimport makeSelectMyaccount from './selectors';\nimport messages from './messages';\nimport HeaderMenu from '../../components/UserCenter/HeaderMenu';\nimport UserCenterNav from '../../components/UserCenter/UserCenterNav';\nimport {getHeaders, postRequest} from '../../config/service';\nimport {loadApiAccountDoneAction} from './actions';\nimport Left from './Left';\nimport TopMenu from './TopMenu';\nimport {Radio} from 'antd';\nimport images from '../../config/images/images';\nconst RadioGroup = Radio.Group;\nimport LoginFooter from '../../components/LoginFooter';\nimport Copyright from '../../components/Copyright';\nconst dateFormat = 'YYYY-MM-DD';\nimport { makeSelectMyAccountList} from './selectors';\nconst constrant = require('../../config/CONSTANT');\nconst homePath = constrant.base_image_url;\nimport {Upload, message} from 'antd';\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nimport {BaseURL} from \"../../config/CONSTANT\"\nfunction getBase64(img, callback) {\n  const reader = new FileReader();\n  reader.addEventListener('load', () => callback(reader.result));\n  reader.readAsDataURL(img);\n}\nimport {DatePicker} from 'antd';\nfunction onChange(date, dateString) {\n  sessionStorage.setItem(\"date\", dateString)\n}\nfunction disabledDate(current) {\n  // Can not select days before today and today\n  return current && current.valueOf() > Date.now();\n}\nexport class Myaccount extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    this.state = {\n      edit: '编辑',\n      flag: false,\n      imageUrl: '',\n      headers: {},\n      userName: \"\",\n      sex: \"\",\n      date: \"\",\n      portraitPic:'',\n      value: 1,\n      flag1:false,"
  },
  {
    "name": "Mycoupon",
    "label": "Mycoupon",
    "dir": "app/containers/Mycoupon",
    "file": "app/containers/Mycoupon/index.js",
    "lang": "js",
    "lines": 142,
    "code": "/*\n *\n * Mycoupon\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport {connect} from 'react-redux';\n// import { FormattedMessage } from 'react-intl';\nimport {loadApiCouponAction, delApiCouponAction} from './actions';\nimport {createStructuredSelector} from 'reselect';\nimport HeaderLogin from '../../components/HeaderLogin'\nimport {makeSelectMycoupon, makeSelectMyCouponList, makeSelectDelList} from './selectors';\nimport LoginFooter from '../../components/LoginFooter';\nimport Copyright from '../../components/Copyright';\n// import messages from './messages';\nimport LeftMenu from '../../components/UserCenter/LeftMenu';\nimport HeaderMenu from '../../components/UserCenter/HeaderMenu';\nimport UserCenterNav from '../../components/UserCenter/UserCenterNav';\nimport CouponContent from './CouponContent';\nimport {Pagination} from 'antd';\nimport {postRequest} from '../../config/service';\nimport {checkIsPropertyExistInResData} from '../../config/Utility';\nimport ssr from '../../config/ssr';\nconst sessionStorage = ssr.sessionStorage;\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nexport class Mycoupon extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    this.curPageNO = 1;\n    this.pageSize = 8;\n  }\n\n  componentWillMount() {\n    sessionStorage.removeItem('curPageNO')\n  }\n\n  componentDidMount() {\n    const params = {\n      curPageNO: this.curPageNO,\n      pageSize: this.pageSize,\n    };\n    this.props.getCouponList(params);\n  }\n\n  deleteInfo = (couponId) => {\n    const requestURL = '/api/svwservices/myCoupon/delete'\n    const params = {\n      couponId: couponId\n    }\n    postRequest(requestURL, params).then((res) => {\n      if (checkIsPropertyExistInResData(res, ['retCode']) && res.retCode == 200) {\n        this.curPageNO = sessionStorage.curPageNO ? sessionStorage.curPageNO : 1\n        this.props.getCouponList({curPageNO: this.curPageNO, pageSize: this.pageSize})\n      }\n    })\n  };\n  getMoreData = (params) => {"
  },
  {
    "name": "Mypassword",
    "label": "Mypassword",
    "dir": "app/containers/Mypassword",
    "file": "app/containers/Mypassword/PassContent/index.js",
    "lang": "js",
    "lines": 216,
    "code": "/**\n*\n* PassContent\n*\n*/\n\nimport React from 'react';\n// import styled from 'styled-components';\nimport  images from '../../../config/images/images';\nimport { FormattedMessage } from 'react-intl';\nimport messages from './messages';\nimport {postRequest, getRequest, getparams,BaseURL} from '../../../config/service';\nimport ssr from '../../../config/ssr';\nimport { message } from 'antd';\nimport md5 from 'js-md5';\nconst sessionStorage=ssr.sessionStorage;\nlet randomInt = Math.floor(Math.random() * 90000000000000000) + 100;\nclass PassContent extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props){\n    super(props);\n    this.state = {\n      src: BaseURL + 'api/svwservices/common/validImg?reqRandId=' + randomInt,\n      reqRandId: randomInt,\n      mobile:\"\",\n      usable: true,\n      clickable:false,\n    }\n  }\n  changeSrc() {\n    let random = Math.floor(Math.random() * 90000000000000000) + 100;\n    this.setState({\n      reqRandId: random,\n    })\n    this.setState({src: BaseURL + 'api/svwservices/common/validImg?reqRandId=' + random})\n  }\n  componentWillMount() {\n    this.setState({mobile:sessionStorage.getItem(\"userMobile\")})\n  }\n  onInputInput(){\n    const ImgValue=document.getElementsByClassName(\"imgcode\")[0].value\n    let that = this;\n    let requestURL = \"api/svwservices/common/validImg/verifyResult?randNum=\" + ImgValue + \"&reqRandId=\" + that.state.reqRandId + \"&keepRandNum=1\";\n    getRequest(requestURL).then(json => {\n      try {\n        if (json.retCode == \"200\") {\n          message.info(\"验证通过\",2);\n        }\n      }catch(err){\n        message.info(err, 2);\n      }\n    })\n  }\n  getCode(){\n    const _mobile=this.state.mobile\n    let params = {\n      mobile: _mobile,\n    }\n    const requestURL = 'api/svwservices/sms/send';\n    postRequest(requestURL,params).then(json => {\n      try {"
  },
  {
    "name": "NotFoundPage",
    "label": "NotFoundPage",
    "dir": "app/containers/NotFoundPage",
    "file": "app/containers/NotFoundPage/tests/index.test.js",
    "lang": "js",
    "lines": 26,
    "code": "/**\n * Testing the NotFoundPage\n */\n\nimport React from 'react';\nimport { shallow } from 'enzyme';\nimport { FormattedMessage } from 'react-intl';\n\nimport H1 from 'components/H1';\nimport NotFound from '../index';\n\ndescribe('<NotFound />', () => {\n  it('should render the Page Not Found text', () => {\n    const renderedComponent = shallow(\n      <NotFound />\n    );\n    expect(renderedComponent.contains(\n      <H1>\n        <FormattedMessage\n          id=\"boilerplate.containers.NotFoundPage.header\"\n          defaultMessage={'Page not found.'}\n        />\n      </H1>)).toEqual(true);\n  });\n});\n"
  },
  {
    "name": "Order",
    "label": "订单管理",
    "dir": "app/containers/Order",
    "file": "app/containers/Order/OrderDetail/index.js",
    "lang": "js",
    "lines": 538,
    "code": "/**\n *\n * OrderDetail\n *\n */\n\nimport React from 'react';\nimport images from '../../../config/images/images';\nimport OrderTitle from '../OrderTitle';\nimport {checkIsPropertyExistInResData,checkLoginOrNot} from '../../../config/Utility';\nimport {base_image_url} from '../../../config/CONSTANT';\nimport {postRequest} from  '../../../config/service'\nimport {message, Button} from 'antd';\nimport ssr from 'config/ssr';\nconst sessionStorage = ssr.sessionStorage;\n/**\n * name: OrderDetail\n * desc: 确认订单详情\n * param: data == orderDetail == object\n * callback: null\n */\nclass OrderDetail extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n\n  constructor(props) {\n    super(props);\n    this.state = {\n      couponPrice: 0, // 优惠券优惠金额\n      tel: '',\n      name: '',\n    };\n\n    const {data} = props;\n    this.dealOrderDetail(data);\n    this.submitParams = {\n      \"delivery\": checkIsPropertyExistInResData(props, ['data', 'subList', 'shopCarts', 0, 'shopId']) ? `${props.data.subList.shopCarts[0].shopId}:express` : '', // Y==配送方式\n      \"remarkText\": '', // Y==订单备注\n      \"token\": checkIsPropertyExistInResData(data, ['token']) ? data.token : '', // Y==token\n      // \"type\": this.props.OrderResult.subList.type, // Y==订单类型 NORMAL//普通购物车 SECKILL //秒杀 SHOP_STORE //商家门店 PRE_SELL  //商家门店GROUP  //团购 AUCTIONS //拍卖\n      \"addressId\": checkIsPropertyExistInResData(props, ['orderAddress', 'id']) ? props.orderAddress.id : '', // N==地址id\n      \"payManner\": '2', // Y==支付方式  1:货到付款;2:在线支付\n      \"couponStr\": \"\", // 优惠券ID\n    }\n  }\n\n  // 处理确认订单页面需要的数据整合\n  dealOrderDetail = (data) => {\n    this.orderDetail = {\n      isVirtual: checkIsPropertyExistInResData(data, ['isVirtual']) ? data.isVirtual : false, // 是否是权益商品\n      orderActualTotal: checkIsPropertyExistInResData(data, ['subList', 'orderActualTotal']) ? data.subList.orderActualTotal : 0, // 实际支付需要的价格\n      discountPrice: checkIsPropertyExistInResData(data, ['subList', 'discountPrice']) ? data.subList.discountPrice : 0, // 折扣节省价格\n      allDiscount: checkIsPropertyExistInResData(data, ['subList', 'allDiscount']) ? data.subList.allDiscount : 0, // 折扣节省价格\n      shopList: checkIsPropertyExistInResData(data, ['subList', 'shopCarts', 0, 'cartItems']) ? data.subList.shopCarts[0].cartItems : [], // 商品列表\n      shopId: checkIsPropertyExistInResData(data, ['subList', 'shopCarts', 0, 'shopId']) ? data.subList.shopCarts[0].shopId : 53, // 经销商Id\n      orderFreightAmount: checkIsPropertyExistInResData(data, ['subList', 'orderFreightAmount']) ? data.subList.orderFreightAmount : 0, // 邮费\n    };\n  };\n\n  componentWillReceiveProps(nextProps) {\n    // console.log(nextProps);\n    if (checkIsPropertyExistInResData(nextProps, ['orderAddress', 'id']) && this.submitParams.addressId !== nextProps.orderAddress.id) {"
  },
  {
    "name": "OrderList",
    "label": "列表页",
    "dir": "app/containers/OrderList",
    "file": "app/containers/OrderList/index.js",
    "lang": "js",
    "lines": 380,
    "code": "/*\n *\n * OrderList\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { connect } from 'react-redux';\nimport { createStructuredSelector } from 'reselect';\nimport LeftMenu from '../../components/UserCenter/LeftMenu';\nimport HeaderMenu from '../../components/UserCenter/HeaderMenu';\nimport UserCenterNav from '../../components/UserCenter/UserCenterNav';\nimport Payment from 'components/Payment'\nimport HeaderLogin from '../../components/HeaderLogin';\nimport LoginFooter from '../../components/LoginFooter';\nimport Copyright from '../../components/Copyright';\nimport { Input, Dropdown, Button, Icon, Menu, Modal, message } from 'antd';\nconst Search = Input.Search;\nconst confirm = Modal.confirm;\nimport Images from \"../../config/images/images\";\nimport { Pagination } from 'antd';\nimport { loadOrderListAction } from './actions';\nimport { makeSelectOrderListData} from './selectors';\nimport constant from \"../../config/CONSTANT\";\nimport {postRequest} from '../../config/service';\nimport { push } from 'react-router-redux';\nvar QRCode = require('qrcode.react');\nimport { Encryption } from '../../config/Utility';\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nimport Indicator from '../../components/LoadingIndicator';\nexport class OrderList extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    this.state = {\n      pageSize: 20,\n      paymentShow:false,\n      orderParams:{type:'myCenter'}\n    };\n    this.curPageNO = 1;\n    this.orderType = 0;\n    this.searchKey = '';\n  }\n\n  componentWillMount() {\n    // this.getData();\n  }\n  componentDidMount(){\n    if (this.props.location.query.type){\n      this.orderType = this.props.location.query.type;\n    }\n    this.getData();\n  }\n  shouldComponentUpdate(){\n    return true;\n  }\n\n  payCallback(){\n    this.setState({paymentShow: false});"
  },
  {
    "name": "PaySuccess",
    "label": "PaySuccess",
    "dir": "app/containers/PaySuccess",
    "file": "app/containers/PaySuccess/index.js",
    "lang": "js",
    "lines": 99,
    "code": "/*\n *\n * PaySuccess\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { push } from 'react-router-redux';\nimport {connect} from 'react-redux';\nimport {FormattedMessage} from 'react-intl';\nimport {createStructuredSelector} from 'reselect';\nimport {Row, Col} from 'antd';\nimport Header from 'components/Header1'\nimport makeSelectPaySuccess from './selectors';\nimport messages from './messages';\nimport images from 'config/images/images'\nimport {getRequest} from 'config/service'\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nimport ssr from 'config/ssr'\nconst location = ssr.location;\nlet cd= ''\nexport class PaySuccess extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props){\n    super(props)\n    this.state={\n      status:'2',\n      cdTime: 5,\n    }\n  }\n  componentWillMount() {\n    console.log(this.props.location)\n    let payType = location.href.indexOf('alipay') !== -1 ? 'ALP' : 'WEIXIN_PAY';\n    getRequest(`api/svwservices/payments/${ payType.toLowerCase() }/response?${ this.props.location.search.substring(1) }`).then((data) => {\n      this.setState({\n        status: data && data.retCode && data.retCode == '200',\n      });\n    })\n    this.dealTime()\n  }\n  gotoOrderList(){\n    this.props.changeRoute('/orderList');\n  }\n  dealTime = () => {\n    let {cdTime} = this.state;\n    cd = setInterval(() => {\n      if(--cdTime == 0){\n        clearInterval(cd);\n       this.gotoOrderList()\n      }\n      this.setState({\n        cdTime,\n      })\n    }, 1000);\n  };\n  render() {\n    let {status,cdTime} = this.state;\n    const title_suffix = \"支付成功\" + SVW_TITLE\n    return ("
  },
  {
    "name": "ProductDetail",
    "label": "详情页",
    "dir": "app/containers/ProductDetail",
    "file": "app/containers/ProductDetail/ChangeShop/index.js",
    "lang": "js",
    "lines": 353,
    "code": "/**\n *\n * ChangeShop\n *\n */\n\nimport React from 'react';\n\nimport {FormattedMessage} from 'react-intl';\nimport messages from './messages';\nimport images from '../../../config/images/images';\nimport {Cascader,message} from 'antd';\nimport {getRequest} from '../../../config/service';\nimport {checkIsPropertyExistInResData} from '../../../config/Utility'\nimport ssr from '../../../config/ssr';\nimport EmptyPage from '../../../components/EmptyPage';\n\nconst localStorage = ssr.localStorage;\nconst sessionStorage = ssr.sessionStorage;\nclass ChangeShop extends React.Component { // eslint-disable-line react/prefer-stateless-function\n  constructor() {\n    super()\n    this.state = {\n      options: [],\n      province: [],\n      citys: [],\n      areas: [],\n      currentIndex: 0,\n      distributorData: null,\n      defaultArea: [],\n      dealerMsg: null,\n      flag: true,\n      isEmpty: false\n  }\n    this.lat = localStorage.getItem('lat');\n    this.lng = localStorage.getItem('lng');\n    this.defaultScrolltop = sessionStorage.scrollTop || 0;\n  }\n\n  componentDidMount() {\n    let provincesArr = [],\n      provincesObj = {},\n      currentCity = sessionStorage.cityName,\n      currentCityId = sessionStorage.cityId,\n      scrollDom = document.getElementsByClassName('centerLeft')[0];\n    window.setTimeout(() => {\n      scrollDom.scrollTop = this.defaultScrolltop;\n    }, 400)\n\n    //调取省接口\n    getRequest('location/provinces').then((data) => {\n      if (checkIsPropertyExistInResData(data, ['retCode']) && data.retCode == '200'\n        && checkIsPropertyExistInResData(data, ['retData'])) {\n        for (let a = 0; a < data.retData.length; a++) {\n          provincesObj = {value: data.retData[a].key, label: data.retData[a].value, isLeaf: false,};\n          provincesArr.push(provincesObj);\n        }\n        this.state.options = provincesArr\n        if (sessionStorage.selectCity && sessionStorage.selectPro) {\n          this.state.province.push(...[sessionStorage.selectPro, sessionStorage.selectCity, sessionStorage.selectArea])"
  },
  {
    "name": "RepoListItem",
    "label": "列表页",
    "dir": "app/containers/RepoListItem",
    "file": "app/containers/RepoListItem/tests/index.test.js",
    "lang": "js",
    "lines": 72,
    "code": "/**\n * Test the repo list item\n */\n\nimport React from 'react';\nimport { shallow, render } from 'enzyme';\nimport { IntlProvider } from 'react-intl';\n\nimport ListItem from 'components/ListItem';\nimport { RepoListItem } from '../index';\n\nconst renderComponent = (props = {}) => render(\n  <IntlProvider locale=\"en\">\n    <RepoListItem {...props} />\n  </IntlProvider>\n);\n\ndescribe('<RepoListItem />', () => {\n  let item;\n\n  // Before each test reset the item data for safety\n  beforeEach(() => {\n    item = {\n      owner: {\n        login: 'mxstbr',\n      },\n      html_url: 'https://github.com/react-boilerplate/react-boilerplate',\n      name: 'react-boilerplate',\n      open_issues_count: 20,\n      full_name: 'react-boilerplate/react-boilerplate',\n    };\n  });\n\n  it('should render a ListItem', () => {\n    const renderedComponent = shallow(\n      <RepoListItem item={item} />\n    );\n    expect(renderedComponent.find(ListItem).length).toBe(1);\n  });\n\n  it('should not render the current username', () => {\n    const renderedComponent = renderComponent({\n      item,\n      currentUser: item.owner.login,\n    });\n    expect(renderedComponent.text()).not.toContain(item.owner.login);\n  });\n\n  it('should render usernames that are not the current one', () => {\n    const renderedComponent = renderComponent({\n      item,\n      currentUser: 'nikgraf',\n    });\n    expect(renderedComponent.text()).toContain(item.owner.login);\n  });\n\n  it('should render the repo name', () => {\n    const renderedComponent = renderComponent({ item });\n    expect(renderedComponent.text()).toContain(item.name);\n  });"
  },
  {
    "name": "Search",
    "label": "检索",
    "dir": "app/containers/Search",
    "file": "app/containers/Search/index.js",
    "lang": "js",
    "lines": 409,
    "code": "/*\n *\n * Search\n *\n */\n\nimport React, {PropTypes} from 'react';\nimport {connect} from 'react-redux';\nimport {FormattedMessage} from 'react-intl';\nimport {createStructuredSelector} from 'reselect';\nimport {makeSelectSearch, makeSelectSearchList} from './selectors';\nimport {searchListAction} from './actions';\nimport Connect from '../../components/Connnect'\nimport Body from './SearchBody'\nimport LoginFooter from '../../components/LoginFooter';\nimport Copyright from '../../components/Copyright';\nimport {Breadcrumb, Pagination, Checkbox, Icon} from 'antd';\nimport messages from './messages';\nimport Images from '../../config/images/images'\nimport HomePageNav from '../../components/HomePageNav'\nimport HeaderLogin from '../../components/HeaderLogin'\nimport {getRequest, postRequest} from '../../config/service';\nimport {checkIsPropertyExistInResData} from '../../config/Utility'\nimport {base_image_url} from '../../config/CONSTANT'\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nimport LoadingIndicator from '../../components/LoadingIndicator'\n\nconst CheckboxGroup = Checkbox.Group;\nexport class Search extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props)\n    this.state = {\n      current: 1,\n      clickName: 'one',\n      orderSort: '',\n      sortTwo: false,\n      sortThree: false,\n      sortFour: false,\n      curPageNO: 1,\n      pageSize: 20,\n      methods: '',\n      information: '',\n      curProName: '',\n      bannerUrl: null\n      // flag: true,\n      // typeArr: [],\n      // typeSelectIndex: [],\n      // modelsArr: [],\n      // modelsSelectIndex: [],\n      // shopCatShowId: '',\n      // keyModel: ''\n    }\n    // this.shopCatType = [\n    //   {\n    //     type: \"两厢\",\n    //     typeId: '1776L'\n    //   },\n    //   {\n    //     type: \"三厢\","
  },
  {
    "name": "ShoppingCart",
    "label": "ShoppingCart",
    "dir": "app/containers/ShoppingCart",
    "file": "app/containers/ShoppingCart/BodyTop/index.js",
    "lang": "js",
    "lines": 241,
    "code": "/**\n *\n * BodyTop\n *\n */\n\nimport React from 'react';\n// import styled from 'styled-components';\n\nimport {FormattedMessage} from 'react-intl';\nimport messages from './messages';\nimport {postRequest} from '../../../config/service';\nimport {connect} from 'react-redux';\nimport {createStructuredSelector} from 'reselect';\nimport {resultShopcartListAction} from '../actions';\nimport {makeSelectShoppingCart, makeSelectShoppingCartList} from '../selectors';\nimport {Tabs, message, Checkbox} from 'antd';\nimport ShopCartsList from './ShopCartsList';\nimport images from \"../../../config/images/images\";\nimport CartEmptyPage from '../CartEmptyPage'\n\nconst TabPane = Tabs.TabPane;\nclass BodyTop extends React.Component { // eslint-disable-line react/prefer-stateless-function\n  constructor() {\n    super();\n  }\n\n  //全选\n  selectAll(selectItem, proType) {\n    if (proType === 'realPro') {\n      if (selectItem.checkStsAll) {\n        this.operation('unselect', proType, selectItem)\n      } else {\n        this.operation('select', proType, selectItem)\n      }\n    } else {\n      if (selectItem.checkStsAll) {\n        this.operation('unselect', proType, selectItem)\n      } else {\n        this.operation('select', proType, selectItem)\n      }\n    }\n  }\n\n  //购物车操作\n  operation(type, proType, selectItem) {\n    let selectItemArr = [],\n      realArr = JSON.parse(JSON.parse(process.env.BROWSER) && localStorage.realArr),\n      virtualArr = JSON.parse(JSON.parse(process.env.BROWSER) && localStorage.virtualArr),\n      clickCartList = proType === 'realPro' ? realArr : virtualArr;\n\n    selectItem.marketingDtoList.forEach((item) => {\n      item.hitCartItems.forEach((item) => {\n        selectItemArr.push({\n          prodId: item.prodId,\n          skuId: item.skuId,\n          shopId: item.basketShopId\n        })\n      })\n    })"
  },
  {
    "name": "TestDrive",
    "label": "测试",
    "dir": "app/containers/TestDrive",
    "file": "app/containers/TestDrive/index.js",
    "lang": "js",
    "lines": 304,
    "code": "/*\n *\n * TestDrive\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport {connect} from 'react-redux';\nimport {push} from \"react-router-redux\";\nimport {FormattedMessage} from 'react-intl';\nimport {createStructuredSelector} from 'reselect';\nimport images from '../../config/images/images';\nimport SearchInput from '../../components/SearchInput';\nimport HeaderLogin from '../../components/HeaderLogin';\nimport LoginFooter from '../../components/LoginFooter';\nimport Copyright from '../../components/Copyright';\nimport {Breadcrumb, DatePicker, message, AutoComplete} from 'antd';\nimport ssr from \"../../config/ssr\"\nimport {postRequest, getRequest} from '../../config/service';\nimport {formatDate, getAMapKey, checkIsPropertyExistInResData} from '../../config/Utility'\nimport makeSelectTestDrive from './selectors';\nimport messages from './messages';\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nconst {MonthPicker, RangePicker, WeekPicker} = DatePicker;\nconst sessionStorage = ssr.sessionStorage;\nexport class TestDrive extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    this.state = {\n      flag: false,\n      location: null,\n      dataSource: [],\n      isShow: false,\n      cityid:null,\n      dealerVal:''\n    }\n    this.data = {\n      nameVal: false,\n      phoneVal: false,\n      dateVal: false,\n      delarVal: false\n    }\n    this.isTestDrive = true\n    this.dealerList = null\n  }\n\n  componentWillMount() {\n    let EntryPage = this.props.location.pathname.replace('/', '');\n    this.isTestDrive = EntryPage === 'test-drive' ? true : false;\n  }\n\n  componentDidMount() {\n    let dealerInput = document.getElementsByClassName('ant-select-search__field')[0];\n    dealerInput.setAttribute(\"readonly\", 'readonly')\n    getAMapKey().then((location) => {\n      this.state.location = location\n      this.initMap()\n    })"
  },
  {
    "name": "UserPage",
    "label": "用户 / 账号",
    "dir": "app/containers/UserPage",
    "file": "app/containers/UserPage/tests/index.test.js",
    "lang": "js",
    "lines": 100,
    "code": "import React from 'react';\nimport { browserHistory } from 'react-router';\nimport { IntlProvider, FormattedMessage } from 'react-intl';\nimport { shallow, mount } from 'enzyme';\n\nimport H1 from 'components/H1';\nimport configureStore from 'store';\nimport messages from '../messages';\nimport { UserPage, mapStateToProps, mapDispatchToProps } from '../index';\n\ndescribe('<UserPage />', () => {\n  let loadReposSpy;\n  const username = 'johny';\n\n  beforeEach(() => {\n    loadReposSpy = jest.fn();\n  });\n\n  it('should render its heading', () => {\n    const renderedComponent = shallow(\n      <UserPage loadRepos={loadReposSpy} username={username} />\n    );\n\n    expect(renderedComponent.contains(\n      <H1>\n        <FormattedMessage {...messages.header} values={{ username }} />\n      </H1>\n    )).toBe(true);\n  });\n\n  it('should load repos', () => {\n    mount(\n      <IntlProvider locale=\"en\">\n        <UserPage\n          loadRepos={loadReposSpy}\n          username={username}\n          repos={false}\n          error={false}\n        />\n      </IntlProvider>\n    );\n\n    expect(loadReposSpy).toHaveBeenCalled();\n  });\n\n  it('should render the repos list', () => {\n    const renderedComponent = shallow(\n      <UserPage loadRepos={loadReposSpy} username={username} />\n    );\n    expect(renderedComponent.find('ReposList').length).toEqual(1);\n  });\n\n  describe('props', () => {\n    const store = configureStore({}, browserHistory);\n    const state = store.getState();\n    const ownProps = {\n      params: {\n        username,\n      },\n    };"
  },
  {
    "name": "A",
    "label": "A",
    "dir": "app/components/A",
    "file": "app/components/A/tests/index.test.js",
    "lang": "js",
    "lines": 52,
    "code": "/**\n * Testing our link component\n */\n\nimport React from 'react';\nimport { shallow } from 'enzyme';\n\nimport A from '../index';\n\nconst href = 'http://mxstbr.com/';\nconst children = (<h1>Test</h1>);\nconst renderComponent = (props = {}) => shallow(\n  <A href={href} {...props}>\n    {children}\n  </A>\n);\n\ndescribe('<A />', () => {\n  it('should render an <a> tag', () => {\n    const renderedComponent = renderComponent();\n    expect(renderedComponent.type()).toEqual('a');\n  });\n\n  it('should have an href attribute', () => {\n    const renderedComponent = renderComponent();\n    expect(renderedComponent.prop('href')).toEqual(href);\n  });\n\n  it('should have children', () => {\n    const renderedComponent = renderComponent();\n    expect(renderedComponent.contains(children)).toEqual(true);\n  });\n\n  it('should have a className attribute', () => {\n    const className = 'test';\n    const renderedComponent = renderComponent({ className });\n    expect(renderedComponent.find('a').hasClass(className)).toEqual(true);\n  });\n\n  it('should adopt a target attribute', () => {\n    const target = '_blank';\n    const renderedComponent = renderComponent({ target });\n    expect(renderedComponent.prop('target')).toEqual(target);\n  });\n\n  it('should adopt a type attribute', () => {\n    const type = 'text/html';\n    const renderedComponent = renderComponent({ type });\n    expect(renderedComponent.prop('type')).toEqual(type);\n  });\n});\n"
  },
  {
    "name": "AboutLogin",
    "label": "日志",
    "dir": "app/components/AboutLogin",
    "file": "app/components/AboutLogin/Login/index.js",
    "lang": "js",
    "lines": 446,
    "code": "/**\n*\n* Login\n*\n*/\n\nimport React from 'react';\n// import './login.scss';\nimport TabList from '../TabList';\nimport images from '../../../config/images/images';\nimport { push } from 'react-router-redux';\nimport { connect } from 'react-redux';\nimport {createStructuredSelector} from 'reselect';\nimport { message, } from 'antd';\nimport { Encryption } from '../../../config/Utility';\nimport md5 from 'js-md5';\nimport {postRequest, getRequest, getparams} from '../../../config/service';\nimport Loading from '../../../components/Loading';\nvar QRCode = require('qrcode.react');\n\n// import styled from 'styled-components';\n\nimport { FormattedMessage } from 'react-intl';\nimport messages from './messages';\nlet clearId = '';\nmessage.config({\n  top: 60,\n})\nclass Login extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n\n  constructor(props){\n    super(props);\n    this.state = {\n      flag: false,\n      weChatflag:false,\n      wechatUrl:'',\n      usable: true,\n      showLoading: false,\n    }\n  }\n\n  componentDidMount () {\n\n  }\n  componentWillUnmount(){\n    if(clearId != \"\"){\n      clearTimeout(clearId);\n    }\n  }\n  componentDidUpdate() {\n\n  }\n  componentWillReceiveProps(nextProps){\n  }\n\n  SAICOtherLogin = () => {\n    this.setState({\n      flag: !this.state.flag,\n    })\n  }"
  },
  {
    "name": "BackToTop",
    "label": "BackToTop",
    "dir": "app/components/BackToTop",
    "file": "app/components/BackToTop/index.js",
    "lang": "js",
    "lines": 56,
    "code": "/**\n *\n * BackToTop\n *\n */\n\nimport React from 'react';\nimport images from '../../config/images/images';\n// import styled from 'styled-components';\n\nconst imgStyle = {\n    position: 'fixed',\n    right: '52px',\n    bottom: '90px',\n    width: '48px',\n    height: '48px'\n}\nclass BackToTop extends React.Component { // eslint-disable-line react/prefer-stateless-function\n    constructor() {\n        super()\n        this.state = {\n            judge: false\n        }\n    }\n\n    componentDidMount() {\n        window.addEventListener('scroll', this.handleScroll.bind(this));\n    }\n\n    componentWillUnmount() {\n        window.removeEventListener('scroll', this.handleScroll.bind(this));\n    }\n\n    handleScroll() {\n        if (document.documentElement.scrollTop > 640) {\n            this.setState({judge: true})\n        } else {\n            this.setState({judge: false})\n        }\n    }\n    backup() {\n        document.documentElement.scrollTop = 0;\n    }\n    render() {\n        return (\n            <div className=\"backToTop\" onClick={() => {this.backup()}}>\n                {this.state.judge ? <img src={images.search.backUp} style={imgStyle} alt=\"\"/> : ''}\n            </div>\n        );\n    }\n}\n\nBackToTop.propTypes = {};\n\nexport default BackToTop;\n"
  },
  {
    "name": "Button",
    "label": "Button",
    "dir": "app/components/Button",
    "file": "app/components/Button/tests/index.test.js",
    "lang": "js",
    "lines": 59,
    "code": "/**\n * Testing our Button component\n */\n\nimport React from 'react';\nimport { mount } from 'enzyme';\n\nimport Button from '../index';\n\nconst handleRoute = () => {};\nconst href = 'http://mxstbr.com';\nconst children = (<h1>Test</h1>);\nconst renderComponent = (props = {}) => mount(\n  <Button href={href} {...props}>\n    {children}\n  </Button>\n);\n\ndescribe('<Button />', () => {\n  it('should render an <a> tag if no route is specified', () => {\n    const renderedComponent = renderComponent({ href });\n    expect(renderedComponent.find('a').length).toEqual(1);\n  });\n\n  it('should render a <button> tag to change route if the handleRoute prop is specified', () => {\n    const renderedComponent = renderComponent({ handleRoute });\n    expect(renderedComponent.find('button').length).toEqual(1);\n  });\n\n  it('should have children', () => {\n    const renderedComponent = renderComponent();\n    expect(renderedComponent.contains(children)).toEqual(true);\n  });\n\n  it('should handle click events', () => {\n    const onClickSpy = jest.fn();\n    const renderedComponent = renderComponent({ onClick: onClickSpy });\n    renderedComponent.find('a').simulate('click');\n    expect(onClickSpy).toHaveBeenCalled();\n  });\n\n  it('should have a className attribute', () => {\n    const renderedComponent = renderComponent();\n    expect(renderedComponent.find('a').prop('className')).toBeDefined();\n  });\n\n  it('should not adopt a type attribute when rendering an <a> tag', () => {\n    const type = 'text/html';\n    const renderedComponent = renderComponent({ href, type });\n    expect(renderedComponent.find('a').prop('type')).toBeUndefined();\n  });\n\n  it('should not adopt a type attribute when rendering a button', () => {\n    const type = 'submit';\n    const renderedComponent = renderComponent({ handleRoute, type });\n    expect(renderedComponent.find('button').prop('type')).toBeUndefined();\n  });\n});\n"
  },
  {
    "name": "ChangeStringNumber",
    "label": "ChangeStringNumber",
    "dir": "app/components/ChangeStringNumber",
    "file": "app/components/ChangeStringNumber/index.js",
    "lang": "js",
    "lines": 12,
    "code": "/**\n * Created by tommy on 2017/12/12.\n */\nimport React from 'react';\nfunction changeNumber(numString) {\n  let num = Number(numString);\n  let cnum = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];\n  return (<span>{cnum[num]}</span>)\n}\n\nexport default changeNumber\n"
  },
  {
    "name": "Connnect",
    "label": "Connnect",
    "dir": "app/components/Connnect",
    "file": "app/components/Connnect/index.js",
    "lang": "js",
    "lines": 31,
    "code": "/**\n*\n* Connnect\n*\n*/\n\nimport React from 'react';\n// import styled from 'styled-components';\nimport Images from '../../config/images/images'\nimport { FormattedMessage } from 'react-intl';\nimport messages from './messages';\nimport {rcsInt,getRongCloud} from \"../../config/Utility\";\nclass Connnect extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  render() {\n    return (\n      <div className=\"connect\">\n        <div id='rcs-app'></div>\n        <div onClick={getRongCloud}>\n          <p>联系客服</p><img src={Images.search.comment} alt=\"\"/>\n        </div>\n      </div>\n    );\n  }\n}\n\nConnnect.propTypes = {\n\n};\n\nexport default Connnect;\n"
  },
  {
    "name": "Copyright",
    "label": "Copyright",
    "dir": "app/components/Copyright",
    "file": "app/components/Copyright/index.js",
    "lang": "js",
    "lines": 41,
    "code": "/**\n*\n* Copyright\n*\n*/\n\nimport React from 'react';\n// import './copyright.scss';\n// import styled from 'styled-components';\n\nimport { FormattedMessage } from 'react-intl';\nimport messages from './messages';\n\nclass Copyright extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  render() {\n    return (\n      <div className=\"copyright bg-white\">\n        <div className=\"screen-outer\">\n          <div className=\"copyright-top\">隐私保护 <span>|</span> 上汽大众商城 <span>|</span> 版权所有</div>\n          <div className=\"copyright-bottom\">\n            <a target=\"_blank\" href=\"http://www.miitbeian.gov.cn\">\n              <span>网站备案/许可证号 : 沪ICP备08007566号-13</span>\n            </a>\n\n            <span></span>\n            <a target=\"_blank\" href=\"http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=31011402004625\">\n              <span>沪公网安备 31011402004625号</span>\n            </a>\n          </div>\n        </div>\n      </div>\n    );\n  }\n}\n\nCopyright.propTypes = {\n\n};\n\nexport default Copyright;\n"
  },
  {
    "name": "Dealer",
    "label": "Dealer",
    "dir": "app/components/Dealer",
    "file": "app/components/Dealer/DealerMap/index.js",
    "lang": "js",
    "lines": 241,
    "code": "/**\n *\n * DealerMap\n *\n */\n\nimport React from 'react';\nimport {getAMapKey} from '../../../config/Utility';\nimport PropTypes from 'prop-types';\nimport { connect } from 'react-redux';\nimport { createStructuredSelector } from 'reselect';\nimport images from '../../../config/images/images';\nimport {getShopDealerListAction} from '../../../containers/Dealer/actions';\nimport {makeSelectListInfo} from '../../../containers/Dealer/selectors';\n// import styled from 'styled-components';\n\nimport {FormattedMessage} from 'react-intl';\nimport messages from './messages';\n\nclass DealerMap extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    this.state = {\n      src: '',\n      listInfo: this.props.listInfo,\n      cityId: this.props.cityId,\n      location: null,\n    }\n  }\n\n  componentDidMount() {\n    getAMapKey().then((location)=>{\n      this.setState({location})\n    })\n    let params ={\n      cityId: this.state.cityId,\n    }\n    this.props.getShopDealerList(params);\n  }\n  componentWillMount(){\n\n  }\n\n  componentWillReceiveProps(nextProps) {\n    if (nextProps.cityId !== this.props.cityId) {\n      let params ={\n        cityId: nextProps.cityId,\n      }\n      this.props.getShopDealerList(params);\n    } else if (nextProps.areaId !== this.props.areaId) {\n      let params ={\n        cityId: nextProps.cityId,\n        areaid: nextProps.areaId,\n      }\n      this.props.getShopDealerList(params);\n    } else if ( nextProps.keyword !== this.props.keyword) {\n      let params ={\n        cityId: nextProps.cityId,\n        keyword: nextProps.keyword,\n      }"
  },
  {
    "name": "EmptyPage",
    "label": "EmptyPage",
    "dir": "app/components/EmptyPage",
    "file": "app/components/EmptyPage/index.js",
    "lang": "js",
    "lines": 30,
    "code": "/**\n*\n* EmptyPage\n*\n*/\n\nimport React from 'react';\nimport Images from '../../config/images/images'\n// import styled from 'styled-components';\n\nimport { FormattedMessage } from 'react-intl';\nimport messages from './messages';\n\nclass EmptyPage extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  render() {\n    return (\n      <div className=\"EmptyPage bg-main\">\n        <img src={Images.search.empty} alt=\"\"/>\n        <p className=\"fs-md\">{this.props.title}</p>\n      </div>\n    );\n  }\n}\n\nEmptyPage.propTypes = {\n\n};\n\nexport default EmptyPage;\n"
  },
  {
    "name": "EvaluateStar",
    "label": "测试",
    "dir": "app/components/EvaluateStar",
    "file": "app/components/EvaluateStar/index.js",
    "lang": "js",
    "lines": 34,
    "code": "/**\n*\n* EvaluateStar\n*\n*/\n\nimport React from 'react';\n// import styled from 'styled-components';\nimport images from '../../config/images/images';\nimport { FormattedMessage } from 'react-intl';\nimport messages from './messages';\nimport './index.scss'\n/**\n * 评价星数\n * @param number 星星数量\n * @returns {XML}\n * @constructor\n */\nfunction EvaluateStar(number) {\n  let html = ''\n  for(let i = 0;i < number;i++){\n    html += '<img src=\"'+images.hompage.start+'\"/>'\n  }\n  return (\n    <span className=\"fs-xs\" dangerouslySetInnerHTML={{ __html:html }}></span>\n  );\n}\n\nEvaluateStar.propTypes = {\n\n};\n\nexport default EvaluateStar;\n"
  },
  {
    "name": "Footer",
    "label": "Footer",
    "dir": "app/components/Footer",
    "file": "app/components/Footer/tests/index.test.js",
    "lang": "js",
    "lines": 35,
    "code": "import React from 'react';\nimport { shallow } from 'enzyme';\nimport { FormattedMessage } from 'react-intl';\n\nimport A from 'components/A';\nimport messages from '../messages';\nimport Footer from '../index';\n\ndescribe('<Footer />', () => {\n  it('should render the copyright notice', () => {\n    const renderedComponent = shallow(\n      <Footer />\n    );\n    expect(renderedComponent.contains(\n      <section>\n        <FormattedMessage {...messages.licenseMessage} />\n      </section>\n    )).toBe(true);\n  });\n\n  it('should render the credits', () => {\n    const renderedComponent = shallow(<Footer />);\n    expect(renderedComponent.contains(\n      <section>\n        <FormattedMessage\n          {...messages.authorMessage}\n          values={{\n            author: <A href=\"https://twitter.com/mxstbr\">Max Stoiber</A>,\n          }}\n        />\n      </section>\n    )).toBe(true);\n  });\n});\n"
  },
  {
    "name": "H1",
    "label": "H1",
    "dir": "app/components/H1",
    "file": "app/components/H1/tests/index.test.js",
    "lang": "js",
    "lines": 23,
    "code": "import React from 'react';\nimport { shallow } from 'enzyme';\n\nimport H1 from '../index';\n\ndescribe('<H1 />', () => {\n  it('should render a prop', () => {\n    const id = 'testId';\n    const renderedComponent = shallow(\n      <H1 id={id} />\n    );\n    expect(renderedComponent.prop('id')).toEqual(id);\n  });\n\n  it('should render its text', () => {\n    const children = 'Text';\n    const renderedComponent = shallow(\n      <H1>{children}</H1>\n    );\n    expect(renderedComponent.contains(children)).toBe(true);\n  });\n});\n"
  },
  {
    "name": "H2",
    "label": "H2",
    "dir": "app/components/H2",
    "file": "app/components/H2/tests/index.test(1).js",
    "lang": "js",
    "lines": 23,
    "code": "import React from 'react';\nimport { shallow } from 'enzyme';\n\nimport H2 from '../index';\n\ndescribe('<H2 />', () => {\n  it('should render a prop', () => {\n    const id = 'testId';\n    const renderedComponent = shallow(\n      <H2 id={id} />\n    );\n    expect(renderedComponent.prop('id')).toEqual(id);\n  });\n\n  it('should render its text', () => {\n    const children = 'Text';\n    const renderedComponent = shallow(\n      <H2>{children}</H2>\n    );\n    expect(renderedComponent.contains(children)).toBe(true);\n  });\n});\n"
  },
  {
    "name": "H3",
    "label": "H3",
    "dir": "app/components/H3",
    "file": "app/components/H3/tests/index.test.js",
    "lang": "js",
    "lines": 23,
    "code": "import React from 'react';\nimport { shallow } from 'enzyme';\n\nimport H3 from '../index';\n\ndescribe('<H3 />', () => {\n  it('should render a prop', () => {\n    const id = 'testId';\n    const renderedComponent = shallow(\n      <H3 id={id} />\n    );\n    expect(renderedComponent.prop('id')).toEqual(id);\n  });\n\n  it('should render its text', () => {\n    const children = 'Text';\n    const renderedComponent = shallow(\n      <H3>{children}</H3>\n    );\n    expect(renderedComponent.contains(children)).toBe(true);\n  });\n});\n"
  },
  {
    "name": "Header",
    "label": "Header",
    "dir": "app/components/Header",
    "file": "app/components/Header/index.js",
    "lang": "js",
    "lines": 32,
    "code": "import React from 'react';\nimport { FormattedMessage } from 'react-intl';\n\nimport A from './A';\nimport Img from './Img';\nimport NavBar from './NavBar';\nimport HeaderLink from './HeaderLink';\nimport Banner from './banner.jpg';\nimport messages from './messages';\n\nclass Header extends React.Component { // eslint-disable-line react/prefer-stateless-function\n  render() {\n    return (\n      <div>\n        <A href=\"https://twitter.com/mxstbr\">\n          <Img src={Banner} alt=\"react-boilerplate - Logo\" />\n        </A>\n        <NavBar>\n          <HeaderLink to=\"/\">\n            <FormattedMessage {...messages.home} />\n          </HeaderLink>\n          <HeaderLink to=\"/features\">\n            <FormattedMessage {...messages.features} />\n          </HeaderLink>\n        </NavBar>\n      </div>\n    );\n  }\n}\n\nexport default Header;\n"
  },
  {
    "name": "Header1",
    "label": "Header1",
    "dir": "app/components/Header1",
    "file": "app/components/Header1/index.js",
    "lang": "js",
    "lines": 33,
    "code": "/**\n*\n* Header\n*\n*/\n\nimport React from 'react';\n// import './header.scss';\n// import styled from 'styled-components';\n\nimport { FormattedMessage } from 'react-intl';\nimport messages from './messages';\n\nclass Header extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  render() {\n    return (\n      <div className=\"headerLogin bg-white\">\n        <div className='headerContent screen-outer'>\n          {/*<FormattedMessage {...messages.header} />*/}\n          <span className=\"headerLogin-pic\"></span>\n          <span className=\"headerLogin-font\"></span>\n        </div>\n      </div>\n    );\n  }\n}\n\nHeader.propTypes = {\n\n};\n\nexport default Header;\n"
  },
  {
    "name": "HeaderLogin",
    "label": "日志",
    "dir": "app/components/HeaderLogin",
    "file": "app/components/HeaderLogin/index.js",
    "lang": "js",
    "lines": 225,
    "code": "/**\n *\n * HeaderLogin\n *\n */\n\nimport React from 'react';\nimport {createStructuredSelector} from 'reselect';\nimport {connect} from 'react-redux';\nimport {getRequest, postRequest} from '../../config/service';\nimport {checkIsPropertyExistInResData, checkLoginOrNot} from \"../../config/Utility\";\nimport Images from '../../config/images/images';\nimport {push} from 'react-router-redux';\n// import './headerlogin.scss'\n// import styled from 'styled-components';\nimport {loadHomeInfoAction} from '../../containers/App/actions';\nimport {makeSelectHomeInfo} from '../../containers/App/selectors';\nimport {FormattedMessage} from 'react-intl';\nimport messages from './messages';\nimport constant from 'config/CONSTANT'\nimport ssr from 'config/ssr'\nimport {rcsInt,getRongCloud} from \"../../config/Utility\";\nconst window = ssr.window;\nconst location = ssr.location;\nconst sessionStorage = ssr.sessionStorage;\nconst h5_baseUrl = constant.h5_baseURL\nclass HeaderLogin extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props)\n    this.state = {\n      name: false,\n      homeInfo: 1,\n      addressList: false,\n    }\n  }\n\n  componentDidMount(){\n    let cityId = sessionStorage.getItem('cityId');\n    !sessionStorage.getItem('cityName') || !cityId ?\n      this.getLocalCity() : this.props.callback && this.props.callback(cityId);\n\n    this.getHoyCity()\n    if (checkLoginOrNot()) {\n      postRequest('api/svwservices/usercenter/info', {}).then((data) => {\n        (checkIsPropertyExistInResData(data, ['retCode']) && data.retCode == '200' && checkIsPropertyExistInResData(data, ['retData'])) && this.setState({homeInfo: data.retData})\n      })\n    } else {\n      this.setState({homeInfo: 2})\n    }\n  }\n\n  componentWillReceiveProps(nextProps) {\n\n  }\n\n  getLocalCity() {\n    const url = 'location'\n    getRequest(url).then(json => {\n      if (checkIsPropertyExistInResData(json, ['retCode']) && json.retCode == '200'\n        && checkIsPropertyExistInResData(json, ['retData'])) {"
  },
  {
    "name": "HomePageNav",
    "label": "HomePageNav",
    "dir": "app/components/HomePageNav",
    "file": "app/components/HomePageNav/index.js",
    "lang": "js",
    "lines": 52,
    "code": "/**\n*\n* HomePageNav\n*\n*/\n\nimport React from 'react';\nimport SearchInput from '../SearchInput/index'\nimport Images from '../../config/images/images';\nimport ssr from 'config/ssr'\nconst location = ssr.location;\nconst window = ssr.window;\nimport { FormattedMessage } from 'react-intl';\nimport messages from './messages';\n\nclass HomePageNav extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props){\n    super(props);\n    this.data = {\n      pathName : location.pathname,\n    }\n  }\n  changeRoute(url){\n    // window.location.href= url\n    window.open(url)\n  }\n  render() {\n    let {pathName} = this.data;\n    return (\n      <div className=\"HomePage-header screen-outer\">\n        <div className=\"HomePage-header-middle\">\n          <img className='point' src={Images.hompage.logo} alt=\"\" onClick={()=>window.location.pathname !== '/' ? location.href = '/' : ''}/>\n          <a className={pathName=='/' && 'skyblue'} onClick={()=>pathName!=='/' && this.changeRoute('/')}>首页</a>\n          <a className={pathName=='/search/enclosure' && 'skyblue'} onClick={()=>pathName!=='/search/enclosure' &&this.changeRoute('/search/enclosure?rootShopCatShowId=1873')}>车品</a>\n          <a className={pathName=='/search/maintain' && 'skyblue'} onClick={()=>pathName!=='/search/maintain' &&this.changeRoute('/search/maintain?rootShopCatShowId=1817')}>保养</a>\n          <a className={pathName=='/finance' && 'skyblue'} onClick={()=>pathName!=='/finance' &&this.changeRoute('/finance')}>金融</a>\n          {/*<span>保险</span>*/}\n          <a className={pathName=='/carList' && 'skyblue'} onClick={()=>pathName!=='/carList' &&this.changeRoute('/carList')}>数字展厅</a>\n          <a className={pathName=='/collectcoupon' && 'skyblue'} onClick={()=>pathName!=='/collectcoupon' &&this.changeRoute('/collectcoupon')}>领劵</a>\n          <SearchInput />\n        </div>\n      </div>\n    );\n  }\n}\n\nHomePageNav.propTypes = {\n\n};\n\nexport default HomePageNav;\n"
  },
  {
    "name": "HtmlDocument",
    "label": "文档",
    "dir": "app/components/HtmlDocument",
    "file": "app/components/HtmlDocument/index.js",
    "lang": "js",
    "lines": 95,
    "code": "/* eslint-disable react/no-danger */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport htmlescape from 'htmlescape';\n\n// We use this component only on the server side.\nexport default function HtmlDocument({lang, head,headData, css, appMarkup, state, assets, webpackDllNames}) {\n  const attrs = head.htmlAttributes.toComponent();\n  return (\n    <html lang={lang} {...attrs}>\n    <head>\n      <meta charSet=\"utf-8\"/>\n      <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"/>\n      {/* Allow installing the app to the homescreen */}\n      <link rel=\"manifest\" href=\"/manifest.json\"/>\n      <meta name=\"mobile-web-app-capable\" content=\"yes\"/>\n      <meta name=\"apple-mobile-web-app-title\" content=\"react boilerplate\"/>\n\n      {/* iOS home screen icons */}\n      <link rel=\"apple-touch-icon\" sizes=\"120x120\" href=\"/icon-120x120.png\"/>\n      <link rel=\"apple-touch-icon\" sizes=\"152x152\" href=\"/icon-152x152.png\"/>\n      <link rel=\"apple-touch-icon\" sizes=\"167x167\" href=\"/icon-167x167.png\"/>\n      <link rel=\"apple-touch-icon\" sizes=\"180x180\" href=\"/icon-180x180.png\"/>\n\n      <link rel=\"icon\" href=\"/favicon.ico\"/>\n      <link rel=\"stylesheet\" href=\"/rongcloud/cs.min.css\"/>\n\n        {/*<!-- 可以将 SDK 下载到本地 配置 gruntfile 与 cs.js 合并压缩成一个 js 文件 -->*/}\n        <script src=\"/rongcloud/RongIMLib-cs.js\"></script>\n        <script src=\"//cdn.ronghub.com/RongEmoji-2.2.4.min.js\"></script>\n        <script src=\"//cdn.ronghub.com/RongIMVoice-2.2.4.min.js\"></script>\n        <script src=\"/rongcloud/cs.min.js\"></script>\n      {/*{head.title.toComponent()}*/}\n      {/*{head.meta.toComponent()}*/}\n      {head.link.toComponent()}\n      <title data-react-helmet=\"true\">{headData&&headData.title}</title>\n      <meta data-react-helmet=\"true\" name=\"description\" content={headData&&headData.description}/>\n      <meta name=\"keywords\" content={headData&&headData.keywords}/>\n      {/* vendor.css */}\n      <link href={assets.main.css} rel=\"stylesheet\"/>\n\n      {/* server side rendered css style tags */}\n      {css}\n      {/*高德地图 */}\n      <script type=\"text/javascript\" src=\"//webapi.amap.com/maps?v=1.3&key=c5d76f4bbb0f5daaec3c35fc0511c01f&plugin=AMap.Geocoder,AMap.ToolBar,AMap.Autocomplete\"></script>\n    </head>\n    <body>\n    {/* Display a message if JS has been disabled on the browser. */}\n    <noscript>\n      If you are seeing this message, that means <strong>JavaScript has been disabled on your browser</strong>\n      , please <strong>enable JS</strong> to make this app work.\n    </noscript>\n\n    <div id=\"app\">\n      {/* our app markup */}\n      <div dangerouslySetInnerHTML={{__html: appMarkup}}/>\n    </div>\n\n    {/* our app state */}"
  },
  {
    "name": "Img",
    "label": "Img",
    "dir": "app/components/Img",
    "file": "app/components/Img/tests/index.test.js",
    "lang": "js",
    "lines": 45,
    "code": "import React from 'react';\nimport { shallow } from 'enzyme';\n\nimport Img from '../index';\n\nconst src = 'test.png';\nconst alt = 'test';\nconst renderComponent = (props = {}) => shallow(\n  <Img src={src} alt={alt} {...props} />\n);\n\ndescribe('<Img />', () => {\n  it('should render an <img> tag', () => {\n    const renderedComponent = renderComponent();\n    expect(renderedComponent.is('img')).toBe(true);\n  });\n\n  it('should have an src attribute', () => {\n    const renderedComponent = renderComponent();\n    expect(renderedComponent.prop('src')).toEqual(src);\n  });\n\n  it('should have an alt attribute', () => {\n    const renderedComponent = renderComponent();\n    expect(renderedComponent.prop('alt')).toEqual(alt);\n  });\n\n  it('should not have a className attribute', () => {\n    const renderedComponent = renderComponent();\n    expect(renderedComponent.prop('className')).toBeUndefined();\n  });\n\n  it('should adopt a className attribute', () => {\n    const className = 'test';\n    const renderedComponent = renderComponent({ className });\n    expect(renderedComponent.hasClass(className)).toBe(true);\n  });\n\n  it('should not adopt a srcset attribute', () => {\n    const srcset = 'test-HD.png 2x';\n    const renderedComponent = renderComponent({ srcset });\n    expect(renderedComponent.prop('srcset')).toBeUndefined();\n  });\n});\n"
  },
  {
    "name": "IssueIcon",
    "label": "IssueIcon",
    "dir": "app/components/IssueIcon",
    "file": "app/components/IssueIcon/index.js",
    "lang": "js",
    "lines": 21,
    "code": "import React from 'react';\nimport PropTypes from 'prop-types';\n\nfunction IssueIcon(props) {\n  return (\n    <svg\n      height=\"1em\"\n      width=\"0.875em\"\n      className={props.className}\n    >\n      <path d=\"M7 2.3c3.14 0 5.7 2.56 5.7 5.7S10.14 13.7 7 13.7 1.3 11.14 1.3 8s2.56-5.7 5.7-5.7m0-1.3C3.14 1 0 4.14 0 8s3.14 7 7 7 7-3.14 7-7S10.86 1 7 1z m1 3H6v5h2V4z m0 6H6v2h2V10z\" />\n    </svg>\n  );\n}\n\nIssueIcon.propTypes = {\n  className: PropTypes.string,\n};\n\nexport default IssueIcon;\n"
  },
  {
    "name": "List",
    "label": "列表页",
    "dir": "app/components/List",
    "file": "app/components/List/index.js",
    "lang": "js",
    "lines": 36,
    "code": "import React from 'react';\nimport PropTypes from 'prop-types';\n\nimport Ul from './Ul';\nimport Wrapper from './Wrapper';\n\nfunction List(props) {\n  const ComponentToRender = props.component;\n  let content = (<div></div>);\n\n  // If we have items, render them\n  if (props.items) {\n    content = props.items.map((item) => (\n      <ComponentToRender key={`item-${item.id}`} item={item} />\n    ));\n  } else {\n    // Otherwise render a single component\n    content = (<ComponentToRender />);\n  }\n\n  return (\n    <Wrapper>\n      <Ul>\n        {content}\n      </Ul>\n    </Wrapper>\n  );\n}\n\nList.propTypes = {\n  component: PropTypes.func.isRequired,\n  items: PropTypes.array,\n};\n\nexport default List;\n"
  },
  {
    "name": "ListItem",
    "label": "列表页",
    "dir": "app/components/ListItem",
    "file": "app/components/ListItem/index.js",
    "lang": "js",
    "lines": 22,
    "code": "import React from 'react';\nimport PropTypes from 'prop-types';\n\nimport Item from './Item';\nimport Wrapper from './Wrapper';\n\nfunction ListItem(props) {\n  return (\n    <Wrapper>\n      <Item>\n        {props.item}\n      </Item>\n    </Wrapper>\n  );\n}\n\nListItem.propTypes = {\n  item: PropTypes.any,\n};\n\nexport default ListItem;\n"
  },
  {
    "name": "Loading",
    "label": "Loading",
    "dir": "app/components/Loading",
    "file": "app/components/Loading/index.js",
    "lang": "js",
    "lines": 30,
    "code": "/**\n*\n* Loading\n*\n*/\n\nimport React from 'react';\n// import styled from 'styled-components';\n\nimport { FormattedMessage } from 'react-intl';\nimport messages from './messages';\n\nclass Loading extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  render() {\n    return (\n        <ul className=\"loading-indicator-list\">\n          <li className=\"loading-indicator-list__item\">\n            <div className=\"loading-spinner-quarter\"></div>\n          </li>\n        </ul>\n    );\n  }\n}\n\nLoading.propTypes = {\n\n};\n\nexport default Loading;\n"
  },
  {
    "name": "LoadingIndicator",
    "label": "LoadingIndicator",
    "dir": "app/components/LoadingIndicator",
    "file": "app/components/LoadingIndicator/index.js",
    "lang": "js",
    "lines": 24,
    "code": "import React from 'react';\r\n\r\nimport Circle from './Circle';\r\nimport Wrapper from './Wrapper';\r\n\r\nconst LoadingIndicator = () => (\r\n  <Wrapper>\r\n    <Circle />\r\n    <Circle rotate={30} delay={-1.1} />\r\n    <Circle rotate={60} delay={-1} />\r\n    <Circle rotate={90} delay={-0.9} />\r\n    <Circle rotate={120} delay={-0.8} />\r\n    <Circle rotate={150} delay={-0.7} />\r\n    <Circle rotate={180} delay={-0.6} />\r\n    <Circle rotate={210} delay={-0.5} />\r\n    <Circle rotate={240} delay={-0.4} />\r\n    <Circle rotate={270} delay={-0.3} />\r\n    <Circle rotate={300} delay={-0.2} />\r\n    <Circle rotate={330} delay={-0.1} />\r\n  </Wrapper>\r\n);\r\n\r\nexport default LoadingIndicator;\r\n"
  },
  {
    "name": "LoginFooter",
    "label": "日志",
    "dir": "app/components/LoginFooter",
    "file": "app/components/LoginFooter/index.js",
    "lang": "js",
    "lines": 46,
    "code": "/**\n*\n* LoginFooter\n*\n*/\n\nimport React from 'react';\n// import './loginFooter.scss';\n// import styled from 'styled-components';\n\nimport { FormattedMessage } from 'react-intl';\nimport messages from './messages';\n\nclass LoginFooter extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  render() {\n    return (\n      <div className=\"LoginFooter-top\">\n        <div data-flex=\"box:justify\" className=\"LoginFooter bg-white screen-outer\">\n          {/*<FormattedMessage {...messages.header} />*/}\n          <div>\n            <span className=\"LoginFooter-pic LoginFooter-img\"></span>\n            <span className=\"LoginFooter-font LoginFooter-img\"></span>\n          </div>\n          {/*<ul data-flex=\"dir:left cross:center\" className=\"LoginFooter-center\">*/}\n          {/*<li className=\"LoginFooter-center-li point\">关于我们</li>*/}\n          {/*<li className=\"LoginFooter-center-li point\">产品</li>*/}\n          {/*<li className=\"LoginFooter-center-li point\">微博</li>*/}\n          {/*<li className=\"LoginFooter-center-li point\">联系我们</li>*/}\n          {/*</ul>*/}\n          {/*<div>*/}\n          {/*<span className=\"point LoginFooter-weixin LoginFooter-img LoginFooter-right\"></span>*/}\n          {/*<span className=\"point LoginFooter-weibo LoginFooter-img LoginFooter-right\"></span>*/}\n          {/*<span className=\"point LoginFooter-qq LoginFooter-img LoginFooter-right\"></span>*/}\n          {/*</div>*/}\n        </div>\n      </div>\n    );\n  }\n}\n\nLoginFooter.propTypes = {\n\n};\n\nexport default LoginFooter;\n"
  },
  {
    "name": "OrderDetails",
    "label": "详情页",
    "dir": "app/components/OrderDetails",
    "file": "app/components/OrderDetails/OrderInformation/index.js",
    "lang": "js",
    "lines": 325,
    "code": "/**\n *\n * OrderInformation\n *\n */\n\nimport React from 'react';\nimport {message} from 'antd';\nimport {postRequest, getRequest, getparams} from '../../../config/service';\nimport Payment from '../../../components/Payment'\n// import styled from 'styled-components';\n\nimport {FormattedMessage} from 'react-intl';\nimport messages from './messages';\n\nclass OrderInformation extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    this.state = {\n      select: 0,\n      showReason: false,\n      paymentShow: false,\n      orderParams: {type: 'myCenter'},\n    }\n  }\n\n  renderHead = () => {\n    let status = this.props.detail.order.status;\n    console.log(status, 'orderinformation status');\n    if (status === 1) {\n      return \"待付款\";\n    }\n    else if (status === 2) {\n      return \"买家已付款\";\n    }\n    else if (status === 3) {\n      return \"卖家已发货\";\n    }\n    else if (status === 4) {\n      return \"交易成功\";\n    }\n    else {\n      return \"交易关闭\";\n    }\n  }\n\n  // 显示剩余时间or已核销\n  renderTimeOrScan = () => {\n    let status = this.props.detail.order.status;\n    let {isVirtual} = this.props.detail.order;\n    if (status === 1) {\n      return (this.timeRemaining(this.props.detail.time).min)\n    } else if (status === 4 && isVirtual === 1) {\n      return ( \"已核销-\" + this.props.detail.order.verifictionClerk)\n    } else {\n      return '';\n    }\n  }\n\n  // 付款剩余时间"
  },
  {
    "name": "PageTitle",
    "label": "PageTitle",
    "dir": "app/components/PageTitle",
    "file": "app/components/PageTitle/index.js",
    "lang": "js",
    "lines": 33,
    "code": "/**\n *\n * PageTitle\n *\n */\n\nimport React from 'react';\n// import styled from 'styled-components';\nimport Helmet from 'react-helmet';\n\nclass PageTitle extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n    constructor(props) { // eslint-disable-line\n        super(props);\n    }\n    render() {\n        return (\n            <Helmet\n                title={this.props.message}\n                link={[{rel:'apple-touch-icon-precomposed',href:this.props.imgUrl}]}\n                meta={[\n                    { name: 'description', content: 'Description of Example' },\n                ]}\n            />\n        );\n    }\n}\n\nPageTitle.propTypes = {\n\n};\n\nexport default PageTitle;\n"
  },
  {
    "name": "Payment",
    "label": "Payment",
    "dir": "app/components/Payment",
    "file": "app/components/Payment/index.js",
    "lang": "js",
    "lines": 150,
    "code": "/**\n *\n * Payment\n *\n */\n\nimport React from 'react';\nimport images from 'config/images/images'\nimport {postRequest} from  'config/service'\nimport { message } from 'antd';\n\nclass Payment extends React.PureComponent {\n  constructor(props) {\n    super(props)\n    this.state = {\n      payMode: [{\n        name: '微信',\n        url: images.payment.wechat,\n        type: 'WEIXIN_PAY_MOBILE',\n        status: 0,// 0不可用 1默认选择 2默认未选中\n      }, {\n        name: '支付宝',\n        url: images.payment.paylight,\n        type: 'ALP_MOBILE',\n        status: 1,\n      }],\n      alipayResult:'',\n    }\n    this.data = {\n      type: ''\n    }\n  }\n\n  /**\n   * 选择支付方式\n   */\n  typeOption() {\n    return this.state.payMode.filter((item, index) => {\n      return item.status == 1;\n    })[0];\n  }\n\n  /**\n   * 支付\n   */\n  payNow() {\n    let param = {\n        \"orderIds\": this.props.orderId,\n        \"payTypeId\": \"ALP\",\n        \"showUrl\": `${window.location.origin}/my-order/1`,\n        \"returnUrl\": `${window.location.origin}/paySuccess`,\n        \"subject\": '上汽大众',\n      },\n      type = this.typeOption().type;\n    if (type == \"ALP_MOBILE\") {\n      this.alipaySubmit(param);\n    } else {\n      this.wexinpaySubmit(Object.assign(param, {\"payTypeId\": \"WX_H5\"}));\n    }\n  }"
  },
  {
    "name": "ProgressBar",
    "label": "ProgressBar",
    "dir": "app/components/ProgressBar",
    "file": "app/components/ProgressBar/tests/index.test.js",
    "lang": "js",
    "lines": 122,
    "code": "import React from 'react';\nimport { mount } from 'enzyme';\nimport sinon from 'sinon';\n\nimport withProgressBar from '../index';\nimport ProgressBar from '../ProgressBar';\n\nlet clock = null;\nconst sandbox = sinon.sandbox.create();\n\ndescribe('withProgressBar()', () => {\n  beforeEach(() => {\n    clock = sinon.useFakeTimers();\n  });\n\n  afterEach(() => {\n    clock = sandbox.restore();\n  });\n\n  function Component() {\n    return (\n      <div></div>\n    );\n  }\n\n  const router = {\n    listenBefore: () => (() => {}),\n  };\n\n  const HocComponent = withProgressBar(Component);\n\n  it('Should exist', () => {\n    const renderedComponent = mount(\n      <HocComponent />\n    );\n\n    expect(renderedComponent.find(Component).length).toBe(1);\n  });\n\n  it('Should render <ProgressBar />', () => {\n    const renderedComponent = mount(\n      <HocComponent />\n    );\n\n    expect(renderedComponent.find(ProgressBar).length).toBe(1);\n  });\n\n  it('Should initially have state.progress = -1', () => {\n    const renderedComponent = mount(\n      <HocComponent />\n    );\n\n    expect(renderedComponent.state().progress).toBe(-1);\n  });\n\n  it('Should initially have state.loadedRoutes = current route', () => {\n    const renderedComponent = mount(\n      <HocComponent location={{ pathname: '/' }} />\n    );\n"
  },
  {
    "name": "ReposList",
    "label": "列表页",
    "dir": "app/components/ReposList",
    "file": "app/components/ReposList/tests/index.test.js",
    "lang": "js",
    "lines": 62,
    "code": "import { shallow, mount } from 'enzyme';\nimport React from 'react';\nimport { IntlProvider } from 'react-intl';\n\nimport RepoListItem from 'containers/RepoListItem';\nimport List from 'components/List';\nimport LoadingIndicator from 'components/LoadingIndicator';\nimport ReposList from '../index';\n\ndescribe('<ReposList />', () => {\n  it('should render the loading indicator when its loading', () => {\n    const renderedComponent = shallow(\n      <ReposList loading />\n    );\n    expect(renderedComponent.contains(<List component={LoadingIndicator} />)).toEqual(true);\n  });\n\n  it('should render an error if loading failed', () => {\n    const renderedComponent = mount(\n      <IntlProvider locale=\"en\">\n        <ReposList\n          loading={false}\n          error={{ message: 'Loading failed!' }}\n        />\n      </IntlProvider>\n    );\n    expect(renderedComponent.text()).toMatch(/Something went wrong/);\n  });\n\n  it('should render the repositories if loading was successful', () => {\n    const repos = [{\n      owner: {\n        login: 'mxstbr',\n      },\n      html_url: 'https://github.com/react-boilerplate/react-boilerplate',\n      name: 'react-boilerplate',\n      open_issues_count: 20,\n      full_name: 'react-boilerplate/react-boilerplate',\n    }];\n    const renderedComponent = shallow(\n      <ReposList\n        repos={repos}\n        error={false}\n      />\n    );\n\n    expect(renderedComponent.contains(<List items={repos} component={RepoListItem} />)).toEqual(true);\n  });\n\n  it('should not render anything if nothing interesting is provided', () => {\n    const renderedComponent = shallow(\n      <ReposList\n        repos={false}\n        error={false}\n        loading={false}\n      />\n    );\n\n    expect(renderedComponent.html()).toEqual(null);\n  });"
  },
  {
    "name": "SearchInput",
    "label": "检索",
    "dir": "app/components/SearchInput",
    "file": "app/components/SearchInput/index.js",
    "lang": "js",
    "lines": 85,
    "code": "/**\n *\n * SearchInput\n *\n */\n\nimport React from 'react';\nimport Images from '../../config/images/images';\n// import './searchinput.scss'\n// import styled from 'styled-components';\n\nimport {FormattedMessage} from 'react-intl';\nimport messages from './messages';\n\nclass SearchInput extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props)\n    this.state = {\n      search: '途昂儿童座椅',\n      searchPleseholder:true,\n    }\n  }\n\n  componentDidMount() {\n\n  }\n\n  searchList(keyword) {\n    window.location.href='/search/productlistsearch?'+'keyWords='+keyword\n  }\n\n  searchKey(e) {\n    // console.log(this.refs.searchInput.value.replace(/(^\\s+)|(\\s+$)/g))\n    // console.log(e.target.value.replace(/(^\\s+)|(\\s+$)/g, \"\"))\n    const keywords = e.target.value.replace(/(^\\s+)|(\\s+$)|[@#\\$%\\^&\\*]+/g, \"\")\n    if (keywords) {\n      this.setState({search: keywords})\n    }\n    else {\n      this.setState({search: '途昂儿童座椅'})\n    }\n  }\n\n  handleKeyPress(e) {\n// 监听事件keyDown\n    document.addEventListener('keydown', function (e) {\n      // console.log(e.keyCode)\n    })\n\n    const keywords = e.target.value.replace(/(^\\s+)|(\\s+$)/g, \"\")\n    if (keywords) {\n      this.setState({search: keywords})\n    }\n    else {\n      this.setState({search: '途昂儿童座椅'})\n    }\n    if (e.keyCode === 13) {\n      this.searchList(this.state.search)\n    }\n  }"
  },
  {
    "name": "Toggle",
    "label": "Toggle",
    "dir": "app/components/Toggle",
    "file": "app/components/Toggle/index.js",
    "lang": "js",
    "lines": 38,
    "code": "/**\n*\n* LocaleToggle\n*\n*/\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\n\nimport Select from './Select';\nimport ToggleOption from '../ToggleOption';\n\nfunction Toggle(props) {\n  let content = (<option>--</option>);\n\n  // If we have items, render them\n  if (props.values) {\n    content = props.values.map((value) => (\n      <ToggleOption key={value} value={value} message={props.messages[value]} />\n    ));\n  }\n\n  return (\n    <Select value={props.value} onChange={props.onToggle}>\n      {content}\n    </Select>\n  );\n}\n\nToggle.propTypes = {\n  onToggle: PropTypes.func,\n  values: PropTypes.array,\n  value: PropTypes.string,\n  messages: PropTypes.object,\n};\n\nexport default Toggle;\n"
  },
  {
    "name": "ToggleOption",
    "label": "ToggleOption",
    "dir": "app/components/ToggleOption",
    "file": "app/components/ToggleOption/tests/index.test.js",
    "lang": "js",
    "lines": 33,
    "code": "import React from 'react';\nimport { shallow, mount } from 'enzyme';\nimport { IntlProvider, defineMessages } from 'react-intl';\n\nimport ToggleOption from '../index';\n\ndescribe('<ToggleOption />', () => {\n  it('should render default language messages', () => {\n    const defaultEnMessage = 'someContent';\n    const message = defineMessages({\n      enMessage: {\n        id: 'boilerplate.containers.LocaleToggle.en',\n        defaultMessage: defaultEnMessage,\n      },\n    });\n    const renderedComponent = shallow(\n      <IntlProvider locale=\"en\">\n        <ToggleOption value=\"en\" message={message.enMessage} />\n      </IntlProvider>\n    );\n    expect(renderedComponent.contains(<ToggleOption value=\"en\" message={message.enMessage} />)).toBe(true);\n  });\n\n  it('should display `value`(two letter language code) when `message` is absent', () => {\n    const renderedComponent = mount(\n      <IntlProvider locale=\"de\">\n        <ToggleOption value=\"de\" />\n      </IntlProvider>\n    );\n    expect(renderedComponent.text()).toBe('de');\n  });\n});\n"
  },
  {
    "name": "UserCenter",
    "label": "用户 / 账号",
    "dir": "app/components/UserCenter",
    "file": "app/components/UserCenter/LeftMenu/index.js",
    "lang": "js",
    "lines": 40,
    "code": "/**\n*\n* LeftMenu\n*\n*/\n\nimport React from 'react';\nimport Images from \"../../../config/images/images\";\n// import styled from 'styled-components';\n\n\nclass LeftMenu extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  render() {\n    return (\n      <aside className='my-left-menu'>\n        <ul>\n          <li className='li-item' onClick={()=>{location.href='/my'}}>{this.props.activyIndex===0?<a>我的主页</a>:'我的主页'}\n            <span><img src={this.props.activyIndex==0?Images.mycoupon.chevronrightcopy:Images.usercenter.righticon} alt='' /></span></li>\n          <li className='li-item' onClick={()=>{location.href='/orderlist'}}>{this.props.activyIndex===1?<a>我的订单</a>:'我的订单'}\n            <span><img src={this.props.activyIndex==1?Images.mycoupon.chevronrightcopy:Images.usercenter.righticon} alt='' /></span></li>\n          <li className='li-item' onClick={()=>{location.href='/myfavoriteslist'}}>{this.props.activyIndex===2?<a>我的收藏</a>:'我的收藏'}\n            <span><img src={this.props.activyIndex==2?Images.mycoupon.chevronrightcopy:Images.usercenter.righticon} alt='' /></span></li>\n          <li className='li-item' onClick={()=>{location.href='/mycoupon'}}>{this.props.activyIndex===3?<a>我的优惠券</a>:'我的优惠券'}\n            <span><img src={this.props.activyIndex==3?Images.mycoupon.chevronrightcopy:Images.usercenter.righticon} alt='' /></span></li>\n          <li className='li-item' onClick={()=>{location.href='/configlist'}}>{this.props.activyIndex===4?<a>我的定制</a>:'我的定制'}\n            <span><img src={this.props.activyIndex==4?Images.mycoupon.chevronrightcopy:Images.usercenter.righticon} alt='' /></span></li>\n          {/*<li className='li-item'>{this.props.activyIndex===5?<a>退款中心</a>:'退款中心'}*/}\n            {/*<span><img src={this.props.activyIndex==5?Images.mycoupon.chevronrightcopy:Images.usercenter.righticon} alt='' /></span></li>*/}\n        </ul>\n      </aside>\n    );\n  }\n}\n\nLeftMenu.propTypes = {\n\n};\n\nexport default LeftMenu;\n"
  },
  {
    "name": "app",
    "label": "app",
    "dir": "app/app",
    "file": "app/app.js",
    "lang": "js",
    "lines": 83,
    "code": "/**\n * app.js\n *\n * This is the entry file for the application, only setup and boilerplate\n * code.\n */\n\n// Needed for redux-saga es6 generator support\nimport 'babel-polyfill';\nimport browserHistory from 'react-router/lib/browserHistory';\n\n// Load the favicon, the manifest.json file and the .htaccess file\n/* eslint-disable import/no-webpack-loader-syntax */\nimport '!file-loader?name=[name].[ext]!./images/favicon.ico';\n// import '!file-loader?name=[name].[ext]!./images/icon-72x72.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-96x96.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-120x120.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-128x128.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-144x144.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-152x152.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-167x167.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-180x180.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-192x192.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-384x384.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-512x512.png';\n// import '!file-loader?name=[name].[ext]!./manifest.json';\nimport 'file-loader?name=[name].[ext]!./.htaccess'; // eslint-disable-line import/extensions\n/* eslint-enable import/no-webpack-loader-syntax */\n\n// Import CSS reset\nimport 'sanitize.css/sanitize.css';\n\n// Global styles should be injected before any other scoped style, so make sure\n// this file is imported before any styled component.\nimport 'global-styles';\nimport 'antd/dist/antd.css';\n\n// Import all the third party stuff\nimport './setup/openSansObserver';\nimport syncHistoryWithStore from './setup/syncHistoryWithStore';\nimport ensureIntlSupport from './setup/ensureIntlSupport';\nimport configureStore from './store';\nimport renderInBrowser from './renderInBrowser';\nimport createRoutes from './routes';\n// Import i18n messages\nimport { translationMessages as messages } from './i18n';\n// import global CSS\nimport './config/global-css.scss';\n// import flex.css\nimport \"flex.css/dist/data-flex.css\";\n\n// The initial state of the app can be set on the server\nconst initialState = window.APP_STATE || {};\n\n// Create redux store with history\n// this uses the singleton browserHistory provided by react-router\n// Optionally, this could be changed to leverage a created history\n// e.g. `const browserHistory = useRouterHistory(createBrowserHistory)();`\nconst store = configureStore(initialState, browserHistory);\n"
  },
  {
    "name": "containers",
    "label": "containers",
    "dir": "app/containers",
    "file": "app/containers/My/index.js",
    "lang": "js",
    "lines": 522,
    "code": "/*\n *\n * My\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport {connect} from 'react-redux';\nimport {createStructuredSelector} from 'reselect';\nimport { push } from 'react-router-redux';\nimport LeftMenu from '../../components/UserCenter/LeftMenu';\nimport HeaderMenu from '../../components/UserCenter/HeaderMenu';\nimport UserCenterNav from '../../components/UserCenter/UserCenterNav';\nimport HeaderLogin from '../../components/HeaderLogin';\nimport LoginFooter from '../../components/LoginFooter';\nimport Copyright from '../../components/Copyright';\nimport Images from \"../../config/images/images\";\nimport {loadHomeInfoAction} from './actions';\nimport {makeSelectMyInfo} from './selectors';\nimport constant from \"../../config/CONSTANT\";\nimport {Input, Dropdown, Button, Icon, Menu, Modal, message} from 'antd';\nvar QRCode = require('qrcode.react');\nimport {Encryption} from '../../config/Utility';\nimport Payment from 'components/Payment'\nconst confirm = Modal.confirm;\nimport {postRequest} from '../../config/service';\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nexport class My extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props)\n    this.state = {\n      paymentShow: false,\n      orderParams: {type: 'myCenter'},\n    }\n  }\n\n  componentWillMount() {\n    // if(process.env.BROWSER&&sessionStorage.token!=null&&sessionStorage.token!=''&&sessionStorage.userId!=null&&sessionStorage.userId!=''&&(sessionStorage.token===sessionStorage.userId)){\n    // this.props.getHomeInfo();\n    // }\n  }\n  componentDidMount() {\n    this.props.getHomeInfo();\n  }\n\n\n  payNow(order) {\n    let {HomeInfo} = this.props,\n      {orderParams} = this.state;\n    HomeInfo && this.setState({\n      orderParams: Object.assign(orderParams, {\n        orderId: order.id,\n        payMoney: order.total,\n        orderNum: order.subNum\n      }), paymentShow: true\n    })\n  }\n"
  },
  {
    "name": "global-styles",
    "label": "global styles",
    "dir": "app/global-styles",
    "file": "app/global-styles.js",
    "lang": "js",
    "lines": 64,
    "code": "import {injectGlobal} from 'styled-components';\n\n/* eslint no-unused-expressions: 0 */\ninjectGlobal`\n  li { list-style: none; }\n  a, a:hover { text-decoration: none; }\n  button, p, ul, ol, dl, dt, dd, h1, h2, h3, h4, h5, input { margin: 0; padding: 0; }\n  input,button{ border:0; outline:none;}\n  *{color:#1d1f20;font-family:'PingFangSC','VWTextRegular','Microsoft YaHei';}\n  html,\n  body {\n    height: 100%;\n    max-width:100vw;\n    min-width:675px;\n    margin: 0 auto;\n  } \n  \n  input {\n    outline: none;\n  }\n\n  #app {\n    background-color: #fff;\n    min-height: 100%;\n    min-width: 100%;\n  }\n\n  /** 初始化antd锚点样式 **/\n  .ant-affix{z-index:999;max-width:100vw;min-width:1200px;}\n  .ant-row{\n    max-width:100vw;\n    min-width:1200px;\n  }\n  .ant-anchor-wrapper{\n    height:100%;\n    background: inherit !important;\n    .ant-anchor{\n      max-width:1200px;\n      margin:0 auto;\n      padding-left: 1%;\n      .ant-anchor-link{\n        display: inline-block;\n        padding: 0 30px 0 0 ;\n      }\n      .ant-anchor-ink{\n        display:none !important;\n      }\n      .ant-anchor-ink::before{\n        background: none;\n      }\n      .ant-anchor-link-active > .ant-anchor-link-title {\n        color:#fff;\n      }\n    }\n  }\n  /** antd Cascader级联动 浮层样式 **/\n  .ant-cascader-menus{\n    z-index:99999 !important;\n  }\n  .ant-message{"
  },
  {
    "name": "renderInBrowser",
    "label": "renderInBrowser",
    "dir": "app/renderInBrowser",
    "file": "app/renderInBrowser.js",
    "lang": "js",
    "lines": 25,
    "code": "import React from 'react';\nimport ReactDOM from 'react-dom';\nimport match from 'react-router/lib/match';\nimport applyRouterMiddleware from 'react-router/lib/applyRouterMiddleware';\nimport Router from 'react-router/lib/Router';\nimport useScroll from 'react-router-scroll/lib/useScroll';\nimport AppRoot from 'containers/AppRoot';\n\nexport default function renderInBrowser({ messages, store, routes, history }) {\n  match({ history, routes }, (error, redirectLocation, renderProps) => {\n    ReactDOM.render(\n      <AppRoot store={store} messages={messages}>\n        <Router\n          {...renderProps}\n          render={\n            // Scroll to top when going to a new page, imitating default browser behaviour\n            applyRouterMiddleware(useScroll())\n          }\n        />\n      </AppRoot>,\n      document.getElementById('app')\n    );\n  });\n}\n"
  },
  {
    "name": "routes",
    "label": "routes",
    "dir": "app/routes",
    "file": "app/routes.js",
    "lang": "js",
    "lines": 618,
    "code": "// These are the pages you can go to.\n// They are all wrapped in the App component, which should contain the navbar etc\n// See http://blog.mxstbr.com/2016/01/react-apps-with-pages for more information\n// about the code splitting business\nimport {getAsyncInjectors} from 'utils/asyncInjectors';\nimport App from 'containers/App';\nconst appSaga = require('./containers/App/sagas');\n\nconst errorLoading = (err) => {\n  console.error('Dynamic page loading failed', err); // eslint-disable-line no-console\n};\n\nconst loadModule = (cb) => (componentModule) => {\n  cb(null, componentModule.default);\n};\n\nfunction createChildRoutes(store) {\n  // create reusable async injectors using getAsyncInjectors factory\n  const {injectReducer, injectSagas} = getAsyncInjectors(store);\n  injectSagas(appSaga.default);\n  const carName = '/(pologti)(polo)(crosspolo)(granlavida)(crosslavida)(santana)(lamandogts)(lamando)(newlavida)(lavida)(passat)(phideon)(teramont)(tiguansilkroad)(tiguan)(touranl)(touran)(allnewtiguanl)(sharan)(newsantana)(gransantana)(crosssantana)(allnewtiguanl)'\n  return [\n    {\n      path: '/',\n      getComponent(nextState, cb) {\n        const importModules = Promise.all([\n          import('containers/HomePage/reducer'),\n          import('containers/HomePage/sagas'),\n          import('containers/HomePage'),\n        ]);\n\n        const renderRoute = loadModule(cb);\n\n        importModules.then(([reducer, sagas, component]) => {\n          injectReducer('home', reducer.default);\n          injectSagas(sagas.default);\n\n          renderRoute(component);\n        });\n\n        importModules.catch(errorLoading);\n      },\n    },\n    {\n      path: carName,\n      name: 'about',\n      getComponent(nextState, cb) {\n        const importModules = Promise.all([\n          import('containers/AboutPage/reducer'),\n          import('containers/AboutPage/sagas'),\n          import('containers/AboutPage'),\n        ]);\n        const renderRoute = loadModule(cb);\n        importModules.then(([reducer, sagas, component]) => {\n          injectReducer('about', reducer.default);\n          injectSagas(sagas.default);\n          renderRoute(component);\n        });\n\n        importModules.catch(errorLoading);"
  },
  {
    "name": "serverEntry",
    "label": "serverEntry",
    "dir": "app/serverEntry",
    "file": "app/serverEntry.js",
    "lang": "js",
    "lines": 146,
    "code": "/**\n * Server side rendering application entry module.\n *\n * This module is being transpiled by webpack and placed under\n * server/middlewares/ as `generated.serverEntry.js`.\n *\n * The server uses it to render the app at given location.\n */\nimport React from 'react';\nimport { renderToString, renderToStaticMarkup } from 'react-dom/server';\nimport { createMemoryHistory, match, RouterContext } from 'react-router';\nimport { END } from 'redux-saga';\nimport Helmet from 'react-helmet';\nimport { ServerStyleSheet } from 'styled-components';\n\n// Global styles should be injected before any other scoped style, so make sure\n// this file is imported before any styled component.\nimport 'global-styles';\n\nimport createStore from 'store';\nimport createRoutes from 'routes';\n\nimport HtmlDocument from 'components/HtmlDocument';\nimport AppRoot from 'containers/AppRoot';\nimport { changeLocale } from 'containers/LanguageProvider/actions';\n\nimport syncHistoryWithStore from 'setup/syncHistoryWithStore';\nimport monitorSagas from 'utils/monitorSagas';\n\nimport { appLocales, translationMessages } from './i18n';\n\nfunction renderAppToString(store, renderProps, styleSheet) {\n  const app = (\n    <AppRoot store={store} messages={translationMessages}>\n      <RouterContext {...renderProps} />\n    </AppRoot>\n  );\n\n  return renderToString(\n    styleSheet ? styleSheet.collectStyles(app) : app\n  );\n}\n\nfunction processUrl(url) {\n  let reqUrl = url;\n  if (reqUrl === '/'){\n    reqUrl = 'home';\n  }else {\n    let queryIndex = reqUrl.indexOf('?');\n    if (queryIndex != -1){\n      reqUrl = reqUrl.slice(0,queryIndex);\n    }\n    if (reqUrl.charAt(0) === '/'){\n      reqUrl = reqUrl.substr(1,reqUrl.length);\n    }\n  }\n  return reqUrl;\n}\nasync function renderHtmlDocument({ store,url, renderProps, sagasDone, assets, webpackDllNames }) {\n  // 1st render phase - triggers the sagas"
  },
  {
    "name": "setup",
    "label": "setup",
    "dir": "app/setup",
    "file": "app/setup/tests/syncHistoryWithStore.test.js",
    "lang": "js",
    "lines": 16,
    "code": "/* eslint-disable import/first */\njest.mock('react-router-redux');\n\nimport { syncHistoryWithStore } from 'react-router-redux';\n\nimport syncHistory from '../syncHistoryWithStore';\n\ndescribe('configureStore', () => {\n  it('should synchronise the history with the store', () => {\n    const history = {};\n    const store = {};\n    syncHistory(history, store);\n    expect(syncHistoryWithStore).toHaveBeenCalled();\n  });\n});\n"
  },
  {
    "name": "A",
    "label": "A",
    "dir": "app/components/Button/A.js",
    "file": "app/components/Button/A.js",
    "lang": "js",
    "lines": 8,
    "code": "import styled from 'styled-components';\n\nimport buttonStyles from './buttonStyles';\n\nconst A = styled.a`${buttonStyles}`;\n\nexport default A;\n"
  },
  {
    "name": "StyledButton",
    "label": "StyledButton",
    "dir": "app/components/Button/StyledButton.js",
    "file": "app/components/Button/StyledButton.js",
    "lang": "js",
    "lines": 8,
    "code": "import styled from 'styled-components';\n\nimport buttonStyles from './buttonStyles';\n\nconst StyledButton = styled.button`${buttonStyles}`;\n\nexport default StyledButton;\n"
  },
  {
    "name": "Wrapper",
    "label": "Wrapper",
    "dir": "app/components/Button/Wrapper.js",
    "file": "app/components/Button/Wrapper.js",
    "lang": "js",
    "lines": 10,
    "code": "import styled from 'styled-components';\n\nconst Wrapper = styled.div`\n  width: 100%;\n  text-align: center;\n  margin: 4em 0;\n`;\n\nexport default Wrapper;\n"
  },
  {
    "name": "HeaderLink",
    "label": "HeaderLink",
    "dir": "app/components/Header/HeaderLink.js",
    "file": "app/components/Header/HeaderLink.js",
    "lang": "js",
    "lines": 26,
    "code": "import Link from 'react-router/lib/Link';\nimport styled from 'styled-components';\n\nexport default styled(Link)`\n  display: inline-flex;\n  padding: 0.25em 2em;\n  margin: 1em;\n  text-decoration: none;\n  border-radius: 4px;\n  -webkit-font-smoothing: antialiased;\n  -webkit-touch-callout: none;\n  user-select: none;\n  cursor: pointer;\n  outline: 0;\n  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;\n  font-weight: bold;\n  font-size: 16px;\n  border: 2px solid #41ADDD;\n  color: #41ADDD;\n\n  &:active {\n    background: #41ADDD;\n    color: #FFF;\n  }\n`;\n"
  },
  {
    "name": "Img",
    "label": "Img",
    "dir": "app/components/Header/Img.js",
    "file": "app/components/Header/Img.js",
    "lang": "js",
    "lines": 12,
    "code": "import styled from 'styled-components';\n\nimport NormalImg from 'components/Img';\n\nconst Img = styled(NormalImg)`\n  width: 100%;\n  margin: 0 auto;\n  display: block;\n`;\n\nexport default Img;\n"
  },
  {
    "name": "NavBar",
    "label": "NavBar",
    "dir": "app/components/Header/NavBar.js",
    "file": "app/components/Header/NavBar.js",
    "lang": "js",
    "lines": 6,
    "code": "import styled from 'styled-components';\n\nexport default styled.div`\n  text-align: center;\n`;\n"
  },
  {
    "name": "Ul",
    "label": "Ul",
    "dir": "app/components/List/Ul.js",
    "file": "app/components/List/Ul.js",
    "lang": "js",
    "lines": 13,
    "code": "import styled from 'styled-components';\n\nconst Ul = styled.ul`\n  list-style: none;\n  margin: 0;\n  width: 100%;\n  max-height: 30em;\n  overflow-y: auto;\n  padding: 0 1em;\n`;\n\nexport default Ul;\n"
  },
  {
    "name": "Item",
    "label": "Item",
    "dir": "app/components/ListItem/Item.js",
    "file": "app/components/ListItem/Item.js",
    "lang": "js",
    "lines": 12,
    "code": "import styled from 'styled-components';\n\nconst Item = styled.div`\n  display: flex;\n  justify-content: space-between;\n  width: 100%;\n  height: 100%;\n  align-items: center;\n`;\n\nexport default Item;\n"
  },
  {
    "name": "Circle",
    "label": "Circle",
    "dir": "app/components/LoadingIndicator/Circle.js",
    "file": "app/components/LoadingIndicator/Circle.js",
    "lang": "js",
    "lines": 54,
    "code": "import React from 'react';\nimport PropTypes from 'prop-types';\nimport styled, { keyframes } from 'styled-components';\n\nconst circleFadeDelay = keyframes`\n  0%,\n  39%,\n  100% {\n    opacity: 0;\n  }\n\n  40% {\n    opacity: 1;\n  }\n`;\n\nconst Circle = (props) => {\n  const CirclePrimitive = styled.div`\n    width: 100%;\n    height: 100%;\n    position: absolute;\n    left: 0;\n    top: 0;\n    ${props.rotate && `\n      -webkit-transform: rotate(${props.rotate}deg);\n      -ms-transform: rotate(${props.rotate}deg);\n      transform: rotate(${props.rotate}deg);\n    `}\n\n    &:before {\n      content: '';\n      display: block;\n      margin: 0 auto;\n      width: 15%;\n      height: 15%;\n      background-color: rgba(67, 151, 212, 1);\n      border-radius: 100%;\n      animation: ${circleFadeDelay} 1.2s infinite ease-in-out both;\n      ${props.delay && `\n        -webkit-animation-delay: ${props.delay}s;\n        animation-delay: ${props.delay}s;\n      `}\n    }\n  `;\n  return <CirclePrimitive />;\n};\n\nCircle.propTypes = {\n  delay: PropTypes.number,\n  rotate: PropTypes.number,\n};\n\nexport default Circle;\n"
  },
  {
    "name": "Percent",
    "label": "Percent",
    "dir": "app/components/ProgressBar/Percent.js",
    "file": "app/components/ProgressBar/Percent.js",
    "lang": "js",
    "lines": 10,
    "code": "import styled from 'styled-components';\n\nconst ProgressBarPercent = styled.div`\n  height: 2px;\n  background: #29D;\n  transition: all 300ms ease;\n`;\n\nexport default ProgressBarPercent;\n"
  },
  {
    "name": "ProgressBar",
    "label": "ProgressBar",
    "dir": "app/components/ProgressBar/ProgressBar.js",
    "file": "app/components/ProgressBar/ProgressBar.js",
    "lang": "js",
    "lines": 122,
    "code": "/**\n *\n * ProgressBar\n *\n*/\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport Wrapper from './Wrapper';\nimport Percent from './Percent';\n\nclass ProgressBar extends React.Component {\n\n  state = {\n    percent: this.props.percent,\n  };\n\n  componentDidMount() {\n    this.handleProps(this.props);\n  }\n\n  componentWillReceiveProps(nextProps) {\n    if (this.interval) {\n      // stop progress when new props come in.\n      clearInterval(this.interval);\n      this.interval = undefined;\n    }\n    if (this.timeout) {\n      // clear timeout when new props come in.\n      clearTimeout(this.timeout);\n      this.timeout = undefined;\n    }\n    // start progress with updated props.\n    this.handleProps(nextProps);\n  }\n\n  componentWillUnmount() {\n    // cleaning up interval and timeout.\n    if (this.interval) {\n      clearInterval(this.interval);\n      this.interval = undefined;\n    }\n    if (this.timeout) {\n      clearTimeout(this.timeout);\n      this.timeout = undefined;\n    }\n  }\n\n  increment = () => {\n    /**\n     * Increment the percent randomly.\n     * Only used when autoIncrement is set to true.\n    */\n    let { percent } = this.state;\n    percent += ((Math.random() + 1) - Math.random());\n    percent = percent < 99 ? percent : 99;\n    this.setState({\n      percent,\n    });\n  }"
  },
  {
    "name": "Select",
    "label": "Select",
    "dir": "app/components/Toggle/Select.js",
    "file": "app/components/Toggle/Select.js",
    "lang": "js",
    "lines": 9,
    "code": "import styled from 'styled-components';\n\nconst Select = styled.select`\n  line-height: 1em;\n  height: 20px;\n`;\n\nexport default Select;\n"
  },
  {
    "name": "CODE_OF_CONDUCT.md",
    "label": "CODE_OF_CONDUCT（文档）",
    "dir": "CODE_OF_CONDUCT.md",
    "file": "CODE_OF_CONDUCT.md",
    "lang": "text",
    "lines": 51,
    "code": "# Contributor Code of Conduct\r\n\r\nAs contributors and maintainers of this project, and in the interest of\r\nfostering an open and welcoming community, we pledge to respect all people who\r\ncontribute through reporting issues, posting feature requests, updating\r\ndocumentation, submitting pull requests or patches, and other activities.\r\n\r\nWe are committed to making participation in this project a harassment-free\r\nexperience for everyone, regardless of level of experience, gender, gender\r\nidentity and expression, sexual orientation, disability, personal appearance,\r\nbody size, race, ethnicity, age, religion, or nationality.\r\n\r\nExamples of unacceptable behavior by participants include:\r\n\r\n* The use of sexualized language or imagery\r\n* Personal attacks\r\n* Trolling or insulting/derogatory comments\r\n* Public or private harassment\r\n* Publishing other's private information, such as physical or electronic\r\n  addresses, without explicit permission\r\n* Other unethical or unprofessional conduct\r\n\r\nProject maintainers have the right and responsibility to remove, edit, or\r\nreject comments, commits, code, wiki edits, issues, and other contributions\r\nthat are not aligned to this Code of Conduct, or to ban temporarily or\r\npermanently any contributor for other behaviors that they deem inappropriate,\r\nthreatening, offensive, or harmful.\r\n\r\nBy adopting this Code of Conduct, project maintainers commit themselves to\r\nfairly and consistently applying these principles to every aspect of managing\r\nthis project. Project maintainers who do not follow or enforce the Code of\r\nConduct may be permanently removed from the project team.\r\n\r\nThis Code of Conduct applies both within project spaces and in public spaces\r\nwhen an individual is representing the project or its community.\r\n\r\nInstances of abusive, harassing, or otherwise unacceptable behavior may be\r\nreported by contacting the project maintainer at contact@mxstbr.com. All\r\ncomplaints will be reviewed and investigated and will result in a response that\r\nis deemed necessary and appropriate to the circumstances. Maintainers are\r\nobligated to maintain confidentiality with regard to the reporter of an\r\nincident.\r\n\r\n\r\nThis Code of Conduct is adapted from the [Contributor Covenant][homepage],\r\nversion 1.3.0, available at\r\n[http://contributor-covenant.org/version/1/3/0/][version]\r\n\r\n[homepage]: http://contributor-covenant.org\r\n[version]: http://contributor-covenant.org/version/1/3/0/\r\n"
  },
  {
    "name": "CONTRIBUTING.md",
    "label": "CONTRIBUTING（文档）",
    "dir": "CONTRIBUTING.md",
    "file": "CONTRIBUTING.md",
    "lang": "text",
    "lines": 134,
    "code": "# Contributing to react-boilerplate\r\n\r\nLove react-boilerplate and want to help? Thanks so much, there's something to do for everybody!\r\n\r\nPlease take a moment to review this document in order to make the contribution process easy and effective for everyone involved.\r\n\r\nFollowing these guidelines helps to communicate that you respect the time of the developers managing and developing this open source project. In return, they should reciprocate that respect in addressing your issue or assessing patches and features.\r\n\r\n## Using the issue tracker\r\n\r\nThe [issue tracker](https://github.com/react-boilerplate/react-boilerplate/issues) is\r\nthe preferred channel for [bug reports](#bugs), [features requests](#features)\r\nand [submitting pull requests](#pull-requests).\r\n\r\n<a name=\"bugs\"></a>\r\n## Bug reports\r\n\r\nA bug is a _demonstrable problem_ that is caused by the code in the repository.\r\nGood bug reports are extremely helpful - thank you!\r\n\r\nGuidelines for bug reports:\r\n\r\n1. **Use the GitHub issue search** &mdash; check if the issue has already been reported.\r\n\r\n2. **Check if the issue has been fixed** &mdash; try to reproduce it using the latest `master` or development branch in the repository.\r\n\r\n3. **Isolate the problem** &mdash; ideally create a [reduced test case](https://css-tricks.com/reduced-test-cases/) and a live example.\r\n\r\nA good bug report shouldn't leave others needing to chase you up for more information. Please try to be as detailed as possible in your report. What is your environment? What steps will reproduce the issue? What browser(s) and OS\r\nexperience the problem? What would you expect to be the outcome? All these details will help people to fix any potential bugs.\r\n\r\nExample:\r\n\r\n> Short and descriptive example bug report title\r\n>\r\n> A summary of the issue and the browser/OS environment in which it occurs. If\r\n> suitable, include the steps required to reproduce the bug.\r\n>\r\n> 1. This is the first step\r\n> 2. This is the second step\r\n> 3. Further steps, etc.\r\n>\r\n> `<url>` - a link to the reduced test case\r\n>\r\n> Any other information you want to share that is relevant to the issue being\r\n> reported. This might include the lines of code that you have identified as\r\n> causing the bug, and potential solutions (and your opinions on their\r\n> merits).\r\n\r\n\r\n<a name=\"features\"></a>\r\n## Feature requests\r\n\r\nFeature requests are welcome. But take a moment to find out whether your idea fits with the scope and aims of the project. It's up to *you* to make a strong case to convince the project's developers of the merits of this feature. Please provide as much detail and context as possible.\r\n\r\n\r\n<a name=\"pull-requests\"></a>\r\n## Pull requests\r\n\r\nGood pull requests - patches, improvements, new features - are a fantastic\r"
  },
  {
    "name": "Changelog.md",
    "label": "Changelog（文档）",
    "dir": "Changelog.md",
    "file": "Changelog.md",
    "lang": "text",
    "lines": 130,
    "code": "# Changelog\r\n\r\n## 3.4 January 2017\r\n\r\n### Main\r\n\r\n- **Switch to Jest for testing**, massive thanks to @dmitriiabramov\r\n- **Update to webpack 2 RC** (includes switching from `System.import` to `import()`), thanks to @Dattaya\r\n- **Add progress bar while loading code splitted routes**, thanks to @KarandikarMihir\r\n- **Add the \"Hitchhikers Guide to `react-boilerplate` to the docs**, massive thanks to @KarandikarMihir\r\n- Update all dependencies, as always huge thanks to @gihrig, our master of dependencies\r\n- Enable `import/first` eslint rule and rewrite all imports, huge thanks to @KarandikarMihir\r\n- Add Node v7 support and deprecate v4 support, thanks to @samit4me @MariusRumpf\r\n- Prevent i18n language duplication, thanks to @harijoe\r\n- Add the webpack circular dependency plugin to avoid hard to debug errors, thanks to @haikyuu\r\n- Refactor all selectors and generators with new naming convention, thanks to @Dattaya\r\n- Update generator templates, thanks to @Virsaviya @jeremyadavis\r\n- Add support for the `--host` parameter when running `npm start`, thanks to @ifedotov\r\n- Showcase reselects `createStructuredSelector` in the example, thanks to @Dattaya\r\n- Exclude test files from coverage report, thanks to @samit4me\r\n- Lint the templates for the generators, thanks to @Dattaya\r\n- Huge improvement to DX testing a freshly cleaned project, thanks to @outdooricon\r\n\r\n### Other Updates\r\n\r\n- **Remove the webpack DedupePlugin** as it leads to errors in production and is now included by default, thanks to @samit4me\r\n- Remove the `npm run pagespeed` command and all related dependencies and files, thanks to @mkhazov\r\n- Trigger a full page reload when HMR fails, thanks @kachkaev\r\n- Don't import all of lodash, thanks to @jwinn\r\n- Improve `.editconfig`, thanks to @avdeev\r\n- Improve the example components, thanks to @tomazy\r\n- Fix `npm run clean` not working as expected, thanks to @adjnor\r\n- Fix the i18n button not updating with new state, thanks to @adjnor\r\n- Fix console error when changing language, thanks to @samit4me\r\n- Fix default polyfill language, thanks to @web2style\r\n- Fix language generation, thanks to @chaintng\r\n- Switch to new webpack query syntax, thanks to @shrynx\r\n- Add an Introductory document to help people get started, thanks to @KarandikarMihir\r\n- Add security configuration recommendations for Nginx (`.nginx.conf`), thanks to @supergicko\r\n- Add and fix lots to stuff in the documentation, thanks to @pavlin-policar, @samit4me @outdooricon @PierrickGT @nndung179 @outdooricon @kelsonic @jimmyheaddon\r\n- A wide variety of small fixes, thanks to @Dattaya @gihrig @outdooricon\r\n\r\n### News\r\n\r\nWelcome @KarandikarMihir to the team! Karandikar has been all over the repo, providing fixes and features. Happy to have him on board to make `react-boilerplate` even better!\r\n\r\nSpecial thanks as always to @gihrig for diligently testing everything and keeping our dependencies up to date!\r\n\r\nAlso, huge props to @samit4me and @Dattaya for being everywhere and fixing so many issues and of course to @KarandikarMihir for all his hard work.\r\n\r\nIf you want to help us make react-boilerplate great, please use the `dev` branch, test all the things and report all the bugs!\r\n\r\n### Supporters\r\n\r\nThis release was made possible by [Fullstack React](https://www.fullstackreact.com/) and [Serverless](http://serverless.com)! _Want to support us too? [Click here!](http://opencollective.com/react-boilerplate)_\r\n\r\n\r\n## RBP v3.0: The \"JS Fatigue Antivenin\" Edition\r\n\r\nReact Boilerplate (RBP) v3.0.0 is out, and it's a _complete_ rewrite! :tada:\r"
  },
  {
    "name": "LICENSE.md",
    "label": "LICENSE（文档）",
    "dir": "LICENSE.md",
    "file": "LICENSE.md",
    "lang": "text",
    "lines": 22,
    "code": "The MIT License (MIT)\r\n\r\nCopyright (c) 2017 Maximilian Stoiber\r\n\r\nPermission is hereby granted, free of charge, to any person obtaining a copy\r\nof this software and associated documentation files (the \"Software\"), to deal\r\nin the Software without restriction, including without limitation the rights\r\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\r\ncopies of the Software, and to permit persons to whom the Software is\r\nfurnished to do so, subject to the following conditions:\r\n\r\nThe above copyright notice and this permission notice shall be included in all\r\ncopies or substantial portions of the Software.\r\n\r\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\r\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\r\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\r\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\r\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\r\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\r\nSOFTWARE.\r\n"
  },
  {
    "name": "static-pages.js",
    "label": "static pages",
    "dir": "static-pages.js",
    "file": "static-pages.js",
    "lang": "js",
    "lines": 19,
    "code": "// Enter your paths here which you want to render as static\n// Example:\n// const routes = [\n//   '/',           // => build/index.html\n//   '/page',       // => build/page.html\n//   '/page/',      // => build/page/index.html\n//   '/page/name',  // => build/page/name.html\n//   '/page/name/', // => build/page/name/index.html\n// ];\nexport default [\n  '/',\n  // '/contact',\n  // '/login',\n  // '/register',\n  // '/about',\n  // '/privacy',\n  // '/404', // https://help.github.com/articles/creating-a-custom-404-page-for-your-github-pages-site/\n];\n"
  },
  {
    "name": "internals",
    "label": "internals",
    "dir": "internals",
    "file": "internals/generators/container/index.js",
    "lang": "js",
    "lines": 157,
    "code": "/**\n * Container Generator\n */\n\nconst componentExists = require('../utils/componentExists');\n\nmodule.exports = {\n  description: 'Add a container component',\n  prompts: [{\n    type: 'list',\n    name: 'type',\n    message: 'Select the base component type:',\n    default: 'Stateless Function',\n    choices: () => ['Stateless Function', 'React.PureComponent', 'React.Component'],\n  }, {\n    type: 'input',\n    name: 'name',\n    message: 'What should it be called?',\n    default: 'Form',\n    validate: (value) => {\n      if ((/.+/).test(value)) {\n        return componentExists(value) ? 'A component or container with this name already exists' : true;\n      }\n\n      return 'The name is required';\n    },\n  }, {\n    type: 'confirm',\n    name: 'wantHeaders',\n    default: false,\n    message: 'Do you want headers?',\n  }, {\n    type: 'confirm',\n    name: 'wantActionsAndReducer',\n    default: true,\n    message: 'Do you want an actions/constants/selectors/reducer tuple for this container?',\n  }, {\n    type: 'confirm',\n    name: 'wantSagas',\n    default: true,\n    message: 'Do you want sagas for asynchronous flows? (e.g. fetching data)',\n  }, {\n    type: 'confirm',\n    name: 'wantMessages',\n    default: true,\n    message: 'Do you want i18n messages (i.e. will this component use text)?',\n  }],\n  actions: (data) => {\n    // Generate index.js and index.test.js\n    var componentTemplate; // eslint-disable-line no-var\n\n    switch (data.type) {\n      case 'Stateless Function': {\n        componentTemplate = './container/stateless.js.hbs';\n        break;\n      }\n      default: {\n        componentTemplate = './container/class.js.hbs';\n      }\n    }"
  },
  {
    "name": "server",
    "label": "server",
    "dir": "server",
    "file": "server/index.js",
    "lang": "js",
    "lines": 108,
    "code": "/* eslint consistent-return:0 */\n\nconst express = require('express');\nconst logger = require('./logger');\n\nconst argv = require('./argv');\nconst setup = require('./middlewares/frontendMiddleware');\nconst port = require('./port');\nconst CONSTANTS = require('../app/config/CONSTANT');\nconst getRemoteSEO_KTD = require('./common').getRemoteSEO_KTD;\n// const isDev = process.env.NODE_ENV !== 'production'; // comment out for multi-environment\nconst isDev = process.env.NODE_ENV === 'development';\nconst ngrok = (isDev && process.env.ENABLE_TUNNEL) || argv.tunnel ? require('ngrok') : false;\nconst resolve = require('path').resolve;\nconst app = express();\n\n/*function getRemoteSEO_KTD() {\n  console.log('-----------getRemoteSEO_KTD-process.env.NODE_ENV - index -----------')\n  console.log(process.env.NODE_ENV)\n  // default is QA\n  let host = 'test.ecapi.svwsx.cn';\n  let port = 80;\n  switch (process.env.NODE_ENV) {\n    case 'qa':\n      host = 'test.ecapi.svwsx.cn';\n      port = 80;\n      break;\n    case 'development':\n      host = 'test.ecapi.svwsx.cn';\n      port = 80;\n      break;\n    case 'preprod':\n      // host = 'https://pre.ecapi.svwsx.cn';\n      // port = 440;\n      host = '<内网地址>';\n      port = 3003;\n      break;\n    case 'production':\n      host = 'ecapi.mysvw.com';\n      port = 80;\n      break;\n    default:\n      console.log('========== I AM DEFAULT ============');\n  }\n  let options = {\n    host: host,\n    port: port,\n    path: '/services/seo/all?pageType=pc'\n  };\n  console.log('--------------options--------------')\n  console.log(options)\n  http.get(options, function(res) {\n    console.log(\"Got response for SEO KTD from Server status: \" + res.statusCode);\n    let responseText=[];\n    let size = 0;\n    res.on(\"data\", function(chunk) {\n      responseText.push(chunk);\n      size+=chunk.length;\n    });\n    res.on('end', function () {"
  }
]

export default PROJECT_SOURCES

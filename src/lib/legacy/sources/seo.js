/**
 * lib/legacy/sources/ · SEO 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 SEO，正文已在扫描阶段完成脱敏。
 * 共 92 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "AliPayInWeiXin",
    "label": "AliPayInWeiXin",
    "dir": "app/containers/AliPayInWeiXin",
    "file": "app/containers/AliPayInWeiXin/index.js",
    "lang": "js",
    "lines": 90,
    "code": "/*\n *\n * AliPayInWeiXin\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { connect } from 'react-redux';\nimport {push} from \"react-router-redux\";\nimport { createStructuredSelector } from 'reselect';\nimport makeSelectAliPayInWeiXin from './selectors';\nimport './alipayInWeixin.scss';\nimport './aliPayInWeixin';\n\nexport class AliPayInWeiXin extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n\n  constructor(props){\n    super(props);\n    this.state = {\n      alipayUrl: ''\n    }\n  }\n\n  componentDidMount(){\n    let _this = this;\n    if (location.hash.indexOf('error') != -1) {\n      alert('参数错误，请检查');\n    } else {\n      console.log(1111)\n      var ua = navigator.userAgent.toLowerCase();\n      var tip = document.querySelector(\".weixin-tip\");\n      var tipImg = document.querySelector(\".J-weixin-tip-img\");\n      if (ua.indexOf('micromessenger') != -1) {\n        console.log(1);\n        tip.style.display = 'block';\n        tipImg.style.display = 'block';\n        if (ua.indexOf('iphone') != -1 || ua.indexOf('ipad') != -1 || ua.indexOf('ipod') != -1) {\n          tipImg.className = 'J-weixin-tip-img weixin-tip-img iphone'\n        } else {\n          tipImg.className = 'J-weixin-tip-img weixin-tip-img android'\n        }\n      } else {\n        console.log(11)\n        var getQueryString = function (url, name) {\n          var reg = new RegExp(\"(^|\\\\?|&)\" + name + \"=([^&]*)(\\\\s|&|$)\", \"i\");\n          if (reg.test(url)) return RegExp.$2.replace(/\\+/g, \" \");\n        };\n        var param = getQueryString(location.href, 'goto') || '';\n        console.log(location.href);\n        console.log({a:_AP.decode(param)});\n        location.href = param != '' ? _AP.decode(param) : 'pay.htm#error';\n      }\n    }\n  }\n\n  render() {\n    return (\n      <div className=\"main\">\n        {/*<div className=\"plr-sm \" style={{width: '100%', wordWrap: 'break-word'}}>{this.state.alipayUrl}</div>*/}"
  },
  {
    "name": "App",
    "label": "App",
    "dir": "app/containers/App",
    "file": "app/containers/App/index.js",
    "lang": "js",
    "lines": 41,
    "code": "/**\n *\n * App\n *\n * This component is the skeleton around the actual pages, and should only\n * contain code that should be seen on all pages. (e.g. navigation bar)\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { Helmet } from 'react-helmet';\nimport styled from 'styled-components';\n\n// import Header from 'components/Header';\n// import Footer from 'components/Footer';\nimport withProgressBar from 'components/ProgressBar';\nimport './index.scss'\nimport images from  'config/images/images'\n\nconst AppWrapper = styled.div`\n  margin: 0 auto;\n  display: flex;\n  height: 100%;\n  padding: 0;\n  flex-direction: column;\n`;\n\nexport function App(props) {\n  return (\n    <AppWrapper>\n      {React.Children.toArray(props.children)}\n    </AppWrapper>\n  );\n}\n\nApp.propTypes = {\n  children: PropTypes.node,\n};\n\nexport default withProgressBar(App);\n"
  },
  {
    "name": "AppRoot",
    "label": "AppRoot",
    "dir": "app/containers/AppRoot",
    "file": "app/containers/AppRoot/index.js",
    "lang": "js",
    "lines": 32,
    "code": "/*\n *\n * AppRoot\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { Provider } from 'react-redux';\nimport LanguageProvider from 'containers/LanguageProvider';\n\nclass AppRoot extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  static propTypes = {\n    store: PropTypes.object.isRequired,\n    messages: PropTypes.object.isRequired,\n    children: PropTypes.node.isRequired,\n  }\n\n  render() {\n    const { store, messages, children } = this.props;\n    return (\n      <Provider store={store}>\n        <LanguageProvider messages={messages}>\n          {React.Children.only(children)}\n        </LanguageProvider>\n      </Provider>\n    );\n  }\n}\n\nexport default AppRoot;\n"
  },
  {
    "name": "Article",
    "label": "Article",
    "dir": "app/containers/Article",
    "file": "app/containers/Article/index.js",
    "lang": "js",
    "lines": 127,
    "code": "/*\n *\n * Article\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport {connect} from 'react-redux';\nimport {push} from 'react-router-redux';\nimport {createStructuredSelector} from 'reselect';\nimport makeSelectArticle from './selectors';\nimport {Pagination} from 'antd-mobile';\nimport {postRequest} from '../../config/service';\nimport Tab from '../../components/Tab'\nimport {formatDate} from '../../config/Utility'\nimport ArticleHeader from '../../components/ArticleHeader'\nimport ssr from 'config/ssr';\n\n\nconst sessionStorage = ssr.sessionStorage;\nexport class Article extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor() {\n    super()\n    this.state = {\n      dataTotal: 0,\n      newsData: null,\n      curNewsIndex: sessionStorage.curNewsIndex || 0,\n    }\n    this.pageSize = 20;\n    this.curPageNO = 1;\n    this.tabList = ['购物指南', '配送方式', '支付方式', '特色服务', '售后服务']\n    this.config = {\n      url: window.location.href,\n      title: '上汽大众官方商城_买车用车一站式服务电商平台',\n      desc: '上汽大众',\n      img: '',\n      img_title: '上汽大众',\n      from: '上汽大众官方商城'\n    };\n    this.locale = {\n      prevText: '<',\n      nextText: '>',\n    }\n  }\n\n  componentDidMount() {\n    this.getNewsData()\n  }\n\n  getNewsData() {\n    const params = {\n      newsCategoryId: '',\n      shopId: 53,\n      curPageNO: this.curPageNO,\n      pageSize: this.pageSize\n    }\n    postRequest('api/svwservices/news/allnews', params).then((data) => {\n      this.setState({dataTotal: data.total, newsData: data.retData.newsList})\n    })"
  },
  {
    "name": "ArticleContainer",
    "label": "ArticleContainer",
    "dir": "app/containers/ArticleContainer",
    "file": "app/containers/ArticleContainer/index.js",
    "lang": "js",
    "lines": 72,
    "code": "/*\n *\n * ArticleContainer\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { connect } from 'react-redux';\nimport { createStructuredSelector } from 'reselect';\nimport makeSelectArticleContainer from './selectors';\nimport {getRequest} from '../../config/service';\nimport {formatDate} from '../../config/Utility'\nimport ArticleHeader from '../../components/ArticleHeader'\nimport ssr from 'config/ssr';\n\nconst window=ssr.window;\n// const sessionStorage = ssr.sessionStorage;\nexport class ArticleContainer extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(){\n    super()\n    this.state={\n      contentData:null\n    }\n    this.config = {\n      url: window.location.href,\n      title: '上汽大众官方商城_买车用车一站式服务电商平台',\n      desc: '上汽大众',\n      img: '',\n      img_title: '上汽大众',\n      from: '上汽大众官方商城'\n    };\n  }\n\n  componentDidMount() {\n    const newsId=this.props.params.id;\n    getRequest('api/svwservices/news/'+newsId).then((data)=>{\n      this.setState({contentData: data.retData.news})\n    })\n  }\n\n  render() {\n    return (\n      <div className=\"articleContainer main\" data-flex=\"dir:top box:first\">\n        <ArticleHeader config={this.config}/>\n        {this.state.contentData !==null &&\n        <div className=\"articleContainer-body container bg-white p\">\n          <h3>{this.state.contentData.newsTitle}</h3>\n          <p>{formatDate(this.state.contentData.newsDate,'yyyy-mm-dd')}</p>\n          <div className=\"text\" dangerouslySetInnerHTML={{ __html:this.state.contentData.newsContent }}></div>\n        </div>}\n      </div>\n    );\n  }\n}\n\nArticleContainer.propTypes = {\n  dispatch: PropTypes.func,\n};\n"
  },
  {
    "name": "Campaign",
    "label": "Campaign",
    "dir": "app/containers/Campaign",
    "file": "app/containers/Campaign/TemplateShopFive/index.js",
    "lang": "js",
    "lines": 203,
    "code": "/**\n*\n* TemplateShopFive\n*\n*/\n\nimport React from 'react';\nimport PromotionTitle from '../PromotionTitle';\nimport {connect} from 'react-redux';\nimport {push} from 'react-router-redux';\nimport {checkIsPropertyExistInResData} from \"../../../config/Utility\";\nimport {oss_img_zip_middle,Toast_duration} from \"../../../config/CONSTANT\";\nimport {getRequest,postRequest} from '../../../config/service';\nimport {Toast} from 'antd-mobile';\n\nclass TemplateShopFive extends React.Component { // eslint-disable-line react/prefer-stateless-function\n\n\n  ste(prodId, skuId, shopId) {\n    let a = 0;\n    let arr = localStorage.shopCartArr ? JSON.parse(localStorage.shopCartArr) : '';\n    if (arr) {\n      arr.forEach((item) => {\n        if (item.prodId == prodId && item.skuId == skuId && item.shopId == shopId) {\n          a = item.count;\n        } else {\n          a = 0;\n        }\n      })\n      return a;\n    } else {\n      return a;\n    }\n  }\n  addShoppingCar = (data) => {\n    let {id,skuId,shopId} = data;\n    if (sessionStorage.userId && sessionStorage.token &&  sessionStorage.token === sessionStorage.userId) {\n      postRequest('shopcart/add',{\n        \"prodId\": id,\n        \"skuId\": skuId,\n        \"count\": 1,\n        \"shopId\": shopId || '53',\n      }).then((data)=>{\n        if(!checkIsPropertyExistInResData(data, ['retCode']) || data.retCode!=200){\n          Toast.info(data.retMessage,Toast_duration)\n        }else{\n          Toast.info('加入成功',Toast_duration)\n        }\n      })\n    } else {\n      let count = this.ste(id, skuId, shopId||53);\n      let shopItem = {\n        prodId:id,\n        skuId,\n        shopId:shopId || '53',\n        count: 1,\n        checkSts: 0,\n        deleted: 0\n      };\n      getRequest(`/api/svwservices/shopcart/veryBuyNum/${id}/${skuId}?count=${ count + shopItem.count}`).then((data) => {"
  },
  {
    "name": "CarLists",
    "label": "列表页",
    "dir": "app/containers/CarLists",
    "file": "app/containers/CarLists/index.js",
    "lang": "js",
    "lines": 542,
    "code": "/*\n *\n * CarLists\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { connect } from 'react-redux';\nimport Helmet from 'react-helmet';\nimport { push } from 'react-router-redux'\nimport PageTitle from '../../components/PageTitle';\n// import {WXshare} from '../../config/Utility'\nimport { createStructuredSelector } from 'reselect';\n// import { Tabs, Tab, TabPanel, TabList } from 'react-web-tabs';\nimport { FormattedMessage } from 'react-intl';\nimport makeSelectCarLists from './selectors';\n// import Carlist from 'components/CarList';\n// import Title from 'components/Title';\nimport Images from '../../config/images/images'\nimport ImageContentDiv from '../../components/Menu/MenuUI'\nimport LocaleToggle from 'containers/LocaleToggle';\nimport SubHeader from '../../components/SubHeader';\nimport Tab from '../../components/Tab';\n// import './carlist.css'\n// import \"./style.scss\"\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport {Intl}  from '../../config/Utility';\nimport messages from './messages';\nimport ssr from '../../config/ssr'\n\nconst localStorage = ssr.localStorage;\nexport class CarLists extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) { // eslint-disable-line\n    super(props);\n    console.log(process.env.BROWSER ?location.pathname:'')\n    const path = process.env.BROWSER?location.pathname.split(\"/\"):'cars/*'\n    console.log(path)\n    console.log('====path===')\n    let pid = path[path.length-1]\n    console.log(pid,'pid')\n    if(pid === 'hatchback'){\n      pid = 0;\n    }else if(pid === 'saloon'){\n      pid = 1;\n    }else if(pid === 'suv'){\n      pid = 2;\n    }else  if(pid === 'mpv'){\n      pid = 3\n    }else {\n      pid = '*';\n    }\n    const type = localStorage.getItem('lang') || \"zh\";\n    const hatchbackMessage=Intl(type,messages.hatchbackMessage)\n    const notchbackMessage=Intl(type,messages.notchbackMessage)\n    const yuanoneMessage=Intl(type,messages.yuanoneMessage)\n    const yuantwoMessage=Intl(type,messages.yuantwoMessage)\n    const yuanthreeMessage=Intl(type,messages.yuanthreeMessage)\n    const carlistoneMessage=Intl(type,messages.carlistoneMessage)\n    const yuanfourMessage=Intl(type,messages.yuanfourMessage)"
  },
  {
    "name": "ChangeCity",
    "label": "ChangeCity",
    "dir": "app/containers/ChangeCity",
    "file": "app/containers/ChangeCity/index.js",
    "lang": "js",
    "lines": 271,
    "code": "/*\n *\n * ChangeCity\n *\n */\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { connect } from 'react-redux';\nimport SubHeader from \"../../components/SubHeader\";\nimport { createStructuredSelector } from 'reselect';\nimport LoadingIndicator from '../../components/LoadingIndicator';\nimport { makeSelectChangeCity ,makeSelectHotCity,makeSelectLocationCity} from './selectors';\nimport { cityAction, hotAction ,locationAction} from './actions';\nimport CityLists from 'components/citylist'\nimport {push} from \"react-router-redux\";\nimport { checkIsPropertyExistInResData } from '../../config/Utility';\nimport PageTitle from '../../components/PageTitle';\nimport './changecity.scss'\nimport ReactDOM from 'react-dom'\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport images from '../../config/images/images';\nimport {Intl}  from '../../config/Utility';\nimport messages from './messages';\nimport ssr from '../../config/ssr'\n\nconst sessionStorage = ssr.sessionStorage;\nconst localStorage = ssr.localStorage;\n  export class ChangeCity extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n\n    constructor(props) {\n      super(props);\n      this.state = {\n        arr:[],\n        titTxt:'',\n        arr1:[]\n      };\n      this.langdata={\n\n      }\n    }\n    componentWillMount() {\n      const type = localStorage.getItem('lang') || \"zh\";\n      for (let key in messages) {\n        this.langdata[key] = Intl(type, messages[key])\n      }\n    }\n    componentDidMount() {\n      if (!this.props.ChangeCity) {\n        this.props.getCityData();\n        console.log(this.props.ChangeCity)\n      }\n      if(!this.props.HotCity){\n        this.props.hotCityData();\n      }\n      if(!this.props.LocationCity){\n        this.props.locationCityData();\n        console.log(this.props.LocationCity)\n      };\n      const citylist=document.getElementsByClassName('city-ul4')[0];\n      const changecity = ReactDOM.findDOMNode(this.refs.changecity)"
  },
  {
    "name": "CouponCenter",
    "label": "CouponCenter",
    "dir": "app/containers/CouponCenter",
    "file": "app/containers/CouponCenter/index.js",
    "lang": "js",
    "lines": 97,
    "code": "/*\n *\n * CouponCenter\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { connect } from 'react-redux';\nimport { createStructuredSelector } from 'reselect';\nimport SubHeader from '../../components/SubHeader';\nimport makeSelectCouponCenter from './selectors';\nimport CouponCenterBody from './CouponCenterBody';\nimport { coilAction } from './actions';\nimport {makeSelectCoup} from './selectors';\nimport PageTitle from '../../components/PageTitle';\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport {postRequest} from '../../config/service';\nimport {checkIsPropertyExistInResData} from '../../config/Utility';\nimport {Toast} from 'antd-mobile';\nimport {Intl}  from '../../config/Utility';\nimport messages from './messages';\nimport ssr from '../../config/ssr'\n\nconst localStorage = ssr.localStorage;\nexport class CouponCenter extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props){\n    super(props);\n    this.curPageNO = 1;\n    this.pageSize = 20;\n    this.state={\n      index:''\n    }\n    this.langdata={\n\n    }\n  }\n  componentDidMount() {\n    this.props.coilAction({});\n    const type = localStorage.getItem('lang') || \"zh\";\n    for (let key in messages) {\n      this.langdata[key] = Intl(type, messages[key])\n    }\n  }\n  getMoreData = (params) => {\n    this.props.coilAction({curPageNO: params.curPageNO, pageSize: this.pageSize});\n  };\n  ClickInfo = (couponId) => {\n    const requestURL = 'api/svwservices/myCoupon/receive'\n    const params = {\n      couponId: couponId\n    }\n    postRequest(requestURL,params).then((res) => {\n      if(checkIsPropertyExistInResData(res, ['retCode']) && parseInt(res.retCode) === 200){\n        Toast.success(this.langdata.forsuccessMessage,2);\n        this.props.coilAction({})\n      } else {\n        Toast.info(res.retMessage,2)\n      }\n    })"
  },
  {
    "name": "DealerIntroduction",
    "label": "DealerIntroduction",
    "dir": "app/containers/DealerIntroduction",
    "file": "app/containers/DealerIntroduction/DealerIntList/index.js",
    "lang": "js",
    "lines": 114,
    "code": "/**\n *\n * DealerIntList\n *\n */\n\nimport React from 'react';\nimport {connect} from 'react-redux';\nimport {createStructuredSelector} from 'reselect';\nimport images from 'config/images/images';\nimport { Toast, WhiteSpace, WingBlank, Button, Icon } from 'antd-mobile';\n// import styled from 'styled-components';\nimport {pushCitiesShopIdAction,delCitiesShopIdAction} from '../actions'\nimport { makepostCollection ,makedelCollection} from '../selectors'\nconst constrant = require('config/CONSTANT');\nimport {Toast_duration} from 'config/CONSTANT';\nimport {Intl}  from 'config/Utility';\nimport messages from './messages';\nimport ssr from 'config/ssr'\n\nconst sessionStorage = ssr.sessionStorage;\nconst localStorage = ssr.localStorage;\nclass DealerIntList extends React.Component { // eslint-disable-line react/prefer-stateless-function\n  constructor(props){\n    super(props)\n    this.langdata = {}\n\n  }\n  componentWillMount() {\n    const type = localStorage.getItem('lang') || \"zh\";\n    for (var key in messages) {\n      this.langdata[key] = Intl(type, messages[key])\n    }\n  }\n  // 添加收藏功能\n  collextion(num,data){\n    if(!sessionStorage.userId){\n      Toast.info(this.langdata.collectagainMessage,Toast_duration)\n    }else{\n      if(!data){\n        sessionStorage.cityShopId = num\n        this.props.postcollection()\n        this.props.DataDealerInt.favorite = true\n        Toast.info(this.langdata.successfulcollectionMessage, Toast_duration);\n\n      }else{\n        sessionStorage.cityShopId = num\n        this.props.delshopcollection()\n        Toast.info(this.langdata.collectiononeMessage, Toast_duration);\n        this.props.DataDealerInt.favorite = false\n      }\n    }\n\n  }\n\n  setSession(dealerMsg){\n    sessionStorage.setItem('dealerLng',dealerMsg.longitude)\n    sessionStorage.setItem('dealerLat',dealerMsg.latitude)\n    sessionStorage.setItem('dealerTel',dealerMsg.tel)\n    sessionStorage.setItem('proName',dealerMsg.shopName)"
  },
  {
    "name": "Distributor",
    "label": "Distributor",
    "dir": "app/containers/Distributor",
    "file": "app/containers/Distributor/index.js",
    "lang": "js",
    "lines": 237,
    "code": "/*\n *\n * Distributor\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport {connect} from 'react-redux';\nimport {push} from 'react-router-redux';\nimport LoadingIndicator from '../../components/LoadingIndicator';\nimport {createStructuredSelector} from 'reselect';\nimport {makeSelectDistributor, makeSelectDistributorData} from './selectors';\nimport {distributorList, clearStoreData} from'./actions'\nimport DistributorTop from './DistributorTop'\nimport DistributorList from './DistributorList'\nimport Header from '../../components/Header'\nimport Footer from '../../components/Footer';\nimport SubHeader from '../../components/SubHeader'\nimport EmptyPage from '../../components/EmptyPage';\nimport {getRequest} from '../../config/service'\n// import { browserHistory } from 'react-router';\n// import images from '../../config/images/images';\nimport PageTitle from 'components/PageTitle';\nimport {checkIsPropertyExistInResData, Intl, getAMapKey} from '../../config/Utility'\nimport messages from './messages';\nimport ssr from 'config/ssr';\n\nconst window=ssr.window;\nconst localStorage = ssr.localStorage;\nconst sessionStorage = ssr.sessionStorage;\nexport class Distributor extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    this.state = {\n      data: {},\n      lng: '',\n      lat: '',\n      onCompleteData: {},\n      pickerValue: [],\n      pathName: '',\n      cityNum: false,\n      curPageNO: 1,\n      pageSize: 8,\n      flag:true\n    }\n    this.langdata={\n\n    }\n  }\n\n  //国际化\n  componentWillMount() {\n    const type = localStorage.getItem('lang') || \"zh\";\n    if(checkIsPropertyExistInResData(this.props.params, ['name']) && sessionStorage.citypy!==this.props.params.name){\n      if (this.props.params.name.indexOf('&i=2') === -1) {\n        // 说明不是从数字展厅里过来\n        sessionStorage.citypy=this.props.params.name\n      }\n      sessionStorage.removeItem('localPro')"
  },
  {
    "name": "GoodsLists",
    "label": "列表页",
    "dir": "app/containers/GoodsLists",
    "file": "app/containers/GoodsLists/index.js",
    "lang": "js",
    "lines": 92,
    "code": "/*\n *\n * GoodsLists\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { connect } from 'react-redux';\nimport Helmet from 'react-helmet';\n\nimport { createStructuredSelector } from 'reselect';\nimport {WXshare} from '../../config/Utility'\n// import makeSelectGoodsLists from './selectors';\nimport GooodsList from 'components/GoodsList';\nimport { loadGoodsListAction } from './actions';\nimport { makeSelectGoodsListsResult } from './selectors';\nimport LoadingIndicator from '../../components/LoadingIndicator';\nimport Header from '../../components/Header'\nimport Footer from 'components/Footer'\nimport PageTitle from '../../components/PageTitle';\n// import {ResetAction} from '../../containers/ProductLists/actions'\nimport {SVW_TITLE} from '../../config/CONSTANT';\n\nexport class GoodsLists extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  componentDidMount() {\n    // const title = document.getElementsByTagName('title')[0].innerHTML\n    // //svw-ec.oss-cn-shanghai.aliyuncs.com/2017/09/22/77f3d669-fd24-4dbb-89b5-922e9cd016d1.png\n    // const urls = window.location.href.split('#')[0]\n    // WXshare(title,urls,'svw-ec.oss-cn-shanghai.aliyuncs.com/2017/09/22/77f3d669-fd24-4dbb-89b5-922e9cd016d1.png')\n    // this.props.ResetAction()\n    if(!this.props.GoodsLists){\n      this.props.getGoodsList();\n      console.log('====this.props.CarListResult===')\n      // console.log(this.props.CarListResult)\n      console.log(this.props.GoodsLists)\n\n      // this.state.msgs = this.props.CarListResult.readata\n    }\n\n  }\n  shouldRenderList = function () {\n    console.log('12121221=========this.state.msgs=')\n    if (this.props.GoodsLists){\n      console.log(this.props.GoodsLists)\n      return(<GooodsList title ={this.props.GoodsLists} />)\n    }else if(this.props.GoodsLists !== []){\n      return(<div className=\"main container mt-lg pt-lg\"><LoadingIndicator/></div>)\n    }\n  }\n  render() {\n    const title_suffix =  \"商品分类\" + SVW_TITLE;\n    return (\n      <div id=\"goodslist\" className=\"main\" data-flex=\"dir:top box:justify\">\n        <PageTitle message={title_suffix}/>\n        <Header />\n        {this.shouldRenderList()}\n        {\n          this.props.GoodsLists == []? \"\" :<Footer mark={1} />\n        }"
  },
  {
    "name": "HomePage",
    "label": "HomePage",
    "dir": "app/containers/HomePage",
    "file": "app/containers/HomePage/index.js",
    "lang": "js",
    "lines": 555,
    "code": "/**\n * Created by Harry on 2017/12/26.\n */\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport {connect} from 'react-redux';\nimport {push} from \"react-router-redux\";\nimport {createStructuredSelector} from 'reselect';\nimport LoadingIndicator from '../../components/LoadingIndicator';\n// import HomePageSwiper from '../../components/HomePageSwiper';\nimport HomeSwiper from '../../components/HomeSwiper';\nimport Header from '../../components/Header';\nimport Footer from 'components/Footer';\n// import PageTitle from '../../components/PageTitle';\n// import {ResetAction} from '../../containers/ProductLists/actions'\nimport images from '../../config/images/images'\nimport {getRequest, postRequest} from '../../config/service'\n// import {WXshare} from '../../config/Utility'\nimport {Toast,Modal} from 'antd-mobile'\nimport {\n  loadSwipeApiAction,\n  loadTopSalesApiAction,\n  loadShopcartCount,\n  locationAction,\n  loadCarListAction,\n  loadInsuranceAction\n} from './actions';\n// import {carpush_Action} from '../ProductLagal/actions'\nimport {\n  makeSelectSwipeResult,\n  makeSelectTopSalesResult,\n  getShopCarCount,\n  makeSelectLocationCity,\n  makeSelectCarList,\n  makeSelectInsurance\n} from './selectors';\n// import './homePage.scss';\nimport {oss_img_zip_middle, Toast_duration} from \"../../config/CONSTANT\"\nimport Copyright from '../../components/Copyright'\nimport {Intl, checkLanhuage, formatUrlParams, checkIsPropertyExistInResData, changeUrl}  from '../../config/Utility'\nimport messages from './messages';\nimport PageTitle from '../../components/PageTitle';\nconst Constant = require('../../config/CONSTANT')\nimport recordLog from 'config/recordLog.json';\nconst alert = Modal.alert;\nimport ssr from 'config/ssr'\n\nconst sessionStorage = ssr.sessionStorage;\nconst localStorage = ssr.localStorage;\nconst location=ssr.location;\nexport class HomePage extends React.PureComponent {\n  constructor(props) { // eslint-disable-line\n    super(props);\n    const type = localStorage.getItem('lang') || \"zh\";\n    let testArr = [],carsArr=[], tabArr=[];\n    testArr[0] = Intl(type, messages.customizedMessage)\n    testArr[1] = Intl(type, messages.fastMessage)\n    testArr[2] = Intl(type, messages.digitalMessage)\n    testArr[3] = Intl(type, messages.indulgenceMessage);\n    carsArr[0] = Intl(type, messages.carsMessage)"
  },
  {
    "name": "LanguageProvider",
    "label": "LanguageProvider",
    "dir": "app/containers/LanguageProvider",
    "file": "app/containers/LanguageProvider/tests/index.test.js",
    "lang": "js",
    "lines": 50,
    "code": "import React from 'react';\nimport { shallow, mount } from 'enzyme';\nimport { FormattedMessage, defineMessages } from 'react-intl';\nimport { Provider } from 'react-redux';\nimport { browserHistory } from 'react-router';\n\nimport ConnectedLanguageProvider, { LanguageProvider } from '../index';\nimport configureStore from '../../../store';\n\nimport { translationMessages } from '../../../i18n';\n\nconst messages = defineMessages({\n  someMessage: {\n    id: 'some.id',\n    defaultMessage: 'This is some default message',\n    en: 'This is some en message',\n  },\n});\n\ndescribe('<LanguageProvider />', () => {\n  it('should render its children', () => {\n    const children = (<h1>Test</h1>);\n    const renderedComponent = shallow(\n      <LanguageProvider messages={messages} locale=\"en\">\n        {children}\n      </LanguageProvider>\n    );\n    expect(renderedComponent.contains(children)).toBe(true);\n  });\n});\n\ndescribe('<ConnectedLanguageProvider />', () => {\n  let store;\n\n  beforeAll(() => {\n    store = configureStore({}, browserHistory);\n  });\n\n  it('should render the default language messages', () => {\n    const renderedComponent = mount(\n      <Provider store={store}>\n        <ConnectedLanguageProvider messages={translationMessages}>\n          <FormattedMessage {...messages.someMessage} />\n        </ConnectedLanguageProvider>\n      </Provider>\n    );\n    expect(renderedComponent.contains(<FormattedMessage {...messages.someMessage} />)).toBe(true);\n  });\n});\n"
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
    "name": "MapDistributor",
    "label": "地图",
    "dir": "app/containers/MapDistributor",
    "file": "app/containers/MapDistributor/index.js",
    "lang": "js",
    "lines": 156,
    "code": "/*\n *\n * MapDistributor\n *\n */\n\nimport React  from 'react';\nimport PropTypes from 'prop-types';\nimport { connect } from 'react-redux';\nimport { createStructuredSelector } from 'reselect';\nimport makeSelectMapDistributor from './selectors';\nimport SubHeader from '../../components/SubHeader';\nimport images from '../../config/images/images'\nimport { Modal, Button } from 'antd-mobile';\nimport { Intl } from '../../config/Utility';\nimport messages from './messages';\nimport ssr from 'config/ssr';\nconst window=ssr.window;\nconst localStorage = ssr.localStorage;\nconst sessionStorage = ssr.sessionStorage;\nconst operation = Modal.operation;\nexport class MapDistributor extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props)\n    this.langdata = {}\n  }\n  //国际化\n  componentWillMount() {\n    const type = localStorage.getItem('lang') || \"zh\";\n    for (var key in messages) {\n      this.langdata[key] = Intl(type, messages[key])\n    }\n  }\n  openBMapApp(appUrl,webUrl) {\n    var url = {\n      open: appUrl,\n      down: webUrl\n    };\n    var iframe = document.createElement('iframe');\n    var body = document.body;\n    iframe.style.cssText='display:none;width=0;height=0';\n    var timer = null;\n    body.appendChild(iframe);\n    iframe.src = url.open;\n    timer = setTimeout(function() {\n      window.location.href = url.down;\n    }, 500);\n  }\n  componentDidMount() {\n    let _this=this,\n      flag=true,\n      dealerLng=sessionStorage.getItem('dealerLng'),\n      dealerLat=sessionStorage.getItem('dealerLat'),\n      dealerTel=sessionStorage.getItem('dealerTel'),\n      dealerAdress=sessionStorage.getItem('dealerAdress'),\n      conciseAdress=dealerAdress.split('区')[1] || dealerAdress.split('县')[1] || dealerAdress.split('省')[1] || dealerAdress,\n      lnglatXY = [dealerLng, dealerLat], //已知点坐标\n      map ,geolocation,marker,address;\n    //初始化地图\n    map = new AMap.Map(\"containerMap\", {"
  },
  {
    "name": "Order",
    "label": "订单管理",
    "dir": "app/containers/Order",
    "file": "app/containers/Order/index.js",
    "lang": "js",
    "lines": 614,
    "code": "/*\n *\n * Order\n *\n */\n\nimport React, {PropTypes} from \"react\";\nimport {push} from \"react-router-redux\";\nimport {connect} from \"react-redux\";\nimport {createStructuredSelector} from \"reselect\";\nimport SubHeader from \"../../components/SubHeader\";\nimport EmptyPage from \"../../components/EmptyPage\";\nimport OrderAddress from \"../../components/OrderAddress\";\nimport OrderCoupon from \"../../components/OrderCoupon\";\nimport LoadingIndicator from '../../components/LoadingIndicator';\nimport {loadApiOrderAction, loadApiOrderSubmitAction, clearData} from \"./actions\";\nimport {makeSelectOrderResult, makeSelectOrderSubmitResult} from \"./selectors\";\nimport ShopList from \"../../components/ShopList\";\nimport OrderMessage from \"../../components/OrderMessage\";\nimport OrderSubtotal from \"../../components/OrderSubtotal\";\nimport OrderVirtualSendType from \"../../components/OrderVirtualSendType\";\nimport \"./order.scss\";\nimport PageTitle from '../../components/PageTitle';\nimport {Intl,changeUrl} from '../../config/Utility';\nimport {SVW_TITLE,Toast_duration} from '../../config/CONSTANT';\nimport {Toast,Modal} from 'antd-mobile';\nimport { postRequest, getRequest ,getHeaders, getparams,deleteRequest,BaseURL} from '../../config/service';\nimport img from 'config/images/images';\nimport DiscountCode from './DiscountCode';\nimport messages from './messages';\nimport ssr from 'config/ssr'\n\nconst alert = Modal.alert;\nconst localStorage = ssr.localStorage;\nconst sessionStorage = ssr.sessionStorage;\nexport class Order extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n\n  constructor(props){\n    super(props);\n    this.state = {\n      remarkText: '', // 商品留言\n      addressList:[],\n      edit:'',\n      onOff:true\n    }\n    this.data = {\n      DiscountCode : ''\n    }\n    this.langdata={}\n  }\n\n  componentDidMount() {\n    const type = localStorage.getItem('lang') || \"zh\";\n    for(let key in messages){\n      this.langdata[key]=Intl(type, messages[key])\n    }\n    this.state.edit=this.langdata.editMessage\n    sessionStorage.removeItem(\"editAddress\");\n    if(!sessionStorage.orderParams || !sessionStorage.token){\n      this.props.changeRoute('/errpage');"
  },
  {
    "name": "PaySucceed",
    "label": "PaySucceed",
    "dir": "app/containers/PaySucceed",
    "file": "app/containers/PaySucceed/index.js",
    "lang": "js",
    "lines": 111,
    "code": "/*\n *\n * PaySucceed\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { push } from 'react-router-redux';\nimport { connect } from 'react-redux';\nimport { createStructuredSelector } from 'reselect';\nimport { makeSelectPaySucceed } from './selectors';\nimport { defaultAction } from './actions';\nimport images from 'config/images/images';\nimport SubHeader from './../../components/SubHeader';\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nimport { getRequest } from '../../config/service';\nimport {changeUrl} from '../../config/Utility';\nimport recordLog from 'config/recordLog.json'\nlet cd;\nexport class PaySucceed extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n\n  constructor(props){\n    super(props);\n    this.state = {\n      status: '',\n      cdTime: 5\n    }\n  }\n\n  componentWillMount() {\n    let payType = this.props.location.search.indexOf('alipay') !== -1 ? 'ALP_MOBILE' : 'WEIXIN_PAY_MOBILE';\n    getRequest(`api/svwservices/payments/${ payType.toLowerCase() }/response?${ this.props.location.search.substring(1) }`).then((data) => {\n      this.setState({\n        status: data && data.retCode && data.retCode == '200',\n      },()=>{\n        TDAPP.onEvent(this.state.status?recordLog.PAYSCCCESS:recordLog.PAYFAIL,location.href)\n      });\n      this.dealTime();\n    })\n    // this.props.sendMsgToBlack(this.props.location.search.substring(1));\n  }\n\n  dealTime = () => {\n    let {cdTime} = this.state;\n    cd = setInterval(() => {\n      if(--cdTime == 0){\n        clearInterval(cd);\n        changeUrl('/my-order/0');\n      }\n      this.setState({\n        cdTime,\n      })\n    }, 1000);\n  };\n\n  componentWillUnmount(){\n    if(cd) clearInterval(cd);\n  }"
  },
  {
    "name": "PayType",
    "label": "PayType",
    "dir": "app/containers/PayType",
    "file": "app/containers/PayType/index.js",
    "lang": "js",
    "lines": 180,
    "code": "/*\n *\n * PayType\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport {connect} from \"react-redux\";\nimport {createStructuredSelector} from \"reselect\";\nimport {makeSelectAlipay, makeSelectPayType, makeSelectOrderStatus, makeSelectWXpay} from \"./selectors\";\nimport {loadApiAlipayAction, loadWxOrderStatusAction, loadApiWeixinpayAction} from \"./actions\";\nimport {browserHistory} from \"react-router\";\nimport {push} from \"react-router-redux\";\nimport Pay from \"./../../components/Pay\";\nimport {h5_baseURL} from '../../config/CONSTANT';\nimport SubHeader from \"./../../components/SubHeader\";\nimport images from \"config/images/images\";\nimport WeiXinPay from './weixinPay';\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nimport {isWeiXin} from '../../config/Utility';\nimport '../AliPayInWeiXin/aliPayInWeixin';\nimport recordLog from 'config/recordLog.json'\nlet queryTimer = null;\nexport class PayType extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    this.state = {\n      payType: [{\n        alt: '微信',\n        url: 'weChatPay',\n        type: 'WEIXIN_PAY_MOBILE',\n        status: 0, // 0不可用 1默认选择 2默认未选中\n      }, {\n        alt: '支付宝',\n        url: 'alipay',\n        type: 'ALP_MOBILE',\n        status: 1,\n      }]\n    }\n\n    console.log(location)\n    this.alipayTypePay = this.alipayTypePay.bind(this);\n    this.weixinResultPay = this.weixinResultPay.bind(this);\n  }\n\n  componentDidUpdate() {\n    let params = document.querySelectorAll(\"input[type=hidden]\")[0];\n    let queryParam = `${params.name}=${encodeURI(params.value)}`;\n    let gotoUrl = document.forms[0].getAttribute('action') + '&' + queryParam;\n    if(isWeiXin()){\n      location.href = `${window.location.origin}/aliPayInWeiXin?goto=${_AP.pay(gotoUrl)}`\n    } else {\n      document.forms[0].submit();\n    }\n  }\n\n  choosePay(type) {\n    if(type == \"ALP_MOBILE\") {"
  },
  {
    "name": "ProductDetail",
    "label": "详情页",
    "dir": "app/containers/ProductDetail",
    "file": "app/containers/ProductDetail/index.js",
    "lang": "js",
    "lines": 614,
    "code": "/*\n *\n * ProductDetail\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { connect } from 'react-redux';\nimport {push} from 'react-router-redux';\nimport { createStructuredSelector } from 'reselect';\nimport {productViewAction} from \"./actions\";\nimport {makeSelectProductView} from './selectors';\nimport {checkIsPropertyExistInResData} from \"../../config/Utility\";\nimport {SVW_TITLE,Toast_duration, base_image_url, oss_img_zip} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nimport ProductDetailSwiper from './ProductDetailSwiper';\nimport DealerList from '../../components/DealerList';\nimport LoadingIndicator from '../../components/LoadingIndicator';\nimport {Toast} from 'antd-mobile';\nimport images from '../../config/images/images';\nimport {getRequest, postRequest} from \"../../config/service\";\nimport {formatUrlParams, rcsInt, getRongCloud, Intl} from \"../../config/Utility\";\nimport messages from './messages';\nimport ssr from '../../config/ssr';\nimport recordLog from 'config/recordLog.json';\nconst window = ssr.window;\nconst localStorage = ssr.localStorage;\nconst sessionStorage = ssr.sessionStorage;\nconst location=ssr.location;\nlet langData={};\nexport class ProductDetail extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props){\n    super(props);\n    const type = localStorage.getItem('lang')||\"zh\";\n    this.intl(type)//国际化\n    // langData=Intl(messages)//国际化\n    this.state = {\n      headerSelectMark: 0, // 顶部banner\n      prodPropDtoList: false, // 属性\n      skuItem: false, // 已选择的sku 对象\n      dealerItem: false,\n      opacity: 0, // 透明度\n      commentMark: [{text: langData.allMessage,flag:'all'},{text:langData.goodMessage,flag:'good'},{text:langData.mediumMessage,flag:'medium'},{text:langData.poorMessage,flag:'poor'},{text:langData.photoMessage,flag:'photo'},{text:langData.appendMessage,flag:'append'}],\n      commentSelectMark:'all',\n      commonList: false, // 评论列表\n      navMark: [langData.productMessage, langData.detailsMessage, langData.parameterMessage, langData.evaluateMessage], // 头部nav\n      navSelectMark: 0, // 头部导航标识\n      collectMark: 0, // 收藏状态\n      prodData: {},\n    };\n    this.commentPage = {\n      curPageNO: 1,\n      pageSize: 20,\n    };\n    this.commentLoad = false;\n  }\n  intl(type){\n    for(let key in messages){\n      langData[key]=Intl(type,messages[key])"
  },
  {
    "name": "ProductLists",
    "label": "列表页",
    "dir": "app/containers/ProductLists",
    "file": "app/containers/ProductLists/index.js",
    "lang": "js",
    "lines": 100,
    "code": "/*\n *\n * ProductLists\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { connect } from 'react-redux';\nimport Helmet from 'react-helmet';\nimport PageTitle from '../../components/PageTitle';\nimport LoadingIndicator from '../../components/LoadingIndicator';\nimport {Toast, WhiteSpace, WingBlank, Button, Icon, Tabs, Picker, List} from 'antd-mobile';\nimport { createStructuredSelector } from 'reselect';\nimport {makeSelectProListResult} from './selectors';\nimport {WXshare} from '../../config/Utility'\nimport ProductList from '../../components/ProductList'\nimport { loadProListAction ,pushProListAction} from './actions';\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport ssr from 'config/ssr'\nconst sessionStorage = ssr.sessionStorage\n// const localStorage = ssr.localStorage\n// const navigator = ssr.navigator\n// const location=ssr.location;\nexport class ProductLists extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props){\n    super(props);\n    this.state = {\n      pageSize: 20,\n      curPageNO: 1,\n    }\n  }\n  componentDidMount(){\n    const title = document.getElementsByTagName('title')[0].innerHTML\n    const urls = window.location.href.split('#')[0]\n    WXshare(title,urls,'image.bitautoimg.com/bt/car/default/images/logo/masterbrand/png/100/m_8_100.png')\n  }\n\n  componentWillMount(){\n    this.loadData();\n    if(sessionStorage.address01) sessionStorage.removeItem('address01')\n    if(sessionStorage.address02) sessionStorage.removeItem('address02')\n    if(sessionStorage.ShopId) sessionStorage.removeItem('ShopId')\n    if(sessionStorage.shopIds) sessionStorage.removeItem('shopIds')\n    if(sessionStorage.listTrue) sessionStorage.removeItem('listTrue')\n    if(sessionStorage.cityid) sessionStorage.removeItem('cityid')\n  }\n\n  loadData = () => {\n    const pid = this.props.params.id;\n    const name = this.props.params.name;\n    if(pid){\n      this.props.pushId(pid, name, this.state.curPageNO, this.state.pageSize)\n    }\n  };\n\n  getMoreData = (params) => {\n    this.state.curPageNO = params.curPageNO;\n    this.loadData();\n  };"
  },
  {
    "name": "ProductListsSearch",
    "label": "列表页",
    "dir": "app/containers/ProductListsSearch",
    "file": "app/containers/ProductListsSearch/index.js",
    "lang": "js",
    "lines": 109,
    "code": "/*\n *\n * ProductListsSearch\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { connect } from 'react-redux';\nimport { createStructuredSelector } from 'reselect';\nimport {makeSelectProListResult} from './selectors';\nimport LoadingIndicator from '../../components/LoadingIndicator';\nimport { makeSelectResult } from './selectors';\nimport ProductListSearch from '../../components/ProductListSearch'\nimport { loadProListAction ,pushProListSearchAction,searchAction,clearStoreAction} from './actions';\nexport class ProductListsSearch extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props){\n    super(props);\n    this.curPageNO = 1;\n    this.pageSize = 20;\n    this.orders = '';\n  }\n  componentDidMount(){\n    if(sessionStorage.address01) sessionStorage.removeItem('address01')\n    if(sessionStorage.address02) sessionStorage.removeItem('address02')\n    if(sessionStorage.ShopId) sessionStorage.removeItem('ShopId')\n    if(sessionStorage.shopIds) sessionStorage.removeItem('shopIds')\n    if(sessionStorage.listTrue) sessionStorage.removeItem('listTrue')\n    if(sessionStorage.cityid) sessionStorage.removeItem('cityid')\n  }\n  componentWillMount(){\n    this.props.clearStore();\n    this.loadData();\n  }\n\n  loadData = () => {\n    this.props.searchProdList({\n      keyword: sessionStorage.getItem('keyWord') || '',\n      orders: this.orders,\n      curPageNO: this.curPageNO,\n      pageSize: this.pageSize,\n    })\n  };\n  getList(order){\n    this.curPageNO = 1;\n    this.orders = order;\n    this.loadData();\n  }\n\n  getMoreData = (params) => {\n    console.log(params)\n    this.curPageNO = params.curPageNO;\n    this.loadData();\n  };\n\n  shouldProRenderList = function () {\n    let {ProductListsSearch}  = this.props;\n    if (ProductListsSearch!=undefined){\n      if(ProductListsSearch==null){\n        return(<ProductListSearch list={[]} getList = {this.getList.bind(this)}/>)"
  },
  {
    "name": "Search",
    "label": "检索",
    "dir": "app/containers/Search",
    "file": "app/containers/Search/index.js",
    "lang": "js",
    "lines": 140,
    "code": "/*\n *\n * search\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { connect } from 'react-redux';\nimport { push } from 'react-router-redux';\nimport { createStructuredSelector } from 'reselect';\nimport {makeSelectsearch,makeSelectResult,makeSelectAllResult,makeSelectHotResult} from './selectors';\nimport { searchAction,defaultAction,searchhotAction } from './actions';\nimport {Toast} from 'antd-mobile';\nimport {SVW_TITLE,Toast_duration} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nimport messages from './messages';\nimport {Intl}  from '../../config/Utility';\nimport ssr from 'config/ssr';\nimport LoadingIndicator from '../../components/LoadingIndicator';\nconst localStorage = ssr.localStorage;\nexport class Search extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  gobackHistory=() =>{\n    window.history.go(-1)\n  }\n  constructor(props){\n    super(props)\n    this.langdata = {}\n  }\n  //国际化\n  componentWillMount() {\n    const type = localStorage.getItem('lang') || \"zh\";\n    for (let key in messages) {\n      this.langdata[key] = Intl(type, messages[key])\n    }\n  }\n  // 根据输入关键字搜索\n  tap=function(event){\n    event.preventDefault();\n    this.refs.ipt.value.replace(/(^\\s+)|(\\s+$)/g, \"\") ? this.setKeyWord.call(this, this.refs.ipt.value) : Toast.info(this.langdata.searchcontentMessage, Toast_duration);\n  }\n  setKeyWord(value){\n      sessionStorage.setItem('keyWord', value);\n      this.props.changeRoute('productlistsearch')\n  }\n  tap1=function(keyWord){\n    this.props.getCityData(keyWord)\n  }\n\n  // 根据热搜键字搜索\n  tap3=function(shopId,keyWord){\n    keyWord && sessionStorage.setItem('keyWord',keyWord);\n    this.props.changeRoute('productlistsearch')\n    // this.props.getCityData(keyWord,shopId)\n  }\n\n  // 取消返回首页\n    tap2=function(e){\n      this.props.pushUrlAction('/')\n    }"
  },
  {
    "name": "ShoppingCard",
    "label": "ShoppingCard",
    "dir": "app/containers/ShoppingCard",
    "file": "app/containers/ShoppingCard/index.js",
    "lang": "js",
    "lines": 146,
    "code": "/*\n *\n * ShoppingCard\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types'\nimport {connect} from 'react-redux';\nimport {createStructuredSelector} from 'reselect';\nimport {makeSelectShoppingCard, makeSelectShoppingResult, makeSelectaddResult} from './selectors';\nimport SubHeader from 'components/SubHeader';\nimport CardList from 'components/CardList';\nimport CarFooter from 'components/CarFooter';\nimport {cardlistAvtion, changeStatustAvtion, defaultAction, veryBuyNumAvtion,clearStoreAction} from './actions'\nimport images from 'config/images/images';\nimport './index.scss'\nimport {Link} from \"react-router\";\nimport {postRequest} from '../../config/service'\nimport LoadingIndicator from '../../components/LoadingIndicator';\nimport {SVW_TITLE} from '../../config/CONSTANT';\nimport PageTitle from '../../components/PageTitle';\nimport messages from './messages';\nimport {Intl}  from '../../config/Utility';\nimport ssr from '../../config/ssr';\nconst sessionStorage = ssr.sessionStorage;\nconst localStorage=ssr.localStorage;\nexport class ShoppingCard extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    const type = localStorage.getItem('lang') || \"zh\";\n    const joinsuccessfullyMessage=Intl(type,messages.joinsuccessfullyMessage)\n    this.state = {\n      addmsg: joinsuccessfullyMessage\n    };\n    this.langdata={\n\n    }\n  }\n  componentWillMount() {\n    const type = localStorage.getItem('lang') || \"zh\";\n    for (let key in messages) {\n      this.langdata[key] = Intl(type, messages[key])\n    }\n  }\n  componentDidMount() {\n    if (sessionStorage.getItem('moveToRouter')) sessionStorage.removeItem('moveToRouter');\n    if (sessionStorage.orderCoupon) sessionStorage.removeItem('orderCoupon');\n    if (sessionStorage.choosedAddr) sessionStorage.removeItem('choosedAddr');\n    if (sessionStorage.getItem('userId') && localStorage.getItem('shopCartArr') && localStorage.getItem('shopCartArr').length > 0 && (sessionStorage.getItem('userId')==sessionStorage.getItem('token'))) {\n      postRequest('/api/svwservices/shopcart/connect', JSON.parse(localStorage.getItem('shopCartArr'))).then((data) => {\n        this.props.getCardList();\n        localStorage.removeItem('shopCartArr')\n      })\n    } else {\n      this.props.getCardList();\n    }\n  }\n  componentWillUnmount(){\n    this.props.dispatch(clearStoreAction())"
  },
  {
    "name": "VolkSwagens",
    "label": "VolkSwagens",
    "dir": "app/containers/VolkSwagens",
    "file": "app/containers/VolkSwagens/index.js",
    "lang": "js",
    "lines": 235,
    "code": "/*\n *\n * VolkSwagens\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport {push} from 'react-router-redux';\nimport { connect } from 'react-redux';\nimport { createStructuredSelector } from 'reselect';\nimport makeSelectVolkSwagens from './selectors';\nimport images from '../../config/images/images'\n// import {WXshare} from '../../config/Utility';\nimport CarDetails from  '../../config/seo.json';\nimport {oss_img_zip,base_image_url} from \"../../config/CONSTANT\";\nimport ImageContentDiv from '../../components/Menu/MenuUI';\nimport {rcsInt,getRongCloud} from \"../../config/Utility\";\nimport ssr from '../../config/ssr';\nconst sessionStorage = ssr.sessionStorage;\nimport {Intl}  from '../../config/Utility';\nimport messages from './messages';\nconst localStorage = ssr.localStorage;\nexport class VolkSwagens extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props){\n    super(props);\n    const type = localStorage.getItem('lang') || \"zh\";\n    const hatchbackMessage=Intl(type,messages.hatchbackMessage)\n    const notchbackMessage=Intl(type,messages.notchbackMessage)\n    this.state = {\n      detail : CarDetails,\n      carmsg:[],\n      // flag:true,\n    }\n    this.tabList=[\n      {\n        list:['polo','pologti','crosspolo','granlavida','crosslavida','crosssantana','gransantana'],\n        type:hatchbackMessage,\n        backUrl:'/cars/hatchback'\n      },\n      {\n        list:['santana','lamando','lamandogts','newlavida','lavida','passat','phideon'],\n        type:notchbackMessage,\n        backUrl:'/cars/saloon'\n      },\n      {\n        list:['teramont','tiguansilkroad','tiguan'],\n        type:'SUV',\n        backUrl:'/cars/suv'\n      },\n      {\n        list:['touran','touranl','sharan'],\n        type:'MPV',\n        backUrl:'/cars/mpv'\n      },\n    ]\n    this.backType=''\n    this.backUrl=''\n    const path = this.props.location.pathname.split(\"/\")\n    const id = path[path.length - 1]"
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
    "name": "ArticleHeader",
    "label": "ArticleHeader",
    "dir": "app/components/ArticleHeader",
    "file": "app/components/ArticleHeader/index.js",
    "lang": "js",
    "lines": 142,
    "code": "/**\n *\n * ArticleHeader\n *\n */\n\nimport React from 'react';\nimport images from '../../config/images/images'\n// import styled from 'styled-components';\nimport {WXshare} from '../../config/Utility'\n\n//根据ua判断用户浏览器的类型\nlet UA = navigator.appVersion,\n  ua = navigator.userAgent.toLocaleLowerCase(),\n  isqqBrowser = (UA.split(\"MicroMessenger/\").length === 1 && UA.split(\"Mobile MQQBrowser/\").length === 1 && UA.split(\"MQQBrowser/\").length > 1) ? 2 : 0,\n  isucBrowser = (UA.split(\"UCBrowser/\").length > 1) ? 1 : 0,\n  isqqSelfBrowser = ua.match(/QQ\\//i) == \"qq/\",\n  isWechatBrowser = UA.toLowerCase().match(/MicroMessenger/i) == \"micromessenger\";\nclass ArticleHeader extends React.Component { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props)\n    this.state = {\n      isShare: false,\n      isQqUcBrowser: true,\n      pointShare: false\n    }\n    this.config = this.props.config\n  }\n\n  closeShare() {\n    this.setState({isShare: false})\n  }\n\n  closePointShare() {\n    this.setState({pointShare: false})\n  }\n\n  componentDidMount() {\n  }\n\n  //打开分享\n  openShare() {\n    this.setState({isShare: true}, () => {\n      if (isqqBrowser || isucBrowser) {//qq浏览器和uc浏览器分享方式\n        this.setState({isQqUcBrowser: true}, () => {\n          const share = new Share('share', this.config, ['新浪', '微信', '朋友圈', 'QQ', 'QQ空间'])\n        })\n      } else {//非qq浏览器和uc浏览器分享方式\n        this.setState({isQqUcBrowser: false})\n      }\n    })\n  }\n\n  //非qq浏览器和uc浏览器分享方式\n  openBowserShare(type) {\n    if (isqqSelfBrowser || isWechatBrowser) {//微信和qq内置浏览器分享方式\n      this.openSelfShare(type)\n    } else {//其他浏览器分享方式\n      this.openOtherShare(type)\n    }"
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
    "name": "CarFooter",
    "label": "CarFooter",
    "dir": "app/components/CarFooter",
    "file": "app/components/CarFooter/index.js",
    "lang": "js",
    "lines": 119,
    "code": "/**\n *\n * CarFooter\n *\n */\n\nimport React from 'react';\nimport 'components/CardItem/item.scss';\nimport images from 'config/images/images';\nimport {push} from 'react-router-redux';\nimport {createStructuredSelector} from 'reselect';\nimport {connect} from 'react-redux';\n// import styled from 'styled-components';\nimport {Toast} from 'antd-mobile';\nimport './carFooter.scss';\nimport {Toast_duration} from '../../config/CONSTANT'\nimport {dealMoney} from '../../config/Utility';\nimport messages from './messages';\nimport {Intl}  from '../../config/Utility';\nimport ssr from '../../config/ssr';\nconst sessionStorage = ssr.sessionStorage;\nconst localStorage=ssr.localStorage;\nclass CarFooter extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    this.state = {\n      cardimg: images.cart.group_menu1,\n      checkimg:  images.cart.circle,\n      chekimg2: images.cart.circlese,\n      checked: false,\n      params: {}\n    };\n    this.langdata={\n    }\n  }\n  componentWillMount() {\n    const type = localStorage.getItem('lang') || \"zh\";\n    for (let key in messages) {\n      this.langdata[key] = Intl(type, messages[key])\n    }\n  }\n  payment() {\n    let {checkdata} = this.props;\n    let arr = [];\n    checkdata.realShopCarts && checkdata.realShopCarts.forEach((item) => {\n      item.marketingDtoList.forEach((item) => {\n        item.hitCartItems.forEach((item) => {\n          item.checkSts == 1 && arr.push(item.basketId)\n        })\n      })\n    })\n    checkdata.virtualShopCarts && checkdata.virtualShopCarts.forEach((item) => {\n      item.marketingDtoList.forEach((item) => {\n        item.hitCartItems.forEach((item) => {\n          item.checkSts == 1 && arr.push(item.basketId)\n        })\n      });\n    })\n    if (arr.length <= 0) {\n      Toast.info(this.langdata.checkgoodMessage, Toast_duration);"
  },
  {
    "name": "CardItem",
    "label": "CardItem",
    "dir": "app/components/CardItem",
    "file": "app/components/CardItem/index.js",
    "lang": "js",
    "lines": 300,
    "code": "/**\n\n *\n * CardItem\n *\n */\nimport React from 'react';\nimport PropTypes from 'prop-types'\nimport {push} from 'react-router-redux';\nimport './item.scss';\nimport images from 'config/images/images';\nimport {connect} from 'react-redux';\nimport {createStructuredSelector} from 'reselect';\nimport {Toast} from 'antd-mobile';\nimport {postRequest} from '../../config/service'\nimport {\n  cardlistAvtion,\n  changeStatustAvtion,\n  defaultAction,\n  veryBuyNumAvtion,\n  delectAction,\n  resultAction\n} from '../../containers/ShoppingCard/actions';\nimport {\n  makeSelectShoppingCard,\n  makeSelectShoppingResult,\n  makeSelectaddResult\n} from '../../containers/ShoppingCard/selectors';\nimport messages from './messages';\nimport {Intl}  from '../../config/Utility';\nimport ssr from '../../config/ssr';\nconst sessionStorage = ssr.sessionStorage;\nconst localStorage=ssr.localStorage;\nimport {base_image_url,Toast_duration} from '../../config/CONSTANT'\n\nlet local = sessionStorage.getItem('userId') ? 'loginShopCartArr' : 'shopCartArr';\n\nclass CardItem extends React.PureComponent {\n  constructor(props) {\n    super(props);\n    this.state = {\n      cardimg: images.cart.group_menu1,\n      checkimg:  images.cart.circle,\n      chekimg2: images.cart.circlese,\n      checked: false,\n      number: 1,\n      a: {},\n      disabled: false\n    };\n    this.langdata={\n\n    }\n  }\n  componentWillMount () {\n    local = sessionStorage.getItem('userId')==sessionStorage.getItem('token') ? 'loginShopCartArr' : 'shopCartArr';\n      const type = localStorage.getItem('lang') || \"zh\";\n      for (let key in messages) {\n        this.langdata[key] = Intl(type, messages[key])\n      }\n  }"
  },
  {
    "name": "CardList",
    "label": "列表页",
    "dir": "app/components/CardList",
    "file": "app/components/CardList/index.js",
    "lang": "js",
    "lines": 242,
    "code": "/**\n *\n * CardItem\n *\n */\n\nimport React from 'react';\nimport './item.scss';\nimport images from 'config/images/images';\nimport CardItem from '../CardItem'\n\nimport {Toast} from 'antd-mobile'\nimport {Toast_duration} from '../../config/CONSTANT';\n// import styled from 'styled-components';\nimport {connect} from 'react-redux';\nimport {createStructuredSelector} from 'reselect';\nimport {\n  cardlistAvtion,\n  changeStatustAvtion,\n  delectAction\n} from '../../containers/ShoppingCard/actions';\nimport {\n  makeSelectShoppingCard,\n  makeSelectShoppingResult,\n  makeSelectaddResult\n} from '../../containers/ShoppingCard/selectors';\nimport PropTypes from 'prop-types';\nimport messages from './messages';\nimport {Intl}  from '../../config/Utility';\nimport ssr from '../../config/ssr';\nconst sessionStorage = ssr.sessionStorage;\nconst localStorage=ssr.localStorage;\nclass cardList extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    const type = localStorage.getItem('lang') || \"zh\";\n    const editMessage = Intl(type, messages.editMessage)\n    this.state = {\n      cardimg: images.cart.group_menu1,\n      checkimg:  images.cart.circle,\n      chekimg2: images.cart.circlese,\n      edit: false,\n      editText:editMessage,\n      data: '',\n      allSelect: false,\n      params: []\n    };\n    this.langdata={\n    }\n  }\n\n  componentWillMount() {\n    this.allss.call(this);\n    const type = localStorage.getItem('lang') || \"zh\";\n    for (let key in messages) {\n      this.langdata[key] = Intl(type, messages[key])\n    }\n  }\n\n  edit() {"
  },
  {
    "name": "Copyright",
    "label": "Copyright",
    "dir": "app/components/Copyright",
    "file": "app/components/Copyright/index.js",
    "lang": "js",
    "lines": 37,
    "code": "/**\n*\n* Copyright\n*\n*/\n\nimport React from 'react';\n\n\nclass Copyright extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  render() {\n    return (\n      <div className=\"ptb-lg bg-lightGrey common-text-center fs-xs\">\n        <p>隐私保护&nbsp;<span>|</span>&nbsp;上汽大众商城&nbsp;<span>|</span>&nbsp;版权所有</p>\n        <p className=\"ptb-sm\">\n          <a className=\"fc-main fc-grey\" target=\"_blank\" href=\"http://www.miitbeian.gov.cn\">\n            网站备案/许可证号：沪ICP备08007566号-13\n          </a>\n        </p>\n        <p>\n          <a className=\"fc-main fc-grey\" data-flex=\"cross:center main:center\"\n             target=\"_blank\" href=\"http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=31011402004625\">\n            <span className=\"sprite home-page-police\"></span>\n            <span className=\"ml-xs\">沪公网安备 31011402004625号</span>\n          </a>\n        </p>\n      </div>\n    );\n  }\n}\n\nCopyright.propTypes = {\n\n};\n\nexport default Copyright;\n"
  },
  {
    "name": "DealerList",
    "label": "列表页",
    "dir": "app/components/DealerList",
    "file": "app/components/DealerList/index.js",
    "lang": "js",
    "lines": 286,
    "code": "/**\n *\n * DealerList\n *\n */\n\nimport React from 'react';\n// import './index.scss';\nimport {getRequest} from \"../../config/service\";\nimport {checkIsPropertyExistInResData, formatUrlParams, getAMapKey} from \"../../config/Utility\";\nimport {Toast} from 'antd-mobile';\nimport {Toast_duration} from '../../config/CONSTANT';\nimport LoadingIndicator from '../../components/LoadingIndicator';\nimport {Picker} from \"antd-mobile\";\nimport {Intl} from \"../../config/Utility\";\nimport messages from '../../containers/ProductDetail/messages';\nimport ssr from '../../config/ssr';\n\nconst localStorage = ssr.localStorage;\nconst langData = {};\n// import ssr from '../../../config/ssr';\n// const sessionStorage = ssr.sessionStorage;\nconst CustomChildren = props => (\n  <div className={`dealer-area-picker pr-md dealer-arrow-down`}\n       onClick={props.onClick}>{langData.cityselectionMessage}</div>\n);\n\nclass DealerList extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n\n  constructor(props) {\n    super(props);\n    const type = localStorage.getItem('lang') || \"zh\";\n    this.intl(type);//国际化\n    this.state = {\n      prodId: props.prodId, // 商品ID\n      show: false, // 是否展现经销商\n      conditionStatus: 0, // 条件选择\n      conditionShow: false, // 显示条件选择框\n      areas: false, // 地区列表\n      cityName: sessionStorage.city || '', // 所选地区\n      pickerValue: [], // 默认选中的的区域\n      dealerList: false, // 经销商列表\n      dealerItem: false, // 选择的经销商\n\n    };\n    this.page = {\n      curPageNO: 1,\n      pageSize: 20,\n    };\n    this.position = {\n      longitude: '',\n      latitude: '',\n    };\n    console.log(11)\n    this.init = true;\n    this.lock = false;\n\n    this.condition = [{title: langData.closestMessage, key: 'range'}, {\n      title: langData.startopMessage,\n      key: 'dealerLevel'"
  },
  {
    "name": "EmptyPage",
    "label": "EmptyPage",
    "dir": "app/components/EmptyPage",
    "file": "app/components/EmptyPage/index.js",
    "lang": "js",
    "lines": 30,
    "code": "/**\n*\n* EmptyPage\n*\n*/\n\nimport React from 'react';\nimport Images from '../../config/images/images'\n// import styled from 'styled-components';\n\nimport { FormattedMessage } from 'react-intl';\nimport messages from './messages';\n\nclass EmptyPage extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  render() {\n    return (\n      <div className=\"EmptyPage bg-main\">\n        <img src={Images.distributor.bgImg} alt=\"\"/>\n        <p className=\"fs-md\">{this.props.title}</p>\n      </div>\n    );\n  }\n}\n\nEmptyPage.propTypes = {\n\n};\n\nexport default EmptyPage;\n"
  },
  {
    "name": "Footer",
    "label": "Footer",
    "dir": "app/components/Footer",
    "file": "app/components/Footer/index.js",
    "lang": "js",
    "lines": 110,
    "code": "/**\n *\n * Footer\n *\n */\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { push } from 'react-router-redux';\nimport { connect } from 'react-redux';\nimport './footer.scss';\nimport messages from './messages';\nimport {FormattedMessage} from 'react-intl';\nimport {Intl}  from '../../config/Utility';\nimport ssr from 'config/ssr'\nimport {checkLoginOrNot} from '../../config/Utility';\nconst localStorage = ssr.localStorage;\nconst sessionStorage = ssr.sessionStorage;\nconst location=ssr.location;\nclass Footer extends React.Component { // eslint-disable-line react/prefer-stateless-function\n  constructor(props){\n    super(props);\n    this.state = {\n      icons: [{\n        id:'homepageMessage', linkUrl: '/',name:'',\n      },{\n        id:'classifyMessage', linkUrl: '/item-category/*',name:'',\n      },{\n        id:'campaignMessage', linkUrl: '/campaign',name:'',\n      },{\n        id: 'shopMessage', linkUrl: '/dealer/'+sessionStorage.citypy,name:'',\n      },{\n        id:'myMessage' , linkUrl: '/my',name:'',\n      }]\n    }\n    this.langdata = {\n      homepageMessage: '',\n      classifyMessage: \"\",\n      campaignMessage: \"\",\n      shopMessage: \"\",\n      myMessage: \"\",\n    }\n  }\n  componentWillMount(){\n    this.changeLangeFn()\n  }\n  componentWillUpdate(nextProps){\n  }\n  changeLangeFn (){\n    const type = localStorage.getItem('lang') || \"zh\";\n    this.langdata.homepageMessage = Intl(type,messages.homepageMessage)\n    this.langdata.classifyMessage=Intl(type,messages.classifyMessage)\n    this.langdata.campaignMessage=Intl(type,messages.campaignMessage)\n    this.langdata.shopMessage=Intl(type,messages.shopMessage)\n    this.langdata.myMessage=Intl(type,messages.myMessage)\n    Object.keys(this.langdata).forEach((item)=>{\n      this.state.icons.forEach((it,index)=>{\n        it.id === item ? this.state.icons[index]['name'] = this.langdata[item]:'';\n      })\n    })"
  },
  {
    "name": "GoodsList",
    "label": "列表页",
    "dir": "app/components/GoodsList",
    "file": "app/components/GoodsList/index.js",
    "lang": "js",
    "lines": 157,
    "code": "/**\n *\n * GoodsList\n *\n */\n\nimport React, {Component} from 'react';\nimport {render} from 'react-dom';\nimport {Tabs, Tab, TabPanel, TabList} from 'react-web-tabs';\n// import styled from 'styled-components';\n// import './goods.scss';\nimport Images from '../../config/images/images';\n\n// swiper\n\n// import GoodslistSwiper from '../../components/ProductDetailSwiper';\n\n\nimport {push} from 'react-router-redux';\nimport {connect} from 'react-redux';\n\nconst constrant = require('../../config/CONSTANT');\nconst homePath = constrant.base_image_url;\nimport {oss_img_zip_small} from '../../config/CONSTANT'\n\nclass GoodsList extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props)\n    console.log(location.pathname)\n    const path = location.pathname.split(\"/\")\n    console.log(path)\n    console.log('====path===')\n    const listName = path[path.length - 1]\n    console.log('******************')\n    if (listName === '*') {\n      this.state = {name: '1766', test: '#1766'}\n    } else {\n      this.state = {name: listName, test: sessionStorage.hotId}\n      // console.log(this.state.hot)\n    }\n  }\n\n  componentDidMount() {\n    console.log(location.pathname)\n    this.state = ({\n      test: '11',\n    })\n    sessionStorage.removeItem('outsideId')\n  }\n\n  changeRouterFuc = function (url) {\n    this.props.changeRoute(url);\n    // this.select(index);\n    // console.log(index)\n  };\n\n  posthui(index) {\n    this.setState({\n      test: index\n    })"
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
    "file": "app/components/H2/tests/index.test.js",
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
    "lines": 83,
    "code": "/**\n *\n * Header\n *\n */\n\nimport React from \"react\";\nimport {push} from \"react-router-redux\";\nimport {connect} from \"react-redux\";\nimport images from \"../../config/images/images\";\n// import \"./header.scss\";\nimport {getRequest} from \"../../config/service\";\nimport {rcsInt,getRongCloud} from \"../../config/Utility\";\nimport {checkIsPropertyExistInResData} from \"../../config/Utility\";\nimport ssr from 'config/ssr'\nconst sessionStorage = ssr.sessionStorage\nconst window = ssr.window\nconst location=ssr.location;\nclass Header extends React.Component { // eslint-disable-line react/prefer-stateless-function\n  constructor(props){\n    super(props);\n    this.state = {\n      city: ''\n    }\n  }\n  rcsInt() {\n    getRongCloud()\n  }\n\n  getLocation = () => {\n    getRequest('location').then((res) => {\n      if(checkIsPropertyExistInResData(res, ['retCode']) && res.retCode == 200 && checkIsPropertyExistInResData(res, ['retData'])){\n        if(!sessionStorage.city || sessionStorage.city === 'undefined' || sessionStorage.citypy === 'undefined'){\n          process.env.BROWSER?sessionStorage.city = res.retData.city:'';\n          process.env.BROWSER?sessionStorage.cityId = res.retData.cityid:'';\n          process.env.BROWSER?sessionStorage.citypy = res.retData.citypy:'';\n        }\n        this.setState({\n          city: res.retData.city\n        });\n      }\n    })\n  };\n\n\n  render() {\n    if(process.env.BROWSER && !sessionStorage.city || sessionStorage.city === 'undefined' || sessionStorage.citypy === 'undefined' ) this.getLocation();\n    return (\n      <div className=\"home-page-header bg-white plr-md\" data-flex=\"box:last\">\n        <div className=\"home-page-left\" data-flex=\"cross:center\">\n          <span className=\"sprite-px home-page-logo\"></span>\n          <span className=\"sprite-px logo-name ml-md\"></span>\n          {/*<div className=\"logo-text\">(公测版)</div>*/}\n        </div>\n        <div data-flex=\"main:right\" className=\"home-page-right\">\n          <div className=\"bfb\" data-flex=\"cross:center\"\n               onClick={() => {process.env.BROWSER?sessionStorage.setItem('pathName',window.location.pathname):'';this.props.changeRoute('/city-list')}}>\n            <div className=\"home-page-area\">{(this.props.curCity || process.env.BROWSER && sessionStorage.city) || this.state.city}</div>\n            <span className=\"sprite-px home-page-area-icon\"></span>\n          </div>"
  },
  {
    "name": "HomePageSwiper",
    "label": "HomePageSwiper",
    "dir": "app/components/HomePageSwiper",
    "file": "app/components/HomePageSwiper/index.js",
    "lang": "js",
    "lines": 103,
    "code": "/**\n *\n * HomePageSwiper\n *\n */\n\nimport React from 'react';\nimport {connect} from 'react-redux';\nimport {push} from \"react-router-redux\";\nimport {Carousel} from 'antd-mobile';\n\nclass HomePageSwiper extends React.Component { // eslint-disable-line react/prefer-stateless-function\n\n  constructor(props) {\n    super(props);\n    this.state = {\n      currentPoint: 0,\n    };\n  }\n\n  componentDidMount() {\n    console.log(this.props.swiperList, 'swiper')\n    console.log(this.refs)\n    this.props.swiperList.map((item,index)=>{\n      this.refs[`images${index}`].onload=()=>{\n        this.props.swiperJudge()\n      }\n    })\n  }\n\n  changeRouteHandle = (item) => {\n    const {type, id} = item;\n    // console.log(type, id, item);\n    if(!type) return;\n    let url;\n    switch (type) {\n      case 1:\n        url = `/item/${id}`;\n        break;\n      case 2:\n        url = `/item-list/promotionCategory/${id}`;\n        break;\n      case 4:\n        url = `/item-list/promotionFloor/${id}`;\n        break;\n      case 6:\n        url = `/item-list/promotion/${id}`;\n        break;\n      case 7:\n        url = `/campaign?type=${id}`;\n        break;\n      default:\n        break;\n    }\n    this.props.changeRoute(url);\n  };\n\n  render() {\n    return (\n      <Carousel"
  },
  {
    "name": "HomeSwiper",
    "label": "HomeSwiper",
    "dir": "app/components/HomeSwiper",
    "file": "app/components/HomeSwiper/index.js",
    "lang": "js",
    "lines": 86,
    "code": "/**\n*\n* HomeSwiper\n*\n*/\n\nimport React from 'react';\nimport Swiper from 'swiper';\n\nclass HomeSwiper extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  componentDidMount() {\n    var mySwiper = new Swiper(this.swiper, {\n      loop: true,\n      autoplay: {\n        delay: 3000,\n        disableOnInteraction: false,\n      },\n      pagination: {\n        el: '.swiper-pagination',\n        clickable :true,\n      },\n    });\n  }\n  \n  changeRouteHandle = (item) => {\n    const {type, id} = item;\n    // console.log(type, id, item);\n    if(!type) return;\n    let url;\n    switch (type) {\n      case 1:\n        url = `/item/${id}`;\n        break;\n      case 2:\n        url = `/item-list/promotionCategory/${id}`;\n        break;\n      case 4:\n        url = `/item-list/promotionFloor/${id}`;\n        break;\n      case 6:\n        url = `/item-list/promotion/${id}`;\n        break;\n      case 7:\n        url = `/campaign?type=${id}`;\n        break;\n      default:\n        break;\n    }\n    this.props.changeRoute(url);\n  };\n  \n  render() {\n    return (\n      <div className=\"swiper-container\" ref={swiper => this.swiper = swiper}>\n        <div className=\"swiper-wrapper\">\n        {this.props.swiperList.map((item, index) => (\n          <div className=\"swiper-slide\"\n            key={index}\n            onClick={() => this.changeRouteHandle(item)}\n          >"
  },
  {
    "name": "HtmlDocument",
    "label": "文档",
    "dir": "app/components/HtmlDocument",
    "file": "app/components/HtmlDocument/index.js",
    "lang": "js",
    "lines": 109,
    "code": "/* eslint-disable react/no-danger */\n\nimport React from \"react\";\nimport PropTypes from \"prop-types\";\nimport {svw_td} from 'config/CONSTANT'\n// We use this component only on the server side.\nexport default function HtmlDocument({lang, head, headData, css, appMarkup, state, assets, webpackDllNames}) {\n  const attrs = head.htmlAttributes.toComponent();\n  /* 静态资源目录 开始 */\n  const CONSTANTS = require(' ../../../app/config/CONSTANT'); // 静态资源CDN\n  const isDev = process.env.NODE_ENV === 'development';\n  const publicPath = isDev? '/' : CONSTANTS.publicPath;\n  const assetPath = CONSTANTS.assetPath;\n  const outputPath = isDev ? 'build' : 'build-'+ process.env.NODE_ENV + assetPath;\n  /* 静态资源目录 结束 */\n  return (\n    <html lang={lang} {...attrs}>\n    <head>\n      <meta charSet=\"utf-8\"/>\n      <meta name=\"apple-mobile-web-app-capable\" content=\"yes\"/>\n      <meta name=\"viewport\" content=\"width=device-width, initial-scale=1, user-scalable=0\"/>\n      <meta http-equiv=\"Content-Type\" content=\"text/html; charset=UTF-8\"/>\n      <meta http-equiv=\"X-UA-Compatible\" content=\"IE=8\"/>\n      <meta http-equiv=\"Expires\" content=\"0\"/>\n      <meta http-equiv=\"Pragma\" content=\"no-cache\"/>\n      <meta http-equiv=\"Cache-control\" content=\"no-cache\"/>\n      <meta http-equiv=\"Cache\" content=\"no-cache\"/>\n      {/* Allow installing the app to the homescreen */}\n      {/*<link rel=\"manifest\" href=\"/manifest.json\"/>*/}\n      {/*<meta name=\"mobile-web-app-capable\" content=\"yes\"/>*/}\n      {/*<meta name=\"apple-mobile-web-app-title\" content=\"react boilerplate\"/>*/}\n\n      {/*/!* iOS home screen icons *!/*/}\n      {/*<link rel=\"apple-touch-icon\" sizes=\"120x120\" href=\"/icon-120x120.png\"/>*/}\n      {/*<link rel=\"apple-touch-icon\" sizes=\"152x152\" href=\"/icon-152x152.png\"/>*/}\n      {/*<link rel=\"apple-touch-icon\" sizes=\"167x167\" href=\"/icon-167x167.png\"/>*/}\n      {/*<link rel=\"apple-touch-icon\" sizes=\"180x180\" href=\"/icon-180x180.png\"/>*/}\n      {/*临时隐藏*/}\n      <link rel=\"icon\" href={publicPath + \"favicon.ico\"} />\n\n      {/*{head.title.toComponent()}*/}\n      {/*{head.meta.toComponent()}*/}\n      {head.link.toComponent()}\n      <title data-react-helmet=\"true\">{headData && headData.title}</title>\n      <meta data-react-helmet=\"true\" name=\"description\" content={headData && headData.description}/>\n      <meta name=\"keywords\" content={headData && headData.keywords}/>\n      {/* vendor.css */}\n      <link href={assets.main.css} rel=\"stylesheet\"/>\n      <link rel=\"stylesheet\" href={publicPath + \"rongcloud/cs.min.css\"}/>\n      {/* server side rendered css style tags */}\n      {css}\n      <script src={publicPath + \"rongcloud/RongIMLib-cs.js\"}></script>\n      <script src=\"//cdn.ronghub.com/RongEmoji-2.2.4.min.js\"></script>\n      <script src=\"//cdn.ronghub.com/RongIMVoice-2.2.4.min.js\"></script>\n      <script src={publicPath + \"rongcloud/cs.min.js\"}></script>\n      <script src={publicPath + \"share/share.js\"}></script>\n      <script src=\"//res.wx.qq.com/open/js/jweixin-1.2.0.js\"></script>\n      <div dangerouslySetInnerHTML={{__html: `<script src=\"${publicPath}js/td-h5-website-sdk.js\" td-appid=\"<已脱敏凭据>\"></script>`}}/>\n    </head>\n    <body>"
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
    "name": "LoadingIndicator",
    "label": "LoadingIndicator",
    "dir": "app/components/LoadingIndicator",
    "file": "app/components/LoadingIndicator/index.js",
    "lang": "js",
    "lines": 24,
    "code": "import React from 'react';\n\nimport Circle from './Circle';\nimport Wrapper from './Wrapper';\n\nconst LoadingIndicator = () => (\n  <Wrapper>\n    <Circle />\n    <Circle rotate={30} delay={-1.1} />\n    <Circle rotate={60} delay={-1} />\n    <Circle rotate={90} delay={-0.9} />\n    <Circle rotate={120} delay={-0.8} />\n    <Circle rotate={150} delay={-0.7} />\n    <Circle rotate={180} delay={-0.6} />\n    <Circle rotate={210} delay={-0.5} />\n    <Circle rotate={240} delay={-0.4} />\n    <Circle rotate={270} delay={-0.3} />\n    <Circle rotate={300} delay={-0.2} />\n    <Circle rotate={330} delay={-0.1} />\n  </Wrapper>\n);\n\nexport default LoadingIndicator;\n"
  },
  {
    "name": "Menu",
    "label": "菜单导航",
    "dir": "app/components/Menu",
    "file": "app/components/Menu/Footer/index.js",
    "lang": "js",
    "lines": 128,
    "code": "/**\n*\n* Footer\n*\n*/\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport { push } from 'react-router-redux';\nimport styled from 'styled-components';\nimport { connect } from 'react-redux';\nimport images from 'config/images/images';\nimport footCss from './foot';\n\nconst Wrapper = styled.footer`\n    position: fixed;\n    width: 100%;\n    left: 0;\n    right: 0;\n    bottom: 0;\n`;\nconst dlStyle = {\n};\nconst dtStyle = {\n\n};\n\nclass Footer extends React.Component { // eslint-disable-line react/prefer-stateless-function\n  state = {\n    selectedIndex: 0,\n  };\n\n  select = index => this.setState({ selectedIndex: index });\n  changeRouterFuc = function (url, index) {\n    this.props.changeRoute(url);\n    this.select(index);\n  };\n\n  render() {\n    return (\n      <Wrapper>\n        <div selectedIndex={this.state.selectedIndex}>\n          <dl\n            onTouchTap={() => this.changeRouterFuc('/', 0)}\n          >\n            <dt><span></span></dt>\n            <dd>首页</dd>\n          </dl>\n          <dl\n            onTouchTap={() => this.changeRouterFuc('/', 1)}\n          >\n            <dt><span></span></dt>\n            <dd>分类</dd>\n          </dl>\n          <dl\n            onTouchTap={() => this.changeRouterFuc('/', 2)}\n          >\n            <dt><span></span></dt>\n            <dd>活动</dd>\n          </dl>"
  },
  {
    "name": "MyScroll",
    "label": "MyScroll",
    "dir": "app/components/MyScroll",
    "file": "app/components/MyScroll/index.js",
    "lang": "js",
    "lines": 164,
    "code": "/**\n*\n* MyScroll\n*\n*/\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport iScroll from 'iscroll/build/iscroll-probe';\nimport LoadingIndicator from '../../components/LoadingIndicator';\nimport './myScroll.scss';\nimport messages from './messages';\nimport {Intl}  from '../../config/Utility';\nimport ssr from '../../config/ssr';\nconst localStorage = ssr.localStorage;\nconst window=ssr.window;\nclass MyScroll extends React.Component { // eslint-disable-line react/prefer-stateless-function\n\n  constructor(props){\n    super(props);\n    this.state = {\n      curPageNO: 1,\n      pageSize: 20,\n      loadMsg: '',\n      loadTop: props.loadTop || 200, // 默认离底部200开始加载\n    };\n    this.needLoad = true;\n    this.isTouching = true;\n    this.onScroll = this.onScroll.bind(this);\n    this.onScrollEnd = this.onScrollEnd.bind(this);\n    this.onTouchStart = this.onTouchStart.bind(this);\n    this.onTouchEnd = this.onTouchEnd.bind(this);\n    this.onTouchMove = this.onTouchMove.bind(this);\n    this.langdata = {\n      loadedMessage: \"\",\n    }\n  }\n  componentDidMount(){\n    const options = {\n      // preventDefault: false,// 默认iscroll会拦截元素的默认事件处理函数，我们需要响应onClick，因此要配置\n      // zoom: false,// 禁止缩放\n      mouseWheel: true,// 支持鼠标事件，因为我开发是PC鼠标模拟的\n      probeType: 2,// 滚动事件的探测灵敏度，1-3，越高越灵敏，兼容性越好，性能越差\n      // bounce: true,// 拖拽超过上下界后出现弹射动画效果，用于实现下拉/上拉刷新\n      scrollbars: true,// 展示滚动条\n      click: true, // 点击事件\n    };\n    this.myScroll = new iScroll(document.getElementById(this.props.wrapperId || 'wrapper') , options);\n    this.myScroll.on('scroll', this.onScroll);\n    this.myScroll.on('scrollEnd', this.onScrollEnd);\n  }\n\n  componentWillMount() {\n    const type = localStorage.getItem('lang') || \"zh\";\n    if(this.props.total < this.props.pageSize){\n      this.setState({\n        loadMsg:Intl(type, messages.loadedMessage)\n      })\n    }\n  }"
  },
  {
    "name": "OrderAddress",
    "label": "订单管理",
    "dir": "app/components/OrderAddress",
    "file": "app/components/OrderAddress/index.js",
    "lang": "js",
    "lines": 37,
    "code": "/**\n*\n* OrderAddress\n*\n*/\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport \"./orderAddress.scss\";\n\nclass OrderAddress extends React.Component { // eslint-disable-line react/prefer-stateless-function\n  render() {\n    const { userAddress } = this.props;\n    return (userAddress && userAddress.id) ? (\n      <div className=\"order-address bg-white icon-right p-md fc-darkGrey\" onClick={()=>{this.props.handleAddress()}}>\n        <div data-flex=\"main:left cross:center\" className=\"fs-md pb-xs\">\n          <div>{ userAddress.receiver }</div>\n          <div className=\"plr-sm\">{ userAddress.mobile }</div>\n          {(userAddress.commonAddr && userAddress.commonAddr == 1) ? <div className=\"fs-xs default\">默认</div> : ''}\n        </div>\n        <div className=\"pl-md pr-lg fs-sm position\">{ `${userAddress.province}${userAddress.city}${userAddress.area || ''}${userAddress.subAdds}` }</div>\n      </div>\n    ) : (\n      <div className=\"order-address bg-white icon-right p-md fc-darkGrey\" onClick={()=>{this.props.handleAddress()}}>\n        <div className=\"fs-md\">暂无地址，前去选择</div>\n      </div>\n    )\n\n  }\n}\n\nOrderAddress.propTypes = {\n  userAddress: PropTypes.object,\n};\n\nexport default OrderAddress;\n"
  },
  {
    "name": "OrderCoupon",
    "label": "订单管理",
    "dir": "app/components/OrderCoupon",
    "file": "app/components/OrderCoupon/index.js",
    "lang": "js",
    "lines": 33,
    "code": "/**\n*\n* OrderCoupon\n*\n*/\n\nimport React from 'react';\nimport './orderCoupon.scss';\n\n\nclass OrderCoupon extends React.Component { // eslint-disable-line react/prefer-stateless-function\n\n  chooseCoupon() {\n    this.props.chooseCoupon();\n  }\n\n  render() {\n    const { coupon } = this.props;\n    return (\n      <div data-flex=\"main:justify\" className=\"bg-white mt-sm p-md bd-b icon-right order-coupon\" onClick={ this.chooseCoupon.bind(this) }>\n        <div>{ coupon.name }{ coupon.tip ? <span>{ coupon.tip }</span> : '' }</div>\n        <div data-flex=\"dir:top main:center\" className={`pr-lg ${coupon.price ? '' : 'fc-grey'}`}>{ coupon.price || '未使用' }</div>\n      </div>\n    );\n  }\n}\n\nOrderCoupon.propTypes = {\n  chooseCoupon: React.PropTypes.func,\n};\n\nexport default OrderCoupon;\n"
  },
  {
    "name": "OrderMessage",
    "label": "订单管理",
    "dir": "app/components/OrderMessage",
    "file": "app/components/OrderMessage/index.js",
    "lang": "js",
    "lines": 37,
    "code": "/**\n *\n * OrderMessage\n *\n */\n\nimport React from 'react';\n\n// import styled from 'styled-components';\n\n\nclass OrderMessage extends React.Component { // eslint-disable-line react/prefer-stateless-function\n  dealMessage() {\n    if (this.refs.shopMsg.value.length > 200) {\n      this.refs.shopMsg.value = this.refs.shopMsg.value.substring(0, 200);\n    }\n    this.props.getOrderMessage(this.refs.shopMsg.value);\n  }\n\n  render() {\n    return (\n      <div className=\"bg-white p-md bd-b\">\n        <div className=\"pb-sm\">留言</div>\n        <div className=\"order-textarea\">\n          <textarea ref=\"shopMsg\" name=\"\" placeholder=\"如需发票，请在留言输入框填写\"\n                    defaultValue={(process.env.BROWSER && sessionStorage.orderMessage) ? sessionStorage.orderMessage : ''}\n                    onChange={this.dealMessage.bind(this)}></textarea>\n        </div>\n      </div>\n    );\n  }\n}\n\nOrderMessage.propTypes = {};\n\nexport default OrderMessage;\n"
  },
  {
    "name": "OrderSubtotal",
    "label": "订单管理",
    "dir": "app/components/OrderSubtotal",
    "file": "app/components/OrderSubtotal/index.js",
    "lang": "js",
    "lines": 28,
    "code": "/**\n*\n* OrderSubtotal\n*\n*/\n\nimport React from 'react';\n// import styled from 'styled-components';\n\n\nclass OrderSubtotal extends React.Component { // eslint-disable-line react/prefer-stateless-function\n  render() {\n    const { params } = this.props;\n    return (\n      <div data-flex=\"main:right\" className=\"bg-white p-md \">\n        <p className=\"pr-sm\">共{params.orderTotalQuanlity}件商品</p>\n        <p>小计：<span className=\"fc-blue\">￥{params.orderTotalCash}</span></p>\n      </div>\n    );\n  }\n}\n\nOrderSubtotal.propTypes = {\n\n};\n\nexport default OrderSubtotal;\n"
  },
  {
    "name": "OrderVirtualSendType",
    "label": "订单管理",
    "dir": "app/components/OrderVirtualSendType",
    "file": "app/components/OrderVirtualSendType/index.js",
    "lang": "js",
    "lines": 34,
    "code": "/**\n*\n* OrderVirtualSendType\n*\n*/\n\nimport React from 'react';\n// import styled from 'styled-components';\n\n\nclass OrderVirtualSendType extends React.Component { // eslint-disable-line react/prefer-stateless-function\n  render() {\n    const {params} = this.props;\n    return (\n      <div className=\"p-md bg-white order-virtual-send-type\">\n        <div data-flex=\"main:justify\">\n          <div>配送方式</div>\n          <div>到店自提/体验</div>\n        </div>\n        <div className=\"bg-lightGrey mt-sm address\">\n          <p className=\"common-text-right\">{ params.siteName }</p>\n          <p className=\"fc-grey common-text-right\">{ params.shopAddr }</p>\n        </div>\n      </div>\n    );\n  }\n}\n\nOrderVirtualSendType.propTypes = {\n\n};\n\nexport default OrderVirtualSendType;\n"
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
    "name": "Pay",
    "label": "Pay",
    "dir": "app/components/Pay",
    "file": "app/components/Pay/index.js",
    "lang": "js",
    "lines": 114,
    "code": "/**\n*\n* Pay\n*\n*/\n\nimport React from 'react';\nimport images from \"../../config/images/images\";\n// import styled from 'styled-components';\n\n\nclass Pay extends React.Component { // eslint-disable-line react/prefer-stateless-function\n\n  constructor(props){\n    super(props);\n    console.log(props);\n    this.state = {\n      payType: props.payType || [],\n      nextBtn: true\n    };\n  }\n\n\n  choosePay(index){\n    const payType = Object.assign([], this.state.payType);\n    if(payType[index].status === 0) return;\n    payType && payType.map((item, i) => {\n      if(item.status !== 0)\n        item.status = index == i ? 1 : 2;\n    });\n    this.setState({\n      payType,\n    })\n  }\n\n  toPay(){\n    const payType = Object.assign([], this.state.payType);\n    this.setState({\n      nextBtn: false\n    });\n    console.log(this.state.payType)\n    payType && payType.map((item, i) => {\n      if(item.status == 1){\n        this.props.choosePay(item.type);\n      }\n    })\n  }\n\n\n  render() {\n\n    const { money } = this.props;\n    const { payType } = this.state;\n\n    return (\n      <div data-flex=\"dir:top box:last\" className=\"container\">\n        <div>\n          <script src=\"http://res.wx.qq.com/open/js/jweixin-1.0.0.js\"></script>\n          <p className=\"fc-grey plr-md ptb-sm fs-xs\">请选择支付方式</p>\n"
  },
  {
    "name": "ProductList",
    "label": "列表页",
    "dir": "app/components/ProductList",
    "file": "app/components/ProductList/index.js",
    "lang": "js",
    "lines": 274,
    "code": "/**\n*\n* ProductList\n*\n*/\n\nimport React from 'react';\nimport ImageContentDiv from '../Menu/MenuUI';\nimport './productlist.scss';\nimport Images from '../../config/images/images';\nimport {oss_img_zip_middle,Toast_duration} from \"../../config/CONSTANT\"\nimport {getRequest,postRequest} from '../../config/service'\nimport EmptyPage from '../../components/EmptyPage'\nimport {pushProListAction} from '../../containers/ProductLists/actions'\nimport { push } from 'react-router-redux';\nimport { connect } from 'react-redux';\nimport {SortAction} from '../../containers/ProductLists/actions'\nimport MyScroll from '../../components/MyScroll';\nimport {checkIsPropertyExistInResData} from '../../config/Utility';\nconst constrant = require('../../config/CONSTANT');\n// import Images from '../../config/images/images'\nconst homePath=constrant.base_image_url;\nimport messages from './messages';\nimport {Intl}  from '../../config/Utility';\nimport ssr from 'config/ssr';\nimport {Toast} from 'antd-mobile';\nconst localStorage = ssr.localStorage;\nconst sessionStorage = ssr.sessionStorage;\nconst location=ssr.location;\nclass ProductList extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) { // eslint-disable-line\n    super(props);\n    const path = location.pathname.split(\"/\")\n    const productlistName = path[path.length-2]\n    const pid = path[path.length-1];\n    const pageSize = 20;\n    // sessionStorage.listTrue =true\n    this.state = {\n      sort:true,\n      priceSort:true,\n      newproduct:[],\n      product:[],\n      sorts:{msg:'',proId:pid, name: productlistName,curPageNO: 1, pageSize: pageSize},\n      proName:productlistName,\n      clickName:'one',\n      pageSize: pageSize, // 分页数量\n      list:sessionStorage.listTrue,\n    }\n    this.langdata = {}\n  }\n  componentWillMount(){\n    const type = localStorage.getItem('lang') || \"zh\";\n    for (let key in messages) {\n      this.langdata[key] = Intl(type, messages[key])\n    }\n    if(sessionStorage.listTrue == undefined){\n      this.state.list = false\n      sessionStorage.listTrue =false\n    }\n    // else if(sessionStorage.listTrue=='true'){"
  },
  {
    "name": "ProductListSearch",
    "label": "列表页",
    "dir": "app/components/ProductListSearch",
    "file": "app/components/ProductListSearch/index.js",
    "lang": "js",
    "lines": 198,
    "code": "/**\n *\n * ProductList\n *\n */\n\nimport React from 'react';\nimport ImageContentDiv from '../Menu/MenuUI'\nimport './product.scss'\nimport Images from '../../config/images/images'\nimport {push} from 'react-router-redux';\nimport {connect} from 'react-redux';\nimport {upProListAction} from '../../containers/ProductLists/actions';\nimport MyScroll from '../MyScroll';\nimport {checkIsPropertyExistInResData} from \"../../config/Utility\";\nimport messages from './messages';\nimport {Intl}  from '../../config/Utility';\nimport ssr from 'config/ssr'\n\nconst localStorage = ssr.localStorage;\nconst constrant = require('../../config/CONSTANT');\nimport images from 'config/images/images';\n\nclass ProductListSearch extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) { // eslint-disable-line\n    super(props);\n    this.state = {\n      priceSort: true,\n      newproduct: [],\n      product: [],\n      buys:true,\n      comments:true,\n      cash:true,\n      clickName:'one',\n    }\n    this.langdata = {}\n  }\n  //国际化\n  componentWillMount() {\n    const type = localStorage.getItem('lang') || \"zh\";\n    for (let key in messages) {\n      this.langdata[key] = Intl(type, messages[key])\n    }\n  }\n  componentDidMount() {\n    this.refs.ipt.value = sessionStorage.getItem('keyWord') || '';\n  }\n\n  tap = function (item) {\n    if (item.isVirtualProd == 0) {\n      this.changeRouterFuc('/item/' + item.prodId+'?td_channelid=web-productDetail');\n    } else {\n      this.changeRouterFuc('/item/' + item.prodId+'?td_channelid=web-productDetail');\n    }\n  }\n\n\n  pageChange() {\n    console.log(this.props);\n    const {list} = this.props;"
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
    "name": "ShopItem",
    "label": "ShopItem",
    "dir": "app/components/ShopItem",
    "file": "app/components/ShopItem/index.js",
    "lang": "js",
    "lines": 58,
    "code": "/**\n*\n* ShopItem\n*\n*/\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nconst Constant = require('../../config/CONSTANT');\n// import styled from 'styled-components';\n\n\nclass ShopItem extends React.Component { // eslint-disable-line react/prefer-stateless-function\n\n  getAttribute = (attribute) => {\n    if (attribute) {\n      if (attribute.indexOf(';') !== -1) {\n        let attributeArr = attribute.split(';');\n        let attributeStr = '';\n        for (let i = 0; i < attributeArr.length; i++) {\n          attributeStr = attributeStr + attributeArr[i].split(':')[1] + ' ';\n        }\n        return attributeStr;\n      }else {\n        let attributeStr =attribute.split(':')[1];\n        return attributeStr;\n      }\n    }else {\n      return '';\n    }\n  }\n\n  render() {\n    const shop = this.props.item;\n    return (\n      <div data-flex=\"box:first\" className=\"bg-white plr-md ptb-sm bd-b\">\n        <div><img className=\"img img-md\" src={ Constant.base_image_url + shop.pic } alt=\"\" /></div>\n        <div data-flex=\"dir:top box:last\" className=\"pl-md\">\n          <div data-flex=\"dir:top box:first\">\n            <p>{shop.prodName}</p>\n            <p data-flex=\"cross:center\" className=\"fc-grey\">{this.getAttribute(shop.cnProperties)}</p>\n          </div>\n          <div data-flex=\"main:justify\" className=\"\">\n            <span className=\"fc-blue\">￥{shop.price}</span>\n            <span>X{shop.basketCount}</span>\n          </div>\n        </div>\n      </div>\n    );\n  }\n}\n\nShopItem.propTypes = {\n  item: PropTypes.object,\n};\n\nexport default ShopItem;\n"
  },
  {
    "name": "ShopList",
    "label": "列表页",
    "dir": "app/components/ShopList",
    "file": "app/components/ShopList/index.js",
    "lang": "js",
    "lines": 32,
    "code": "/**\n*\n* ShopList\n*\n*/\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport ShopItem from './../ShopItem';\n// import styled from 'styled-components';\n\n\nclass ShopList extends React.Component { // eslint-disable-line react/prefer-stateless-function\n  render() {\n    return (\n      <div className=\"mt-sm\">\n        {this.props.list.map((shop, index) => {\n          return (\n            <ShopItem item={shop} key={index}/>\n          )\n        })}\n      </div>\n    )\n  }\n}\n\nShopList.propTypes = {\n  list: PropTypes.array,\n};\n\nexport default ShopList;\n"
  },
  {
    "name": "SubHeader",
    "label": "SubHeader",
    "dir": "app/components/SubHeader",
    "file": "app/components/SubHeader/index.js",
    "lang": "js",
    "lines": 57,
    "code": "/**\n*\n* SubHeader\n*\n*/\n\nimport React from \"react\";\nimport PropTypes from 'prop-types'\nimport {connect} from \"react-redux\";\nimport {push} from \"react-router-redux\";\nimport ssr from 'config/ssr';\nimport {changeUrl} from '../../config/Utility';\nconst window=ssr.window;\nclass SubHeader extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {  // eslint-disable-line\n    super(props);\n  }\n  pushUrlAction = function (url) {\n    console.log(url);\n    changeUrl(url);\n  };\n\n  back = () => {\n    if(this.props.callback) this.props.callback();\n    if(this.props.backUrl === 'xe'){\n      window.history.go(-2)\n    }else{\n      this.props.backUrl ? this.pushUrlAction(`${this.props.backUrl}`) :  window.history.go(-1)\n    }\n\n  };\n  render() {\n    return (\n      <div className=\"sub-header fc-input bd-b\" data-flex=\"box:justify\">\n        <div className=\"back\" onClick={this.back.bind(this)}></div>\n        <div className=\"common-text-overflow common-text-center title\">{this.props.title}</div>\n        <div className=\"other\"></div>\n      </div>\n    );\n  }\n}\n\nSubHeader.propTypes = {\n  title: PropTypes.string,\n  backUrl: PropTypes.string,\n  pushUrlAction: PropTypes.func,\n};\n\nfunction mapDispatchToProps(dispatch) {\n  return {\n    pushUrlAction: (url) => dispatch(push(url)),\n    dispatch,\n  };\n}\n\nexport default connect(null, mapDispatchToProps)(SubHeader);\n"
  },
  {
    "name": "Tab",
    "label": "Tab",
    "dir": "app/components/Tab",
    "file": "app/components/Tab/index.js",
    "lang": "js",
    "lines": 76,
    "code": "/**\n*\n* Tab\n*\n*/\n\nimport React from 'react';\nimport PropTypes from 'prop-types';\nimport './tab.scss';\n\nclass Tab extends React.Component { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props)\n    this.state = {\n      index: this.props.index || 0,\n    }\n  }\n\n  handleTab(i){\n    this.setState({\n      index: i\n    });\n    this.props.tabIndex(i);\n  }\n  render() {\n\n    const {tabList, type, height, bgColor} = this.props;\n\n\n    return (\n      <ul data-flex=\"box:mean\" id=\"tab-menu\" className={`${(() => {\n        // (bgColor && bgColor == 'bg-white') ? 'bg-white bd-b' : 'bg-main'\n        switch (bgColor){\n          case 'bg-white':\n            return 'bg-white bd-b';\n          case '':\n            return 'bg-main';\n          default:\n            return bgColor;\n        }\n      })()}`}>\n        {\n          tabList && tabList.map((item, itemIndex) => {\n            return (\n              <li data-flex=\"main:center cross:center\" key={itemIndex} style={{height: `${(height ? height + 'px' : '2rem')}`}}\n                  className={itemIndex == this.state.index ? 'active' : ''}\n                  onClick={this.handleTab.bind(this, itemIndex)}>\n                <div data-flex=\"main:center cross:center\" style={{borderBottom: `2px solid ${(()=>{\n                  switch (bgColor){\n                    case 'bg-white':\n                      return '#fff';\n                    case 'bg-lightGrey':\n                      return '#F6F6F9';\n                    default:\n                      return '#ECECF0';\n                  }\n                })()}`}}\n                     className={type && type == '1' ? 'tab-full' : ''}>{item}</div>\n              </li>\n            )"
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
    "name": "citylist",
    "label": "列表页",
    "dir": "app/components/citylist",
    "file": "app/components/citylist/index.js",
    "lang": "js",
    "lines": 75,
    "code": "/**\n * Created by sunwenzhen on 2017/8/21.\n */\n/*\n *\n * ChangeCity\n *\n */\n\nimport React, { PropTypes } from 'react';\nimport ReactDOM from 'react-dom'\nimport { connect } from 'react-redux';\nimport Helmet from 'react-helmet';\nimport { createStructuredSelector } from 'reselect';\nimport './chengshi.css'\n// import { makeSelectChangeCity } from './selectors';\n// import { cityAction } from './actions';\n\nexport class CityLists  extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n  constructor(props) {\n    super(props);\n    this.state = {\n      display:'none',num:-1\n\n    };\n  }\n  changePath(item) {\n      window.location.href = `#${item.letter}`\n  }\n  renderCity = function () {\n    console.log('console.log(this.props.citys)')\n    console.log(this.props.citys)\n    if (this.props.citys){\n      return(\n        this.props.citys.map((item, index)=>{\n          return(\n            <li key={index}><a onClick={() => {this.changePath.call(this, item)\n            }}>{item.letter}</a></li>\n          )\n        })\n      )\n    }else{\n      return(\n        <div></div>\n      )\n    }\n  }\n  render() {\n    return(\n      <div>\n\n      <ul className=\"city-ul4\" ref=\"citylist\" style={{display:this.state.display}}>\n        {this.renderCity()}\n      </ul>\n      </div>\n    )\n  }\n}\n\n"
  },
  {
    "name": "app",
    "label": "app",
    "dir": "app/app",
    "file": "app/app.js",
    "lang": "js",
    "lines": 113,
    "code": "/**\n * app.js\n *\n * This is the entry file for the application, only setup and boilerplate\n * code.\n */\n\n// Needed for redux-saga es6 generator support\nimport 'babel-polyfill';\nimport browserHistory from 'react-router/lib/browserHistory';\n\n// Load the favicon, the manifest.json file and the .htaccess file\n/* eslint-disable import/no-webpack-loader-syntax */\nimport '!file-loader?name=[name].[ext]!./images/favicon.ico';\n// import '!file-loader?name=[name].[ext]!./images/icon-72x72.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-96x96.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-120x120.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-128x128.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-144x144.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-152x152.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-167x167.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-180x180.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-192x192.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-384x384.png';\n// import '!file-loader?name=[name].[ext]!./images/icon-512x512.png';\n// import '!file-loader?name=[name].[ext]!./manifest.json';\n// import 'file-loader?name=[name].[ext]!./.htaccess'; // eslint-disable-line import/extensions\n/* eslint-enable import/no-webpack-loader-syntax */\n\n// Import CSS reset\nimport 'sanitize.css/sanitize.css';\n\n// Global styles should be injected before any other scoped style, so make sure\n// this file is imported before any styled component.\n\nimport 'antd/dist/antd.css';\nimport \"flex.css/dist/data-flex.css\";\nimport \"./config/css/global.css\";\nimport 'config/css/global-styles';\n// import \"config/css/global-antd.scss\";\n// Import all the third party stuff\nimport './setup/openSansObserver';\nimport syncHistoryWithStore from './setup/syncHistoryWithStore';\nimport ensureIntlSupport from './setup/ensureIntlSupport';\nimport configureStore from './store';\nimport renderInBrowser from './renderInBrowser';\nimport createRoutes from './routes';\n// Import i18n messages\nimport { translationMessages as messages } from './i18n';\n// import global CSS\n// import './config/global-css.scss';\n// import flex.css\nimport {checkLoginOrNot} from './config/Utility';\nimport ssr from 'config/ssr'\nconst sessionStorage = ssr.sessionStorage;\n// The initial state of the app can be set on the server\nconst initialState = window.APP_STATE || {};\nconst blackList = ['/my'];\nbrowserHistory.listen(function (ev) {\n  let login = checkLoginOrNot();"
  },
  {
    "name": "containers",
    "label": "containers",
    "dir": "app/containers",
    "file": "app/containers/Order/index.js",
    "lang": "js",
    "lines": 614,
    "code": "/*\n *\n * Order\n *\n */\n\nimport React, {PropTypes} from \"react\";\nimport {push} from \"react-router-redux\";\nimport {connect} from \"react-redux\";\nimport {createStructuredSelector} from \"reselect\";\nimport SubHeader from \"../../components/SubHeader\";\nimport EmptyPage from \"../../components/EmptyPage\";\nimport OrderAddress from \"../../components/OrderAddress\";\nimport OrderCoupon from \"../../components/OrderCoupon\";\nimport LoadingIndicator from '../../components/LoadingIndicator';\nimport {loadApiOrderAction, loadApiOrderSubmitAction, clearData} from \"./actions\";\nimport {makeSelectOrderResult, makeSelectOrderSubmitResult} from \"./selectors\";\nimport ShopList from \"../../components/ShopList\";\nimport OrderMessage from \"../../components/OrderMessage\";\nimport OrderSubtotal from \"../../components/OrderSubtotal\";\nimport OrderVirtualSendType from \"../../components/OrderVirtualSendType\";\nimport \"./order.scss\";\nimport PageTitle from '../../components/PageTitle';\nimport {Intl,changeUrl} from '../../config/Utility';\nimport {SVW_TITLE,Toast_duration} from '../../config/CONSTANT';\nimport {Toast,Modal} from 'antd-mobile';\nimport { postRequest, getRequest ,getHeaders, getparams,deleteRequest,BaseURL} from '../../config/service';\nimport img from 'config/images/images';\nimport DiscountCode from './DiscountCode';\nimport messages from './messages';\nimport ssr from 'config/ssr'\n\nconst alert = Modal.alert;\nconst localStorage = ssr.localStorage;\nconst sessionStorage = ssr.sessionStorage;\nexport class Order extends React.PureComponent { // eslint-disable-line react/prefer-stateless-function\n\n  constructor(props){\n    super(props);\n    this.state = {\n      remarkText: '', // 商品留言\n      addressList:[],\n      edit:'',\n      onOff:true\n    }\n    this.data = {\n      DiscountCode : ''\n    }\n    this.langdata={}\n  }\n\n  componentDidMount() {\n    const type = localStorage.getItem('lang') || \"zh\";\n    for(let key in messages){\n      this.langdata[key]=Intl(type, messages[key])\n    }\n    this.state.edit=this.langdata.editMessage\n    sessionStorage.removeItem(\"editAddress\");\n    if(!sessionStorage.orderParams || !sessionStorage.token){\n      this.props.changeRoute('/errpage');"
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
    "lines": 435,
    "code": "// These are the pages you can go to.\n// They are all wrapped in the App component, which should contain the navbar etc\n// See http://blog.mxstbr.com/2016/01/react-apps-with-pages for more information\n// about the code splitting business\nimport {getAsyncInjectors} from 'utils/asyncInjectors';\nimport App from 'containers/App';\n\nconst errorLoading = (err) => {\n  console.error('Dynamic page loading failed', err); // eslint-disable-line no-console\n};\n\nconst loadModule = (cb) => (componentModule) => {\n  cb(null, componentModule.default);\n};\n\nfunction createChildRoutes(store) {\n  // create reusable async injectors using getAsyncInjectors factory\n  const {injectReducer, injectSagas} = getAsyncInjectors(store);\n\n  return [\n    {\n      path: '/',\n      name: 'home',\n      getComponent(nextState, cb) {\n        const importModules = Promise.all([\n          import('containers/HomePage/reducer'),\n          import('containers/HomePage/sagas'),\n          import('containers/HomePage'),\n        ]);\n        const renderRoute = loadModule(cb);\n        importModules.then(([reducer, sagas, component]) => {\n          injectReducer('homePage', reducer.default);\n          injectSagas(sagas.default);\n          renderRoute(component);\n        });\n        importModules.catch(errorLoading);\n      },\n    },\n    // {\n    //   path: 'cart',\n    //   getComponent(nextState, cb) {\n    //     import('containers/ShoppingCard')\n    //       .then(loadModule(cb))\n    //       .catch(errorLoading);\n    //   },\n    // },\n    // {\n    //   path: 'test',\n    //   name: 'test',\n    //   getComponent(nextState, cb) {\n    //     const importModules = Promise.all([\n    //       import('containers/Test/reducer'),\n    //       import('containers/Test/sagas'),\n    //       import('containers/Test'),\n    //     ]);\n    //     const renderRoute = loadModule(cb);\n    //     importModules.then(([reducer, sagas, component]) => {\n    //       injectReducer('test', reducer.default);\n    //       injectSagas(sagas.default);\n    //       renderRoute(component);"
  },
  {
    "name": "serverEntry",
    "label": "serverEntry",
    "dir": "app/serverEntry",
    "file": "app/serverEntry.js",
    "lang": "js",
    "lines": 146,
    "code": "/**\n * Server side rendering application entry module.\n *\n * This module is being transpiled by webpack and placed under\n * server/middlewares/ as `generated.serverEntry.js`.\n *\n * The server uses it to render the app at given location.\n */\nimport React from 'react';\nimport { renderToString, renderToStaticMarkup } from 'react-dom/server';\nimport { createMemoryHistory, match, RouterContext } from 'react-router';\nimport { END } from 'redux-saga';\nimport Helmet from 'react-helmet';\nimport { ServerStyleSheet } from 'styled-components';\n\n// Global styles should be injected before any other scoped style, so make sure\n// this file is imported before any styled component.\nimport 'config/css/global-styles';\n\nimport createStore from 'store';\nimport createRoutes from 'routes';\n\nimport HtmlDocument from 'components/HtmlDocument';\nimport AppRoot from 'containers/AppRoot';\nimport { changeLocale } from 'containers/LanguageProvider/actions';\n\nimport syncHistoryWithStore from 'setup/syncHistoryWithStore';\nimport monitorSagas from 'utils/monitorSagas';\n\nimport { appLocales, translationMessages } from './i18n';\n\nfunction renderAppToString(store, renderProps, styleSheet) {\n  const app = (\n    <AppRoot store={store} messages={translationMessages}>\n      <RouterContext {...renderProps} />\n    </AppRoot>\n  );\n\n  return renderToString(\n    styleSheet ? styleSheet.collectStyles(app) : app\n  );\n}\n\nfunction processUrl(url) {\n  let reqUrl = url;\n  if (reqUrl === '/'){\n    reqUrl = 'home';\n  }else {\n    let queryIndex = reqUrl.indexOf('?');\n    if (queryIndex != -1){\n      reqUrl = reqUrl.slice(0,queryIndex);\n    }\n    if (reqUrl.charAt(0) === '/'){\n      reqUrl = reqUrl.substr(1,reqUrl.length);\n    }\n  }\n  return reqUrl;\n}\nasync function renderHtmlDocument({ store,url, renderProps, sagasDone, assets, webpackDllNames }) {\n  // 1st render phase - triggers the sagas"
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
    "name": "translations",
    "label": "translations",
    "dir": "app/translations",
    "file": "app/translations/zh.js",
    "lang": "js",
    "lines": 925,
    "code": "export default({\n  //登录\n  \"ecw.components.SignIn.title.message\": \"账号密码登录\",\n  \"ecw.components.SignIn.hint.message\": \"登录即表示为同意\",\n  \"ecw.components.SignIn.cellphone.message\": \"手机号快捷登录\",\n  \"ecw.components.SignIn.password.message\": \"请输入密码\",\n  \"ecw.components.SignIn.theverification.message\":\"请输入验证码\",\n  \"ecw.components.SignIn.rememberme.message\": \"还不是会员？\",\n  \"ecw.components.SignIn.forgetpassword.message\": \"忘记密码？\",\n  \"ecw.components.SignIn.loginbutton.message\": \"登录\",\n  \"ecw.components.SignIn.register.message\": \"立即注册\",\n  \"ecw.components.SignIn.user.message\": \"《上汽大众用户协议》\",\n  \"ecw.components.SignIn.quicklogin.message\": \"短信快捷登录\",\n  \"ecw.components.SignIn.thirdpartylogin.message\": \"- 其他方式登录 -\",\n  \"ecw.components.SignIn.getcode.message\": \"获取验证码\",\n  \"ecw.components.SignIn.phone.message\":\"手机号\",\n  \"ecw.components.SignIn.cell.message\":\"请输入手机号\",\n  \"ecw.components.SignIn.code.message\":\"验证码\",\n  \"ecw.components.SignIn.countdown.message\":\"倒计时：\",\n  \"ecw.components.SignIn.number.message\":\"账号\",\n  \"ecw.components.SignIn.pass.message\":\"密码\",\n  'ecw.components.SignIn.enteraccount.message':\"请输入账号\",\n  'ecw.components.SignIn.accountcannnot.message':\"账号不能为空\",\n  \"ecw.components.SignIn.entercorrect.message\":\"请输入正确的账号\",\n  'ecw.components.SignIn.volkswagenlogin.message':'大众一家账号登录',\n  \"ecw.components.SignIn.entercode.message\":\"请输入图片中的验证码\",\n  \"ecw.components.SignIn.second.message\":\"秒\",\n  \"ecw.components.SignIn.isincorrect.message\":\"验证码不正确\",\n  \"ecw.components.SignIn.canempty.message\":\"手机号不能为空\",\n  \"ecw.components.SignIn.passwordcan.message\":\"密码不能为空\",\n  \"ecw.components.SignIn.verificationcannot.message\":\"验证码不能为空\",\n  \"ecw.components.SignIn.letterplus.message\":\"密码必须为字母加数字\",\n  \"ecw.components.SignIn.verifythrough.message\":\"验证通过\",\n  \"ecw.components.Password.mobile.message\":\"请输入您的手机号码\",\n  \"ecw.components.Password.twopassword.message\":\"两次密码不能为空\",\n  \"ecw.components.Password.inconsistent.message\":\"两次密码不一致，请重新输入\",\n  \"ecw.components.Password.addednglish.message\":\"密码须大于等于六位，必须数字加上英文\",\n  \"ecw.components.Password.puredigits.message\":\"验证码必须六位纯数字\",\n  \"ecw.components.Password.numeric.message\":\"密码为数字加英文，长度不超过20位\",\n  \"ecw.components.Password.sixbit.message\":\"验证码为六位纯数字\",\n  \"ecw.components.Password.modification.message\":\"修改成功\",\n  \"ecw.components.SignIn.correctcell.message\":\"请输入正确的手机号码\",\n  \"ecw.components.SignIn.correctpicture.message\":\"请输入正确的图片验证码\",\n  \"ecw.components.SignIn.contents.message\":\"请输入图片中的内容\",\n\n  //注册\n  \"ecw.components.Register.enter.message\":\"输入手机号\",\n  \"ecw.components.Register.code.message\":\"输入验证码\",\n  \"ecw.components.Register.password.message\":\"设置密码\",\n  \"ecw.components.Register.user.message\":\"用户注册\",\n  \"ecw.components.Register.get.message\":\"获取验证码\",\n  \"ecw.components.Register.submit.message\":\"提交验证码\",\n  \"ecw.components.Register.success.message\":\"完成\",\n  \"ecw.components.Register.inputthe.message\":\"请输入短信中的验证码\",\n  \"ecw.components.Register.incorrect.message\":\"图片验证码输入不正确\",\n  \"ecw.components.Register.registration.message\":\"注册成功,请登录\",\n  \"ecw.components.Password.password.message\":\"修改密码\",\n  \"ecw.components.Password.codeauthentication.message\":\"验证码已发送至\",\n  \"ecw.components.Password.willbe.message\":\"验证码将发送至\",\n  \"ecw.components.Password.enterpasswordMessage.message\":\"请输入密码\","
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
    "code": "import React from 'react';\nimport PropTypes from 'prop-types';\nimport styled, { keyframes } from 'styled-components';\n\nconst circleFadeDelay = keyframes`\n  0%,\n  39%,\n  100% {\n    opacity: 0;\n  }\n\n  40% {\n    opacity: 1;\n  }\n`;\n\nconst Circle = (props) => {\n  const CirclePrimitive = styled.div`\n    width: 100%;\n    height: 100%;\n    position: absolute;\n    left: 0;\n    top: 0;\n    ${props.rotate && `\n      -webkit-transform: rotate(${props.rotate}deg);\n      -ms-transform: rotate(${props.rotate}deg);\n      transform: rotate(${props.rotate}deg);\n    `}\n\n    &:before {\n      content: '';\n      display: block;\n      margin: 0 auto;\n      width: 15%;\n      height: 15%;\n      background-color: #999;\n      border-radius: 100%;\n      animation: ${circleFadeDelay} 1.2s infinite ease-in-out both;\n      ${props.delay && `\n        -webkit-animation-delay: ${props.delay}s;\n        animation-delay: ${props.delay}s;\n      `}\n    }\n  `;\n  return <CirclePrimitive />;\n};\n\nCircle.propTypes = {\n  delay: PropTypes.number,\n  rotate: PropTypes.number,\n};\n\nexport default Circle;\n"
  },
  {
    "name": "MenuUI",
    "label": "菜单导航",
    "dir": "app/components/Menu/MenuUI.js",
    "file": "app/components/Menu/MenuUI.js",
    "lang": "js",
    "lines": 11,
    "code": "import styled from 'styled-components';\n\n\nconst ImageContentDiv = styled.div`\n  display: flex;\n  flex-flow: row inwrap;\n  justify-content: space-around;\n  background-color: #fff;\n`;\n\nexport default ImageContentDiv;"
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
    "lines": 62,
    "code": "/* eslint consistent-return:0 */\n\nconst express = require('express');\nconst logger = require('./logger');\nconst fs =require('fs')\nconst argv = require('./argv');\nconst setup = require('./middlewares/frontendMiddleware');\nconst port = require('./port');\n\n/* 静态资源目录 开始 */\n// const CONSTANTS = require('../app/config/CONSTANT'); // 静态资源CDN\nconst getRemoteSEO_KTD = require('./common').getRemoteSEO_KTD;\n// const publicPath = CONSTANTS.publicPath;\n// const assetPath = CONSTANTS.assetPath;\n/* 静态资源目录 结束 */\n\n// const isDev = process.env.NODE_ENV !== 'production'; // comment out for multi-environment\nconst isDev = process.env.NODE_ENV === 'development';\nconst ngrok = (isDev && process.env.ENABLE_TUNNEL) || argv.tunnel ? require('ngrok') : false;\nconst resolve = require('path').resolve;\nconst app = express();\nconst http = require('http');\n\n// delete X-PoweredBy header\napp.disable('x-powered-by')\n// If you need a backend, e.g. an API, add your custom backend-specific middleware here\n// app.use('/api', myApi);\n\n// In production we need to pass these values in instead of relying on webpack\nsetup(app, {\n  outputPath: resolve(process.cwd(), 'build-' + process.env.NODE_ENV),\n  publicPath: '/',\n});\n\n// get the intended host and port number, use localhost and port 3000 if not provided\nconst customHost = argv.host || process.env.HOST;\nconst host = customHost || null; // Let http.Server use its default IPv6/4 host\nconst prettyHost = customHost || 'localhost';\n\n// get TKD informations including 21 cars\ngetRemoteSEO_KTD('server');\n\n// Start your app.\napp.listen(port, host, (err) => {\n  if (err) {\n    return logger.error(err.message);\n  }\n\n  // Connect to ngrok in dev mode\n  if (ngrok) {\n    ngrok.connect(port, (innerErr, url) => {\n      if (innerErr) {\n        return logger.error(innerErr);\n      }\n\n      logger.appStarted(port, prettyHost, url);\n    });\n  } else {\n    logger.appStarted(port, prettyHost);\n  }"
  }
]

export default PROJECT_SOURCES

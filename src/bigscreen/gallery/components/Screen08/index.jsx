/**
 * Screen08 · 图书销售数据大屏（第一屏）
 * ===================================================================
 * 来源：30个数据可视化大屏资料/可视化大屏/08/index.html（jQuery + ECharts）
 * 改写：React 组件 + scoped SCSS；图书列表数据数组渲染，ECharts 用全量入口，
 * 原 china.js 地图 geoJSON 复用 Screen04 的 chinaMap。
 */
import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'
import { chinaMap } from '../Screen04/mapData.js'
import './index.scss'

const IMG = '/data-viz-gallery/08/img'

/* 畅销书排行数据（原页两组各 5 条，合并为一组滚动展示） */
const BOOKS = [
  { name: '党的十九19大报告辅导读本+中国共产党章程 全2册', company: '人民出版社', hot: '9.85', author: '中共中央宣传部', isbn: '9787010184272', date: '2017年10月', price: '￥37.00' },
  { name: '中国党第十九次全国代表大会文件汇编', company: '人民出版社', hot: '9.83', author: '中共中央宣传部', isbn: '9787010184326', date: '2017年10月', price: '￥12.00' },
  { name: '全面从严治党面对面', company: '学习出版社', hot: '9.68', author: '中共中央宣传部理论局', isbn: '9787514707663', date: '2017年03月', price: '￥19.80' },
  { name: '现代汉语词典(第7版)', company: '商务印书馆有限公司', hot: '9.66', author: '中国社会科学院语言研究所词典编辑室', isbn: '9787100124508', date: '2016年09月', price: '￥109.00' },
  { name: '解忧杂货店', company: '南海出版公司', hot: '9.65', author: '(日)东野圭吾', isbn: '9787544270878', date: '2014年05月', price: '￥39.50' },
  { name: '追风筝的人', company: '上海人民出版社', hot: '9.62', author: '[美]卡勒德·胡赛尼', isbn: '9787208061644', date: '2006年05月', price: '￥29.00' },
  { name: '天才在左疯子在右（完整版）', company: '北京联合出版公司', hot: '9.59', author: '高铭', isbn: '9787550263932', date: '2016年01月', price: '￥39.80' },
  { name: '新华字典（第11版）（双色本）', company: '商务印书馆有限公司', hot: '9.58', author: '中国社会科学院语言研究所', isbn: '9787100077040', date: '2011年06月', price: '￥24.90' },
  { name: '神奇校车·图画书版（全11册）', company: '贵州人民出版社', hot: '9.56', author: '(美)乔安娜柯尔', isbn: '21005473', date: '2011年01月', price: '￥132.00' },
  { name: '这就是二十四节气', company: '贵州人民出版社', hot: '9.53', author: '高春香 邵敏', isbn: '9787513038260', date: '2016年01月', price: '￥96.00' },
]

/* 出版社排行 */
const PUBLISHERS = [
  { rank: 1, name: '人民出版社', hot: '9.85' },
  { rank: 2, name: '商务印书馆', hot: '9.66' },
  { rank: 3, name: '学习出版社', hot: '9.68' },
  { rank: 4, name: '南海出版公司', hot: '9.65' },
  { rank: 5, name: '上海人民出版社', hot: '9.62' },
  { rank: 6, name: '贵州人民出版社', hot: '9.56' },
  { rank: 7, name: '北京联合出版公司', hot: '9.59' },
  { rank: 8, name: '中信出版社', hot: '9.51' },
]

/* 地区销售码洋排行 */
const AREAS = [
  ['湖南', 1875], ['上海', 1649], ['云南', 1396], ['湖北', 1225], ['江苏', 1203],
  ['江西', 1108], ['内蒙古', 740], ['四川', 695], ['浙江', 667],
]

const MAP_DATA = [
  { name: '湖南', value: 1875 }, { name: '上海', value: 1649 }, { name: '云南', value: 1396 },
  { name: '湖北', value: 1225 }, { name: '江苏', value: 1203 }, { name: '江西', value: 1108 },
  { name: '内蒙古', value: 740 }, { name: '四川', value: 695 }, { name: '浙江', value: 667 },
  { name: '北京', value: 1560 }, { name: '广东', value: 1320 }, { name: '山东', value: 980 },
]

const pieOption = (title, data) => ({
  tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
  series: [{
    type: 'pie', radius: ['35%', '65%'], center: ['50%', '55%'],
    label: { color: '#fff', fontSize: 10 },
    data,
  }],
})

const trendOption = {
  tooltip: { trigger: 'axis' },
  grid: { left: '8%', right: '4%', top: '12%', bottom: '18%' },
  xAxis: {
    type: 'category', data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    axisLabel: { color: '#7ec8ff', fontSize: 9 }, axisLine: { lineStyle: { color: '#1397ff' } },
  },
  yAxis: {
    type: 'value', axisLabel: { color: '#7ec8ff', fontSize: 9 },
    splitLine: { lineStyle: { color: 'rgba(19,151,255,0.15)' } },
  },
  series: [{
    type: 'bar', data: [1820, 2130, 1950, 2280, 2460, 2190, 2540, 2380, 2710, 2620, 2890, 3034],
    itemStyle: { color: '#1397ff' }, barWidth: '50%',
  }],
}

function BookRow({ book, rank, active }) {
  return (
    <li className={active ? 'active' : ''}>
      <div className="book-rank clearfix">
        <span className="ranking fl">{rank}</span>
        <span className="name fl">{book.name}</span>
        <span className="company fl">{book.company}</span>
        <span className="hot fl">{book.hot}</span>
      </div>
      <div className="book-show clearfix">
        <div className="img-box fl" />
        <div className="content fl">
          <p><span>作者：</span><span>{book.author}</span></p>
          <p><span>ISBN：</span><span>{book.isbn}</span></p>
          <p><span>出版日期：</span><span>{book.date}</span></p>
          <p><span>定价：</span><span>{book.price}</span></p>
        </div>
      </div>
    </li>
  )
}

export default function Screen08() {
  const mapRef = useRef(null)
  const pie1Ref = useRef(null)
  const pie2Ref = useRef(null)
  const trendRef = useRef(null)

  useEffect(() => {
    // 本页 rem 基准：原始 CSS @media(max-width:1930px) 下 html/body font-size:32px
    echarts.registerMap('china', chinaMap)
    const charts = []
    const mk = (ref, option) => {
      if (!ref.current) return
      const c = echarts.init(ref.current)
      c.setOption(option)
      charts.push(c)
    }
    mk(mapRef, {
      tooltip: { trigger: 'item' },
      visualMap: { min: 0, max: 2000, show: false, inRange: { color: ['#0a2a6b', '#00bbec'] } },
      series: [{ type: 'map', map: 'china', roam: false, data: MAP_DATA, label: { show: false } }],
    })
    mk(pie1Ref, pieOption('销售占比', [
      { value: 335, name: '文学' }, { value: 310, name: '社科' }, { value: 234, name: '教辅' }, { value: 154, name: '科技' }, { value: 120, name: '其他' },
    ]))
    mk(pie2Ref, pieOption('库存占比', [
      { value: 280, name: '文学' }, { value: 260, name: '社科' }, { value: 300, name: '教辅' }, { value: 180, name: '科技' }, { value: 100, name: '其他' },
    ]))
    mk(trendRef, trendOption)
    const onResize = () => charts.forEach((c) => c.resize())
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      charts.forEach((c) => c.dispose())
    }
  }, [])

  return (
    <div className="screen-08 root-wrap" style={{ fontSize: '32px' }}>
      <header>
        <img src={`${IMG}/title1.png`} alt="" />
        <div className="gifImg"><span className="month-tip">2017年1月</span></div>
        <div className="title_img"><img src={`${IMG}/title_left_img.png`} alt="" /></div>
      </header>
      <div className="main clearfix">
        <div className="aside-left fl">
          <div className="top left-top">
            <h3>畅销书排行</h3>
            <div className="tit clearfix">
              <span className="ranking fl" /><span className="name fl">书名</span>
              <span className="company fl">出版公司</span><span className="hot fl">热销指数</span>
            </div>
            <div className="con-wrap">
              <div className="over-wrap">
                <ul className="con">
                  {BOOKS.map((b, i) => <BookRow key={i} book={b} rank={i + 1} active={i === 0} />)}
                </ul>
              </div>
            </div>
          </div>
          <div className="bottom">
            <div className="bottom-in">
              <h3>出版社排行</h3>
              <div className="tit clearfix">
                <span className="ranking fl" /><span className="short fl">出版社</span><span className="hot fl">热销指数</span>
              </div>
              <div className="con">
                <ul>
                  {PUBLISHERS.map((p) => (
                    <li key={p.rank}>
                      <div className="book-rank clearfix">
                        <span className="ranking fl">{p.rank}</span>
                        <span className="short fl">{p.name}</span>
                        <span className="hot fl">{p.hot}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="middle-map fl">
          <div className="map-wrap">
            <h3 className="clearfix">
              <dl className="fl"><dt>书目数据</dt><dd className="unit-number">853</dd></dl>
              <dl className="fl"><dt>品种数</dt><dd className="unit-type">25</dd></dl>
              <dl className="fl"><dt>销售码洋</dt><dd className="unit-wanyuan">30,340</dd></dl>
              <dl className="fl"><dt>单位数</dt><dd>22</dd></dl>
              <dl className="fl"><dt>库存码洋</dt><dd className="unit-wanyuan">12,710</dd></dl>
            </h3>
            <span className="title-map">交换书目数据地图</span>
            <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
          </div>
        </div>

        <div className="aside-right fl">
          <div className="pie clearfix">
            <div className="pie1 fl"><h3>分类销售占比</h3><div ref={pie1Ref} style={{ width: '100%', height: '80%' }} /></div>
            <div className="pie2 fl"><h3>分类库存占比</h3><div ref={pie2Ref} style={{ width: '100%', height: '80%' }} /></div>
          </div>
          <div className="area-rank">
            <h3>各地区销售码洋排行</h3>
            <div className="con">
              <ul>
                {AREAS.map(([city, val], i) => (
                  <li key={city}>
                    <span className="num">{i + 1}</span>
                    <span className="city-name">{city}</span>
                    <span className="bar"><b className="bar-in" style={{ width: `${94 - i * 3}%` }} /></span>
                    <span className="rank-value">{val}万</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="trend">
            <h3>全国市场图书走势图</h3>
            <div ref={trendRef} style={{ width: '100%', height: '80%' }} />
          </div>
        </div>
      </div>
      <div className="main-bottom"><span className="line1" /><span className="line2" /><span className="line3" /></div>
    </div>
  )
}

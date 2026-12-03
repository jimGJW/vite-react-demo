/**
 * Screen24 · 曲江新区平安大数据
 * ===================================================================
 * 来源：30个数据可视化大屏资料/可视化大屏/24/index.html（jQuery + ECharts + amcharts）
 * 改写：React 组件 + scoped SCSS；三个 tab 切换三页，amcharts 部分改用 echarts 还原，
 * 业务数据保留原页数值，echarts 用全量入口。
 */
import { useEffect, useRef, useState } from 'react'
import echarts from '@/lib/echarts.js'
import { chinaMap } from '../Screen04/mapData.js'
import './index.scss'

const IMG = '/data-viz-gallery/24/img'

const TABS = ['平安大数据', '社区沙盘', '平安态势']

/* 通行 / 事件记录 */
const PASS_RECORDS = [
  { c: 'circular3', t: '〔10:23〕', tag: '业主', text: '张发江进入1号楼2单元' },
  { c: 'circular1', t: '〔12:08〕', tag: '特殊人员', text: '李晓武进入3号楼6单元' },
  { c: 'circular3', t: '〔16:36〕', tag: '租客', text: '李星进入13号楼2单元' },
  { c: 'circular2', t: '〔13:08〕', tag: '访客', text: '吴晓进入6号楼3单元' },
]
const EVENT_RECORDS = [
  { c: 'circular2', t: '〔2019-05-23 12:08〕', text: '5号楼门口垃圾桶满了，请物业处理', done: false },
  { c: 'circular3', t: '〔2019-05-23 12:08〕', text: '1号楼2单元门口出现打架事件', done: true },
  { c: 'circular2', t: '〔2019-05-23 12:08〕', text: '3号楼门口有抛洒物，请物业处理', done: false },
  { c: 'circular3', t: '〔2019-05-23 12:08〕', text: '小区西门大门口出现小摊贩', done: true },
]
const CAR_RECORDS = [
  { c: 'circular1', t: '〔12:08〕', tag: '访客', text: '赵鹤 陕A·23652 从东门驶入小区' },
  { c: 'circular3', t: '〔12:08〕', tag: '业主', text: '李晓丽 川A·23552 从西门驶出小区' },
  { c: 'circular2', t: '〔12:08〕', tag: '访客', text: '李武 陕A·568A2 从西门驶入小区' },
  { c: 'circular3', t: '〔12:08〕', tag: '业主', text: '温蕊莉 陕A·5S56B 从东门驶入小区' },
]

const AXIS_COLOR = '#07bffb'
const barOption = (data, names) => ({
  tooltip: { trigger: 'axis' },
  grid: { left: '10%', right: '6%', top: '12%', bottom: '18%' },
  xAxis: { type: 'category', data: names, axisLabel: { color: AXIS_COLOR, fontSize: 9 }, axisLine: { lineStyle: { color: AXIS_COLOR } } },
  yAxis: { type: 'value', axisLabel: { color: AXIS_COLOR, fontSize: 9 }, splitLine: { lineStyle: { color: 'rgba(7,191,251,0.15)' } } },
  series: [{ type: 'bar', data, itemStyle: { color: AXIS_COLOR }, barWidth: '50%' }],
})
const pieOption = (data) => ({
  tooltip: { trigger: 'item' },
  series: [{ type: 'pie', radius: ['30%', '60%'], label: { color: '#fff', fontSize: 10 }, data }],
})

/* 统一的角标装饰（原页 j_1~j_4） */
const Corners = () => <><span className="j_1" /><span className="j_2" /><span className="j_3" /><span className="j_4" /></>
const Title = ({ icon, children }) => <div className="title"><img src={`${IMG}/${icon}`} alt="" />{children}</div>

export default function Screen24() {
  const [active, setActive] = useState(0)
  const chartRefs = useRef({})

  useEffect(() => {
    echarts.registerMap('china', chinaMap)
    const charts = []
    const mk = (key, option) => {
      const el = chartRefs.current[key]
      if (!el) return
      const c = echarts.init(el)
      c.setOption(option)
      charts.push(c)
    }
    // 第一页
    mk('echarts_data1', barOption([320, 480, 650, 520, 780, 610], ['周一', '周二', '周三', '周四', '周五', '周六']))
    mk('progress1_chart', barOption([657, 520, 430, 380, 310], ['人口', '房屋', '车辆', '事件', '社区']))
    mk('center_map', {
      tooltip: { trigger: 'item' },
      visualMap: { min: 0, max: 1000, show: false, inRange: { color: ['#0a2a4a', '#00d4ff'] } },
      series: [{ type: 'map', map: 'china', roam: false, data: [{ name: '陕西', value: 1000 }, { name: '北京', value: 620 }, { name: '广东', value: 880 }, { name: '上海', value: 740 }], label: { show: true, color: '#fff', fontSize: 9 } }],
    })
    mk('sq_right', pieOption([{ value: 1521, name: '已接入' }, { value: 1731, name: '未接入' }]))
    mk('jindu2', pieOption([{ value: 456, name: '基础库' }, { value: 876, name: '主题库' }, { value: 678, name: '专题库' }]))
    // 第二页
    mk('Cake', pieOption([{ value: 456, name: '闲置' }, { value: 663, name: '出租' }, { value: 862, name: '自住' }]))
    mk('chartsdiv1', barOption([320, 480, 650, 520], ['一季', '二季', '三季', '四季']))
    mk('chartsdiv2', pieOption([{ value: 456, name: '流动人口' }, { value: 544, name: '常住人口' }]))
    const onResize = () => charts.forEach((c) => c.resize())
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      charts.forEach((c) => c.dispose())
    }
  }, [active])

  return (
    <div className="screen-24 container">
      <div className="top">
        <ul className="tab_box">
          {TABS.map((t, i) => (
            <li key={t} className={`tab${i + 1}${active === i ? ' active' : ''}`} onClick={() => setActive(i)}>{t}</li>
          ))}
        </ul>
        <div className="top_center">曲江新区平安大数据</div>
        <ul className="weather">
          <li>2018-05-19<span>&nbsp;</span><span>11:00</span></li>
          <li><span><img src={`${IMG}/icon_weather/0.png`} alt="" />&nbsp;</span>多云</li>
          <li>27度</li><li>微风三级</li><li>AQI&nbsp;<span>良</span></li>
        </ul>
      </div>

      {/* 第一页：平安大数据 */}
      {active === 0 && (
        <div className="main_box">
          <div className="main_left">
            <div className="left_top">
              <Corners /><Title icon="page1/icon4.png">数据归集统计</Title>
              <div className="data_num_box">
                <div className="data_box1 active">
                  <div className="data_title">总数据量</div><font className="font qianlan">657.5K</font><span>条</span>
                </div>
                <div className="data_box2">
                  <div className="data_title">今日数据量</div><font className="font shenlan">0.87K</font><span>条</span>
                </div>
              </div>
              <div id="echarts_data1" ref={(el) => { chartRefs.current.echarts_data1 = el }} />
            </div>
            <div className="left_bottom">
              <Corners /><Title icon="page1/icon6.png">字段数据量排名</Title>
              <ul className="tab_pm"><li className="active">总量</li><li>当日</li><li>近30天</li></ul>
              <div id="progress1_chart" ref={(el) => { chartRefs.current.progress1_chart = el }} />
            </div>
          </div>
          <div className="main_center">
            <div className="center_top">
              <Corners /><Title icon="page1/icon3.png">实时数据归集</Title>
              <div id="center_map" ref={(el) => { chartRefs.current.center_map = el }}>
                <ul><span className="open qianlan">开</span><li className="tiao"><span className="open_btn" /><span className="off_btn" /></li><span className="off qianlan">关</span></ul>
              </div>
            </div>
            <div className="center_bottom">
              <Corners /><Title icon="page1/icon7.png">社区数据接入</Title>
              <div className="sq_data">
                <div className="sq_left">
                  <div className="sq_left_t"><div className="data_box"><font className="font3 qianlan">3252</font><span>个</span><div className="data_title2">社区总数量</div></div></div>
                  <span className="line" />
                  <div className="sq_left_b"><div className="data_box"><font className="font3 huangse">1521</font><span>个</span><div className="data_title2">已接入社区数量</div></div></div>
                </div>
                <div id="sq_right" ref={(el) => { chartRefs.current.sq_right = el }} />
              </div>
            </div>
          </div>
          <div className="main_right">
            <div className="right_top">
              <Corners /><Title icon="page1/icon5.png">数据建模</Title>
              <div className="data_sjjm">
                <div className="data_box2"><div className="data_title">基础库</div><font className="font qianlan">451</font><span>个</span></div>
                <div className="data_box2"><div className="data_title">主题库</div><font className="font shenlan">876</font><span>个</span></div>
                <div className="data_box2"><div className="data_title">专题库</div><font className="font zise">678</font><span>个</span></div>
              </div>
            </div>
            <div className="right_bottom">
              <Corners /><Title icon="page1/icon1.png">热门库</Title>
              <div className="qiuqiu"><img src={`${IMG}/page1/qiuqiu.png`} alt="" /></div>
              <div id="jindu2" ref={(el) => { chartRefs.current.jindu2 = el }} />
            </div>
          </div>
        </div>
      )}

      {/* 第二页：社区沙盘 */}
      {active === 1 && (
        <div className="main_box2">
          <div className="top_box">
            <div className="top_box_left">
              <Corners /><Title icon="page2/icon1.png">社区实时数据</Title>
              <div className="community"><ul className="b_s"><li>+</li><li>-</li></ul></div>
            </div>
            <div className="top_box_center">
              <div className="p2_cT">
                <Corners /><Title icon="page2/icon2.png">社区实时数据</Title>
                <ul className="p2_cT_box">
                  <li><div className="p2_cT_title">当前人数</div><span className="block block1"><font className="font2 huise">0</font></span><span className="block"><font className="font2 huise">0</font></span><span className="block"><font className="font2 huise">5</font></span><span className="block"><font className="font2 huise">3</font></span><span className="block"><font className="font2 huise">1</font></span><span className="ren">人</span></li>
                  <li><div className="p2_cT_title">访客人数</div><span className="block block1"><font className="font2 huise">0</font></span><span className="block"><font className="font2 huise">0</font></span><span className="block"><font className="font2 huise">4</font></span><span className="block"><font className="font2 huise">4</font></span><span className="block"><font className="font2 huise">1</font></span><span className="ren">人</span></li>
                  <li><div className="p2_cT_title">需关注人数</div><span className="block block1 block_o"><font className="font2 huangse">0</font></span><span className="block block_o"><font className="font2 huangse">0</font></span><span className="block block_o"><font className="font2 huangse">0</font></span><span className="block block_o"><font className="font2 huangse">6</font></span><span className="block block_o"><font className="font2 huangse">5</font></span><span className="ren">人</span></li>
                </ul>
              </div>
              <div className="p2_cB">
                <Corners /><Title icon="page2/icon4.png">房屋概览</Title>
                <div id="Cake" ref={(el) => { chartRefs.current.Cake = el }} />
                <ul className="home_data">
                  <li className="home_data_one"><div className="home_data_num"><font className="font1 shenlan">456</font><span>户</span></div><div className="home_data_name">闲置</div></li>
                  <li className="home_data_two"><div className="home_data_num"><font className="font1 qianlan">663</font><span>户</span></div><div className="home_data_name">出租</div></li>
                  <li className="home_data_three"><div className="home_data_num"><font className="font1 zise">862</font><span>户</span></div><div className="home_data_name">自住</div></li>
                </ul>
              </div>
            </div>
            <div className="top_box_right">
              <div className="p2_rT">
                <Corners /><Title icon="page2/icon3.png">社区概览</Title>
                <div className="data_sqgl">
                  <div className="data_box"><font className="font shenlan">10025</font><span>人</span><div className="data_title2">社区实有人口</div></div>
                  <div className="data_box"><font className="font zise">8962</font><span>个</span><div className="data_title2">户籍人口总数</div></div>
                </div>
                <span className="line" />
                <div className="data_sqgl">
                  <div className="data_box"><font className="font qianlan">10025</font><span>人</span><div className="data_title2">暂住证未办理人数</div></div>
                  <div className="data_box"><font className="font huangse">8962</font><span>个</span><div className="data_title2">持有暂住证人数</div></div>
                </div>
                <ul className="shequ_charts"><li id="chartsdiv1" ref={(el) => { chartRefs.current.chartsdiv1 = el }} /><li id="chartsdiv2" ref={(el) => { chartRefs.current.chartsdiv2 = el }} /></ul>
              </div>
              <div className="p2_rB">
                <Corners /><Title icon="page2/icon5.png">车位概览</Title>
                <div className="data_cwgl">
                  <div className="data_box"><font className="font zise">14</font><span>个</span><div className="data_title2">特殊车辆</div></div>
                  <div className="data_box"><font className="font qianlan">120</font><span>个</span><div className="data_title2">在场车辆数</div></div>
                  <div className="data_box"><font className="font shenlan">314</font><span>个</span><div className="data_title2">总车位数</div></div>
                </div>
              </div>
            </div>
          </div>
          <div className="bottom_box">
            <div className="bottom_left"><Corners /><Title icon="page2/icon6.png">人员通行记录</Title><ul className="list">{PASS_RECORDS.map((r, i) => <li key={i}><span className={r.c} /><span className="time">{r.t}</span><span className="qianlan">【{r.tag}】</span><span>{r.text}</span></li>)}</ul></div>
            <div className="bottom_center"><Corners /><Title icon="page2/icon7.png">事件记录</Title><ul className="list">{EVENT_RECORDS.map((r, i) => <li key={i}><span className={r.c} /><span className="time">{r.t}</span><span>{r.text}</span><span className={`handle ${r.done ? 'qianlan' : 'huangse'}`}>【{r.done ? '已处理' : '未处理'}】</span></li>)}</ul></div>
            <div className="bottom_right"><Corners /><Title icon="page2/icon8.png">车辆通行记录</Title><ul className="list">{CAR_RECORDS.map((r, i) => <li key={i}><span className={r.c} /><span className="time">{r.t}</span><span className="qianlan">【{r.tag}】</span><span>{r.text}</span></li>)}</ul></div>
          </div>
        </div>
      )}

      {/* 第三页：平安态势 */}
      {active === 2 && (
        <div className="main_box3" style={{ position: 'absolute', left: 0, right: 0, top: '64px', bottom: 0, padding: '2rem 3rem', boxSizing: 'border-box' }}>
          <div className="situation-wrap" style={{ position: 'relative', width: '100%', height: '100%', background: `url(${IMG}/123.jpg) center/cover`, border: '2px solid #07bffb', boxSizing: 'border-box' }}>
            <Corners /><Title icon="page1/icon3.png">平安态势总览</Title>
            <div ref={(el) => { chartRefs.current.center_map = el }} style={{ width: '100%', height: '80%' }} />
            <div className="situation-cards" style={{ display: 'flex', justifyContent: 'space-around', padding: '1rem 3rem' }}>
              <div className="data_box2"><div className="data_title">今日警情</div><font className="font qianlan">128</font><span>起</span></div>
              <div className="data_box2"><div className="data_title">在线巡防</div><font className="font shenlan">356</font><span>人</span></div>
              <div className="data_box2"><div className="data_title">重点场所</div><font className="font huangse">89</font><span>处</span></div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

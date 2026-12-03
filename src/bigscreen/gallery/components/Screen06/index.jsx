/**
 * Screen06 · 大屏 06（南方软件视频平台大屏中心）
 * ===================================================================
 * 源：Downloads/30个数据可视化大屏资料/可视化大屏/06
 * 原页为 jQuery + echarts 页面，此处改写为 React 组件：
 *   - 结构照抄原页 HTML，class → className，图片指向 public/data-viz-gallery/06/img/
 *   - 样式见 index.scss（已套 .screen-06 命名空间，@keyframes 提至 @at-root）
 *   - echarts 图表（spwttjEchart 散点 / qsjkdwEcharts 柱状）按需初始化，卸载 dispose
 *   - 滚动列表（巡查视频问题 / 系统公告）保留定时滚动逻辑，鼠标悬停暂停
 *   - 鼠标悬停预警箱显示/隐藏详情弹框
 *
 * echarts 注释：
 *   - 本项目 echarts ^6.1.0，`echarts/components` 不导出直角坐标轴（XAxis/YAxis），
 *     散点/柱状图需要 cartesian2d 坐标系，故这里用全量 `echarts` 入口（自带全部组件）。
 *   - vendor-echarts 已在打包中，复用无额外体积增量。
 */
import { useEffect, useRef } from 'react'
import echarts from '@/lib/echarts.js'
import './index.scss'

const IMG = '/data-viz-gallery/06/img'

/** 大数格式化（万/亿）：模块级纯函数，散点与柱状坐标轴共用 */
const fmtBig = (v) => {
  if (v > 100000000) return (v / 100000000).toFixed(1) + '亿'
  if (v > 10000) return (v / 10000).toFixed(1) + '万'
  return v
}

export default function Screen06() {
  const rootRef = useRef(null)
  const scatterRef = useRef(null)
  const barRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    /* ---------- echarts：巡查问题统计（散点图） ---------- */
    let scatterChart = null
    const scatterEl = scatterRef.current
    if (scatterEl) {
      scatterChart = echarts.init(scatterEl)
      const xdata = ['张三', '李四', '王二', '周五', '李三', '张飞', '赵云']
      const data = [50000, 62537, 20005, 124757, 72433, 29634, 85356]
      const colorList = ['#4BB60B', '#2EE466', '#53D6CB', '#4ED3FE', '#4E5FFE', '#9F31FD', '#E221FF']
      scatterChart.setOption({
        tooltip: { trigger: 'axis', axisPointer: { type: 'none' }, formatter: (params) => params[0].name + ': ' + params[0].value },
        grid: { top: '5px', bottom: '30px', left: '45px', right: '5px' },
        xAxis: {
          data: xdata, axisTick: { show: false },
          axisLine: { show: true, lineStyle: { color: '#353E47' } },
          axisLabel: { textStyle: { color: '#ffffff' }, interval: 0 },
        },
        yAxis: {
          splitLine: { show: true, lineStyle: { color: '#353E47' } },
          axisTick: { show: false },
          axisLine: { show: true, lineStyle: { color: '#353E47' } },
          axisLabel: {
            textStyle: { color: '#ffffff' },
            formatter: (value) => fmtBig(value),
          },
        },
        series: [{
          name: 'hill', type: 'scatter', symbol: 'circle', symbolSize: 35,
          itemStyle: {
            color: (params) => colorList[params.dataIndex % colorList.length],
            label: { show: true, position: 'inside', formatter: (params) => fmtBig(params.data) },
          },
          data,
          z: 10,
        }],
      })
    }

    /* ---------- echarts：全市监控点位统计（柱状图） ---------- */
    let barChart = null
    const barEl = barRef.current
    if (barEl) {
      barChart = echarts.init(barEl)
      const cities = ["南京", "苏州", "无锡", "常州", "南通", "徐州", "淮安", "镇江", "泰州"]
      const values = [23, 24, 25, 26, 27, 28, 30, 31, 32]
      const names = ['亭湖区', '盐都区', '大丰区', '响水县', '滨海县', '阜宁县', '射阳县', '建湖县', '东台市']
      barChart.setOption({
        grid: { left: '5px', right: '0%', bottom: '18%', top: '10%' },
        tooltip: { show: true, trigger: 'axis', axisPointer: { type: 'shadow' }, formatter: '{b0}:{c0}' },
        yAxis: {
          show: false, splitLine: { show: false, lineStyle: { color: '#353E47' } },
          axisTick: { show: false },
          axisLine: { show: true, lineStyle: { color: '#353E47' } },
          axisLabel: { textStyle: { color: '#ffffff' }, formatter: fmtBig },
        },
        xAxis: [{
          type: 'category', axisTick: { show: false },
          axisLine: { show: true, lineStyle: { color: '#353E47' } },
          axisLabel: { textStyle: { color: '#fff' }, interval: 0 },
          data: cities,
        }],
        series: [{
          name: '', type: 'bar', barWidth: '20px',
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#00d891' },
              { offset: 1, color: '#00579a' },
            ]),
            barBorderRadius: 50, borderWidth: 0, borderColor: '#333',
          },
          label: {
            show: true, position: 'top',
            textStyle: { color: '#fff' },
          },
          data: values.map((v, i) => ({ value: v, name: names[i] })),
        }],
      })
    }

    /* ---------- 滚动列表：巡查视频问题（js-xcspwt）---------- */
    const xcList = root.querySelector('.js-xcspwt')
    let xcTimer = null
    let xcFadeTimer = null
    let stopXc = null
    let startXc = null
    if (xcList) {
      const scrollXc = () => {
        const first = xcList.querySelector('li:first-child')
        if (!first) return
        const h = first.offsetHeight + 14
        xcList.style.marginTop = `-${h}px`
        xcFadeTimer = setTimeout(() => {
          xcList.style.marginTop = '0'
          xcList.appendChild(first)
        }, 600)
      }
      /* 同一函数引用：enter/leave 注册与 cleanup 移除必须用同一个，否则移除无效 */
      stopXc = () => clearInterval(xcTimer)
      startXc = () => { stopXc(); xcTimer = setInterval(scrollXc, 3000) }
      xcList.addEventListener('mouseenter', stopXc)
      xcList.addEventListener('mouseleave', startXc)
      startXc()
    }

    /* ---------- 滚动列表：系统公告（js-xtggScroll）---------- */
    const xtList = root.querySelector('.js-xtggScroll')
    let xtTimer = null
    let xtFadeTimer = null
    let stopXt = null
    let startXt = null
    if (xtList) {
      const scrollXt = () => {
        const first = xtList.querySelector('li:first-child')
        if (!first) return
        const h = first.offsetHeight + 14
        xtList.style.marginTop = `-${h}px`
        xtFadeTimer = setTimeout(() => {
          xtList.style.marginTop = '0'
          xtList.appendChild(first)
        }, 600)
      }
      stopXt = () => clearInterval(xtTimer)
      startXt = () => { stopXt(); xtTimer = setInterval(scrollXt, 3000) }
      xtList.addEventListener('mouseenter', stopXt)
      xtList.addEventListener('mouseleave', startXt)
      startXt()
    }

    /* ---------- Tab 切换（js-tab）---------- */
    const tabs = root.querySelectorAll('.js-tab')
    tabs.forEach((tab) => {
      tab.addEventListener('click', (e) => {
        const li = e.target.closest('li')
        if (!li) return
        tab.querySelectorAll('li').forEach((l) => l.classList.remove('on'))
        li.classList.add('on')
        /* 关联显示/隐藏 .xtggzlxz-main（资源下载 / 系统公告） */
        const index = Array.from(tab.querySelectorAll('li')).indexOf(li)
        const mains = tab.closest('.col-title')?.parentElement?.querySelectorAll('.xtggzlxz-main') || []
        mains.forEach((m, i) => { m.style.display = i === index ? 'block' : 'none' })
      })
    })

    /* ---------- 预警详情弹框（hover 显示/隐藏）---------- */
    const warningBoxes = root.querySelectorAll('.js-tjxxtsxq .yjxxts-box')
    const popup = root.querySelector('.js-yjxxtsTkbox')
    warningBoxes.forEach((box) => {
      box.addEventListener('mouseenter', () => { if (popup) popup.classList.add('show') })
      box.addEventListener('mouseleave', () => { if (popup) popup.classList.remove('show') })
    })

    return () => {
      scatterChart?.dispose()
      barChart?.dispose()
      clearInterval(xcTimer)
      clearInterval(xtTimer)
      clearTimeout(xcFadeTimer)
      clearTimeout(xtFadeTimer)
      if (xcList && stopXc && startXc) {
        xcList.removeEventListener('mouseenter', stopXc)
        xcList.removeEventListener('mouseleave', startXc)
      }
      if (xtList && stopXt && startXt) {
        xtList.removeEventListener('mouseenter', stopXt)
        xtList.removeEventListener('mouseleave', startXt)
      }
    }
  }, [])

  return (
    <div className="screen-06" ref={rootRef}>
      {/* 头部 */}
      <div className="head-box">
        <div className="logout-box" />
        <div className="link-box" />
        <div className="head-title">南方软件视频平台大屏中心</div>
        <div className="time-box">2018年10月21日</div>
      </div>

      <div className="main">
        {/* 左侧 */}
        <div className="col">
          <div className="col-box1">
            <div className="col-title">巡查视频问题</div>
            <div className="col-main">
              <ul className="xcspwt-box js-xcspwt">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <li key={i}>
                    <span>张三丰</span>
                    <span title="南京信息工程大学地铁站1号出口监控点">南京信息工程大学地铁站1号出口监控点</span>
                    <span title="视频信号不稳定">视频信号不稳定</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="col-box1">
            <div className="col-title">巡查视频问题统计</div>
            <div className="col-main">
              <ul className="spwtzgtj-box">
                <li><span>问题总数</span><span>234</span></li>
                <li><span>已整改</span><span>34</span></li>
                <li><span>未整改</span><span>200</span></li>
              </ul>
              <div className="spwttj-echarts" id="spwttjEchart" ref={scatterRef} />
            </div>
          </div>
        </div>

        {/* 中间 */}
        <div className="col">
          <div className="col-box1">
            <ul className="zpsl-box">
              <li><span>今日抓拍</span><span>1245条</span></li>
              <li><span>抓拍总数</span><span>3421条</span></li>
            </ul>
            <div className="col-title">预警信息推送</div>
            <div className="col-main js-tjxxtsxq" style={{ height: 'calc(100% - 190px)', marginTop: 10 }}>
              <div className="yjxxts-box"><img src={`${IMG}/12.png`} alt="" /></div>
              <div className="yjxxts-box"><img src={`${IMG}/12.png`} alt="" /></div>
              <div className="yjxxts-box"><img src={`${IMG}/12.png`} alt="" /></div>
            </div>
          </div>
          <div className="col-box1">
            <div className="col-title">预警信息统计</div>
            <div className="col-main">
              <ul className="yjxxtj-title js-tab">
                <li className="on">有人统计</li>
                <li>无人统计</li>
              </ul>
              <div className="yjxxtj-box">
                <ul className="wgxc-box js-wgxcBox">
                  {[
                    ['南京', 30], ['苏州', 59], ['盐城', 41], ['扬州', 20], ['淮安', 86], ['宿迁', 67],
                    ['南京', 30], ['南京', 30], ['南京', 30], ['苏州', 59], ['盐城', 41], ['扬州', 20], ['淮安', 86], ['宿迁', 67],
                  ].map(([city, h], i) => (
                    <li key={i}>
                      <div className="wgxc-bar">
                        <div className="wgxc-sl-bar" style={{ height: `${h}%` }} />
                      </div>
                      <div className="wgxcName">{city}</div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 右侧 */}
        <div className="col">
          <div className="col-box1">
            <div className="col-title">全市监控点位统计</div>
            <div className="col-main">
              <div className="qsjk-box" id="qsjkdwEcharts" ref={barRef} />
            </div>
          </div>
          <div className="col-box1">
            <div className="col-title">
              <ul className="xtggzlxz-box js-tab js-xtggzlxz">
                <li className="on">资源下载</li>
                <li>系统公告</li>
              </ul>
            </div>
            <div className="col-main" style={{ height: 'calc(100% - 75px)', padding: '20px 0', overflow: 'hidden' }}>
              <div className="xtggzlxz-main js-upload">
                {[
                  ['结算单.docx', 'zjzl01.png'],
                  ['继承或承受文件的证明.docx', 'zjzl01.png'],
                  ['授权明确委托书.ppt', 'zjzl03.png'],
                  ['起诉书.jpg', 'zjzl02.png'],
                  ['委托人接受委托.rar', 'zjzl04.png'],
                  ['结算单.docx', 'zjzl01.png'],
                  ['继承或承受文件的证明.docx', 'zjzl01.png'],
                  ['授权明确委托书.ppt', 'zjzl03.png'],
                  ['起诉书.jpg', 'zjzl02.png'],
                  ['委托人接受委托.rar', 'zjzl04.png'],
                ].map(([title, img], i) => (
                  <div key={i} className="zjzl-card" data-url={`upload/${title}`} title={title}
                       style={{ background: `url(${IMG}/${img}) no-repeat center left` }}>
                    {title}
                  </div>
                ))}
              </div>
              <div className="xtggzlxz-main" style={{ display: 'none' }}>
                <ul className="xcspwt-box js-xtggScroll">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
                    <li key={i}>南京信息工程大学地铁站1号出口监控点南京信息工程大学地铁站1号出口监控点</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 预警详情弹框 */}
        <div className="yjxxts-tkbox js-yjxxtsTkbox">
          <img src={`${IMG}/12.png`} alt="" />
          <div className="yjxxts-xqbox">
            <div className="col-title">详情</div>
            <div className="yjxxts-xqmain">
              <table>
                <tr><td>监控点位</td><td>地铁站</td></tr>
                <tr><td>预警时间</td><td>2018-10-21</td></tr>
                <tr><td>预警类型</td><td>无人在岗</td></tr>
                <tr><td>预警状态</td><td>已处理</td></tr>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

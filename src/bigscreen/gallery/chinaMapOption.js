/**
 * gallery/chinaMapOption.js · 大屏地图统一配置
 * ==============================================
 * 背景：多个移植大屏原页用百度地图 / 空 geoJSON 占位，界面上只剩一块黑底。
 * 这里复用 Screen04 已抽取的中国地图 geoJSON（echarts 压缩格式），
 * 给所有需要地图的屏一个「真能画出轮廓 + 数据点」的 echarts option。
 *
 * ⚠ 不做 i18n（用户 11/17 约定）：文案直给中文。
 * ⚠ 不保存模块级可变状态：registerMap 幂等，重复注册只是覆盖同名地图。
 */
import echarts from '@/lib/echarts.js'
import { chinaMap } from './components/Screen04/mapData.js'

/** 注册地图并返回 map 系列配置；每次调用都重新注册，避免模块级可变变量 */
export function chinaMapOption(title = '区域分布') {
  echarts.registerMap('china', chinaMap)
  return {
    tooltip: {
      trigger: 'item',
      formatter: (p) => `${p.name}<br/>示例数值：${p.value ?? '—'}`,
    },
    visualMap: {
      show: false,
      min: 0,
      max: 200,
      inRange: { color: ['#0b3a6f', '#00d891'] },
    },
    geo: {
      map: 'china',
      roam: false,
      zoom: 1.08,
      itemStyle: {
        areaColor: 'rgba(0,91,163,.28)',
        borderColor: '#28d7ff',
        borderWidth: 0.8,
      },
      emphasis: {
        itemStyle: { areaColor: 'rgba(0,216,145,.5)' },
        label: { show: false },
      },
      silent: true,
    },
    series: [
      {
        name: title,
        type: 'map',
        map: 'china',
        geoIndex: 0,
        data: ['北京', '上海', '广东', '江苏', '浙江', '四川', '湖北', '山东'].map((name, i) => ({
          name,
          value: 40 + ((i * 29) % 160),
        })),
      },
      {
        name: '示例点位',
        type: 'effectScatter',
        coordinateSystem: 'geo',
        symbolSize: 8,
        rippleEffect: { scale: 3, brushType: 'stroke' },
        itemStyle: { color: '#00d891' },
        data: [
          { name: '示例中心', value: [116.4, 39.9] },
          { name: '示例分中心', value: [121.5, 31.2] },
          { name: '示例区域中心', value: [113.3, 23.1] },
        ],
      },
    ],
  }
}

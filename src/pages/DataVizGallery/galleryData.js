/**
 * galleryData.js · 数据可视化大屏展厅元数据
 * ===================================================================
 * 源自 /Users/gujiawei/Downloads/30个数据可视化大屏资料/可视化大屏（01~30）
 *
 * status:
 *   'done'  —— 已改写为 React 组件（components/ScreenNN），可直接预览
 *   'legacy' —— 原页资源已归入 public/data-viz-gallery/NN，组件化待续
 *
 *  title 取自原页 <title>，缺失时用「可视化大屏·NN」占位，可随时替换为业务语义。
 */
export const GALLERY_SCREENS = [
  { id: '01', title: '可视化大屏·01', tag: '销售看板', source: '01', status: 'done' },
  { id: '02', title: '可视化大屏·02', tag: '综合看板', source: '02', status: 'legacy' },
  { id: '03', title: '可视化-数据中心', tag: '数据中心', source: '03', status: 'legacy' },
  { id: '04', title: '地图数据可视化', tag: '地图看板', source: '04', status: 'legacy' },
  { id: '05', title: '消防监控', tag: '消防监控', source: '05', status: 'legacy' },
  { id: '06', title: '可视化大屏·06', tag: '综合看板', source: '06', status: 'legacy' },
  { id: '07', title: '可视化大屏·07', tag: '综合看板', source: '07', status: 'legacy' },
  { id: '08', title: '可视化大屏·08', tag: '多页大屏', source: '08', status: 'legacy' },
  { id: '09', title: '交通大数据分析平台', tag: '交通', source: '09', status: 'legacy' },
  { id: '10', title: '无线网络大数据平台', tag: '通信网络', source: '10', status: 'legacy' },
  { id: '11', title: '可视化大屏·11', tag: '综合看板', source: '11', status: 'legacy' },
  { id: '12', title: '大屏展示', tag: '通用模板', source: '12', status: 'legacy' },
  { id: '13', title: '可视化大屏·13', tag: '综合看板', source: '13', status: 'legacy' },
  { id: '14', title: '可视化大屏·14', tag: '综合看板', source: '14', status: 'legacy' },
  { id: '15', title: '可视化大屏·15', tag: '综合看板', source: '15', status: 'legacy' },
  { id: '16', title: '可视化大屏·16', tag: '运维监控', source: '16', status: 'legacy' },
  { id: '17', title: '车辆综合管控平台', tag: '车辆管控', source: '17', status: 'legacy' },
  { id: '18', title: '可视化大屏·18', tag: '综合看板', source: '18', status: 'legacy' },
  { id: '19', title: '可视化大屏·19', tag: '综合看板', source: '19', status: 'legacy' },
  { id: '20', title: '消防大数据平台', tag: '消防大数据', source: '20', status: 'legacy' },
  { id: '21', title: '大数据可视化系统数据分析通用模版', tag: '通用模板', source: '21', status: 'legacy' },
  { id: '22', title: '可视化大屏·22', tag: '综合看板', source: '22', status: 'legacy' },
  { id: '23', title: '可视化大屏·23', tag: '综合看板', source: '23', status: 'legacy' },
  { id: '24', title: '曲江新区平安大数据', tag: '平安大数据', source: '24', status: 'legacy' },
  { id: '25', title: '可视化大屏·25', tag: '运营商监控', source: '25', status: 'legacy' },
  { id: '26', title: '可视化大屏·26', tag: '综合看板', source: '26', status: 'legacy' },
  { id: '27', title: '可视化大屏·27', tag: '综合看板', source: '27', status: 'legacy' },
  { id: '28', title: '看板登录', tag: '登录大屏', source: '28', status: 'legacy' },
  { id: '29', title: '可视化大屏·29', tag: 'Vue 大屏', source: '29', status: 'legacy' },
  { id: '30', title: '可视化大屏·30', tag: 'Vue 大屏', source: '30', status: 'legacy' },
]

export const GALLERY_COUNT = GALLERY_SCREENS.length

/**
 * lib/legacy/sources/ · hc-cpm2-dashboard 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 hc-cpm2-dashboard，正文已在扫描阶段完成脱敏。
 * 共 2 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "EntryPage",
    "label": "EntryPage",
    "dir": "src/pages/EntryPage",
    "file": "src/pages/EntryPage/KeyTechChart/index.tsx",
    "lang": "tsx",
    "lines": 186,
    "code": "import { useEffect, useRef } from 'react';\nimport { ConnectRC, Loading, connect } from 'umi';\nimport { Spin } from 'antd';\nimport echarts from '@/utils/echarts';\nimport Card from '@/components/Card';\nimport { GlobalModelState } from '@/models/global';\nimport emptyGraphicOption from '@/constants/emptyGraphic';\nimport { KeyTechModelState, IDataItem } from './types';\n\ninterface PageProps {\n  loading: boolean;\n  data: [number, string][];\n  currentDateKey: string;\n  deviceKey: string;\n}\n\nconst KeyTechChart: ConnectRC<PageProps> = ({\n  loading,\n  dispatch,\n  data,\n  currentDateKey,\n  deviceKey,\n}) => {\n  const keyTechChart = useRef(null);\n\n  const initChart = () => {\n    if (keyTechChart.current) {\n      const myChart = echarts.init(keyTechChart.current);\n      if (data.length === 0) {\n        myChart.setOption(emptyGraphicOption);\n        return;\n      }\n      const maxCount = Math.max(...data.map((d) => d[0]));\n      myChart.setOption({\n        barMaxWidth: '10px',\n        grid: {\n          left: '0px',\n          right: '8px',\n          bottom: '5px',\n          top: '5px',\n          containLabel: true,\n        },\n        tooltip: {\n          show: true,\n        },\n        dataset: {\n          source: [['count', 'name'], ...data],\n        },\n        xAxis: [\n          {\n            // fix 最小和最大值相差太大时数值展示会超出边界问题\n            max: maxCount + maxCount * 0.1,\n            name: 'amount',\n            splitLine: {\n              show: false,\n            },\n            axisLabel: {\n              show: false,\n            },\n          },"
  },
  {
    "name": "typings.d.ts",
    "label": "typings.d",
    "dir": "typings.d.ts",
    "file": "typings.d.ts",
    "lang": "ts",
    "lines": 11,
    "code": "declare module '*.css';\ndeclare module '*.less';\ndeclare module '*.png';\ndeclare module '*.svg' {\n  export function ReactComponent(\n    props: React.SVGProps<SVGSVGElement>,\n  ): React.ReactElement;\n  const url: string;\n  export default url;\n}\n"
  }
]

export default PROJECT_SOURCES

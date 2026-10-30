/**
 * ArrayDemos · 数组与对象演示
 * ===============================================================
 * 演示 @components/Utils 的分组 / 去重 / 排序 / 建索引 / 扁平化 / 深合并 / 裁剪，
 * 数据来自 ./sampleData.js 的 SAMPLE_ROWS，渲染期直接调用、无内部状态，
 * 输出即文档：每张卡的 usage 字段给出可直接抄走的调用写法。
 * 依赖/插件：antd 无（卡片外壳由 DemoCard 提供）；工具函数统一从 @components/Utils/index.js 引入。
 */
import { groupBy, unique, sortBy, arrayToObject, flatten, deepMerge, pick, omit } from '@components/Utils/index.js'
import DemoCard from './DemoCard.jsx'
import { SAMPLE_ROWS } from './sampleData.js'
import { useI18n } from '@i18n/index.js'

/** 数组与对象：分组 / 去重 / 排序 / 建索引 / 扁平化 / 合并 / 裁剪 */
export default function ArrayDemos() {
  const { t } = useI18n()
  return (
    <>
      <DemoCard
        title={t('utilsdemo.arrGroupTitle')}
        desc={t('utilsdemo.arrGroupDesc')}
        usage="groupBy(rows, 'group')  sortBy(rows, 'value', 'desc')"
      >
        <div className="utils-demo__out">分组：{Object.keys(groupBy(SAMPLE_ROWS, 'group')).join(' / ')}</div>
        <div className="utils-demo__out">
          降序：{sortBy(SAMPLE_ROWS, 'value', 'desc').map((r) => r.value).join(' > ')}
        </div>
        <div className="utils-demo__out">
          去重分组数：{unique(SAMPLE_ROWS.map((r) => r.group)).length}
        </div>
      </DemoCard>

      <DemoCard
        title={t('utilsdemo.arrIndexTitle')}
        desc={t('utilsdemo.arrIndexDesc')}
        usage="arrayToObject(list, 'id')"
      >
        <pre className="utils-demo__json">
          {JSON.stringify(arrayToObject(SAMPLE_ROWS.slice(0, 2), 'name'), null, 2)}
        </pre>
      </DemoCard>

      <DemoCard
        title={t('utilsdemo.arrFlattenTitle')}
        desc={t('utilsdemo.arrFlattenDesc')}
        usage="flatten([1,[2,[3,[4]]]], 2)"
      >
        <div className="utils-demo__out">{JSON.stringify(flatten([1, [2, [3, [4]]]], 2))}</div>
        <div className="utils-demo__out">{JSON.stringify(flatten([1, [2, [3, [4]]]], Infinity))}</div>
      </DemoCard>

      <DemoCard
        title={t('utilsdemo.arrMergeTitle')}
        desc={t('utilsdemo.arrMergeDesc')}
        usage="deepMerge(a, b)   pick(obj, ['x'])   omit(obj, ['y'])"
      >
        <div className="utils-demo__out">
          merge: {JSON.stringify(deepMerge({ a: 1, b: { p: 1 } }, { b: { q: 2 }, c: 3 }))}
        </div>
        <div className="utils-demo__out">pick: {JSON.stringify(pick(SAMPLE_ROWS[0], ['name', 'status']))}</div>
        <div className="utils-demo__out">omit: {JSON.stringify(omit(SAMPLE_ROWS[0], ['value', 'group']))}</div>
      </DemoCard>
    </>
  )
}

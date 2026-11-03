/**
 * 一元阵页（/zhen-yiyuan）
 * 薄壳：引用 @components/Honghuang/YiYuanArray。太一／太极来历可核，整页保持中文。
 */
import { Page } from '@components/PageShell/index.jsx'
import YiYuanArray from '@components/Honghuang/YiYuanArray.jsx'
import { useI18n } from '@i18n/index.js'
import FormationNav from '@components/Honghuang/FormationNav.jsx'

/** 一元阵页（/zhen-yiyuan）：一炁未分，太一居中，引用 YiYuanArray。 */
export default function ZhenYiyuan() {
  const { t } = useI18n()
  return (
    <Page
      className="zhen-yiyuan"
      eyebrow="阵法 · 一元阵"
      title={t('nav.zhenYiyuan')}
      subtitle="数术序列之始：一者，气之始也。太一为北极高名、天地之心，太极指天地未分之态，二名同指一物。点阵位看其出处与后世通称。"
      accent="accent"
      shine
      gap="xl"
    >
      <FormationNav />
      <div className="page-card">
        <YiYuanArray />
      </div>
    </Page>
  )
}

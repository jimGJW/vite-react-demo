/**
 * 五行阵页（/zhen-wuxing）
 * 薄壳：引用 @components/Honghuang/WuxingArray。五行配属含古籍可核与术数通行两档，整页保持中文。
 */
import { Page } from '@components/PageShell/index.jsx'
import WuxingArray from '@components/Honghuang/WuxingArray.jsx'
import { useI18n } from '@i18n/index.js'
import FormationNav from '@components/Honghuang/FormationNav.jsx'

/** 五行阵页（/zhen-wuxing）：五方相生相克环，引用 WuxingArray。 */
export default function ZhenWuxing() {
  const { t } = useI18n()
  return (
    <Page
      className="zhen-wuxing"
      eyebrow="阵法 · 五行阵"
      title={t('nav.zhenWuxing')}
      subtitle="五元素按相生序排成五边形（木→火→土→金→水→木为闭合相生环），隔一连线即五角星（相克环）。点元素看配属档案，切透镜看两环，点亮五气触发「五行归元」。"
      accent="accent"
      shine
      gap="xl"
    >
      <FormationNav />
      <div className="page-card">
        <WuxingArray />
      </div>
    </Page>
  )
}

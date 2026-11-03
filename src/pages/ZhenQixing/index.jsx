/**
 * 七星阵页（/zhen-qixing）
 * 薄壳：引用 @components/Honghuang/QiXingArray。日月五星合称七曜，出处可核，整页保持中文。
 */
import { Page } from '@components/PageShell/index.jsx'
import QiXingArray from '@components/Honghuang/QiXingArray.jsx'
import { useI18n } from '@i18n/index.js'
import FormationNav from '@components/Honghuang/FormationNav.jsx'

/** 七星阵页（/zhen-qixing）：七曜周天环列，引用 QiXingArray。 */
export default function ZhenQixing() {
  const { t } = useI18n()
  return (
    <Page
      className="zhen-qixing"
      eyebrow="阵法 · 七星阵"
      title={t('nav.zhenQixing')}
      subtitle="《史记·天官书》称「日、月五星」，《汉书·律历志》以五星纪岁：七曜环列，五星之间依五行相生相接（金生水、水生木、木生火、火生土、土生金）。"
      accent="accent"
      shine
      gap="xl"
    >
      <FormationNav />
      <div className="page-card">
        <QiXingArray />
      </div>
    </Page>
  )
}

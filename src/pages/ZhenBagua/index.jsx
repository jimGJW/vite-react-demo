/**
 * 八卦阵页（/zhen-bagua）
 * 薄壳：引用 @components/Honghuang/BaguaArray。八纯卦卦象／方位／三爻可核，整页保持中文。
 */
import { Page } from '@components/PageShell/index.jsx'
import BaguaArray from '@components/Honghuang/BaguaArray.jsx'
import { useI18n } from '@i18n/index.js'
import FormationNav from '@components/Honghuang/FormationNav.jsx'

/** 八卦阵页（/zhen-bagua）：八纯卦后天方位环，引用 BaguaArray。 */
export default function ZhenBagua() {
  const { t } = useI18n()
  return (
    <Page
      className="zhen-bagua"
      eyebrow="阵法 · 八卦阵"
      title={t('nav.zhenBagua')}
      subtitle="八纯卦按《周易·说卦》后天方位环布（坎北／艮东北／震东／巽东南／离南／坤西南／兑西／乾西北），中心太极。点卦看卦象、三爻、卦德与配属；点亮八卦触发「八卦成列」。"
      accent="accent"
      shine
      gap="xl"
    >
      <FormationNav />
      <div className="page-card">
        <BaguaArray />
      </div>
    </Page>
  )
}

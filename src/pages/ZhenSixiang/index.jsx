/**
 * 四象阵页（/zhen-sixiang）
 * 薄壳：引用 @components/Honghuang/SiXiangArray。四象易学／天文两说出处可核，整页保持中文。
 */
import { Page } from '@components/PageShell/index.jsx'
import SiXiangArray from '@components/Honghuang/SiXiangArray.jsx'
import { useI18n } from '@i18n/index.js'
import FormationNav from '@components/Honghuang/FormationNav.jsx'

/** 四象阵页（/zhen-sixiang）：四象环立合围，引用 SiXiangArray。 */
export default function ZhenSixiang() {
  const { t } = useI18n()
  return (
    <Page
      className="zhen-sixiang"
      eyebrow="阵法 · 四象阵"
      title={t('nav.zhenSixiang')}
      subtitle="《易·系辞》「两仪生四象」：易家言太阳少阳少阴太阴，天家言苍龙朱雀白虎玄武。本阵取后天四正方位（东青龙／南朱雀／西白虎／北玄武）。"
      accent="accent"
      shine
      gap="xl"
    >
      <FormationNav />
      <div className="page-card">
        <SiXiangArray />
      </div>
    </Page>
  )
}

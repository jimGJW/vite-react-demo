/**
 * 周天星斗大阵页（/zhen-xingdou）
 * 薄壳：引用 @components/Honghuang/XingdouArray。星名、宿度、引文为古籍／洪荒小说考据文本，整页保持中文。
 */
import { Page } from '@components/PageShell/index.jsx'
import XingdouArray from '@components/Honghuang/XingdouArray.jsx'
import { useI18n } from '@i18n/index.js'
import FormationNav from '@components/Honghuang/FormationNav.jsx'

/** 周天星斗大阵页（/zhen-xingdou）：内盘 365 星，引用 XingdouArray。 */
export default function ZhenXingdou() {
  const { t } = useI18n()
  return (
    <Page
      className="zhen-xingdou"
      eyebrow="阵法 · 周天星斗大阵"
      title={t('nav.zhenXingdou')}
      subtitle="内盘 365 星按《汉书·律历志》汉制二十八宿宿度布算，四象异色、日月绕眼、河图洛书镇眼。点星看配兽，点宿看本宿星区，点日月与阵眼看来历。"
      accent="accent"
      shine
      gap="xl"
    >
      <FormationNav />
      <div className="page-card">
        <XingdouArray />
      </div>
    </Page>
  )
}

/**
 * 九宫阵页（/zhen-jiugong）
 * 薄壳：引用 @components/Honghuang/JiugongArray（九宫八卦阵，洛书幻方数为骨）。整页保持中文。
 */
import { Page } from '@components/PageShell/index.jsx'
import JiugongArray from '@components/Honghuang/JiugongArray.jsx'
import { useI18n } from '@i18n/index.js'
import FormationNav from '@components/Honghuang/FormationNav.jsx'

/** 九宫阵页（/zhen-jiugong）：洛书幻方，引用 JiugongArray。 */
export default function ZhenJiugong() {
  const { t } = useI18n()
  return (
    <Page
      className="zhen-jiugong"
      eyebrow="阵法 · 九宫阵"
      title={t('nav.zhenJiugong')}
      subtitle="三阶洛书幻方：横三、竖三、斜二共八条线，每条相加皆十五。九宫数与卦位属可核骨架，八门八风是后世术数，以九宫八卦布阵则来自演义。点一格看它的档案。"
      accent="accent"
      shine
      gap="xl"
    >
      <FormationNav />
      <div className="page-card">
        <JiugongArray />
      </div>
    </Page>
  )
}

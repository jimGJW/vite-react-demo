/**
 * 两仪阵页（/zhen-liangyi）
 * 薄壳：引用 @components/Honghuang/LiangYiArray。阴阳分判源自《周易·系辞》，整页保持中文。
 */
import { Page } from '@components/PageShell/index.jsx'
import LiangYiArray from '@components/Honghuang/LiangYiArray.jsx'
import { useI18n } from '@i18n/index.js'
import FormationNav from '@components/Honghuang/FormationNav.jsx'

/** 两仪阵页（/zhen-liangyi）：阴阳分判，太极居中，引用 LiangYiArray。 */
export default function ZhenLiangyi() {
  const { t } = useI18n()
  return (
    <Page
      className="zhen-liangyi"
      eyebrow="阵法 · 两仪阵"
      title={t('nav.zhenLiangyi')}
      subtitle="《易·系辞》「易有太极，是生两仪」：一气分为阴阳，天地日月、刚柔动静皆由此判。点两仪看各自配属，点亮触发「两仪既判」。"
      accent="accent"
      shine
      gap="xl"
    >
      <FormationNav />
      <div className="page-card">
        <LiangYiArray />
      </div>
    </Page>
  )
}

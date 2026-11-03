/**
 * 六道阵页（/zhen-liudao）
 * 薄壳：引用 @components/Honghuang/LiuDaoArray。六道名目与苦相源自佛典，整页保持中文。
 */
import { Page } from '@components/PageShell/index.jsx'
import LiuDaoArray from '@components/Honghuang/LiuDaoArray.jsx'
import { useI18n } from '@i18n/index.js'
import FormationNav from '@components/Honghuang/FormationNav.jsx'

/** 六道阵页（/zhen-liudao）：六道轮转环列，引用 LiuDaoArray。 */
export default function ZhenLiudao() {
  const { t } = useI18n()
  return (
    <Page
      className="zhen-liudao"
      eyebrow="阵法 · 六道阵"
      title={t('nav.zhenLiudao')}
      subtitle="佛典六道：天道、人道、阿修罗道为三善道，畜生道、饿鬼道、地狱道为三恶道。本阵六道环列、首尾相衔，中心为轮转。点各道看其苦相与出处。"
      accent="accent"
      shine
      gap="xl"
    >
      <FormationNav />
      <div className="page-card">
        <LiuDaoArray />
      </div>
    </Page>
  )
}

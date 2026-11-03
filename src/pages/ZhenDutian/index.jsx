/**
 * 十二都天神煞大阵页（/zhen-dutian）
 * 薄壳：引用 @components/Honghuang/DutianArray。祖巫司职为小说设定，原典／实际分列，整页保持中文。
 */
import { Page } from '@components/PageShell/index.jsx'
import DutianArray from '@components/Honghuang/DutianArray.jsx'
import { useI18n } from '@i18n/index.js'
import FormationNav from '@components/Honghuang/FormationNav.jsx'

/** 十二都天神煞大阵页（/zhen-dutian）：外盘十二宫，引用 DutianArray。 */
export default function ZhenDutian() {
  const { t } = useI18n()
  return (
    <Page
      className="zhen-dutian"
      eyebrow="阵法 · 十二都天神煞大阵"
      title={t('nav.zhenDutian')}
      subtitle="外盘十二宫按地支排十一位祖巫、戌位虚置天门。点祖巫看本宫星区，点齐十二宫则都天神煞齐聚，凝盘古真身。帝江居中为阵眼。"
      accent="accent"
      shine
      gap="xl"
    >
      <FormationNav />
      <div className="page-card">
        <DutianArray />
      </div>
    </Page>
  )
}

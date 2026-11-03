/**
 * 三才阵页（/zhen-sancai）
 * 薄壳：引用 @components/Honghuang/SanCaiArray。天地人三才出处可核，整页保持中文。
 */
import { Page } from '@components/PageShell/index.jsx'
import SanCaiArray from '@components/Honghuang/SanCaiArray.jsx'
import { useI18n } from '@i18n/index.js'
import FormationNav from '@components/Honghuang/FormationNav.jsx'

/** 三才阵页（/zhen-sancai）：天地人三位互参，引用 SanCaiArray。 */
export default function ZhenSancai() {
  const { t } = useI18n()
  return (
    <Page
      className="zhen-sancai"
      eyebrow="阵法 · 三才阵"
      title={t('nav.zhenSancai')}
      subtitle="《易·说卦》「立天之道曰阴与阳，立地之道曰柔与刚，立人之道曰仁与义」：天尊地卑而人居其间。点三位看其配属，点亮触发「三才鼎立」。"
      accent="accent"
      shine
      gap="xl"
    >
      <FormationNav />
      <div className="page-card">
        <SanCaiArray />
      </div>
    </Page>
  )
}

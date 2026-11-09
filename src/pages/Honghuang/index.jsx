/**
 * Honghuang · 阵法总览页（原「洪荒三阵」改造为阵法总览入口）
 * ===============================================================
 * 十一阵的独立页面入口 + 考据说明：数术序列一元→九宫九阵，外加洪荒小说招牌二阵。
 * 星名、宿度、引文全部是古籍／洪荒小说考据文本，整页不做 i18n（保持中文）。
 * 点星看配兽、点祖巫看本宫星区、点九宫看卦门风节的交互，已拆到各独立页面组件内部。
 */

import { Link } from 'react-router-dom'
import { MANSIONS, QUADRANTS, TOTAL_DU } from '@components/Honghuang/xingdou-data.js'
import { SKY_GATE, ZUWU_LIST } from '@components/Honghuang/zuwu-data.js'
import { BEASTS, BEAST_ORIGIN_COUNT, PROVENANCE, RANK_LABEL } from '@components/Honghuang/beasts-data.js'
import { ZHEN_SEQUENCE, ZHEN_NOVEL, ZHEN_HONGHUANG } from '@components/Honghuang/zhenList.js'
import { Page, Section } from '@components/PageShell/index.jsx'
import BackButton from '@components/BackButton/index.jsx'
import { NewMark } from '@components/Changelog/NewMark.jsx'
import { useI18n } from '@i18n/index.js'
import './index.scss'

/** 四方象限的展示顺序（东→北→西→南）。 */
const QUAD_KEYS = ['东', '北', '西', '南']
/** 按品级统计异兽数量：rank → 条数（来源区展示用）。 */
const RANK_COUNT = BEASTS.reduce((acc, b) => {
  acc[b.rank] = (acc[b.rank] || 0) + 1
  return acc
}, {})

/**
 * 阵法入口卡：符号 + 阵名 + 一句考据 + 进入链接。
 * 符号与描边取各自阵色（accent），与穿梭导航、档案卡同源配色。
 * @param {{c: {to: string, symbol: string, title: string, desc: string, accent: string}}} props 入口卡数据
 * @returns {JSX.Element} 入口卡节点
 */
function ZhenCard({ c, to, cta }) {
  return (
    <Link to={to || c.to} className="zhen-overview__card" style={{ '--c': c.accent }}>
      <span className="zhen-overview__symbol" aria-hidden>{c.symbol}</span>
      <b className="zhen-overview__title">{c.title}</b>
      <span className="zhen-overview__desc">{c.desc}</span>
      <span className="zhen-overview__go">{cta || '进入演武场 →'}</span>
    </Link>
  )
}

/**
 * 洪荒 · 阵法总览页：十一阵入口卡 + 考据。
 * 数术序列一元→九宫九阵，外加洪荒小说招牌二阵（周天星斗 / 十二都天）。
 * 星名、宿度、引文为古籍／洪荒小说考据文本，整页保持中文、不做 i18n。
 */
function Honghuang() {
  const { t } = useI18n()

  return (
    <Page
      className="honghuang"
      eyebrow="阵法 · 总览"
      title={t('nav.honghuang')}
      subtitle="数术序列一元 → 两仪 → 三才 → 四象 → 五行 → 六道 → 七星 → 八卦 → 九宫共九阵，皆可上溯先秦两汉与佛典原文；另有洪荒小说的招牌二阵（周天星斗 / 十二都天神煞）与洪荒流名阵十一座（诛仙剑阵 / 万仙阵 / 九曲黄河阵等，仅在洪荒战场作素材）。点独立演武阵卡进入演武场，点名阵卡前往战场，或阅读下方考据。"
      accent="accent"
      shine
      gap="xl"
      actions={<><NewMark route="/honghuang" /><BackButton /></>}
    >
      <Link to="/zhen-war" className="zhen-overview__cta">
        <span className="zhen-overview__cta-title">⚔ 洪荒战场 · 阵法对抗与融合</span>
        <span className="zhen-overview__cta-desc">任选两座阵法演其对抗或融合之效，巫妖大战等经典战役一键载入 →</span>
      </Link>

      <div className="page-card zhen-overview">
        <div className="zhen-overview__group">
          <h3 className="zhen-overview__group-title">数术序列 · 一元 → 九宫</h3>
          <div className="zhen-overview__grid">
            {ZHEN_SEQUENCE.map((c) => (
              <ZhenCard key={c.to} c={c} />
            ))}
          </div>
        </div>
        <div className="zhen-overview__group">
          <h3 className="zhen-overview__group-title">洪荒小说 · 招牌二阵</h3>
          <div className="zhen-overview__grid">
            {ZHEN_NOVEL.map((c) => (
              <ZhenCard key={c.to} c={c} />
            ))}
          </div>
        </div>
        <div className="zhen-overview__group">
          <h3 className="zhen-overview__group-title">洪荒流 · 名阵十一座（战场专用 · 点卡片前往洪荒战场）</h3>
          <div className="zhen-overview__grid">
            {ZHEN_HONGHUANG.map((c) => (
              <ZhenCard key={c.to} c={c} to="/zhen-war" cta="前往洪荒战场 →" />
            ))}
          </div>
        </div>
      </div>

      <Section
        className="page-card hh-mansions"
        title="骨架：二十八宿宿度"
        desc={`四方宿度相加恰为 ${TOTAL_DU} 度（东方另有一又四分之一度奇零，故周天 365.25）。盘上每宿占的弧长与宿度成正比 —— 井宿三十三度铺得开，觜宿两度只占窄窄一条。`}
      >
        <div className="hh-quad-grid">
          {QUAD_KEYS.map((q) => (
            <div key={q} className="hh-quad" style={{ '--q-c': QUADRANTS[q].color }}>
              <div className="hh-quad__head">
                <b>{QUADRANTS[q].name}</b>
                <span>{QUADRANTS[q].sum} 度</span>
              </div>
              <ul className="hh-quad__list">
                {MANSIONS.filter((m) => m.quadrant === q).map((m) => (
                  <li key={m.name} className="hh-quad__item" title={m.note}>
                    <span className="hh-quad__name">{m.name}</span>
                    <span className="hh-quad__bird">{m.bird}</span>
                    <span className="hh-quad__du">{m.du}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section
        className="page-card hh-zuwu"
        title="外盘：十二祖巫盘位"
        desc="司职、形象、阵法功用皆出自洪荒流小说（《佛本是道》以来的约定俗成）；「原文」与「原典实际」两栏是先秦两汉可核的内容 —— 多数与小说设定并不一致。"
      >
        <div className="hh-zuwu-grid">
          {ZUWU_LIST.map((z) => (
            <article key={z.id} className="hh-zuwu" style={{ '--z-c': z.color }}>
              <header>
                <span className="hh-zuwu__branch">{z.branch}</span>
                <h3>{z.name}</h3>
                <span className="hh-zuwu__office">{z.office}</span>
              </header>
              <blockquote>{z.quote}</blockquote>
              <p className="hh-zuwu__src">{z.origin}</p>
              {z.reality && <p className="hh-zuwu__real">{z.reality}</p>}
            </article>
          ))}
          <article className="hh-zuwu hh-zuwu--gate">
            <header>
              <span className="hh-zuwu__branch">{SKY_GATE.branch}</span>
              <h3>{SKY_GATE.name}</h3>
              <span className="hh-zuwu__office">{SKY_GATE.title}</span>
            </header>
            <blockquote>{SKY_GATE.quote}</blockquote>
            <p className="hh-zuwu__src">{SKY_GATE.origin}</p>
            <p className="hh-zuwu__real">{SKY_GATE.blurb}</p>
          </article>
        </div>
      </Section>

      <Section
        className="page-card hh-sources"
        title="三百六十五条从哪里来"
        desc="《山海经》本文可核的异兽、山川神与海内海外科目共 323 条；余下 42 条不用编造填补，而用后世典籍名号与星官实名补齐，并永久标注来源档位。"
      >
        <ul className="hh-sources__list">
          {Object.entries(PROVENANCE).map(([key, p]) => (
            <li key={key} className={`hh-sources__row hh-sources__row-${key}`}>
              <b>{p.label}</b>
              <span className="hh-sources__num">{BEAST_ORIGIN_COUNT[key]}</span>
              <span className="hh-sources__hint">{p.hint}</span>
            </li>
          ))}
        </ul>
        <div className="hh-sources__ranks">
          {Object.entries(RANK_LABEL).map(([k, label]) => (
            <span key={k} className="hh-sources__rank">
              {label} <b>{RANK_COUNT[k] || 0}</b>
            </span>
          ))}
        </div>
        <p className="hh-sources__caveat">
          两条必须说清的演绎：<b>其一</b>，「三百六十五周天星为阵基、太阳太阴为二主星、河图洛书镇眼」是小说设定，
          古籍里的「周天」是历法度数而非阵法；<b>其二</b>，星与兽的一对一配位由本项目按宿序编排 ——
          《山海经》全书没有 365 这个数字（「三百六十五」0 见），也没有星辰体系（「星辰」仅 2 见）。
        </p>
        <p className="hh-sources__cta">
          想看现代天文学意义上的真实恒星？
          <Link to="/stars">周天星辰（真实星表）</Link>
        </p>
      </Section>
    </Page>
  )
}

export default Honghuang

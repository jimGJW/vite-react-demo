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

/** 数术序列九阵入口卡：一元 → 两仪 → 三才 → 四象 → 五行 → 六道 → 七星 → 八卦 → 九宫。 */
const ZHEN_SEQUENCE = [
  { to: '/zhen-yiyuan', symbol: '◉', title: '一元阵', desc: '数术之始。太一为北极高名、天地之心，太极为易学未分之态，一炁未分而万化已伏。' },
  { to: '/zhen-liangyi', symbol: '☯', title: '两仪阵', desc: '《易·系辞》「是生两仪」：阴阳分判，天地日月、刚柔动静皆由此出。' },
  { to: '/zhen-sancai', symbol: '△', title: '三才阵', desc: '天尊地卑而人居其间，一卦六爻兼三才而两之；阵以天地为势、以人为枢。' },
  { to: '/zhen-sixiang', symbol: '✧', title: '四象阵', desc: '易家言太阳少阳少阴太阴，天家言苍龙朱雀白虎玄武；本阵取后天四正方位。' },
  { to: '/zhen-wuxing', symbol: '⬡', title: '五行阵', desc: '五元素按相生序排成五边形，隔一连线即五角星（相克环）；五气朝元归太极。' },
  { to: '/zhen-liudao', symbol: '☸', title: '六道阵', desc: '佛典六道：前三为天、人、阿修罗三善道，后三为畜生、饿鬼、地狱三恶道，中心轮转。' },
  { to: '/zhen-qixing', symbol: '✶', title: '七星阵', desc: '《天官书》称「日、月五星」，五星依五行相生相接：金生水、水生木、木生火、火生土、土生金。' },
  { to: '/zhen-bagua', symbol: '☷', title: '八卦阵', desc: '八纯卦按《说卦》后天方位环布，中心太极；点亮八卦触发「八卦成列」。' },
  { to: '/zhen-jiugong', symbol: '▦', title: '九宫阵', desc: '三阶洛书幻方，横竖斜八条线各十五；九宫数与卦位可核，八门八风后世术数。' },
]

/** 洪荒小说招牌二阵入口卡：星斗与都天，非数术序列，属演义设定。 */
const ZHEN_NOVEL = [
  { to: '/zhen-xingdou', symbol: '✦', title: '周天星斗大阵', desc: '内盘 365 星，按《汉书·律历志》汉制二十八宿宿度布算，日月绕眼、河图洛书镇眼。' },
  { to: '/zhen-dutian', symbol: '⚔', title: '十二都天神煞大阵', desc: '外盘十二宫，十一位祖巫环布、戌位虚置天门；点齐十二宫则都天齐聚，凝盘古真身。' },
]

/**
 * 阵法入口卡：符号 + 阵名 + 一句考据 + 进入链接。
 * @param {{c: {to: string, symbol: string, title: string, desc: string}}} props 入口卡数据
 * @returns {JSX.Element} 入口卡节点
 */
function ZhenCard({ c }) {
  return (
    <Link to={c.to} className="zhen-overview__card">
      <span className="zhen-overview__symbol" aria-hidden>{c.symbol}</span>
      <b className="zhen-overview__title">{c.title}</b>
      <span className="zhen-overview__desc">{c.desc}</span>
      <span className="zhen-overview__go">进入演武场 →</span>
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
      subtitle="数术序列一元 → 两仪 → 三才 → 四象 → 五行 → 六道 → 七星 → 八卦 → 九宫共九阵，皆可上溯先秦两汉与佛典原文；另有洪荒小说的招牌二阵（周天星斗 / 十二都天神煞）。点下方任一阵法进入独立演武场，或阅读下方考据。"
      accent="accent"
      shine
      gap="xl"
      actions={<><NewMark route="/honghuang" /><BackButton /></>}
    >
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

/* =====================================================================
   阵法总览清单（共享常量）
   ---------------------------------------------------------------------
   十一阵的路由、符号、中文名、强调色与分组，供「阵法穿梭」导航
   （FormationNav）与总览页复用，避免散落硬编码。
   顺序即「数术序列一元 → 九宫」九阵（group: 'sequence'），
   后接洪荒招牌二阵（group: 'novel'）。
   ===================================================================== */

/**
 * 阵法清单：十一阵全部入口。
 * @type {Array<{to: string, symbol: string, title: string, accent: string, group: 'sequence'|'novel'}>}
 */
export const ZHEN_LIST = [
  { to: '/zhen-yiyuan', symbol: '◉', title: '一元阵', accent: '#a78bfa', group: 'sequence' },
  { to: '/zhen-liangyi', symbol: '☯', title: '两仪阵', accent: '#818cf8', group: 'sequence' },
  { to: '/zhen-sancai', symbol: '△', title: '三才阵', accent: '#34d399', group: 'sequence' },
  { to: '/zhen-sixiang', symbol: '✧', title: '四象阵', accent: '#22d3ee', group: 'sequence' },
  { to: '/zhen-wuxing', symbol: '⬡', title: '五行阵', accent: '#fb923c', group: 'sequence' },
  { to: '/zhen-liudao', symbol: '☸', title: '六道阵', accent: '#c084fc', group: 'sequence' },
  { to: '/zhen-qixing', symbol: '✶', title: '七星阵', accent: '#fbbf24', group: 'sequence' },
  { to: '/zhen-bagua', symbol: '☷', title: '八卦阵', accent: '#60a5fa', group: 'sequence' },
  { to: '/zhen-jiugong', symbol: '▦', title: '九宫阵', accent: '#2dd4bf', group: 'sequence' },
  { to: '/zhen-xingdou', symbol: '✦', title: '周天星斗大阵', accent: '#e879f9', group: 'novel' },
  { to: '/zhen-dutian', symbol: '⚔', title: '十二都天神煞大阵', accent: '#f87171', group: 'novel' },
]

/** 数术序列九阵（一元 → 九宫）。 */
export const ZHEN_SEQUENCE = ZHEN_LIST.filter((z) => z.group === 'sequence')

/** 洪荒招牌二阵（周天星斗 / 十二都天）。 */
export const ZHEN_NOVEL = ZHEN_LIST.filter((z) => z.group === 'novel')

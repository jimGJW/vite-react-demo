/**
 * creativeData.js · 创意实验室页静态数据
 * ===============================================================
 * 存放四个动效演示区的展示文案：TYPE_LINES（打字机行）、SPOTLIGHT_CARDS
 * （指针光斑卡）、FLIP_CARDS（翻转卡）、RIPPLE_BUTTONS（涟漪按钮）。
 * 数据来源：内置常量，仅演示用途，无外部请求。
 * 使用方式：CreativeLab/index.jsx 各动效小节按需取用。
 */
export const TYPE_LINES = [
  'React 19 · Vite · antd 5',
  '三个项目 · 一套设计令牌',
  '创意 demo 也要能跑得起来才算数',
]

export const SPOTLIGHT_CARDS = [
  { title: '指针事件', desc: 'pointermove 同时覆盖鼠标与触控' },
  { title: 'CSS 变量', desc: 'JS 只写两个数，渲染交给合成层' },
  { title: '零重排', desc: '光斑是渐变层，不改动布局' },
]

export const FLIP_CARDS = [
  { front: '正面 · Hooks', back: '背面 · useEffect / useRef' },
  { front: '正面 · 渲染', back: '背面 · React.memo + useMemo' },
  { front: '正面 · 并发', back: '背面 · useTransition / useDeferredValue' },
]

export const RIPPLE_BUTTONS = [
  { label: '点我看涟漪 1', tone: 'green' },
  { label: '点我看涟漪 2', tone: 'blue' },
  { label: '点我看涟漪 3', tone: 'amber' },
]


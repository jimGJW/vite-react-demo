/**
 * 菜单定位器 · 单测（零依赖）
 * 覆盖 src/layouts/navLocate.js 的纯函数 + Layout.jsx / MenuLocator 的接线约束。
 *
 * 为什么值得单测：定位器的价值全在「点一下能不能真的找到那个菜单」。
 * 三处一旦被改坏都不会让构建失败，只会让用户点了没反应：
 *   ① 摊平逻辑漏掉深层条目 / 把分隔符也当成可点目标；
 *   ② 祖先链算错 → 折叠的分组不展开，目标项仍藏在里面；
 *   ③ 面板分组标题与路由条目的面包屑对不上 → 同一条目在面板里散成两组。
 * 这里把结构锁死。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { eq, ok, deepEq, length } from './harness.mjs'
import {
  flattenNavItems, findNavEntry, routeEntries, countNavLeaves,
  pushNavRecent, paletteGroupTitle, NAV_RECENT_LIMIT, NAV_RECENT_KEY,
} from '../../src/layouts/navLocate.js'
import {
  matchHotkey, DEFAULT_HOTKEY, LOCATOR_HOTKEY,
} from '../../src/components/CommandPalette/hotkey.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

/* —— 构造一棵贴近真实侧边栏的菜单树（含分隔符 / 三层嵌套 / 子应用 key）—— */
const MENU = [
  { key: '/', label: '首页' },
  {
    key: 'group-zhen',
    label: '阵法',
    children: [
      { key: '/honghuang', label: '洪荒总览' },
      {
        key: 'group-zhen-seq',
        label: '数术序列',
        children: [
          { key: '/zhen-bagua', label: '八卦' },
          { key: '/zhen-wuxing', label: '五行' },
        ],
      },
      { key: '__sep-zhen-novel__', disabled: true, label: '小说阵法' },
    ],
  },
  {
    key: 'group-micro',
    label: '子应用',
    children: [
      { key: 'micro:vue:/kit', label: 'Vue 工具箱' },
      { key: 'micro:angular:/kit', label: 'Angular 工具箱' },
    ],
  },
]

export default [
  ['摊平：分隔符不进清单，分组与路由都产出条目', () => {
    const entries = flattenNavItems(MENU)
    ok(!entries.some((e) => e.key.startsWith('__sep-')), '分隔符不应出现在定位清单里')
    ok(entries.some((e) => e.key === 'group-zhen' && e.type === 'group'), '应产出分组条目')
    ok(entries.some((e) => e.key === '/zhen-bagua' && e.type === 'route'), '应产出路由条目')
    /* 清单里不能出现同名重复 key */
    const keys = entries.map((e) => e.key)
    eq(new Set(keys).size, keys.length, '定位清单的 key 应唯一')
  }],

  ['摊平：三层嵌套的深层条目带完整祖先链与面包屑', () => {
    const entries = flattenNavItems(MENU)
    const bagua = findNavEntry(entries, '/zhen-bagua')
    ok(bagua, '应能按 key 找到 /zhen-bagua')
    eq(bagua.type, 'route')
    deepEq(bagua.ancestors, ['group-zhen', 'group-zhen-seq'], '祖先分组链应完整')
    deepEq(bagua.breadcrumb, ['阵法', '数术序列'], '面包屑应是分组名链')
  }],

  ['摊平：顶层路由无祖先链，分组条目只带父级祖先', () => {
    const entries = flattenNavItems(MENU)
    const home = findNavEntry(entries, '/')
    deepEq(home.ancestors, [])
    deepEq(home.breadcrumb, [])
    const seq = findNavEntry(entries, 'group-zhen-seq')
    deepEq(seq.ancestors, ['group-zhen'])
    deepEq(seq.breadcrumb, ['阵法'])
  }],

  ['摊平：分组条目的 leafCount 统计其下可跳转条目数', () => {
    const entries = flattenNavItems(MENU)
    const zhen = findNavEntry(entries, 'group-zhen')
    /* 洪荒总览 + 八卦 + 五行 = 3（分隔符不计） */
    eq(zhen.leafCount, 3)
    eq(countNavLeaves(MENU), 6)
    eq(countNavLeaves([]), 0)
  }],

  ['摊平：子应用动态菜单（micro: 前缀）同样被收录', () => {
    const entries = flattenNavItems(MENU)
    const vue = findNavEntry(entries, 'micro:vue:/kit')
    ok(vue, '应能定位子应用菜单项')
    eq(vue.type, 'route')
    deepEq(vue.ancestors, ['group-micro'])
    eq(routeEntries(entries).length, 6)
  }],

  ['面板分组标题：分组项与同组路由项落在同一组（标题可合并）', () => {
    const entries = flattenNavItems(MENU)
    /* 分组条目用「面包屑 + 自身名」，路由条目用「面包屑」—— 两者应相等 */
    const seq = findNavEntry(entries, 'group-zhen-seq')
    const bagua = findNavEntry(entries, '/zhen-bagua')
    eq(paletteGroupTitle(seq), paletteGroupTitle(bagua), '分组与其子路由应同组')
    eq(paletteGroupTitle(seq), '阵法 › 数术序列')
    /* 顶层路由归到兜底组 */
    eq(paletteGroupTitle(findNavEntry(entries, '/')), '顶层')
  }],

  ['最近访问：去重置顶、超出上限截断', () => {
    let list = []
    list = pushNavRecent('/a', list)
    list = pushNavRecent('/b', list)
    list = pushNavRecent('/a', list)
    deepEq(list, ['/a', '/b'], '重复项应置顶而不是重复出现')
    for (let i = 0; i < NAV_RECENT_LIMIT + 5; i += 1) list = pushNavRecent(`/p${i}`, list)
    eq(list.length, NAV_RECENT_LIMIT, '应按上限截断')
    eq(list[0], `/p${NAV_RECENT_LIMIT + 4}`)
  }],

  ['最近访问：空 key 不入列', () => {
    deepEq(pushNavRecent('', ['/a']), ['/a'])
    deepEq(pushNavRecent(null, []), [])
  }],

  ['接线：Layout 挂了定位器并接上四件套动作', () => {
    const layout = read('src/layouts/Layout.jsx')
    ok(layout.includes("import MenuLocator from '@components/MenuLocator'"), 'Layout 须引入 MenuLocator')
    ok(layout.includes('<MenuLocator'), 'Layout 须渲染 MenuLocator')
    ok(layout.includes('handleLocate'), 'Layout 须实现定位动作')
    /* 定位要同时做四件事，缺一件用户都会觉得「没定位到」 */
    ok(layout.includes("setSidebarMode('expanded')"), '定位须保证侧边栏是展开态')
    ok(layout.includes("setNavQuery('')"), '定位须清掉搜索词')
    ok(layout.includes('entry.ancestors'), '定位须展开祖先分组')
    ok(layout.includes('scrollIntoView'), '定位须把目标项滚动到眼前')
    ok(layout.includes('menu-locate-flash'), '定位须给目标项加闪烁高亮类名')
  }],

  ['接线：定位器用 ⌘⇧K，与命令面板演示页的 ⌘K 互不干扰', () => {
    const locator = read('src/components/MenuLocator/MenuLocator.jsx')
    ok(locator.includes('LOCATOR_HOTKEY'), '定位器须引用共用的键位真源')
    ok(locator.includes("@components/CommandPalette/hotkey.js"), '键位真源须在 CommandPalette 目录内')
    const palette = read('src/components/CommandPalette/CommandPalette.jsx')
    ok(palette.includes('matchHotkey'), 'CommandPalette 须走统一的快捷键匹配')
    ok(palette.includes("from './hotkey.js'"), 'CommandPalette 须从 hotkey.js 引入匹配逻辑')
  }],

  ['快捷键：⌘K 只开命令面板，⌘⇧K 只开定位器', () => {
    const cmdK = { key: 'k', metaKey: true, shiftKey: false }
    const cmdShiftK = { key: 'k', metaKey: true, shiftKey: true }
    const ctrlK = { key: 'k', ctrlKey: true, shiftKey: false }
    /* 命令面板的 ⌘K */
    ok(matchHotkey(cmdK, DEFAULT_HOTKEY), '⌘K 命中命令面板')
    ok(!matchHotkey(cmdShiftK, DEFAULT_HOTKEY), '⌘⇧K 不命中命令面板（否则两层面板会叠着弹）')
    /* 定位器的 ⌘⇧K */
    ok(matchHotkey(cmdShiftK, LOCATOR_HOTKEY), '⌘⇧K 命中定位器')
    ok(!matchHotkey(cmdK, LOCATOR_HOTKEY), '⌘K 不命中定位器')
    /* Ctrl 等价于 ⌘；大小写不敏感；不带修饰键不命中 */
    ok(matchHotkey(ctrlK, DEFAULT_HOTKEY), 'Ctrl+K 等价于 ⌘K')
    ok(matchHotkey({ key: 'K', metaKey: true }, DEFAULT_HOTKEY), '大小写不敏感')
    ok(!matchHotkey({ key: 'k' }, DEFAULT_HOTKEY), '裸按 k 不命中')
    ok(!matchHotkey({ key: 'j', metaKey: true }, DEFAULT_HOTKEY), '别的键不命中')
  }],

  ['DOM 契约：rc-menu 的 data-menu-id 形如 ${uuid}-${key}（定位靠后缀反查）', () => {
    /* 这三条是「定位器能不能找到那一项」的根基：
       rc-menu 升级若改了 data-menu-id 的格式或宿主元素，这里立刻变红。 */
    const idCtx = read('node_modules/rc-menu/es/context/IdContext.js')
    ok(/uuid[^\n]*"-"/.test(idCtx) && /eventKey/.test(idCtx),
      'rc-menu 的 data-menu-id 必须是 ${uuid}-${key} 形式')
    const item = read('node_modules/rc-menu/es/MenuItem.js')
    ok(item.includes('"data-menu-id"'), 'MenuItem 必须输出 data-menu-id')
    ok(item.includes('component: "li"'), 'MenuItem 宿主是 li')
    ok(item.includes('ant-menu-item') || item.includes('itemCls'), 'MenuItem 宿主带 ant-menu-item 类')
    const sub = read('node_modules/rc-menu/es/SubMenu/index.js')
    ok(sub.includes('"-title"'), 'SubMenu 宿主是 .ant-menu-submenu-title（不是 li）')
    /* uuid 在挂载后的 effect 里才赋值 —— SSR 下没有该属性属正常，浏览器里有 */
    const uuid = read('node_modules/rc-menu/es/hooks/useUUID.js')
    ok(uuid.includes('setUUID') && uuid.includes('useEffect'), 'uuid 在 mount effect 后赋值')
  }],

  ['DOM 契约：高亮类加在带 data-menu-id 的元素上，两种宿主都能被同一条 CSS 命中', () => {
    const scss = read('src/layouts/Layout.scss')
    ok(scss.includes('.menu-locate-flash'), 'Layout.scss 须有高亮样式')
    /* 选择器必须是「带类的元素本身」而不是它的子节点：
       路由项宿主是 li.ant-menu-item（子节点结构不存在），分组项宿主是 div.ant-menu-submenu-title */
    ok(/\.app-shell \.sidebar-menu \.menu-locate-flash\s*\{/.test(scss),
      '高亮选择器须作用在带 data-menu-id 的元素自身')
    ok(!/menu-locate-flash\s*>\s*\./.test(scss), '高亮选择器不应写成子节点选择器（li 自身就是 .ant-menu-item）')
  }],

  ['接线：定位器不含菜单业务数据，菜单真源仍是 Layout 的 navItems', () => {
    const locator = read('src/components/MenuLocator/MenuLocator.jsx')
    ok(locator.includes('props.entries') || locator.includes('entries = []'), '定位器须由外部传入条目清单')
    /* 不许把菜单写死在组件里 */
    ok(!/label:\s*['"][^'"]{2,}['"]/.test(locator.split('toCommand')[0].replace(/\/\*[\s\S]*?\*\//g, '')), '定位器不应写死菜单文案')
  }],

  ['守卫：最近访问持久化键唯一', () => {
    eq(NAV_RECENT_KEY, 'app.nav.recent.v1')
  }],

  ['侧栏手风琴：顶层分组一次只展开一个，嵌套子分组不受限', () => {
    const layout = read('src/layouts/Layout.jsx')
    ok(/const accordionKeys = \(keys, primaryTop\) =>/.test(layout), '缺少手风琴收口函数（需支持嵌套子分组）')
    ok(layout.includes('const DEFAULT_OPEN_KEYS = [NAV_GROUP_KEYS[0]]'), '默认仍是全展开')
    ok(layout.includes('openKeys: accordionKeys('), '持久化 openKeys 未收敛')
    ok(layout.includes('setOpenKeys(accordionKeys(next, added[added.length - 1]))'), '点击展开未走手风琴')
    ok(layout.includes('onOpenChange={onMenuOpenChange}'), 'Menu 未接入手风琴回调')
    ok(layout.includes('accordionKeys(merged, legacyAutoOpenKeys[0] ?? microAutoOpenKeys[0])'),
      '当前页分组自动展开时未收起其它分组')
    /* 搜索 / 版本筛选时仍强制展开全部分组，否则命中项藏在折叠里等于没筛到 */
    ok(layout.includes('collectGroupKeys(navItems), ...collectGroupKeys(microMenuItems)'), '筛选态全展开被误删')
  }],
]

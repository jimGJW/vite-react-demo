/* SSR 渲染冒烟：借 Vite 的 SSR 管线把页面真实渲染一遍，验证「模块能加载 + 组件树能挂 + 关键内容在位」。
   ── 补的正是 vite build 的盲区：build 只做静态编译，跑不出 Hook 误用、Context 缺失、
      SSR 期访问浏览器 API 这类运行时问题。
   跑法：npm run test:ssr
   新增页面时在 targets 里追加一行；仅适合不依赖浏览器专属 API（window / document 直用）的页面。 */
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

const targets = [
  [
    'ReactHooksDemo 主页',
    '/src/pages/ReactHooksDemo/index.jsx',
    ['React 核心 API 与 19 新特性', 'createContext', 'useContext', 'useMemo', 'useCallback'],
  ],
  [
    'ContextCase 综合案例',
    '/src/pages/ReactHooksDemo/ContextCase.jsx',
    ['第 1 层', '第 2 层', '第 3 层', 'memo 挡得住 props'],
  ],
  [
    'ApiBasics 逐个 API',
    '/src/pages/ReactHooksDemo/ApiBasics.jsx',
    ['createContext 使用方法', 'useContext 使用方法', 'useMemo 使用方法', 'useCallback 使用方法', '已渲染'],
  ],
  [
    'NewFeatures 新特性',
    '/src/pages/ReactHooksDemo/NewFeatures.jsx',
    ['useOptimistic', 'useActionState', 'useDeferredValue', 'useSyncExternalStore', 'useEffectEvent', 'ref 现在就是一个普通 prop'],
  ],
  /* 创意分组三页：都是 canvas + rAF 的重交互页，SSR 能否安全渲染是首要回归点
     （window / document 只能出现在 effect 或事件回调里）。
     第 4 项 opts.router=true 表示该页内部用了 <Link>/<NavLink>，得套一层 MemoryRouter 才能脱离路由树渲染。 */
  [
    'CreativeLab 创意实验室',
    '/src/pages/CreativeLab/index.jsx',
    ['创意实验室', '粒子星轨', '打字机', '聚光卡片', '3D 翻转卡片', '涟漪按钮', '磁性按钮'],
    { router: true },
  ],
  [
    'DataVizLab 可视化实验室',
    '/src/pages/DataVizLab/index.jsx',
    ['可视化实验室', '力导向关系图', '螺旋词云', '热力矩阵', '拖动任一节点可手动摆位'],
  ],
  [
    'OrbitLab 星际轨道',
    '/src/pages/OrbitLab/index.jsx',
    /* 后三项是把「数据来自 Python 生成器」钉在回归里：一旦哪天把 ORBIT_DATA 换成手写常量就会红 */
    ['星际轨道', '开普勒', '已锁定', '地球', '偏心率', '回到历元', 'orbit-data.py', 'JPL', '日心距'],
  ],
  [
    'TimelineBoard 时间版本（三位一体动画 + 数据源时间档案）',
    '/src/pages/TimelineBoard/index.jsx',
    /* 钉住：标题、三位一体、三看板名、三方数据总结、以及"数据源总数"统计（= 列源数）。
       这一项专门回归「BOARDS 源键与三个 useXxxData hook 返回键对齐」——一旦写错键名
       （如把 ghg 写成 co2），boardHealth 里 states.filter(s => s.data) 会抛
       Cannot read properties of undefined，renderToString 直接炸，CI 立刻红。
       注：本页只总结深空/地球/海洋的数据现状，不再展示功能版本时间轴，
       所以这里断言的是「三方数据总结」而不是旧的版本文案。 */
    ['时空档案', '三位一体', '深空', '地球', '海洋', '三方数据总结', '数据源总数'],
    { router: true },
  ],
  [
    'Playground 创意 Playground',
    '/src/pages/Playground/index.jsx',
    /* 钉住全部 7 个分组标题 + 每组抽一个 demo、以及数据来源：
       防止「页面还在，但 demo 列表被清空 / 分组表写歪 / 换成占位符」。
       注意不能断言「82 个 · 7 组」这种跨文本节点的串 —— renderToString 会在中间插 <!-- --> */
    ['创意 Playground', '全部 demo', '场与流体', '元胞自动机与自组织', '天体与力学',
      '几何与图案', '粒子与渲染', '分形与数学', '数值与优化',
      '流场丝绸', '鸟群 Boids', '反应扩散图灵斑图', '兰顿蚂蚁', '分形山脉',
      '曼德博集合', '弹簧布料', 'src/creative/', '重播',
      '烟雾平流', '卡门涡街', '极光', '森林火灾', '霍曼转移轨道', '交通流与幽灵堵车',
      '希尔伯特曲线', '莫尔条纹', '光线步进', '半调网点', '牛顿分形', '逻辑斯蒂映射与倍周期',
      '排序算法可视化', '插值 vs 拟合', '幂迭代求主特征值', '蚁群算法解 TSP', '地形剖切'],
  ],
  [
    'UtilsDemo 小功能集',
    '/src/pages/UtilsDemo/index.jsx',
    /* 钉住标题 + 默认分类（频率控制）的三张卡 + 侧边分类名。
       这一项专门回归「Demos.jsx 拆成 12 个文件后的导入是否齐全」——
       少 import 一个分组、或把分类 render 指向不存在的组件，renderToString 会直接炸。 */
    ['小功能集 Utils', '频率控制', 'useDebounce · 防抖值', 'useThrottle · 节流值',
      'retry / sleep · 异步重试', '格式化 · 脱敏', '数组 · 对象', '树结构', '新增 Hook'],
  ],
  /* 阵法十一页：每页都注入了 FormationNav（用到 useLocation / useNavigate），
     必须套一层 MemoryRouter 才能脱离路由树 SSR 渲染。
     全部断言「阵法穿梭 / 上一阵 / 下一阵」通用导航文案 + 本阵标题；
     任一阵渲染失败（Hook 误用 / 访问浏览器 API）都会让 renderToString 直接炸。 */
  [
    'ZhenYiyuan 一元阵',
    '/src/pages/ZhenYiyuan/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '一元阵'],
    { router: true },
  ],
  [
    'ZhenLiangyi 两仪阵',
    '/src/pages/ZhenLiangyi/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '两仪阵'],
    { router: true },
  ],
  [
    'ZhenSancai 三才阵',
    '/src/pages/ZhenSancai/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '三才阵'],
    { router: true },
  ],
  [
    'ZhenSixiang 四象阵',
    '/src/pages/ZhenSixiang/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '四象阵'],
    { router: true },
  ],
  [
    'ZhenWuxing 五行阵',
    '/src/pages/ZhenWuxing/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '五行阵'],
    { router: true },
  ],
  [
    'ZhenLiudao 六道阵',
    '/src/pages/ZhenLiudao/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '六道阵'],
    { router: true },
  ],
  [
    'ZhenQixing 七星阵',
    '/src/pages/ZhenQixing/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '七星阵'],
    { router: true },
  ],
  [
    'ZhenBagua 八卦阵',
    '/src/pages/ZhenBagua/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '八卦阵'],
    { router: true },
  ],
  [
    'ZhenJiugong 九宫阵',
    '/src/pages/ZhenJiugong/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '九宫阵'],
    { router: true },
  ],
  [
    'ZhenXingdou 周天星斗大阵',
    '/src/pages/ZhenXingdou/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '周天星斗大阵'],
    { router: true },
  ],
  [
    'ZhenDutian 十二都天神煞大阵',
    '/src/pages/ZhenDutian/index.jsx',
    ['阵法穿梭', '上一阵', '下一阵', '十二都天神煞大阵'],
    { router: true },
  ],
  [
    'ZhenWar 洪荒战场',
    '/src/pages/ZhenWar/index.jsx',
    ['洪荒战场', '预设战役', '空间甲', '空间乙', '巫妖大战'],
    { router: true },
  ],
  /* 三部曲文明谱：钉住标题、五大分区、真实纪元名与契谱 / 前史器物，
     顺带回归「10 段纪元 / 32 局事件全在 DOM 内」不被折叠成懒加载空壳。 */
  [
    'Trilogy 遮天·完美三部曲文明谱',
    '/src/pages/Trilogy/index.jsx',
    ['遮天 · 完美三部曲文明谱', '体系标尺', '纪元谱', '境界战力', '器物文明', '铸器契谱', '母气铸鼎', '文明对读', '仙古纪元', '三世铜棺', '独断万古'],
    { router: true },
  ],
]

let failed = 0
for (const [name, path, expects, opts] of targets) {
  try {
    const mod = await server.ssrLoadModule(path)
    const page = createElement(mod.default)
    const html = renderToString(opts?.router ? createElement(MemoryRouter, null, page) : page)
    const missing = expects.filter((token) => !html.includes(token))
    if (missing.length) {
      failed += 1
      console.log(`✗ ${name} — HTML ${html.length} 字符，缺失内容: ${missing.join(' / ')}`)
    } else {
      console.log(`✓ ${name} — HTML ${html.length} 字符，${expects.length} 项内容断言通过`)
    }
  } catch (err) {
    failed += 1
    console.log(`✗ ${name} — ${err.message.split('\n')[0]}`)
  }
}

await server.close()
console.log(failed === 0 ? '\nSSR 冒烟全部通过' : `\n有 ${failed} 项失败`)
process.exit(failed === 0 ? 0 : 1)

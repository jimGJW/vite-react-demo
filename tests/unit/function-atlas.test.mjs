/**
 * 函数图谱 · 索引产物与纯计算层单测（零依赖）
 * 覆盖 public/data/function-index.json 与 src/lib/functions/functionIndex.js。
 *
 * 为什么这值得单测：索引是构建期扫描出来的，源码改了但忘了重跑 build:fn-index，
 * 页面不会报错、只会「静静地旧」。所以这里钉两类不变量：
 *   1. 产物结构——字段齐备、kind 合法、group 与 file 自洽、无重复条目；
 *   2. 扫描口径——模板串里的示例代码不能被当成真函数收进来（否则图谱会出现
 *      一堆根本不存在的条目），用几个「只存在于示例代码里」的名字反向断言。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  KIND_ORDER,
  KIND_LABEL_KEYS,
  buildGroups,
  buildKinds,
  filterFunctions,
  matchKeyword,
  previewCode,
  previewTarget,
  signatureOf,
  sortFunctions,
  summarize,
} from '../../src/lib/functions/functionIndex.js'
import { eq, ok, length } from './harness.mjs'

const HUB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const PRODUCT = path.join(HUB, 'public/data/function-index.json')

const raw = JSON.parse(fs.readFileSync(PRODUCT, 'utf8'))
const ALL = raw.functions

/** 源码分片目录（构建期把完整源码按目录切到 function-code/<shard>.json） */
const CODE_DIR = path.join(HUB, 'public/data/function-code')
/** 读取某目录分片（同步，仅测试用）：codeKey → 完整源码 */
function loadShard(shard) {
  return JSON.parse(fs.readFileSync(path.join(CODE_DIR, `${shard}.json`), 'utf8'))
}
/** 函数记录 → 分片内键（与 useFunctionIndex.codeKeyOf 同口径） */
function codeKeyOf(f) {
  return `${f.file}#${f.line}#${f.name}`
}
/** 从分片取完整源码（按 shard 缓存，避免重复读盘） */
const _codeCache = new Map()
function getCode(f) {
  if (!_codeCache.has(f.shard)) _codeCache.set(f.shard, loadShard(f.shard))
  return _codeCache.get(f.shard)[codeKeyOf(f)] || ''
}

/** 只出现在模板串示例代码里、不该被当成真函数的名字（pages/Compare/State 的 vueCode 里） */
const EXAMPLE_ONLY_NAMES = ['provideCart']
/** 与示例同名的真函数：用来反向证明「排除没有做过头」 */
const REAL_SAME_NAME = { name: 'useCart', file: 'pages/Compare/State/index.jsx', line: 27 }

export default [
  ['产物可读且字段结构完整', () => {
    eq(raw.root, 'src')
    ok(raw.fileCount > 400, `扫描文件数偏少：${raw.fileCount}`)
    ok(Array.isArray(ALL), 'functions 应为数组')
    eq(raw.count, ALL.length, 'count 与数组长度不一致')
    ok(ALL.length > 2000, `函数总数偏少：${ALL.length}`)
  }],

  ['每条记录字段齐备、kind 合法、group 与 file 自洽', () => {
    const kinds = new Set(KIND_ORDER)
    for (const f of ALL) {
      ok(typeof f.name === 'string' && f.name.length > 0, `缺少 name: ${JSON.stringify(f)}`)
      ok(typeof f.file === 'string' && f.file.length > 0, `缺少 file: ${f.name}`)
      ok(Number.isInteger(f.line) && f.line > 0, `line 非法: ${f.name}`)
      ok(kinds.has(f.kind), `未知 kind: ${f.kind}（${f.file}）`)
      ok(typeof f.params === 'string', `params 非字符串: ${f.name}`)
      ok(typeof f.doc === 'string', `doc 非字符串: ${f.name}`)
      ok(typeof f.preview === 'string' && f.preview.trim().length > 0, `preview 缺失或为空: ${f.name}`)
      ok(typeof f.shard === 'string' && f.shard.length > 0, `shard 缺失: ${f.name}`)
      ok(typeof f.code === 'undefined', `轻量索引不应再内嵌完整 code（应移到分片）: ${f.name}`)
      ok(KIND_LABEL_KEYS[f.kind], `kind ${f.kind} 缺少 i18n 标签键`)
      const dir = f.file.includes('/') ? f.file.slice(0, f.file.lastIndexOf('/')) : '(root)'
      eq(f.group, dir, `group 与 file 不自洽：${f.file}`)
    }
  }],

  ['无重复条目（同一文件同行同名只出现一次）', () => {
    const seen = new Set()
    const dup = []
    for (const f of ALL) {
      const key = `${f.file}:${f.line}:${f.name}`
      if (seen.has(key)) dup.push(key)
      seen.add(key)
    }
    length(dup, 0)
  }],

  ['每条记录都带中文名 cnName，且非空（绝不返回空串）', () => {
    for (const f of ALL) {
      ok(typeof f.cnName === 'string', `cnName 非字符串：${f.name}`)
      ok(f.cnName.trim().length > 0, `cnName 为空：${f.file}:${f.name}`)
    }
  }],

  ['cnName 对常见函数给出可读的中文名', () => {
    const home = ALL.find((f) => f.name === 'loadHome' && f.file === 'App.jsx')
    ok(home, '应有 loadHome')
    ok(home.cnName.includes('加载'), `loadHome 中文名应含「加载」：${home.cnName}`)
    const submit = ALL.find((f) => f.name === 'handleSubmit')
    if (submit) ok(submit.cnName.includes('处理'), `handleSubmit 应含「处理」：${submit.cnName}`)
    const st = ALL.find((f) => f.name === 'useState')
    if (st) ok(st.cnName.includes('使用'), `useState 应含「使用」：${st.cnName}`)
  }],

  ['matchKeyword 也能按中文名命中（五路检索之一）', () => {
    const home = ALL.find((f) => f.name === 'loadHome' && f.file === 'App.jsx')
    ok(matchKeyword(home, '加载'), '按中文名「加载」应命中 loadHome')
    ok(matchKeyword(home, home.cnName), '按完整中文名应命中')
    ok(!matchKeyword(home, '中文名不存在的关键词zzz'), '无关中文不应命中')
  }],

  ['不收模板串里的示例代码（示例名一个都不该出现）', () => {
    const leaked = ALL.filter((f) => EXAMPLE_ONLY_NAMES.includes(f.name)).map((f) => `${f.file}:${f.name}`)
    length(leaked, 0)
  }],

  ['排除没有做过头：与示例同名的真函数仍在索引里', () => {
    const hit = ALL.find(
      (f) => f.name === REAL_SAME_NAME.name && f.file === REAL_SAME_NAME.file && f.line === REAL_SAME_NAME.line,
    )
    ok(hit, `真函数 ${REAL_SAME_NAME.file}:${REAL_SAME_NAME.line} ${REAL_SAME_NAME.name} 被误排除`)
  }],

  ['每条记录都带行内预览 preview，且内容正确（方法体首行 / 指向型给模块内容）', () => {
    const noPrev = ALL.filter((f) => !f.preview || !f.preview.trim()).map((f) => `${f.file}:${f.name}`)
    length(noPrev, 0)
    /* 非指向型：预览首行应是该函数的定义行（含函数名） */
    const bad = ALL.filter((f) => !f.target && !f.preview.split('\n')[0].includes(f.name)).map((f) => `${f.file}:${f.name}`)
    length(bad, 0)
    /* 指向型：预览不应再是那句 import，要给模块内容（摘要或函数名） */
    const targetBad = ALL.filter((f) => f.target && f.preview.includes('import(')).map((f) => `${f.file}:${f.name}`)
    length(targetBad, 0)
    /* 预览应被截断到合理长度，不让轻量索引被撑大 */
    const tooLong = ALL.filter((f) => f.preview.length > 400).map((f) => `${f.file}:${f.name}`)
    length(tooLong, 0)
  }],

  ['源码长度标记自洽：节选标记为 0，且分片里的完整源码与元数据一致', async () => {
    /* 完整源码已移到 function-code/<shard>.json 按需加载，这里抽样校验元数据与分片自洽 */
    const sample = ALL.slice(0, 80)
    for (const f of sample) {
      ok(typeof f.codeTruncated === 'boolean', `codeTruncated 非法：${f.name}`)
      ok(Number.isInteger(f.codeLines) && f.codeLines > 0, `codeLines 非法：${f.name}`)
      ok(Number.isInteger(f.codeTotalLines) && f.codeTotalLines >= f.codeLines, `totalLines < lines：${f.name}`)
      const map = loadShard(f.shard)
      const code = map[codeKeyOf(f)]
      ok(typeof code === 'string' && code.length > 0, `分片缺失 ${f.name} 的源码（${f.shard}）`)
      ok(code.split('\n').length >= f.codeLines, `分片源码行数少于 codeLines：${f.name}`)
      /* 节选标记必须为 false —— 页面要完整方法体而非引用地址，故不允许节选 */
      eq(f.codeTruncated, false, `不应出现节选：${f.name}`)
      eq(code.endsWith('…') || code.length > 24000, f.codeTruncated, `分片截断标记与实际不符：${f.name}`)
    }
  }],

  ['组件（component）类一律给出完整函数体（分片内验证）', async () => {
    const comps = ALL.filter((f) => f.kind === 'component')
    ok(comps.length > 300, `组件数量偏少：${comps.length}`)
    const cut = comps.filter((f) => f.codeTruncated || f.codeLines < f.codeTotalLines)
    length(cut, 0)
    /* 组体通常最长：抽查最长的那个必须完整收尾（花括号配平 + 末尾是 }） */
    const longest = comps.slice().sort((a, b) => b.codeTotalLines - a.codeTotalLines)[0]
    ok(longest.codeTotalLines > 100, `最长组件只有 ${longest.codeTotalLines} 行，样本不足以证明覆盖`)
    const map = loadShard(longest.shard)
    const code = map[codeKeyOf(longest)]
    ok(code && code.trimEnd().endsWith('}'), `最长组件 ${longest.name} 未在花括号配平处收尾`)
  }],

  ['不允许出现「只有定义行」的残片：行尾停在续接符号上的必须已向下抓全', () => {
    /* 曾经的坑：只看花括号配平，于是 `const toggleLabel = (key) =>` 这种把函数体
       写在下一行的箭头被截成光秃秃的定义行——页面上看过去就是「只有名字没内容」。
       这里反向钉死：任何一条 code 的最后一行都不能停在 => / , / ( / [ 等续接符号上。 */
    const CONT = /(?:=>|[,+\-*/%&|^?:.<([{!=])$/
    /* 对象方法收尾是 `},` / `};` —— 那个逗号分号是分隔符不是续接，先剥掉再判。
       只剥 `,` `;`：连 `)` 一起剥会把 `.getTime()` 削成 `.getTime(` 而误报。 */
    const tail = (code) => code.split('\n').slice(-1)[0].trimEnd().replace(/[,;]+$/, '')
    const stubs = ALL.filter((f) => CONT.test(tail(getCode(f)))).map((f) => `${f.file}:${f.line} ${f.name}`)
    length(stubs, 0)
    /* 顺带钉住几个当年被截的典型，防止回退 */
    const cases = [
      { file: 'components/Assistants/QuickAssistant.jsx', name: 'toggleLabel' },
      { file: 'components/Honghuang/JiugongArray.jsx', name: 'metaLine' },
      { file: 'components/Honghuang/xingdou-data.js', name: 'branchOf' },
    ]
    for (const c of cases) {
      const f = ALL.find((x) => x.file === c.file && x.name === c.name)
      ok(f, `应收录 ${c.file} 的 ${c.name}`)
      ok(f.codeLines > 1, `${c.name} 仍只有一行（应为多行方法体）`)
    }
  }],

  ['指向型函数（函数体就是一句 import）必须解析出目标模块与具体内容', () => {
    /* 薄壳 loader 解析出本地模块后会带 target 字段，用 target 判定比翻分片里的 code 更稳 */
    const lazy = ALL.filter((f) => f.target && f.codeLines <= 1)
    ok(lazy.length > 40, `懒加载型函数偏少：${lazy.length}`)
    for (const f of lazy) {
      ok(typeof f.target === 'string', `target 字段缺失：${f.name}`)
      ok(f.target && f.target !== f.file, `target 未解析出来：${f.name} → ${f.target}`)
      ok(fs.existsSync(path.join(HUB, 'src', f.target)), `target 指向不存在的文件：${f.target}`)
      ok(Array.isArray(f.targetFns), `targetFns 非数组：${f.name}`)
      ok(f.targetFnCount >= 0, `targetFnCount 非法：${f.name}`)
      eq(Math.min(f.targetFns.length, 12), f.targetFns.length, `targetFns 超过 12 条上限：${f.name}`)
      /* 具体内容：目标模块至少要有摘要或函数清单，否则页面还是只剩一个路径 */
      ok(f.targetDoc || f.targetFns.length > 0, `${f.name} 的目标模块既无摘要也无函数清单`)
    }
    /* 抽查一个已知页面，确认拿到的确实是「内容」而不是路劲 */
    const home = ALL.find((f) => f.name === 'loadHome' && f.file === 'App.jsx')
    ok(home && home.target === 'pages/Home/index.jsx', `loadHome 目标解析错误：${home?.target}`)
    ok(home.targetFnCount > 0, 'loadHome 的目标模块应扫描到函数')
    ok(home.targetFns.includes('Home'), `loadHome 目标函数清单异常：${home.targetFns.join(',')}`)
  }],

  ['含 import 但函数体较长的函数不被误判为「引用路径」', () => {
    /* 这些函数内部虽调了 import(...)，但本身有完整逻辑（如 import('qiankun') 做
       动态加载、checkImport 校验路径），应当正常展示自己的代码，而不是被当成
       「只引用路径」的薄壳 loader。薄壳闸（body.lineCount <= 4）必须拦住它们。 */
    const suspects = ['loadMicro', 'registerAllMicroApps', 'FunctionAtlas', 'checkImport', 'loadPipeline']
    for (const n of suspects) {
      const f = ALL.find((x) => x.name === n)
      ok(f, `索引中应有 ${n}`)
      ok(!f.target && !f.targetNote, `${n} 不应被标记为指向型/动态引用（函数体有真实逻辑）`)
      ok(f.codeLines > 4, `${n} 函数体应大于 4 行（薄壳闸未生效）`)
    }
    /* 反向担保：真薄壳 loader 仍要解析出 target */
    const home = ALL.find((f) => f.name === 'loadHome' && f.file === 'App.jsx')
    ok(home.target === 'pages/Home/index.jsx', 'loadHome 仍应解析到目标模块')
  }],

  ['previewCode：列表行直接给出方法体，而不是只给引用地址', () => {
    const auth = ALL.find((f) => f.name === 'RequireAuth' && f.file === 'App.jsx')
    ok(previewCode(auth, 3).startsWith('function RequireAuth'), '预览首行应是定义行')
    eq(previewCode({ code: 'a\nb' }, 3), 'a\nb', '短函数不该加省略号')
    eq(previewCode({ code: 'a\nb\nc\nd' }, 3), 'a\nb\nc\n…', '超出行数应提示省略')
    eq(previewCode({ code: '' }, 3), '', '空源码应返回空串')
  }],

  ['previewCode 对指向型函数给模块内容，而不是那句 import 路径', () => {
    const home = ALL.find((f) => f.name === 'loadHome' && f.file === 'App.jsx')
    const pv = previewCode(home, 3)
    ok(!pv.includes("import("), `预览不该还是 import 语句：${pv}`)
    /* 要么给模块摘要，要么给函数清单——总之得是内容 */
    ok(home.targetDoc ? pv.includes(home.targetDoc.slice(0, 20)) : true, '有摘要时应出现在预览里')
    ok(pv.includes('Home'), `预览应含目标模块的函数名：${pv}`)
    /* 普通函数仍然贴源码，不能被这条规则误伤 */
    const auth = ALL.find((f) => f.name === 'RequireAuth' && f.file === 'App.jsx')
    ok(previewCode(auth, 3).startsWith('function RequireAuth'), '普通函数仍贴源码')
  }],

  ['previewTarget：摘要缺失时至少回落成模块路径与函数清单', () => {
    eq(previewTarget({ target: 'a/b.js', targetDoc: '', targetFns: [], targetFnCount: 0 }), 'a/b.js')
    eq(previewTarget({ target: 'a/b.js', targetDoc: '摘要', targetFns: ['x', 'y'], targetFnCount: 2 }), '摘要\nx · y')
    eq(previewTarget({ target: 'a/b.js', targetDoc: '摘要', targetFns: ['x'], targetFnCount: 5 }), '摘要\nx +4')
  }],

  ['源码片段能看出函数体（分片里的完整源码，不是只截到定义行）', () => {
    const auth = ALL.find((f) => f.name === 'RequireAuth' && f.file === 'App.jsx')
    ok(auth, '应能找到 App.jsx 的 RequireAuth')
    const code = getCode(auth)
    ok(code.includes('function RequireAuth'), '源码应含定义行')
    ok(code.includes('Navigate'), '源码应含函数体内容')
    ok(code.trimEnd().endsWith('}'), '源码应在花括号配平处收尾')
  }],

  ['不收测试文件', () => {
    const bad = ALL.filter((f) => f.file.includes('.test.')).map((f) => f.file)
    length(bad, 0)
  }],

  ['注释覆盖率 100%：不允许有「裸函数」漏注释', () => {
    const s = summarize(ALL)
    eq(s.coverage, 100, `覆盖率应为 100%，实际 ${s.coverage}%`)
    eq(s.withDoc, ALL.length, '带注释数应等于总数')
    const bare = ALL.filter((f) => !f.doc.trim()).map((f) => `${f.file}:${f.name}`)
    length(bare, 0)
  }],

  ['summarize / buildGroups 统计自洽', () => {
    const s = summarize(ALL)
    eq(s.total, ALL.length)
    const groups = buildGroups(ALL)
    eq(groups.reduce((n, g) => n + g.count, 0), ALL.length, '目录计数之和应等于总数')
    eq(groups.length, s.groups, '目录数不一致')
    // 降序排列
    for (let i = 1; i < groups.length; i++) {
      ok(groups[i - 1].count >= groups[i].count, '目录未按数量降序')
    }
  }],

  ['buildKinds：顺序固定按 KIND_ORDER，计数与占比自洽', () => {
    const kinds = buildKinds(ALL)
    length(kinds, KIND_ORDER.length)
    eq(kinds.map((k) => k.key).join('|'), KIND_ORDER.join('|'), '分布条色块顺序必须固定，否则会随数据跳动')
    eq(kinds.reduce((n, k) => n + k.count, 0), ALL.length, '类型计数之和应等于总数')
    const ratioSum = kinds.reduce((n, k) => n + k.ratio, 0)
    ok(Math.abs(ratioSum - 100) < 1, `占比之和应接近 100，实际 ${ratioSum}`)
    // 占比与计数一致（允许 0.1 的取整误差）
    for (const k of kinds) {
      const expect = Math.round((k.count / ALL.length) * 1000) / 10
      ok(Math.abs(k.ratio - expect) < 0.05, `${k.key} 占比与计数不符`)
    }
    eq(buildKinds([]).every((k) => k.count === 0 && k.ratio === 0), true, '空输入应全 0 且不除零')
  }],

  ['matchKeyword 四路命中：名称 / 文件 / 参数 / 注释', () => {
    const sample = ALL.find((f) => f.doc && f.params)
    ok(sample, '样本不足（需要一条同时带 params 与 doc 的记录）')
    ok(matchKeyword(sample, sample.name), '名称应命中')
    ok(matchKeyword(sample, sample.file.slice(0, 6)), '文件应命中')
    ok(matchKeyword(sample, ''), '空关键词应全部命中')
    const kw = sample.doc.slice(0, 4).trim()
    if (kw) ok(matchKeyword(sample, kw), '注释应命中')
    ok(!matchKeyword(sample, 'zzz-不存在的关键词-zzz'), '无关词不应命中')
  }],

  ['filterFunctions：类型 / 目录 / 关键词三重过滤', () => {
    const hooks = filterFunctions(ALL, { kind: 'hook' })
    ok(hooks.length > 0, '应能筛出 hook')
    ok(hooks.every((f) => f.kind === 'hook'), '筛出的不全是 hook')
    const g = ALL[0].group
    const inGroup = filterFunctions(ALL, { group: g })
    ok(inGroup.every((f) => f.group === g), '筛出的不全是该目录')
    const byName = filterFunctions(ALL, { keyword: ALL[0].name })
    ok(byName.some((f) => f.name === ALL[0].name), '按名搜索应命中自身')
  }],

  ['sortFunctions：按名称与按文件两种排序都不改原数组', () => {
    const subset = ALL.slice(0, 40)
    const snapshot = subset.map((f) => f.name).join('|')
    const byName = sortFunctions(subset, 'name')
    eq(subset.map((f) => f.name).join('|'), snapshot, '入参被改动了')
    for (let i = 1; i < byName.length; i++) {
      ok(byName[i - 1].name.localeCompare(byName[i].name) <= 0, '未按名称升序')
    }
    const byFile = sortFunctions(subset, 'file')
    length(byFile, subset.length)
  }],

  ['signatureOf 拼出 name(params)', () => {
    eq(signatureOf({ name: 'foo', params: 'a, b' }), 'foo(a, b)')
    eq(signatureOf({ name: 'bar', params: '' }), 'bar()')
  }],
]

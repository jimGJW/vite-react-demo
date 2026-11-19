/**
 * generalAnswer.js · 基础应答引擎（不管问什么，都给一份有内容的回答）
 * ===============================================================
 * 背景：旧版 agentBrain 是「5 条固定意图 + 一个兜底能力清单」。命中就念预写文案，
 * 没命中就回一句「这个问题我暂时没有对应的数据源」——演示里等于**不回答**。
 * 这一层把兜底换成一套可复用的基础能力：任何输入都走同一条流水线，
 * 产出的仍然是「语义化答案」，两个协议的 builder 一行都不用改。
 *
 * 一条输入的流水线（全部是纯函数，无网络、无随机、无时间依赖，因此可单测）：
 *
 *   raw ──清洗 / 截长──▶ 主题词、数字、字符数
 *        ──安全算式解析──▶ 确定性计算（四则 + 括号，不用 eval）
 *        ──问法路由──────▶ 10 类框架之一（方案 / 归因 / 对比 / 决策 / 清单 / 解释 / 盘点 / 闲聊 / 计算 / 综合）
 *        ──框架填充──────▶ 4 条贴题的可执行要点 + 前提边界 + 可继续追问的方向
 *        ──组装──────────▶ answer：steps / tool / text / state / patch / artifacts / ui
 *
 * 三条刻意守住的边界（讲给学习的人听，比文案本身更重要）：
 *   1. **不编数据**：没有业务数据源，就明说「这是通用框架」，绝不伪造金额、日期、人名；
 *   2. **贴题**：主题词、问法类型、输入长度都从原话里抽，插进标题、正文与状态；
 *      因此「怎么带新人」和「为什么接口超时」拿到的是两份不同的回答；
 *   3. **确定性**：同一句输入两次调用结果完全一致，便于录制 / 回放 / 单测 / 审计。
 *
 * 在整体链路里的位置（优先级从高到低）：
 *   ① workCaseChat 命中实战案例 → 直接播该岗位的预录过程；
 *   ② agentBrain 命中精准意图   → 用演示数据回答（营收 / 趋势 / FAQ / 订单 / 周报）；
 *   ③ 本模块                    → 其余一切输入，给通用但可落地的回答。
 *   输入以 `/general`（或「通用：」）开头可跳过 ①②，强制走本模块，方便单独试用。
 *
 * 接真后端时：把本模块的「框架填充」换成 LLM / 检索结果即可，
 * 它产出的 answer 形状、事件流顺序、A2UI 组件结构都可以原样保留。
 */

/** 输入最长按 400 字理解：超长不截断整句逻辑，只在文案里如实说明 */
const MAX_CHARS = 400

/** 强制走基础应答的前缀（页面 chip 与文档都用这一个真源） */
const GENERAL_PREFIX = /^\s*(?:\/general|／general|通用[:：]|基础应答[:：])\s*/i

/** 礼貌前缀：只影响「主题提取」，不影响原文展示 */
const LEAD_WORDS = /^(?:请问一下|请问|麻烦你|麻烦|帮我|请|我想|我要|能否|能不能|可不可以|给我|来个)[，,、\s]*/i

/**
 * 虚词 / 疑问词 / 泛动词：从中文串里切掉，剩下的片段才是「主题」。
 * 刻意**不**收录「设计 / 方案 / 对比 / 原因」等带信息量的词，否则主题会被切没。
 */
const STOP_SRC = [
  '请问一下', '麻烦你', '可不可以', '能不能', '有没有', '是不是', '要不要', '该不该',
  '什么是', '为什么', '有哪些', '怎么样', '怎么办', '什么样', '哪几个', '多少个',
  '请问', '麻烦', '帮我', '给我', '我想', '我要', '能否', '可以', '需要', '应该', '是否',
  '怎么', '怎样', '如何', '为啥', '为何', '什么', '哪些', '哪个', '多少', '几个',
  '一下', '一份', '一个', '一点', '一次', '之后', '该选', '看看', '讲讲', '说说', '想问', '想了解',
  '以及', '还有', '关于', '对于', '我们', '你们', '他们', '这个', '那个',
  '现在', '目前', '最近', '真的', '到底', '等于', '谢谢', '感谢',
  '的', '了', '和', '与', '或', '在', '是', '有', '吗', '呢', '吧', '啊', '呀',
  '把', '被', '给', '对', '从', '到', '为', '用', '按', '让', '更', '最', '也', '都',
  '就', '还', '不', '没', '请', '来', '这', '那', '我', '你', '他',
].join('|')

/** 英文功能词：英文输入抽主题时先滤掉，别让 `this / the / a` 混进关键词 */
const EN_STOP = new Set([
  'this', 'that', 'these', 'those', 'with', 'from', 'into', 'about', 'what', 'how', 'why',
  'when', 'where', 'which', 'the', 'a', 'an', 'of', 'to', 'in', 'on', 'for', 'and', 'or',
  'is', 'are', 'was', 'were', 'do', 'does', 'can', 'could', 'would', 'should', 'please',
  'me', 'my', 'your', 'it', 'its', 'one',
])

/** 不同输入给不同的切入角度：由输入哈希决定，保证确定性且读起来不千篇一律 */
const ANGLES = [
  '先给结论再补依据',
  '按时间顺序推进',
  '从最可能出问题的地方反推',
  '从最小可验证的一步开始',
]

/** 问法路由表：顺序即优先级，命中第一个就停；other 永远兜住剩下的 */
const SHAPE_RULES = [
  { id: 'chat', zh: '闲聊', re: /^(?:你好|您好|hi|hello|hey|哈喽|嗨|在吗|在么|谢谢|感谢|辛苦了|早上好|下午好|晚上好|再见|bye)[!！~。,.，\s]*$/i },
  { id: 'why', zh: '归因', re: /为什么|为啥|为何|原因|怎么回事|导致的|根因|怎么会|查不出/ },
  { id: 'compare', zh: '对比', re: /对比|比较|区别|差异|哪个更|选哪个|该选|还是.*好|vs|versus|优劣|取舍/i },
  { id: 'decision', zh: '决策', re: /要不要|该不该|是否应该|值不值|能不能做|建议|如何选|怎么选|决策|拍板/ },
  { id: 'list', zh: '清单', re: /有哪些|列举|列出|清单|推荐|罗列|哪几|盘点一下/ },
  /* status 必须排在 how 前面：「今天天气怎么样」含「怎么」，放后面会被误判成方案类 */
  { id: 'status', zh: '盘点', re: /怎么样|如何了|进度|现状|情况|总结一下|复盘|梳理/ },
  { id: 'how', zh: '方案', re: /怎么|如何|怎样|步骤|流程|方案|设计|搭建|实现|落地|优化|排查|解决|制定|规划|整理|写一份|生成一份|安排/ },
  { id: 'what', zh: '解释', re: /是什么|定义|含义|介绍|解释|讲讲|说说|概念|原理|理解|入门/ },
]

/**
 * 每种问法的「基础框架」：4 条要点 + 一句还缺什么信息。
 * 要点写的是方法论而不是空话，主题词由 ctx 带进来，所以不同问题不会长得一样。
 */
const FRAMEWORKS = {
  calc: {
    lead: '先算清楚，再说怎么验算',
    missing: '单位、精度要求和这个结果的用途',
    bullets: (c) => [
      c.calc.value === null
        ? `算式 ${c.calc.expr} 算不出结果：${c.calc.error}。这类输入必须在入口拦住并明确回话，不能让 NaN / Infinity 悄悄流进后面的结论。`
        : `算式 ${c.calc.expr} 的结果是 ${c.calc.value}。这里用自写的四则解析器（支持括号与一元负号），不把用户输入交给 eval 或 Function。`,
      '把原式按优先级拆开核对一遍：括号 → 乘除 → 加减，每一步只做一次运算，避免把 a-b*c 读成 (a-b)*c。',
      '注意边界：除零要拦、浮点数只保留有限位、含百分号或单位的式子先归一再算，否则「看起来算出来了」其实口径不对。',
      '如果这是业务口径（金额 / 比率 / 时长），还要补一条「谁定义这个公式」——同一串数字在不同口径下结论会变。',
    ],
  },
  chat: {
    lead: '先接住话，再把能做的事说清楚',
    missing: '你想聊的具体事情',
    bullets: () => [
      '我在。这个对话区是离线的基础应答：不接外部服务，也不会假装查过你的数据。',
      '你可以问做法（怎么推进一件事）、问原因（为什么会出现某个现象）、要对比或清单，也可以直接丢一个四则算式给我算。',
      '输入带具体对象会更好答，例如「怎么给团队排一次值班表」比「怎么安排」多出受众和边界。',
      '想强制看通用推理过程，就在句首加 /general；想看真实岗位的完整流程，点上面「实战案例」那排 chips。',
    ],
  },
  how: {
    lead: '按「目标 → 拆解 → 验证」推进',
    missing: '目标受众、时间范围和「做到什么程度算成」',
    bullets: (c) => [
      `先把「${c.topic}」的目标写成一句可验收的话：谁用、什么场景、做到什么程度算成。目标写不实，后面每一步都会飘。`,
      '拆成 3~5 个可交付步骤并按依赖排序，每步写清输入、动作、产出；「调研」「对齐」这类词后面必须跟一个具体交付物。',
      '先做最小可用版本跑一遍，用真实反馈决定下一步，别一次把方案铺满——这一步最省时间，也最容易发现口径不一致。',
      '提前标出两个高风险点：谁负责拍板、出问题怎么回退。没有这两条，方案再完整也落不了地。',
    ],
  },
  why: {
    lead: '先界定现象，再排除假设',
    missing: '出现时间、影响范围和能否稳定复现',
    bullets: (c) => [
      `先钉住现象：${c.focus} 是什么时候开始、影响多大、每次都能复现吗。「偶尔」「好像」这类描述要先换成可观测的事实。`,
      '把可能原因分成数据、逻辑、环境、人为四类，逐类找一个能证伪的证据，而不是先挑一个最顺眼的解释。',
      '用一次最小实验排除一半假设：一次只改一个变量，记录改前改后的差异；同时改三处即使变好也不知道是哪处起了作用。',
      '找到根因后补一条监控、校验或回归用例，让同类问题下次能被自动发现——排查的终点不是「修好了」，是「不会再悄悄回来」。',
    ],
  },
  compare: {
    lead: '先统一评价维度，再谈优劣',
    missing: '候选方案和各自不能让步的硬约束',
    bullets: (c) => [
      `先定维度再比 ${c.focus}：成本、上手难度、可维护性、风险，至少这四项。维度不统一，两边的优点就没法放在一张表上。`,
      '逐项打分并写清依据来自事实还是假设；假设要标注「待验证」，否则后面会被当成结论引用。',
      '把安全、合规、不可逆操作列成一票否决项，它们不参与加权平均——再高的性价比也不能抵消一次资损。',
      '给一个默认推荐，再给一条「什么情况下改选另一个」的触发条件。只给结论不给条件，下次情况一变就得重新吵一遍。',
    ],
  },
  decision: {
    lead: '把「要不要」拆成可判断的条件',
    missing: '可选动作、代价上限和最坏结果的容忍度',
    bullets: (c) => [
      `把 ${c.focus} 写成一个是非题：做与不做各自会发生什么，期限到哪天。模糊的「要不要」通常是因为没定截止时间。`,
      '列出最坏情况与它的可逆性：可回滚的先小范围试，不可回滚的必须先审；这两类决策不该用同一套流程。',
      '找出会让结论翻转的那一个变量（预算、人数、依赖方承诺），先去把它问清楚，其余细节对结论影响不大。',
      '给一个「现在就做 / 先等一个信号 / 明确不做」的三选一，并写清复核时间点，避免悬而未决一直占着精力。',
    ],
  },
  list: {
    lead: '先定范围，再给可勾选项',
    missing: '使用场景和「够用」的标准',
    bullets: (c) => [
      `先圈定 ${c.focus} 的范围：按阶段、角色还是风险等级分组？分组方式决定了清单会不会漏项。`,
      '每一项都写成可勾选的动宾短句（「确认回滚脚本可执行」），不要写名词（「回滚」）——名词没法验完成。',
      '区分必做与可选，并给必做项标上负责人和最晚时间；没有这两列的清单，通常最后没人认领。',
      '留一条「完成判据」：全部勾完之后，用什么现象证明事情真的做成了，而不只是清单被填满了。',
    ],
  },
  what: {
    lead: '定义 → 组成 → 例子 → 边界',
    missing: '你关心的应用场景和已有基础',
    bullets: (c) => [
      `先用一句话说清 ${c.focus} 是什么，并点明它解决的是哪个具体问题；说不出「解决什么」的定义基本只是术语复述。`,
      '拆开组成：有哪些关键部分、它们怎么配合、缺了哪一块就不成立。这一步比背特性列表有用得多。',
      '给一个能对上生活的例子，再给一个反例；反例最能把边界画清楚，也最容易暴露理解偏差。',
      '最后说清它不解决什么、常见误解是什么。知道「不适用」的场景，才算真会用。',
    ],
  },
  status: {
    lead: '先对齐口径，再谈进展',
    missing: '统计周期、基准线和负责范围',
    bullets: (c) => [
      `先问口径：${c.focus} 从哪天算起、和哪个基准比、包含哪些范围。口径没对齐，「进度 80%」可以是任何意思。`,
      '把现状拆成已完成 / 进行中 / 卡住三栏，卡住的那栏必须写明卡在谁那里、需要什么才能解开。',
      '用趋势代替单点：只看今天的数容易误判，至少给出上一周期对照和变化方向。',
      '收尾给下一步动作和复核时间，别用「持续跟进」结尾——没有时间点的跟进等于没有安排。',
    ],
  },
  other: {
    lead: '复述理解 → 结构化拆解 → 给下一步',
    missing: '背景、目标和期望的产出形式',
    bullets: (c) => [
      `我把你这句话先当成一次关于「${c.topic}」的开放性提问，按通用结构回答；如果理解偏了，直接补一句背景就能纠正。`,
      '把问题拆成三块：要解决什么、现在卡在哪、可动用的资源。分清这三块，多数含糊的问题会立刻变具体。',
      '先给一个最小可交付的结果（一页结论 / 一个可跑的草稿 / 一次验证），再按反馈扩，不要等「想清楚」才动手。',
      '标出需要你确认的假设：受众、时间、口径。这三项一变，方案往往要重写，越早问越省事。',
    ],
  },
}

/**
 * 安全四则运算：递归下降解析，支持括号、一元负号、小数；除零 / 多余字符 / 溢出一律返回 null。
 * 之所以手写而不用 eval：输入来自用户，任何形式的动态执行都是不该开的口子。
 * @param {string} src 算式
 * @returns {number|null} 结果（非法返回 null）
 */
function evalArithmetic(src) {
  const s = String(src || '')
    .replace(/×/g, '*').replace(/÷/g, '/')
    .replace(/（/g, '(').replace(/）/g, ')')
    .replace(/\s+/g, '')
  if (!s || !/^[\d.+\-*/()]+$/.test(s)) return null
  /* 至少要有一次「数字 运算符 数字/左括号」，否则 `2026` 这种年份也会被当成算式 */
  if (!/\d[+\-*/][\d(]/.test(s)) return null
  let pos = 0

  function primary() {
    if (s[pos] === '-') { pos += 1; return -primary() }
    if (s[pos] === '+') { pos += 1; return primary() }
    if (s[pos] === '(') {
      pos += 1
      const inner = expr()
      if (s[pos] !== ')') throw new Error('括号不匹配')
      pos += 1
      return inner
    }
    const start = pos
    while (pos < s.length && /[\d.]/.test(s[pos])) pos += 1
    if (start === pos) throw new Error('缺操作数')
    const n = Number(s.slice(start, pos))
    if (!Number.isFinite(n)) throw new Error('非法数字')
    return n
  }

  function term() {
    let v = primary()
    while (s[pos] === '*' || s[pos] === '/') {
      const op = s[pos]
      pos += 1
      const r = primary()
      if (op === '/' && r === 0) throw new Error('除零')
      v = op === '*' ? v * r : v / r
    }
    return v
  }

  function expr() {
    let v = term()
    while (s[pos] === '+' || s[pos] === '-') {
      const op = s[pos]
      pos += 1
      const r = term()
      v = op === '+' ? v + r : v - r
    }
    return v
  }

  try {
    const value = expr()
    if (pos !== s.length || !Number.isFinite(value)) return null
    /* 抹掉浮点尾巴：0.1+0.2 应该显示 0.3，不是 0.30000000000000004 */
    return Math.round(value * 1e10) / 1e10
  } catch {
    return null
  }
}

/**
 * 从整句话里挑出第一段可计算的算式（中文会被当分隔符，所以「12*8+5 等于多少」也能命中）。
 * @param {string} clean 清洗后的输入
 * @returns {{expr: string, value: number}|null} 算式与结果
 */
function extractExpression(clean) {
  const parts = String(clean).split(/[^\d+\-*/×÷().\s]+/)
  for (const part of parts) {
    const expr = part.trim()
    if (expr.length < 3) continue
    const value = evalArithmetic(expr)
    if (value !== null) {
      return { expr: expr.replace(/×/g, '*').replace(/÷/g, '/'), value, error: null }
    }
    /* 像算式但算不出来（除零、括号没闭合）：也要给明确回答，而不是掉回通用框架 */
    if (/\d[+\-*/×÷][\d(]/.test(expr)) {
      return { expr: expr.replace(/×/g, '*').replace(/÷/g, '/'), value: null, error: '算式不完整或除零' }
    }
  }
  return null
}

/**
 * 主题词提取：中文按虚词切、英文数字按整段留，最多 3 个。
 * 不追求分词准确率，只要「回答里出现的是用户自己说过的词」就够了。
 * @param {string} core 去掉礼貌前缀后的输入
 * @returns {string[]} 主题词
 */
function extractTopics(core) {
  const re = new RegExp(STOP_SRC, 'g')
  const chunks = String(core).split(/[^\u4e00-\u9fa5A-Za-z0-9]+/).filter(Boolean)
  const out = []
  for (const chunk of chunks) {
    if (/^[A-Za-z0-9]+$/.test(chunk)) {
      if (chunk.length >= 2 && !EN_STOP.has(chunk.toLowerCase())) out.push(chunk)
      continue
    }
    for (const part of chunk.split(re)) {
      const t = part.trim()
      if (t.length >= 2) out.push(t.slice(0, 12))
    }
  }
  return [...new Set(out)].slice(0, 3)
}

/** 稳定哈希（FNV-1a 变体）：只用来选切入角度，保证同输入同结果 */
function hashString(s) {
  let h = 2166136261
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/**
 * 输入解析：整条流水线的中间产物，单独导出方便单测与文档解释。
 * @param {string} input 原始输入
 * @returns {object} { raw, clean, core, shape, label, lead, topics, focus, topic, brief, numbers, calc, chars, truncated, angle, missing }
 */
export function analyzeUtterance(input) {
  const raw = String(input ?? '')
  const stripped = raw.replace(GENERAL_PREFIX, '')
  /* 控制字符换成空格：不用控制字符正则（ESLint no-control-regex），也不让换行混进主题 */
  const flat = [...stripped].map((ch) => (ch.codePointAt(0) < 32 ? ' ' : ch)).join('').replace(/\s+/g, ' ').trim()
  const truncated = [...flat].length > MAX_CHARS
  const clean = truncated ? [...flat].slice(0, MAX_CHARS).join('') : flat
  let core = clean
  for (let i = 0; i < 3; i += 1) {
    const next = core.replace(LEAD_WORDS, '')
    if (next === core) break
    core = next
  }
  const calc = extractExpression(clean)
  const numbers = clean.match(/\d+(?:\.\d+)?/g) || []
  const topics = extractTopics(core)
  const rule = calc
    ? { id: 'calc', zh: '计算' }
    : SHAPE_RULES.find((r) => clean && r.re.test(core)) || { id: 'other', zh: '综合' }
  const framework = FRAMEWORKS[rule.id] || FRAMEWORKS.other
  /* 中文没有分词器，长片段在展示时截短，避免标题被一整句话撑破 */
  const short = (s, n = 8) => (s.length > n ? `${s.slice(0, n)}…` : s)
  const focus = calc
    ? `算式 ${calc.expr}`
    : (topics.length ? topics.map((t) => short(t)).join(' / ') : '你问的这件事')
  /* 最长的主题词通常信息量最大（「跨部门团建」优于「规划」），标题用它 */
  const topic = short([...topics].sort((a, b) => b.length - a.length)[0] || '这件事')
  const brief = clean ? `${clean.slice(0, 36)}${clean.length > 36 ? '…' : ''}` : '（空输入）'
  const angle = ANGLES[hashString(clean) % ANGLES.length]
  return {
    raw, clean, core,
    shape: rule.id, label: rule.zh, lead: framework.lead, missing: framework.missing,
    topics, focus, topic, brief, numbers, calc,
    chars: [...clean].length, truncated, angle,
  }
}

/** 算式摘要：成功给结果、失败给原因，别把 `null` 直接拼进文案 */
function calcNote(calc) {
  if (!calc) return ''
  return calc.value === null ? ` · 算式异常：${calc.error}` : ` · 算式结果 ${calc.value}`
}

/**
 * 把解析结果渲染成「三段正文 + 一份 Markdown 提纲」。
 * 三段分别是：复述理解 / 四条框架要点 / 前提与可追问方向。
 * @param {object} ctx analyzeUtterance 的结果
 * @returns {{paragraphs: string[], markdown: string, bullets: string[]}} 正文
 */
function renderBody(ctx) {
  const framework = FRAMEWORKS[ctx.shape] || FRAMEWORKS.other
  const bullets = framework.bullets(ctx)
  const intro = !ctx.clean
    ? '你还没有输入内容。我先给一套通用的思考框架，随便写一句话进来，我会把主题词换成你说的那件事。'
    : ctx.shape === 'calc'
      ? `你给的是一道算式 ${ctx.calc.expr}。能确定的先算准，再谈口径——这类问题不该交给语言模型猜。`
      : `我把「${ctx.brief}」理解成一次「${ctx.label}」类提问，关键词是 ${ctx.focus}，共 ${ctx.chars} 字。下面给出一份通用但可落地的回答（思路：${ctx.lead}）。`
  const body = bullets.map((b, i) => `${i + 1}. ${b}`).join('\n')
  const outro = [
    `前提与边界：这版是离线的基础应答，只有你输入里的信息，不会编造业务数字、日期或人名；补上 ${ctx.missing}，第 2 步就能换成真实依据。`,
    `${ctx.truncated ? '输入较长，已按前 400 字理解。' : ''}换个角度也可以从「${ctx.angle}」重看这个问题，或者继续追问「第 2 步具体怎么做」，我会沿同一框架往下拆。`,
  ].join('')
  const markdown = [
    `### ${ctx.label}：${ctx.topic}`,
    '',
    `> ${ctx.brief}`,
    '',
    /* 每条要点后留空行：Markdown 软换行不会分段，不留就会挤成一整坨 */
    ...bullets.flatMap((b, i) => [`**${i + 1}.** ${b}`, '']),
    '---',
    '',
    `**前提**：${ctx.missing}尚未提供，本回答是通用框架，不含业务数据。`,
    '',
    `**识别到的信息**：问法 ${ctx.label} · 关键词 ${ctx.focus} · ${ctx.chars} 字 · 数字 ${ctx.numbers.length} 个${calcNote(ctx.calc)}`,
  ].join('\n')
  return { paragraphs: [intro, body, outro], markdown, bullets }
}

/**
 * 任意输入 → 一份协议无关的 answer（可直接喂给 toAguiFrames / toA2uiMessages）。
 *
 * 字段与 agentBrain 的精准意图完全一致，这是刻意的：**界面不该知道答案来自哪里**。
 * @param {string} input 用户输入
 * @returns {object} answer
 */
export function buildGeneralAnswer(input) {
  const ctx = analyzeUtterance(input)
  const { paragraphs, markdown, bullets } = renderBody(ctx)
  const title = `${ctx.label}：${ctx.topic}`
  const skills = ['输入解析', ctx.calc ? '确定性计算' : '问法路由', '结构化框架', '前提与追问']
  return {
    input: ctx.raw,
    /* 意图标签带上问法，页面 Tag 一眼能看出「这次是按什么框架答的」 */
    intent: { id: 'general', zh: `通用应答 · ${ctx.label}`, score: 0, matched: [], shape: ctx.shape },
    general: ctx.shape,
    title,
    steps: ['解析输入与意图', `套用「${ctx.label}」基础框架`, '组织回答与下一步'],
    tool: {
      name: 'analyze_input',
      args: {
        utterance: ctx.clean.slice(0, 60),
        shape: ctx.shape,
        topics: ctx.topics,
        chars: ctx.chars,
        numbers: ctx.numbers.length,
      },
      result: `识别为「${ctx.label}」· 主题 ${ctx.topics.length} 个 · ${ctx.chars} 字${calcNote(ctx.calc)}`,
    },
    text: paragraphs,
    state: {
      matched: 'general', shape: ctx.shape, topics: ctx.topics,
      chars: ctx.chars, bullets: bullets.length, skills, answered: true,
    },
    /* add 到根路径一定成功：父路径是文档本身，不会像 /a/b 那样因缺父节点被跳过 */
    patch: [
      { op: 'add', path: '/answerShape', value: ctx.shape },
      { op: 'add', path: '/answered', value: true },
    ],
    artifacts: [{
      kind: 'markdown',
      id: 'art-general-md',
      title: '回答提纲',
      text: markdown,
    }],
    ui: {
      kind: 'doc',
      title,
      sub: `通用应答 · 离线推理 · ${ctx.chars} 字输入`,
      body: markdown,
      tagLabel: '基础应答',
      tags: [
        { text: `#${ctx.label}`, tone: 'blue' },
        { text: '#通用应答', tone: 'default' },
        ...(ctx.calc ? [{ text: '#确定性计算', tone: 'green' }] : []),
      ],
      actions: [
        { name: 'copy_text', label: '复制回答', variant: 'primary' },
        { name: 'regenerate', label: '换个角度' },
      ],
    },
  }
}

/**
 * 是否要求「强制走基础应答」（跳过案例与精准意图）。
 * @param {string} input 用户输入
 * @returns {boolean} 是否带前缀
 */
export function isGeneralRequest(input) {
  return GENERAL_PREFIX.test(String(input ?? ''))
}

/**
 * 剥掉强制前缀，交给解析器时别把 `/general` 也算进主题词。
 * @param {string} input 用户输入
 * @returns {string} 去掉前缀后的输入
 */
export function stripGeneralPrefix(input) {
  return String(input ?? '').replace(GENERAL_PREFIX, '')
}

/** 能力清单：页内文档与 GUIDE 都从这一处取，避免文档与实现各写一份 */
export const GENERAL_SKILLS = Object.freeze([
  { id: 'parse', zh: '输入解析', desc: '归一化、去礼貌前缀、抽主题词与数字、限长 400 字' },
  { id: 'calc', zh: '确定性计算', desc: '四则运算 + 括号 + 一元负号，手写递归下降解析器，不用 eval' },
  { id: 'route', zh: '问法路由', desc: '计算 / 闲聊 / 归因 / 对比 / 决策 / 清单 / 方案 / 解释 / 盘点 / 综合，10 类' },
  { id: 'frame', zh: '结构化框架', desc: '每类 4 条可执行要点，主题词来自用户原话' },
  { id: 'boundary', zh: '前提与追问', desc: '不编业务数据、列出还缺什么、给出可继续追问的方向' },
  { id: 'dual', zh: '双协议出口', desc: '同一份 answer 同时产出 AG-UI 事件流与 A2UI 界面' },
])

/** 页面 chips：刻意挑**不命中**任何实战案例与精准意图的句子，用来演示「随便问」 */
export const GENERAL_EXAMPLES = Object.freeze([
  '怎么规划一次跨部门团建',
  '部署之后偶尔超时，根因在哪',
  '12*8+5 等于多少',
  'A 方案和 B 方案该选哪个',
  '怎么把团队知识库建起来',
  '/general 解释一下缓存穿透',
])

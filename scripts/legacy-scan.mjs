#!/usr/bin/env node
/**
 * legacy-scan.mjs · 存量项目功能扫描器
 * ===============================================================
 * 扫描「旧项目素材库」根目录下所有项目，抽取每个项目的技术栈、功能模块、
 * 路由路径、统计指标，产出两份数据模块：
 *   src/lib/legacy/projects.js  —— 完整数据（含每个项目的功能清单），页面用
 *   src/lib/legacy/manifest.js  —— 轻量清单（id + 名称），侧边栏菜单用
 *
 * 用法：node scripts/legacy-scan.mjs [源根目录]
 * 默认源根目录见 SRC_SOURCES（多源），可用环境变量 LEGACY_SRC 覆盖。
 *
 * 为什么输出 .js 而不是 .json：
 *   Node 22 的 ESM 动态导入 JSON 必须带 import attributes（with { type: 'json' }），
 *   而项目的单测链路是纯 node 动态 import；写成 ESM 模块后 Node / Vite / SSR
 *   三条链路都能零配置直接 import。
 *
 * 设计要点：
 * - 跳过 node_modules / target / vendor 等产物目录，避免几十万文件把扫描拖死
 *   （源库合计 >10GB）；纯 dist 项目（ueditor）单独放开 dist 扫描。
 * - 每个项目的「功能模块」按多层候选目录推导（src/pages / src/routes /
 *   src/views / src/containers / lib/pages …），另有非常规项目适配
 *   （多子工程 / 脚本集 / 技能集 / 规格集）。
 * - 路由路径优先从路由配置里正则抓 path。
 * - 输出按项目名排序，保证生成物稳定可比对。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
/* 脱敏规则与运行时共用一份（src/lib/legacy/sanitize.js），避免两处口径漂移 */
import { sanitizeProject } from '../src/lib/legacy/sanitize.js'
import { vueRouteOf } from './legacy-handmade.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PROJECT_ROOT = path.resolve(__dirname, '..')

/**
 * 源根目录清单：每项是一个「项目集合根」，其下再按各自规则找出真正的项目目录。
 *
 * 为什么不是一个 SRC_ROOT：
 *   存量素材分两处存放——早期的前端项目库（Front-End）与后迁的 Volks 目录。
 *   两处的目录组织方式不同（Volks 有嵌套层：2018-07-11/cdp-admin-portal、
 *   next/learnnextjs-demo），所以每个源要带自己的「探针规则」。
 *
 * ⚠ 环境变量 LEGACY_SRC 仍可覆盖：传单个目录时按旧行为（直接扫其下所有子目录）。
 */
const SRC_SOURCES = [
  {
    key: 'front-end',
    label: '前端项目库',
    root: '/Users/Shared/Previously Relocated Items/Security/Front-End',
    /* 该源下每个子目录都是一个项目 */
    probe: 'flat',
  },
  {
    key: 'volks',
    label: 'Volks 素材库',
    root: '/Users/gujiawei/历年资料/learn/Volks',
    /* 该源下目录组织不统一：多数是项目，少数是分组容器（2018-07-11、next）。
       用「含 package.json 或含源码文件」判定，避免把分组容器当项目。 */
    probe: 'auto',
  },
]

const OUT_PROJECTS = path.join(PROJECT_ROOT, 'src/lib/legacy/projects.js')
const OUT_EXTRA = path.join(PROJECT_ROOT, 'src/lib/legacy/projectsExtra.js')
const OUT_MANIFEST = path.join(PROJECT_ROOT, 'src/lib/legacy/manifest.js')

/**
 * 产物目录：递归时一律跳过。
 * 注意 dist/build/out/output 不在此列——它们由 DIST_LIKE 单独控制
 * （只有「纯 dist 项目」如 ueditor 才放开扫描）。
 */
const SKIP_DIRS = new Set([
  'node_modules', 'target', 'vendor', 'coverage', '.git',
  '.svn', '.idea', '.vscode', '.cache', '.next', '.nuxt',
  'Pods', 'DerivedData', 'Gradle', '.gradle', '.dart_tool', 'packages', '.pnpm-store',
  'temp', 'tmp', 'logs', '.github',
])

/**
 * dist/build 默认跳过，但「只有 dist 的项目」是真实项目（如 ueditor 富文本编辑器），
 * 故对这类项目保留 dist 扫描，只在有其它源码时才跳过。
 */
const DIST_LIKE = new Set(['dist', 'build', 'out', 'output'])

/** 源码扩展名 → 用于统计 */
const CODE_EXT = new Set([
  '.js', '.jsx', '.ts', '.tsx', '.vue', '.dart', '.php', '.java', '.py',
  '.kt', '.swift', '.m', '.mm', '.scss', '.less', '.html', '.css', '.json',
  '.md', '.yml', '.yaml', '.sh', '.mjs', '.cjs', '.go', '.rs', '.sql',
])

/**
 * 明确的非项目条目（编辑器配置 / 日志 / 误建空目录 / 散落文件）。
 * 这些不是「项目」，不入项目清单，但要在 skipped 里留痕，保证「所有项目都统计到」可核对。
 */
const NON_PROJECT_EXACT = new Set(['.vscode', 'logs', 'https:'])

function readDirSafe(dir) {
  try {
    return fs.readdirSync(dir, { withFileTypes: true })
  } catch {
    return []
  }
}

function readTextSafe(file, limit = 400 * 1024) {
  try {
    const st = fs.statSync(file)
    if (!st.isFile() || st.size > limit * 4) return ''
    return fs.readFileSync(file, 'utf8')
  } catch {
    return ''
  }
}

function readJsonSafe(file) {
  const raw = readTextSafe(file)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

/** 递归收集源码文件（跳过产物目录），带总量上限防止超大库拖死 */
function collectSourceFiles(root, cap = 4000, skipDistLike = true) {
  const files = []
  let truncated = false
  const walk = (dir, depth) => {
    if (files.length >= cap || depth > 8) {
      if (files.length >= cap) truncated = true
      return
    }
    for (const entry of readDirSafe(dir)) {
      const name = entry.name
      if (name.startsWith('.') && name !== '.well-known') continue
      const full = path.join(dir, name)
      if (entry.isDirectory()) {
        if (SKIP_DIRS.has(name)) continue
        if (skipDistLike && DIST_LIKE.has(name)) continue
        walk(full, depth + 1)
      } else if (entry.isFile()) {
        files.push(full)
      }
      if (files.length >= cap) {
        truncated = true
        return
      }
    }
  }
  walk(root, 0)
  return { files, truncated }
}

/**
 * 探测项目是否「只有产物目录」（ueditor 之类）。
 * 若是，则放开 dist/build 扫描并把 dist 作为功能目录来源。
 */
function isDistOnlyProject(root) {
  const { files } = collectSourceFiles(root, 60, true)
  if (files.length > 0) return false
  for (const d of DIST_LIKE) {
    if (fs.existsSync(path.join(root, d))) return true
  }
  return false
}

/** 统计文件类型分布与代码行数 */
function statFiles(files) {
  const byExt = {}
  let lines = 0
  let codeFiles = 0
  for (const f of files) {
    const ext = path.extname(f).toLowerCase() || '(无扩展名)'
    byExt[ext] = (byExt[ext] || 0) + 1
    if (!CODE_EXT.has(ext)) continue
    codeFiles += 1
    const txt = readTextSafe(f, 200 * 1024)
    if (txt) lines += txt.split('\n').length
  }
  return { byExt, lines, codeFiles }
}

/** 从依赖里判定技术栈 */
function detectStack(pkg, files) {
  const deps = { ...(pkg?.dependencies || {}), ...(pkg?.devDependencies || {}) }
  const stack = []
  const has = (n) => Boolean(deps[n])
  // React 判定：显式依赖 react，或通过 @umijs/max / @umijs/plugin 等 Umi 体系间接依赖 React
  if (has('react') || has('@umijs/max') || has('@umijs/plugin-layout') || has('react-dom') || has('preact')) {
    stack.push('React')
  }
  if (has('vue')) stack.push('Vue')
  if (has('@angular/core')) stack.push('Angular')
  if (has('antd')) stack.push('Ant Design')
  if (has('@ant-design/pro-components')) stack.push('Ant Design Pro')
  if (has('@umijs/max') || has('@umijs/plugin-layout')) stack.push('Umi')
  if (has('vite')) stack.push('Vite')
  if (has('webpack')) stack.push('Webpack')
  if (has('typescript')) stack.push('TypeScript')
  if (has('echarts')) stack.push('ECharts')
  if (has('@antv/g2')) stack.push('AntV G2')
  if (has('d3')) stack.push('D3')
  if (has('qiankun')) stack.push('qiankun')
  if (has('express')) stack.push('Express')
  if (has('electron')) stack.push('Electron')
  if (has('react-native')) stack.push('React Native')
  if (has('flutter')) stack.push('Flutter')
  if (has('three')) stack.push('Three.js')
  if (has('monaco-editor')) stack.push('Monaco')
  if (has('codemirror')) stack.push('CodeMirror')
  if (has('@antv/x6') || has('@antv/g6')) stack.push('AntV')
  if (has('sockjs-client') || has('stompjs')) stack.push('WebSocket')
  if (has('xlsx') || has('jspdf') || has('pdfjs-dist')) stack.push('PDF/Excel')
  if (has('swiper') || has('swiper-react')) stack.push('Swiper')
  if (has('dagre') || has('elkjs') || has('reactflow')) stack.push('图可视化')
  if (has('qrcode.react')) stack.push('二维码')
  if (has('form-render') || has('antd-form-builder')) stack.push('表单引擎')

  // 无 package.json 时按文件类型兜底
  if (!stack.length) {
    const exts = new Set(files.map((f) => path.extname(f).toLowerCase()))
    if (exts.has('.dart')) stack.push('Flutter')
    else if (exts.has('.vue')) stack.push('Vue')
    else if (exts.has('.php')) stack.push('PHP')
    else if (exts.has('.java')) stack.push('Java')
    else if (exts.has('.py')) stack.push('Python')
    else if (exts.has('.swift') || exts.has('.m')) stack.push('iOS')
    else if (exts.has('.tsx') || exts.has('.jsx')) stack.push('React')
    else if (exts.has('.ts') || exts.has('.js')) stack.push('JavaScript')
    else if (exts.has('.html')) stack.push('静态站点')
    else stack.push('其他')
  }
  return stack
}

/** 路由配置候选文件 */
function findRouteFiles(root, files) {
  const rel = files.filter((f) => {
    const r = path.relative(root, f).replace(/\\/g, '/')
    if (!/\.(js|jsx|ts|tsx)$/.test(r)) return false
    return /(^|\/)(routers?|routes?|route)[\w./-]*\.(js|jsx|ts|tsx)$/i.test(r) ||
      /\/config\/(routes?|router)\w*\.(js|ts)$/i.test(r) ||
      /\/routers?\/(index|config|routes)\.(js|jsx|ts|tsx)$/i.test(r) ||
      /\/router\/index\.(js|ts)$/i.test(r) ||
      /\/App\.(jsx|tsx)$/i.test(r)
  })
  return rel.slice(0, 12)
}

/** 从路由配置文本里抓 path + 关联的 name/meta.title */
function parseRoutes(text) {
  const routes = []
  // React Router 风格：{ path: '/xxx', ... }
  const rx = /path\s*:\s*['"`]([^'"`]+)['"`]/g
  let m
  while ((m = rx.exec(text))) {
    const p = m[1]
    if (!p.startsWith('/')) continue
    routes.push({ path: p })
  }
  // Vue Router 风格：{ path: '/xxx', name: 'yyy' }
  const rx2 = /path\s*:\s*['"`]([^'"`]+)['"`][^}]{0,220}?name\s*:\s*['"`]([^'"`]+)['"`]/g
  const named = new Map()
  while ((m = rx2.exec(text))) {
    if (!m[1].startsWith('/')) continue
    named.set(m[1], m[2])
  }
  return routes.map((r) => ({ ...r, name: named.get(r.path) }))
}

/** 生态相关的功能模块目录 */
const MODULE_LAYOUTS = [
  { kind: 'vue', dirs: ['src/views', 'src/pages', 'src/view'] },
  { kind: 'react', dirs: ['src/pages', 'src/views', 'app/pages', 'src/screens'] },
  { kind: 'angular', dirs: ['src/app/pages', 'src/app/features', 'src/app/modules'] },
  { kind: 'flutter', dirs: ['lib/pages', 'lib/screens', 'lib/features', 'lib/modules', 'lib'] },
  { kind: 'php', dirs: ['application', 'app/controller', 'app'] },
  { kind: 'spring', dirs: ['src/main/java', 'src/main/kotlin'] },
  { kind: 'python', dirs: ['src', 'app', 'api', 'scripts'] },
  { kind: 'static', dirs: ['dist', 'web', 'www', 'build'] },
]

/**
 * 功能目录候选（相对项目根）。
 * 实测旧库里前端骨架五花八门：
 *   src/pages（React / Umi）、src/routes（老 Umi / 自研路由按目录分页）、
 *   src/views（Vue）、src/containers（React 容器即页面）、src/js/containers、
 *   src/app（Umi 约定式）、lib/pages（Flutter）等，故此处全量枚举。
 * 同一目录被多套布局命中时按首个命中去重。
 */
const FEATURE_DIR_CANDIDATES = [
  'src/pages', 'src/routes', 'src/views', 'src/containers', 'src/screens',
  'src/features', 'src/modules', 'src/app', 'src/js/containers', 'src/js/components',
  'src/app/pages', 'src/app/features', 'src/app/modules', 'app/pages',
  /* 旧 React 骨架（create-react-app + 独立 app 目录）的容器即页面：
     e-commerce-wap 的 67 个页面全在 app/containers 下，
     缺了这一条会被外层 app 整个吞掉，只剩一个「app」条目。 */
  'app/containers', 'app/components', 'app/screens', 'app/views',
  'lib/pages', 'lib/screens', 'lib/features', 'lib/modules', 'lib',
  'pages', 'views', 'routes', 'web', 'src/main/resources/templates',
  'src/main/java', 'src/main/kotlin', 'application', 'app', 'src',
]

/**
 * 容器目录：其下的**一级子目录**就是独立页面。
 *
 * React 旧骨架常用「容器即页面」的结构（redux 的 container 目录），
 * e-commerce-wap 的 67 个页面就在 app/containers/<PageName>/ 下。
 */
const CONTAINER_DIRS = [
  'app/containers',
  'src/containers',
  'src/js/containers',
  'containers',
]

/** 这些目录名视为「基础设施」而非业务功能 */
const INFRA_DIRS = new Set([
  'components', 'utils', 'hooks', 'styles', 'style', 'assets', 'images', 'image',
  'common', 'config', 'constants', 'types', 'models', 'model', 'services', 'service',
  'api', 'apis', 'store', 'stores', 'redux', 'helpers', 'lib', 'shared', 'e2e',
  '__tests__', '__mocks__', 'node_modules', 'public', 'static', 'locales', 'i18n',
  'lang', 'tests', 'test', 'docs', 'doc', 'scripts', 'mock', 'mocks', 'theme',
  'themes', 'layout', 'layouts', 'context', 'contexts', 'redux-actions', 'actions',
  'reducers', 'sagas', 'middlewares', 'interceptors', 'directives', 'filters',
  'http', 'request', 'requests', 'settings', 'tools', 'extensions', 'plugins',
  'less', 'sass', 'scss', 'css', 'svg', 'fonts', 'media', 'upload', 'uploads',
  'base', 'basic', 'thirdparty', 'third-party', 'custom', 'vendor',
  // i18n 语言包 / 字符映射表等资源目录，不是功能模块
  'locale', 'locales', 'cmaps', 'standard_fonts', 'glyphs', 'wasm', 'languages',
  // pdf.js / 大型库内部结构，不算业务功能
  'core', 'display', 'shared', 'ui', 'external', 'extensions', 'examples', 'web',
  'src', 'main', 'resources', 'webapps', 'test', 'unit', 'integration',
  'l10n', 'interfaces', 'scripting_api', 'src_map', 'annotation', 'chinese',
])

/** 目录名 → 中文功能名（尽力而为，未命中的保留原文） */
const NAME_RULES = [
  [/^login$/i, '登录'],
  [/^home$|^index$|^workbench$/i, '首页 / 工作台'],
  [/dashboard/i, '仪表盘'],
  [/overview/i, '总览'],
  [/config/i, '配置中心'],
  [/setting/i, '系统设置'],
  [/report/i, '报表分析'],
  [/alarm|alert/i, '告警中心'],
  [/monitor/i, '实时监控'],
  [/room/i, '房间管理'],
  [/detail/i, '详情页'],
  [/list/i, '列表页'],
  [/form/i, '表单'],
  [/search/i, '检索'],
  [/user|account|profile/i, '用户 / 账号'],
  [/admin/i, '后台管理'],
  [/analysis|analyze/i, '分析'],
  [/chart|echarts|board/i, '可视化看板'],
  [/map|geo/i, '地图'],
  [/device|equipment/i, '设备管理'],
  [/order/i, '订单管理'],
  [/audit|review/i, '审核'],
  [/task|job/i, '任务管理'],
  [/message|notice|notify/i, '消息通知'],
  [/file|upload|download/i, '文件管理'],
  [/log/i, '日志'],
  [/api/i, '接口层'],
  [/service/i, '服务层'],
  [/util|helper/i, '工具函数'],
  [/common|shared/i, '公共模块'],
  [/test|spec/i, '测试'],
  [/doc/i, '文档'],
  [/demo/i, '示例'],
  [/editor/i, '编辑器'],
  [/qr|scan/i, '扫码'],
  [/menu/i, '菜单导航'],
]

function humanize(seg) {
  const cleaned = seg.replace(/[-_]+/g, ' ').replace(/\.(jsx?|tsx?|vue|dart|php|java|py)$/i, '').trim()
  if (!cleaned) return null
  for (const [rx, label] of NAME_RULES) {
    if (rx.test(cleaned)) return label
  }
  return cleaned
}

/**
 * 明确不作为「子工程」收录的基础设施目录。
 * 否则每个项目都会凭空多出 node_modules / dist / src / archive 等噪声条目，
 * 跨项目功能聚合时这些噪声会挤占排行榜前列。
 */
const SUBPROJECT_EXCLUDE = new Set([
  'node_modules', 'dist', 'build', 'out', 'output', 'src', 'public', 'static',
  'assets', 'test', 'tests', 'docs', 'doc', 'example', 'examples', 'scripts',
  'config', 'configs', 'tools', 'util', 'utils', 'lib', 'libs', 'vendor',
  'coverage', 'temp', 'tmp', 'logs', 'archive', 'archives', 'backup', 'release',
  'android', 'ios', 'macos', 'windows', 'web', 'www', 'target', 'bin', 'obj',
  '.github', '.gitlab', '.circleci', 'e2e', 'fixtures', 'mocks', '__tests__',
  // 构建 / 工具链目录（常见于老项目根）：不是业务子工程
  'webpack', 'rollup', 'babel', 'gulp', 'grunt', 'postcss', 'eslint',
  'mock', 'mocks', 'proxy', 'plugins', 'presets', 'types', 'typings',
  'app', 'application', 'bootstrap', 'packages', 'shared', 'common',
])

/**
 * 非常规项目适配：旧库里有一批「不是标准前端骨架」的目录，
 * 需要单独规则才能抽出功能清单，否则统计为 0：
 *   1. 多子项目容器（HBulider 内含 4 个子工程）
 *   2. 脚本集（code-safety-checker / flaskProject2 / AI Agent Day0x）
 *   3. 技能集（Skill knowledge/.workbuddy/skills/*）
 *   4. 规格集（SPEC/*）
 */

/** 技能目录名 → 中文技能名 */
const SKILL_NAMES = {
  'commit-msg': '提交信息生成',
  'explain-concept': '概念讲解',
  'meeting-notes': '会议纪要',
  'quick-digest': '快速摘要',
  'readme-gen': 'README 生成',
}

/** 脚本文件名 → 功能说明 */
const SCRIPT_NAMES = {
  'backend-check.sh': '后端代码安全检查',
  'check-remote.sh': '远程仓库检查',
  'check-repos.sh': '批量仓库检查',
  'dependency-scan.sh': '依赖漏洞扫描',
  'frontend-check.sh': '前端代码安全检查',
  'gitee-comment.sh': 'Gitee 评论推送',
  'iac-container-check.sh': 'IaC / 容器检查',
  'install-git-hooks.sh': 'Git Hooks 安装',
  'license-check.sh': '许可证检查',
  'pgrep.py': '进程匹配工具',
  'review.sh': '代码评审',
  'run-checks.sh': '检查编排入口',
  'secret-scan.sh': '密钥泄露扫描',
  'utils.sh': '公共 Shell 工具',
}

/** 顶层 .py 脚本 → 功能说明 */
const PY_SCRIPT_NAMES = {
  'ai_poet.py': 'AI 诗歌生成',
  'resume.py': '智能简历分析',
  'knowledge.py': '知识库检索',
  'app.py': 'Flask 应用入口',
  'util.py': '工具函数',
  'day01.py': '第一日练习',
}

/**
 * 收集「非常规项目」的功能点。
 * @returns {Array<{name:string,label:string,dir:string,type:string}>}
 */
function collectSpecialModules(root) {
  const modules = []

  // 1. 多子项目：子目录自带 package.json / pom.xml / pubspec.yaml
  for (const entry of readDirSafe(root)) {
    if (!entry.isDirectory()) continue
    /* 构建工具目录自带 package.json（webpack/ 等），是配置不是业务子工程 */
    if (SUBPROJECT_EXCLUDE.has(entry.name.toLowerCase())) continue
    const sub = path.join(root, entry.name)
    const markers = ['package.json', 'pom.xml', 'pubspec.yaml', 'build.gradle', 'composer.json']
    if (!markers.some((m) => fs.existsSync(path.join(sub, m)))) continue
    modules.push({
      name: entry.name,
      label: `${humanize(entry.name) || entry.name}（子工程）`,
      dir: entry.name,
      type: '子工程',
    })
  }

  // 2. 技能集：.workbuddy/skills/*/SKILL.md
  const skillsDir = path.join(root, '.workbuddy', 'skills')
  if (fs.existsSync(skillsDir)) {
    for (const entry of readDirSafe(skillsDir)) {
      if (!entry.isDirectory()) continue
      modules.push({
        name: entry.name,
        label: SKILL_NAMES[entry.name] || humanize(entry.name) || entry.name,
        dir: `.workbuddy/skills/${entry.name}`,
        type: '技能包',
      })
    }
  }

  // 3. 脚本集：顶层 scripts/* 与顶层 *.py
  const scriptsDir = path.join(root, 'scripts')
  if (fs.existsSync(scriptsDir)) {
    for (const entry of readDirSafe(scriptsDir)) {
      if (entry.isFile() && /\.(sh|py|mjs|js)$/i.test(entry.name)) {
        modules.push({
          name: entry.name,
          label: SCRIPT_NAMES[entry.name] || humanize(entry.name) || entry.name,
          dir: `scripts/${entry.name}`,
          type: '脚本',
        })
      }
    }
  }
  for (const entry of readDirSafe(root)) {
    if (!entry.isFile()) continue
    if (/\.py$/i.test(entry.name)) {
      modules.push({
        name: entry.name,
        label: PY_SCRIPT_NAMES[entry.name] || humanize(entry.name) || entry.name,
        dir: entry.name,
        type: '脚本',
      })
    }
    /* README / 变更日志等文档不算「功能」，项目简介已在 description 里，
       只有非 README 的专题文档（如产品文档）才作为功能收录。 */
    if (/\.md$/i.test(entry.name) && !/^readme/i.test(entry.name)) {
      modules.push({
        name: entry.name,
        label: `${entry.name.replace(/\.md$/i, '')}（文档）`,
        dir: entry.name,
        type: '文档',
      })
    }
    // 顶层单页（html / js）：如 svg/ 这类轻量示例项目
    if (/\.(html?|jsx?|tsx?)$/i.test(entry.name)) {
      /* 隐藏文件（.eslintrc.js / .prettierrc.js 等）是工具配置，不是功能页面 */
      if (entry.name.startsWith('.')) continue
      // 构建/工具配置文件不是业务功能，跳过
      if (/^(vite|webpack|rollup|babel|postcss|tsconfig|jest|eslint|prettier|commitlint|stylelint|karma|vue)\./i.test(entry.name)) continue
      if (/^(index|main|app|entry)\.(html?|jsx?|tsx?)$/i.test(entry.name) && modules.length) continue
      modules.push({
        name: entry.name,
        label: humanize(entry.name.replace(/\.(html?|jsx?|tsx?)$/i, '')) || entry.name,
        dir: entry.name,
        type: '单页',
      })
    }
  }

  // 4. 规格集：SPEC/<子规格>/、.specify/*
  for (const entry of readDirSafe(root)) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue
    const sub = path.join(root, entry.name)
    const hasSpec = fs.existsSync(path.join(sub, '.specify')) ||
      fs.existsSync(path.join(sub, '.qoder')) ||
      fs.existsSync(path.join(sub, 'specs'))
    if (hasSpec) {
      modules.push({
        name: entry.name,
        label: `${humanize(entry.name) || entry.name}（规格）`,
        dir: entry.name,
        type: '规格',
      })
      continue
    }
    // 5. 纯目录型子项目（无构建文件，但有实质内容）
    /* 基础设施目录不算子工程：node_modules / dist / src / build / webpack 等
       否则每个项目都会凭空多出「node modules」「dist」「webpack」几条噪声功能，
       跨项目功能聚合时这些噪声会挤占排行榜前列。 */
    if (SUBPROJECT_EXCLUDE.has(entry.name.toLowerCase())) continue
    const kids = readDirSafe(sub).filter((e) => !e.name.startsWith('.'))
    if (kids.length >= 2 && kids.some((e) => e.isDirectory())) {
      modules.push({
        name: entry.name,
        label: humanize(entry.name) || entry.name,
        dir: entry.name,
        type: '子工程',
      })
    }  }

  return modules
}

/** 收集某项目下的功能模块目录 */
function collectModules(root, stack, distOnly = false, files = []) {
  const modules = []
  const seen = new Set()
  const usedDirs = []
  const candidates = distOnly
    ? [...FEATURE_DIR_CANDIDATES, 'dist', 'build', 'out', 'output']
    : FEATURE_DIR_CANDIDATES

  for (const dir of candidates) {
    const full = path.join(root, dir)
    if (!fs.existsSync(full)) continue
    const entries = readDirSafe(full)
    if (!entries.length) continue
    let hit = 0
    // 'src' 太泛：仅在后端（Java/Python/PHP）且直系子项是分层目录时才采
    if (dir === 'src') {
      const backendish = stack.includes('Java') || stack.includes('Python') || stack.includes('PHP')
      if (!backendish) continue
      /* 后端项目的 src 下多为 main/java、main/resources 这类分层根，
         它们不是业务功能，具体功能由 collectBackendModules 收。 */
      const kids = readDirSafe(full).filter((e) => e.isDirectory())
      const layered = kids.some((k) => ['main', 'test', 'java', 'kotlin', 'resources'].includes(k.name.toLowerCase()))
      if (layered) continue
    }
    // 'lib' 仅 Flutter 用（uni-app 同样按 Flutter 处理）
    if (dir === 'lib' && !stack.includes('Flutter')) continue
    // 'web' / 'dist' 等产物目录不作为功能来源（dist-only 项目例外）
    if (['dist', 'build', 'www', 'output'].includes(dir) && !distOnly) continue
    if (distOnly) {
      // dist-only 项目（如 ueditor）：从产物子目录里挖真实功能点
      if (dir !== 'dist' && dir !== 'build') continue
      const sub = readDirSafe(full).filter((e) => e.isDirectory() && !e.name.startsWith('.'))
      for (const s of sub) {
        const key = `${dir}/${s.name}`
        if (seen.has(key)) continue
        seen.add(key)
        hit += 1
        modules.push({
          name: s.name,
          label: humanize(s.name) || s.name,
          dir: key,
          type: '功能目录',
        })
      }
      if (hit > 0) usedDirs.push(dir)
      // 产物根下的单页入口
      for (const f of readDirSafe(full)) {
        if (!f.isFile()) continue
        if (!/\.html?$/i.test(f.name)) continue
        const key = `${dir}/${f.name}`
        if (seen.has(key)) continue
        seen.add(key)
        hit += 1
        modules.push({
          name: f.name,
          label: humanize(f.name.replace(/\.html?$/i, '')) || f.name,
          dir: key,
          type: '单页',
        })
      }
      continue
    }
    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue
      if (entry.name.startsWith('__')) continue
      const isDir = entry.isDirectory()
      const isComp = /\.(vue|jsx?|tsx?)$/i.test(entry.name)
      if (!isDir && !isComp) continue
      const name = entry.name.replace(/\.(vue|jsx?|tsx?)$/i, '')
      if (!name) continue
      /* 组件目录不算「页面功能」，但组件文件本身要单独收集（见下方 collectComponents） */
      if (INFRA_DIRS.has(name)) continue
      /* Flutter 的 lib/app 是应用装配层（路由表 / 主题 / 启动），不是用户可见功能 */
      if (stack.includes('Flutter') && ['app', 'main', 'routes', 'router', 'theme', 'themes'].includes(name.toLowerCase())) continue
      // 纯语言分包目录（en / zh-CN / locales）跳过
      if (/^(en|zh[-_]?cn|zh[-_]?tw|ko|jp|ja|de|fr|mn|bo|th)$/i.test(name)) continue
      const key = `${dir}/${name}`
      if (seen.has(key)) continue
      seen.add(key)
      hit += 1
      modules.push({
        name,
        label: humanize(name) || name,
        dir: key,
        type: isDir ? '功能目录' : '单页组件',
      })
    }
    if (hit > 0) usedDirs.push(dir)
  }

  /* ---- 容器目录下的「页面子目录」各自展开成模块 ----
     e-commerce-wap 的 67 个页面全在 app/containers/<PageName>/ 下。
     只按一层展开的话，app/containers 会被收成**一个**「功能目录」，
     67 个页面在界面上就变成了一条 —— 这正是「只放代码，没有具体功能」的根源。
     所以：容器类目录再往下看一层，每个子目录（内含页面入口文件）各自成模块。 */
  for (const containerDir of CONTAINER_DIRS) {
    const full = path.join(root, containerDir)
    if (!fs.existsSync(full)) continue
    for (const sub of readDirSafe(full)) {
      if (!sub.isDirectory()) continue
      if (sub.name.startsWith('.') || sub.name.startsWith('__')) continue
      if (INFRA_DIRS.has(sub.name)) continue
      const subKey = `${containerDir}/${sub.name}`
      if (seen.has(subKey)) continue
      /* 子目录里必须有页面入口文件（index.js / index.jsx / *.vue …），
         否则是资源目录（如 images / styles），不算功能。 */
      const subs = readDirSafe(path.join(full, sub.name))
      const hasEntry = subs.some(
        (e) =>
          e.isFile() &&
          /^(index|main|page)\.(vue|jsx?|tsx?)$/i.test(e.name),
      )
      if (!hasEntry) continue
      seen.add(subKey)
      hit += 1
      modules.push({
        name: sub.name,
        label: humanize(sub.name) || sub.name,
        dir: subKey,
        type: '页面容器',
      })
    }
  }

  /* 自研 UI 组件：components / widgets / widgets 目录下的组件文件。
     它们不是「页面功能」，但往往是项目里最有复用价值的成果（AI 光球、手风琴…），
     所以单独以「自研组件」类型收录，供方法展廊展示。 */
  for (const c of collectComponents(root, stack, files)) {
    if (seen.has(c.dir)) continue
    seen.add(c.dir)
    modules.push(c)
  }

  return { modules, usedDirs }
}

/**
 * 收集项目里的自研 UI 组件。
 * @param {string} root 项目根目录
 * @param {Array<string>} stack 技术栈
 * @param {Array<string>} files 项目内文件清单
 * @returns {Array<object>} 组件模块列表
 */
function collectComponents(root, stack, files) {
  const COMPONENT_DIRS = ['components', 'widget', 'widgets', 'ui-kit', 'uikit', 'element']
  const out = []

  /* 常见组件文件名后缀（大驼峰 + .jsx/.js/.vue/.tsx） */
  const looksLikeComponent = /^[A-Z][A-Za-z0-9]*\.(jsx|tsx|vue|js)$/

  for (const f of files) {
    /* files 是绝对路径，转成项目内相对路径再判断 */
    const rel = path.relative(root, f).replace(/\\/g, '/')
    if (rel.startsWith('..')) continue
    const parts = rel.split('/')
    const ci = parts.findIndex((p) => COMPONENT_DIRS.includes(p.toLowerCase()))
    if (ci < 0) continue
    const base = parts[parts.length - 1]
    if (!looksLikeComponent.test(base)) continue
    /* 跳过目录下的聚合入口（index）与纯样式文件 */
    if (/^index\./i.test(base)) continue
    /* 组件路径太深（多层嵌套）的不收，避免把整个组件库铺进来 */
    if (parts.length - ci > 3) continue
    const name = base.replace(/\.(jsx|tsx|vue|js)$/i, '')
    /* 排除明显是工具/配置的文件名 */
    if (/^(use|config|constants?|utils?|helpers?|types?|index)/i.test(name)) continue
    out.push({
      name,
      label: humanize(name) || name,
      dir: rel,
      type: '自研组件',
    })
  }

  /* 同一项目内同名组件只保留第一个（不同目录的同名组件视为一条） */
  const seen = new Set()
  return out.filter((c) => {
    if (seen.has(c.name)) return false
    seen.add(c.name)
    return true
  })
}

/** 补充：后端控制器 / 实体等「非 UI 功能」 */
function collectBackendModules(root, stack) {
  const modules = []
  const isBackend =
    stack.includes('Java') || stack.includes('Python') || stack.includes('PHP') ||
    stack.includes('Express') || stack.includes('Spring')
  if (!isBackend) return modules
  const candidates = []
  const BACKEND_DIRS = new Set([
    'controller', 'controllers', 'service', 'services', 'repository', 'repositories',
    'entity', 'entities', 'model', 'models', 'dao', 'mapper', 'api', 'apis',
    'routes', 'routers', 'handler', 'handlers', 'task', 'tasks', 'job', 'jobs',
    'security', 'filter', 'interceptor', 'aop', 'scheduler', 'consumer', 'producer',
    'domain', 'vo', 'dto', 'bo', 'po',
  ])
  const walk = (dir, depth) => {
    if (depth > 7) return
    for (const entry of readDirSafe(dir)) {
      if (entry.name.startsWith('.') || SKIP_DIRS.has(entry.name)) continue
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        const low = entry.name.toLowerCase()
        // Java 体系只认标准分层目录，避免把 util/constant 等基础设施当业务功能
        const JAVA_LAYER = new Set([
          'controller', 'controllers', 'service', 'services', 'repository', 'repositories',
          'entity', 'entities', 'mapper', 'dao', 'task', 'tasks', 'job', 'jobs',
          'consumer', 'producer', 'scheduler', 'handler', 'handlers', 'aop',
        ])
        const PY_LAYER = new Set([
          'api', 'apis', 'routers', 'routes', 'services', 'views', 'models', 'schemas', 'tasks',
        ])
        const hit = stack.includes('Java')
          ? JAVA_LAYER.has(low)
          : stack.includes('Python')
            ? PY_LAYER.has(low)
            : low === 'controller' || low === 'controllers'
        if (hit) candidates.push(full)
        walk(full, depth + 1)
      }
    }
  }
  walk(root, 0)
  const seen = new Set()
  for (const dir of candidates) {
    const key = path.basename(dir).toLowerCase()
    if (seen.has(key)) continue
    const count = readDirSafe(dir).filter((e) => e.isFile()).length
    if (!count) continue
    seen.add(key)
    modules.push({
      name: path.basename(dir),
      label: humanize(path.basename(dir)) || path.basename(dir),
      dir: path.relative(root, dir),
      type: '后端模块',
      fileCount: count,
    })
  }
  return modules
}

/** README 摘要 */
function readSummary(root) {
  const cands = ['README.md', 'readme.md', 'README.MD', 'README', 'README.txt']
  for (const c of cands) {
    const txt = readTextSafe(path.join(root, c), 60 * 1024)
    if (!txt.trim()) continue
    const lines = txt.split('\n')
    const title = lines.find((l) => /^#\s+\S/.test(l))?.replace(/^#\s+/, '').trim() || null
    const body = lines
      .filter((l) => l.trim() && !/^#/.test(l) && !/^!\[/.test(l) && !/^\[!\[/.test(l))
      .map((l) => l.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`>]/g, '').trim())
    return { title, summary: (body[0] || '').slice(0, 220) || null }
  }
  return { title: null, summary: null }
}

/** 单个项目扫描 */
function scanProject(name, dir) {
  const pkg = readJsonSafe(path.join(dir, 'package.json'))
  const distOnly = isDistOnlyProject(dir)
  const { files, truncated } = collectSourceFiles(dir, 4000, !distOnly)
  const stack = detectStack(pkg, files)
  const stats = statFiles(files)
  const { modules, usedDirs } = collectModules(dir, stack, distOnly, files)
  const backend = collectBackendModules(dir, stack)
  const special = collectSpecialModules(dir)
  // 特殊模块与常规模块按路径去重
  const modulePath = new Set(modules.map((m) => m.dir))
  const extraModules = special.filter((m) => !modulePath.has(m.dir))
  const allModules = [...modules, ...extraModules]

  /* 为每个模块采集真实源码片段（脱敏后才有展示价值） */
  const modulesWithSnippet = allModules.map((m) => {
    const snippet = collectSnippet(dir, m.dir)
    return snippet ? { ...m, snippet } : m
  })
  const routeFiles = findRouteFiles(dir, files)
  const routes = []
  for (const rf of routeFiles) {
    const txt = readTextSafe(rf, 200 * 1024)
    if (!txt) continue
    for (const r of parseRoutes(txt)) {
      if (!routes.some((x) => x.path === r.path)) routes.push(r)
    }
    if (routes.length > 80) break
  }
  const { title, summary } = readSummary(dir)

  return {
    id: name,
    name,
    pkgName: pkg?.name || null,
    version: pkg?.version || null,
    description: pkg?.description || summary || title || null,
    readmeTitle: title,
    stack,
    ecosystem: stack[0] || '其他',
    stats: {
      files: files.length,
      codeFiles: stats.codeFiles,
      lines: stats.lines,
      truncated,
    },
    modules: modulesWithSnippet,
    backendModules: backend,
    featureDirs: usedDirs,
    routes: routes.slice(0, 40),
    routeFileCount: routeFiles.length,
  }
}

/**
 * 技术栈家族：决定侧边栏「存量项目」分组下的二级子分组。
 * 顺序即侧边栏里的呈现顺序，先大后小（React 家族最大，放最前）。
 */
const STACK_FAMILIES = [
  { key: 'react', label: 'React 体系', match: (s) => s === 'React' || s === 'Ant Design' || s === 'Ant Design Pro' || s === 'Umi' },
  { key: 'vue', label: 'Vue 体系', match: (s) => s === 'Vue' },
  { key: 'mobile', label: '跨端移动', match: (s) => s === 'Flutter' || s === 'iOS' || s === 'React Native' },
  { key: 'backend', label: '后端服务', match: (s) => s === 'Java' || s === 'Python' || s === 'PHP' || s === 'Express' },
  { key: 'tooling', label: '工具脚本', match: (s) => s === 'TypeScript' || s === 'JavaScript' },
  { key: 'library', label: '通用库', match: () => true },
]

/**
 * 判定项目所属的技术栈家族（按首个技术栈判定）。
 * @param {string[]} stack 技术栈列表
 * @returns {string} family key
 */
function stackFamily(stack) {
  const primary = stack[0] || '其他'
  const rule = STACK_FAMILIES.find((r) => r.match(primary))
  return (rule || STACK_FAMILIES[STACK_FAMILIES.length - 1]).key
}

/**
 * 路由路径片段：slug 小写 + 非字母数字转连字符。
 *
 * ⚠ 必须与 scripts/legacy-port-vue.mjs 的 routeSlug 保持一致——
 *   扫描器用它产出 manifest.hostRoute（主站菜单据此定位子应用页面），
 *   Vue 生成器用它产出子应用里的真实路由路径，两边必须同规则，
 *   否则菜单点了会跳到 404。
 *
 * ⚠ 中文要保留：存量项目名大量是中文（个人项目基本框架 / vue-element…），
 *   全滤成 ASCII 会让所有项目都退化成同一个 'legacy' 片段，菜单定位全部失效。
 *   中文保留后仍需保证 URL 安全——Vue Router 的 path 允许中文，
 *   浏览器也会自动编码，无需额外处理。
 *
 * @param {string} slug 项目 slug
 * @returns {string} 路由片段
 */
function routeSlug(slug) {
  const s = String(slug || '')
    .toLowerCase()
    .replace(/[^a-z0-9一-龥]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return s || 'legacy'
}

/**
 * 把项目目录名转成 URL 友好的 slug，并保证在给定集合内唯一。
 * 目录名里可能有空格与中文，这里统一成小写连字符形态（中文原样保留）。
 *
 * @param {string} name 项目名
 * @param {Set<string>} used 已占用的 slug 集合（原地写入）
 * @returns {string} 唯一 slug
 */
function slugify(name, used) {
  let slug = name
    .toLowerCase()
    .replace(/[^a-z0-9一-龥]+/g, '-')
    .replace(/^-+|-+$/g, '')
  if (!slug) slug = 'project'
  let candidate = slug
  let n = 2
  while (used.has(candidate)) {
    candidate = `${slug}-${n}`
    n += 1
  }
  used.add(candidate)
  return candidate
}

/**
 * 为某个功能模块采集「入口源码片段」。
 * 目的：Demo 展厅要展示真实代码内容（而不是只有模块名），
 * 所以每个模块都要带上它最核心的那份源码的前若干行。
 *
 * 策略：模块目录下优先找 index.* / 主组件文件；找不到就取体积最大的源码文件。
 * 片段长度有上限（默认 60 行），否则 689 个模块会把数据文件撑到几百 KB。
 *
 * @param {string} root 项目根目录
 * @param {string} modDir 模块的相对目录
 * @param {number} maxLines 片段最大行数
 * @returns {{file:string, lang:string, lines:number, total:number, code:string}|null}
 */
/**
 * 采集模块的真实源码片段。
 *
 * 一个模块往往不止一个文件有信息量：
 *   - 入口文件（index.*）给出组件骨架、动作按钮
 *   - 列定义文件（columns / tableConfig / fields 等）给出表格列与表单字段
 *   - 常量文件（const / config / enum）给出枚举候选项
 *
 * 所以这里不只取「一个最佳文件」，而是按信息价值排序取若干个片段，
 * 供语义抽取器（src/lib/legacy/spec.js）有足够素材还原功能形态。
 *
 * @param {string} root 项目根目录
 * @param {string} modDir 模块相对路径
 * @param {number} maxLines 单个片段最多保留的行数
 * @returns {object|null} { file, lang, lines, total, code, extra[] }
 */
function collectSnippet(root, modDir, maxLines = 60) {
  const dir = path.join(root, modDir)

  /* 模块路径可能不含扩展名（扫描器按「功能名」收集，磁盘上却是 home.js）。
     先尝试补全扩展名，再判断存在性。 */
  let resolved = dir
  if (!fs.existsSync(resolved) && !/\.\w+$/.test(modDir)) {
    const parent = path.dirname(dir)
    const base = path.basename(dir)
    for (const e of readDirSafe(parent)) {
      if (!e.isFile()) continue
      const stem = e.name.replace(/\.\w+$/, '')
      if (stem !== base) continue
      if (!/\.(jsx?|tsx?|vue|dart|html?|py|php|java)$/i.test(e.name)) continue
      resolved = path.join(parent, e.name)
      break
    }
  }
  if (!fs.existsSync(resolved)) {
    /* 路径对不上（模块名来自路由 / 目录推断，磁盘上未必同名）：
       照样返回一个空壳，界面上如实说明「源文件未定位到」，
       而不是让这个模块在列表里彻底消失。 */
    return {
      file: '', lang: 'text', lines: 0, total: 0, code: '', extra: [],
      dirFiles: [], empty: 'missing',
    }
  }

  let candidates = []
  const st = fs.statSync(resolved)
  if (st.isFile()) {
    candidates = [resolved]
  } else {
    /* 目录深度上限：
       Java 包结构天生很深（cn/com/product/webview/service/*.java），
       原来的 2 层上限够不到实际文件，导致整包源码全部采不到片段。
       这里放到 4 层，并用候选数上限兜住 I/O。 */
    const walk = (d, depth) => {
      if (depth > 4) return
      for (const e of readDirSafe(d)) {
        if (e.name.startsWith('.') || e.name === 'node_modules') continue
        const full = path.join(d, e.name)
        if (e.isDirectory()) walk(full, depth + 1)
        else if (/\.(jsx?|tsx?|vue|dart|html?|py|php|java)$/i.test(e.name)) {
          try {
            candidates.push(full)
          } catch { /* ignore */ }
        }
      }
    }
    walk(resolved, 0)
  }
  /* 候选太多时只保留前 300 个：打分只需要代表性文件，
     全量收集对深目录是纯 I/O 浪费。 */
  if (candidates.length > 300) candidates = candidates.slice(0, 300)

  /* 目录里一个源码文件都没有（只有 README / data.json / 配置 等）时，
     照样把目录清单记下来：界面上至少能说明「这个模块由哪些文件构成」，
     而不是一片空白。 */
  if (!candidates.length) {
    const listed = []
    const listWalk = (d, depth) => {
      if (depth > 3 || listed.length >= 400) return
      for (const e of readDirSafe(d)) {
        if (e.name.startsWith('.') || e.name === 'node_modules') continue
        const full = path.join(d, e.name)
        if (e.isDirectory()) listWalk(full, depth + 1)
        else {
          try {
            const txt = readTextSafe(full, 64 * 1024)
            listed.push({
              file: path.relative(root, full),
              lines: txt ? txt.split('\n').length : 0,
            })
          } catch { /* ignore */ }
        }
      }
    }
    listWalk(resolved, 0)
    listed.sort((a, b) => b.lines - a.lines)
    return {
      file: '',
      lang: 'text',
      lines: 0,
      total: 0,
      code: '',
      extra: [],
      dirFiles: listed.slice(0, 40),
      empty: 'no-source',
    }
  }

  /* 读全文并给每个候选打分 */
  const scored = candidates.map((f) => {
    const base = path.basename(f).toLowerCase()
    const isIndex = /^index\./.test(base)
    /* 名字里带「列 / 字段 / 配置 / 常量 / 枚举」的文件通常信息密度最高 */
    const isSpec = /(column|columns|field|fields|config|const|enum|option|schema|type|dict|menu|tab)/i.test(base)
    const text = readTextSafe(f, 120 * 1024)
    const lines = text ? text.split('\n').length : 0
    return { f, isIndex, isSpec, lines, text }
  }).filter((x) => x.text && x.lines > 3)

  /* 源文件存在但内容为空（0 字节）/ 只有空白行：
     这是源项目的客观状态，照样返回空壳并打标记，
     界面上如实说明「源文件为空」，不让它静默消失。 */
  if (!scored.length) {
    return {
      file: path.relative(root, resolved),
      lang: langOf(resolved),
      lines: 0,
      total: 0,
      code: '',
      extra: [],
      dirFiles: [],
      empty: 'empty-file',
    }
  }

  /* 排序：入口优先 → 规格文件优先 → 行数多的优先 */
  scored.sort((a, b) =>
    (b.isIndex - a.isIndex) || (b.isSpec - a.isSpec) || (b.lines - a.lines))

  const picked = scored.slice(0, 3)
  const best = picked[0]
  const allLines = best.text.split('\n')
  const code = allLines.slice(0, maxLines).join('\n')

  /* 附加片段：入口之外的规格文件，供抽取器补充列 / 字段 / 枚举。
     规格文件给更大的行数配额——列定义往往在文件后半段。
     目录型模块（组件目录）列定义常散落在多个子文件里，
     最多收录 6 个片段，保证信息面够宽。
     行数配额刻意压低：extra 是数据文件体积的大头，而列定义
     绝大多数集中在文件前 120 行内，多收的收益很小、代价很大。 */
  const extra = scored.slice(1, 7).map((x) => ({
    file: path.relative(root, x.f),
    lang: langOf(x.f),
    lines: x.lines,
    total: x.lines,
    code: x.text.split('\n').slice(0, maxLines * 2).join('\n'),
  }))

  /* 目录型模块的文件清单 —— 「这个功能目录里到底有哪些文件」，
     是功能构成最硬的证据：入口片段只有几十行，抽不出列时它就是空白，
     而文件清单永远能说清这个模块由哪些子件组成。
     上限 40 个文件，超出按行数降序截断。 */
  let dirFiles = []
  if (fs.statSync(resolved).isDirectory()) {
    const listed = []
    const listWalk = (d, depth) => {
      if (depth > 3 || listed.length >= 400) return
      for (const e of readDirSafe(d)) {
        if (e.name.startsWith('.') || e.name === 'node_modules') continue
        const full = path.join(d, e.name)
        if (e.isDirectory()) listWalk(full, depth + 1)
        else {
          try {
            const txt = readTextSafe(full, 64 * 1024)
            listed.push({
              file: path.relative(root, full),
              lines: txt ? txt.split('\n').length : 0,
            })
          } catch { /* ignore */ }
        }
      }
    }
    listWalk(resolved, 0)
    listed.sort((a, b) => b.lines - a.lines)
    dirFiles = listed.slice(0, 40)
  }

  return {
    file: path.relative(root, best.f),
    lang: langOf(best.f),
    lines: allLines.length,
    total: allLines.length,
    code,
    extra,
    dirFiles,
  }
}

/** 由扩展名判定语言标签 */
function langOf(file) {
  const ext = path.extname(file).toLowerCase()
  if (ext === '.jsx') return 'jsx'
  if (ext === '.tsx') return 'tsx'
  if (ext === '.ts') return 'ts'
  if (ext === '.js') return 'js'
  if (ext === '.vue') return 'vue'
  if (ext === '.dart') return 'dart'
  if (ext === '.html' || ext === '.htm') return 'html'
  if (ext === '.py') return 'python'
  if (ext === '.php') return 'php'
  if (ext === '.java') return 'java'
  if (ext === '.css' || ext === '.less' || ext === '.scss') return 'css'
  return 'text'
}

/**
 * 探针：在给定源根下找出真正的项目目录。
 *
 * probe='flat'：每个子目录都是一个项目（Front-End 的组织方式）。
 * probe='auto'：目录要先判断是「项目」还是「分组容器」——
 *   分组容器自身没有 package.json，但其下有真正的项目
 *   （Volks 的 2018-07-11 / next / dcop-admin-portal 就是这种），
 *   于是下探一层把容器里的项目取出来，而不是把容器本身当项目。
 *
 * @param {object} source 源定义
 * @returns {Array<{name:string, dir:string, rel:string, depth:number}>}
 */
function probeProjects(source) {
  const out = []
  /* 判定「这个目录自己是不是一个项目」：有 package.json 即是 */
  const isProjectDir = (dir) => fs.existsSync(path.join(dir, 'package.json'))

  const walk = (dir, rel, depth) => {
    for (const entry of readDirSafe(dir)) {
      if (!entry.isDirectory()) continue
      const name = entry.name
      if (NON_PROJECT_EXACT.has(name)) continue
      if (name.startsWith('.')) continue
      const child = path.join(dir, name)
      const childRel = rel ? `${rel}/${name}` : name

      if (isProjectDir(child)) {
        out.push({ name, dir: child, rel: childRel, depth })
        continue
      }

      if (source.probe === 'auto' && depth < 2) {
        /* 无 package.json：先看它是不是「容器」——
           容器下有带 package.json 的子目录，或有带源码的子目录。 */
        const subs = readDirSafe(child).filter((e) => e.isDirectory() && !e.name.startsWith('.'))
        const containerLike = subs.some((e) => isProjectDir(path.join(child, e.name)))
        if (containerLike) {
          walk(child, childRel, depth + 1)
          continue
        }
        /* 不是容器但自身有源码 → 仍是一个项目（无 package.json 的老项目） */
        const distOnly = isDistOnlyProject(child)
        const { files } = collectSourceFiles(child, 200, !distOnly)
        if (files.length > 0) {
          out.push({ name, dir: child, rel: childRel, depth })
          continue
        }
        /* 容器但子目录都没有 pkg：再下探一层试试（分组容器套分组容器） */
        if (subs.length && depth < 2) {
          walk(child, childRel, depth + 1)
          continue
        }
        out.push({ name, dir: child, rel: childRel, depth, empty: true })
        continue
      }

      const distOnly = isDistOnlyProject(child)
      const { files } = collectSourceFiles(child, 600, !distOnly)
      if (files.length === 0) {
        out.push({ name, dir: child, rel: childRel, depth, empty: true })
        continue
      }
      out.push({ name, dir: child, rel: childRel, depth })
    }
  }
  walk(source.root, '', 0)
  return out
}

/**
 * 源码布局指纹：把项目内源码文件的「相对路径」排序后算一个哈希。
 *
 * 用途：素材库里同一项目可能存了两份副本（Volks 的 dcop-admin-portal
 * 同时出现在 2018-07-11/ 与顶层目录），文件名相同但磁盘路径不同。
 * 只看「项目内部的文件布局」就能认出这是同一个项目，不必靠内容逐字比对
 * ——副本之间常有细微差异，按内容比会漏判。
 *
 * @param {string} dir 项目目录
 * @returns {string} 十六进制指纹
 */
function sourceFingerprint(dir) {
  const { files } = collectSourceFiles(dir, 400, false)
  const rels = files
    .map((f) => path.relative(dir, f))
    .sort()
    .join('\n')
  /* FNV-1a 32 位 */
  let h = 0x811c9dc5
  for (let i = 0; i < rels.length; i += 1) {
    h ^= rels.charCodeAt(i)
    h = Math.imul(h, 0x01000193) >>> 0
  }
  return `${files.length.toString(16)}-${h.toString(16)}`
}

/**
 * 相似项目去重表（12/01 八轮，用户要求「名称不同但内容相似只保留一个」）。
 *
 * 每条是「被剔除项目 sourcePath → 保留项目」。判定依据是模块名集合的
 * 覆盖率（详见 docs/FEATURES.md §10.5）：
 *   hc-apm-mobile-ib      → hc-apm-mobile         143/144 模块重合（99.3%）
 *   hc-apm-mobile-old     → hc-apm-mobile         143/174 模块重合，仅多旧壳
 *   hc-apm-monitor-new    → hc-apm-monitor-web    50/50 全覆盖
 *   hc-apm-monitor        → hc-apm-monitor-web    10/13 重合（旧版）
 *   hc-apm-pad-inhouseteam→ hc-apm-pad            37/38 全覆盖
 *   rcc-dashboar          → iot-rcc-dashboard     指纹相同 100-b7b562d5
 *   hc-apm-xinhe          → iot-rcc-dashboard     4/4 全覆盖
 *   hc-apm-local-defend   → hc-apm-local-admin    10/10 全覆盖
 *   hc-apm-web-page       → hc-mvs-frontend-pc    16/16 全覆盖
 *
 * ⚠ 只列 React 侧重复项；Vue 侧的 webpool/web-carpool 副本不在此表
 *   （用户本次只要求清理 React 体系，且 Vue 侧有独立守卫）。
 */
const SIMILAR_DROP = new Map([
  ['hc-apm-mobile-ib', 'hc-apm-mobile'],
  ['hc-apm-mobile-old', 'hc-apm-mobile'],
  ['hc-apm-monitor-new', 'hc-apm-monitor-web'],
  ['hc-apm-monitor', 'hc-apm-monitor-web'],
  ['hc-apm-pad-inhouseteam', 'hc-apm-pad'],
  ['rcc-dashboar', 'iot-rcc-dashboard'],
  ['hc-apm-xinhe', 'iot-rcc-dashboard'],
  ['hc-apm-local-defend', 'hc-apm-local-admin'],
  ['hc-apm-web-page', 'hc-mvs-frontend-pc'],
])

/**
 * 全空项目判定：项目下**每一个模块**都没有任何可用内容时才剔除整个项目。
 *
 * 用户诉求（12/01）：「如果一个模块下什么都没有就把整个项目去除」。
 * 口径刻意严格——只要任一模块还有源码片段 / 规格片段 / 目录文件清单，
 * 就算这个项目有可整理的信息，保留；只有全部模块都是
 * `missing` / `no-source` / `empty-file` 三种空壳，才视为空项目。
 *
 * ⚠ 别放宽到「部分模块空」：存量库里很多项目只有一两个模块是空文件，
 *   其余模块有真实代码，放宽会误删整片项目。
 *
 * @param {object} p 扫描到的项目对象
 * @returns {boolean} 是否所有模块都为空
 */
function isVacantProject(p) {
  const modules = [...(p.modules || []), ...(p.backendModules || [])]
  if (!modules.length) return true
  return modules.every((m) => {
    const sn = m.snippet
    if (!sn) return true
    if (String(sn.code || '').trim()) return false
    if ((sn.extra || []).length) return false
    if ((sn.dirFiles || []).length) return false
    return ['missing', 'no-source', 'empty-file'].includes(sn.empty)
  })
}

/** 主流程 */
function main() {
  const projects = []
  const skipped = []
  const sources = []
  const usedIds = new Set()

  for (const source of SRC_SOURCES) {
    if (!fs.existsSync(source.root)) {
      console.error(`源根目录不存在：${source.root}（跳过该源）`)
      skipped.push({ name: source.root, reason: '源根目录不存在' })
      continue
    }
    const found = probeProjects(source)
    let kept = 0
    for (const cand of found) {
      const { name, dir, rel } = cand
      if (cand.empty) {
        skipped.push({ name: rel, reason: '空目录（无源码文件）', source: source.key })
        continue
      }
      process.stdout.write(`扫描 ${rel} ... `)
      /* 扫描结果立即过脱敏：落库的数据不允许带客户名 / 内部域名 / 人名 */
      const p = sanitizeProject(scanProject(name, dir))
      /* 来源与落地位置：
         source 标明它来自哪个素材库；host 标明功能该落到主站还是 Vue 子应用。
         host 的判定只看「是不是 Vue 体系」——React 体系落主站，Vue 体系落 qiankun 子应用。 */
      p.source = source.key
      p.sourceLabel = source.label
      p.sourcePath = rel
      p.host = p.stack.includes('Vue') ? 'vue' : 'react'
      /* id 必须全局唯一：它是菜单 key 与路由参数。
         同一份源码在两个源里各存一份（Volks 的 saic-backend）时会撞名，
         这时给后来者加来源短前缀消歧，不改展示用的 name。 */
      if (usedIds.has(p.id)) {
        p.id = `${source.key}-${p.id}`
      }
      while (usedIds.has(p.id)) p.id = `${p.id}-2`
      usedIds.add(p.id)
      /* 副本指纹：同一项目在素材库里有两份时（Volks 的 dcop 就有两处），
         用「源码相对路径集合」算一个哈希——只取路径不取内容，
         因为两份副本常有细微内容差异，但文件布局是一样的。 */
      p.fingerprint = sourceFingerprint(dir)
      /* 相似项目去重：内容高度重合的项目只保留一个，其余留痕到 skipped。
         必须在 projects.push 之前做，否则生成物与扫描器口径会漂移。 */
      const keepInstead = SIMILAR_DROP.get(rel) || SIMILAR_DROP.get(p.id)
      if (keepInstead) {
        skipped.push({
          name: p.name,
          reason: `内容与 ${keepInstead} 高度重合，去重后只保留后者`,
          source: source.key,
        })
        console.log(`${p.stack.join('/')} · 与 ${keepInstead} 相似，跳过（留痕 skipped）`)
        continue
      }
      /* 全空项目（所有模块都是空壳）不落地：菜单里放一个点开全是空的水货项目，
         比没有这个项目更糟。留痕到 skipped 以便核对「没漏掉什么」。 */
      if (isVacantProject(p)) {
        skipped.push({ name: rel, reason: '项目下所有模块均无源码内容', source: source.key })
        console.log(`${p.stack.join('/')} · 全空项目，跳过（留痕 skipped）`)
        continue
      }
      projects.push(p)
      kept += 1
      console.log(`${p.stack.join('/')} · ${p.modules.length} 模块 · ${p.stats.codeFiles} 文件 · → ${p.host}`)
    }
    sources.push({ key: source.key, label: source.label, root: source.root, projects: kept })
  }

  /* —— 副本标注（不去重）——
     素材库里同一项目常有两份副本（Volks 的 dcop、Front-End 的 web-carpool/webpool、
     rcc-dashboar/iot-rcc-dashboard 等）。它们目录名不同、属于不同的项目实例，
     用户的「全部项目」口径是按目录计的，所以**不合并**——
     但要留痕标出「这几个其实是同一份东西」，便于核对功能是否有遗漏。

     指纹相同即视为同一项目；副本数记进 totals 供守卫生成。 */
  const byFingerprint = new Map()
  const duplicates = []
  for (const p of projects) {
    const prev = byFingerprint.get(p.fingerprint)
    if (!prev) {
      byFingerprint.set(p.fingerprint, p)
      continue
    }
    duplicates.push({ name: p.name, sameAs: prev.name, sourcePath: p.sourcePath })
  }

  projects.sort((a, b) => a.name.localeCompare(b.name, 'zh-Hans-CN'))
  skipped.sort((a, b) => a.name.localeCompare(b.name, 'zh-Hans-CN'))

  const totals = {
    projects: projects.length,
    modules: projects.reduce((s, p) => s + p.modules.length + p.backendModules.length, 0),
    uiModules: projects.reduce((s, p) => s + p.modules.length, 0),
    backendModules: projects.reduce((s, p) => s + p.backendModules.length, 0),
    routes: projects.reduce((s, p) => s + p.routes.length, 0),
    codeFiles: projects.reduce((s, p) => s + p.stats.codeFiles, 0),
    lines: projects.reduce((s, p) => s + p.stats.lines, 0),
    skipped: skipped.length,
    duplicates: duplicates.length,
    /* 按落地位置分流：React 体系落主站，Vue 体系落 qiankun 子应用 */
    reactProjects: projects.filter((p) => p.host === 'react').length,
    vueProjects: projects.filter((p) => p.host === 'vue').length,
  }

  /* —— 完整数据模块（页面用）—— */
  /* extra 片段（列定义 / 常量等规格文件）是数据文件体积的大头，
     单独拆成一个模块，让 projects.js 保持轻量、便于按需加载。 */
  const extraIndex = {}
  const extraData = []
  for (const p of projects) {
    for (const m of [...p.modules, ...p.backendModules]) {
      if (!m.snippet?.extra?.length) continue
      const key = `${p.name}::${m.name}`
      /* ⚠ ref 必须是「这一条在 extraData 里的绝对下标」。
         旧写法 push 之后才取 extraData.length，得到的是「下一个模块的起始下标」，
         整段偏移一位 → 抽取器拿到的永远是隔壁模块的列定义。
         这里先记 base，再按 base + i 逐条落位。 */
      const base = extraData.length
      extraIndex[key] = base
      extraData.push(...m.snippet.extra)
      /* 主文件里只留索引，片段内容在 projectsExtra.js */
      m.snippet.extra = m.snippet.extra.map((e, i) => ({ file: e.file, ref: base + i }))
    }
  }

  const projectsBody = `/**
 * projects.js · 存量项目功能清单（生成物，勿手改）
 * ===============================================================
 * 由 scripts/legacy-scan.mjs 扫描「旧项目素材库」自动生成。
 * 数据源：${SRC_SOURCES.map((s) => s.root).join(' , ')}
 * 覆盖 ${totals.projects} 个项目 / ${totals.modules} 个功能模块 / ${totals.routes} 条路由。
 *
 * 每个项目带 host 字段标明落地位置：
 *   host='react' → 功能重实现到 React 主站（src/pages/legacy/…）
 *   host='vue'   → 功能重实现到 qiankun Vue 子应用（micro-apps/vue-app/src/pages/legacy/…）
 *
 * snippet.extra 里的 { file, ref } 是「规格文件片段」的索引，
 * 片段正文在 projectsExtra.js（单独成文件，避免主数据文件过大）。
 *
 * ⚠ 改数据请改扫描器后重跑：node scripts/legacy-scan.mjs
 *   tests/unit/legacy-projects.test.mjs 会核对本文件与源目录的条目一致性。
 */
export const LEGACY_SOURCE_ROOTS = ${JSON.stringify(SRC_SOURCES.map((s) => ({ key: s.key, label: s.label, root: s.root })), null, 2)}

export const LEGACY_TOTALS = ${JSON.stringify(totals, null, 2)}

/** 被跳过的非项目条目（编辑器配置 / 日志 / 空目录 / 散落文件），留痕以便核对「全部项目」 */
export const LEGACY_SKIPPED = ${JSON.stringify(skipped, null, 2)}

/** 同一项目的重复副本（按源码布局指纹判定），留痕以便核对「没漏掉什么」 */
export const LEGACY_DUPLICATES = ${JSON.stringify(duplicates, null, 2)}

export const LEGACY_PROJECTS = ${JSON.stringify(projects, null, 2)}

export default LEGACY_PROJECTS
`

  const extraBody = `/**
 * projectsExtra.js · 存量项目「规格文件片段」正文（生成物，勿手改）
 * ===============================================================
 * 由 scripts/legacy-scan.mjs 生成。这些片段是列定义 / 常量 / 配置等
 * 「信息密度高但不含界面骨架」的源码，用来在本站还原旧功能的界面形态与字段。
 *
 * projects.js 里 snippet.extra 的 { file, ref } 指向本文件的行号。
 *
 * ⚠ 改数据请改扫描器后重跑：node scripts/legacy-scan.mjs
 */
export const LEGACY_EXTRA = ${JSON.stringify(extraData, null, 2)}

export default LEGACY_EXTRA
`

  /* —— 轻量清单模块（侧边栏菜单用，避免把全量数据打进主 chunk）——
     每个项目额外带 family（技术栈家族），侧边栏据此分二级子分组，
     子分组内仍按项目名排列。 */
  const manifestSlugs = new Set()
  const manifest = projects.map((p) => {
    /* ⚠ slug 要先算出来——hostRoute 得基于它派生，
       而项目对象上并没有 slug 字段（slug 只存在于本表）。 */
    const slug = slugify(p.id, manifestSlugs)
    return {
      id: p.id,
      name: p.name,
      label: p.name,
      slug,
      modules: p.modules.length + p.backendModules.length,
      stack: p.stack[0] || '其他',
      family: stackFamily(p.stack),
      /* 落地位置与来源：菜单按此把项目分到「主站 / Vue 子应用」两组 */
      host: p.host,
      source: p.source,
      sourcePath: p.sourcePath,
      /* Vue 系项目在子应用里的路由路径（主站菜单据此定位到具体页面） */
      hostRoute: p.host === 'vue' ? vueRouteOf(slug, routeSlug(slug)) : null,
    }
  })
  const manifestBody = `/**
 * manifest.js · 存量项目清单索引（生成物，勿手改）
 * ===============================================================
 * 由 scripts/legacy-scan.mjs 生成：只含 id / 名称 / slug / 模块数 / 主技术栈 / 家族。
 * 侧边栏菜单按项目名分菜单时只依赖本文件（体积小），
 * 需要完整功能清单时再按 id 到 projects.js 里查。
 *
 * ⚠ slug 是项目的 URL 路径片段（/legacy/<slug>），由扫描器生成并保证唯一；
 *   页面侧的 projectSlug() 直接读本表，两处不会漂移。
 */
export const LEGACY_MANIFEST = ${JSON.stringify(manifest, null, 2)}

/** 技术栈家族定义（决定侧边栏二级子分组的顺序与名称） */
export const LEGACY_FAMILIES = ${JSON.stringify(STACK_FAMILIES.map(({ key, label }) => ({ key, label })), null, 2)}

export default LEGACY_MANIFEST
`

  fs.mkdirSync(path.dirname(OUT_PROJECTS), { recursive: true })
  fs.writeFileSync(OUT_PROJECTS, projectsBody, 'utf8')
  fs.writeFileSync(OUT_MANIFEST, manifestBody, 'utf8')
  fs.writeFileSync(OUT_EXTRA, extraBody, 'utf8')

  console.log('\n=== 汇总 ===')
  console.log(`项目 ${totals.projects} 个（跳过 ${totals.skipped} · 去重副本 ${totals.duplicates}）`)
  console.log(`功能模块 ${totals.modules} 个（UI ${totals.uiModules} / 后端 ${totals.backendModules}）`)
  console.log(`路由 ${totals.routes} 条 · 源码文件 ${totals.codeFiles} · 代码行 ${totals.lines}`)
  console.log(`落地分流：React 主站 ${totals.reactProjects} 个 · Vue 子应用 ${totals.vueProjects} 个`)
  console.log(`输出：\n  ${OUT_PROJECTS}\n  ${OUT_MANIFEST}\n  ${OUT_EXTRA}`)
}

main()

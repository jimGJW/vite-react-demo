/**
 * legacy/sanitize.js · 存量项目数据脱敏规则（唯一真源）
 * ===============================================================
 * 旧项目素材库里带了不少内部标识：客户医院名、集团品牌名、内部域名、
 * 人名代号、产品代号等。这些内容会被扫进 projects.js 并展示到页面上，
 * 因此在「扫描 → 落库」之间必须过一道脱敏。
 *
 * 分工原则：
 *   - 项目名（目录名）本身**不脱敏**：它是菜单的 key 与用户的识别锚点，
 *     抹掉就分不清是哪个项目了。用户要求「按项目名分 menu」，靠的就是它。
 *   - 描述 / 包名 / 模块路径 / 路由等**内容字段全部脱敏**：这些是文本内容，
 *     容易夹带客户名、内部域名、人名，属于真正需要遮蔽的部分。
 *
 * 脱敏手法一律用「同类中性占位」而不是删除，保证句子读得通：
 *   邵逸夫医院 → 示范医院
 *   GE Healthcare → 某医疗设备集团
 *   zoe → 同事A
 *   https://apm.gehealthcloud.cn/web → https://<内部域名>/web
 *
 * ⚠ 规则表只增不改已有映射：改了会让历史扫描产物与新产物对不上。
 */

/**
 * 精确替换表：键为原文，值为脱敏后的中性表述。
 * 顺序有意义——长串在前，避免短串先把长串截断。
 */
export const EXACT_RULES = [
  // —— 客户 / 机构名 ——
  ['邵逸夫', '示范医院'],
  ['邵逸夫医院', '示范医院'],
  ['邵逸夫数据监控平台', '示范医院数据监控平台'],

  // —— 集团 / 品牌名 ——
  ['GE Healthcare', '某医疗设备集团'],
  ['GE HealthCloud', '某医疗设备集团云平台'],
  ['gehealthcloud', 'internal-cloud'],
  ['GE operation', '某集团运维'],
  ['GE APM', 'APM'],

  // —— 人名 / 代号 ——
  ['for zoe', '面向业务方'],
  ['zoe', '同事A'],

  // —— 内部组织 / 项目代号 ——
  // ⚠ 2026-12-09：原映射 hc-apm → apm 仍保留产品线缩写，识别度太高，
  //    改成不带业务含义的 sample。12-16 起 sample 已是项目正式代号前缀
  //    （hc-apm-* → sample-* / hc-apm-mobile-* → mobile-*），内容字段里的
  //    sample 不再需要脱敏，故移除原 ['hc-apm','sample'] 规则（改名后成自映射）。
  //    下面两条带空格的旧品牌名脱敏仍有效。
  ['HC APM (Asset Performance Management)', 'SAMPLE'],
  ['HC APM', 'SAMPLE'],
]

/**
 * 正则替换表：用于内部域名、包名作用域等结构化片段。
 * 每条都要带 [global] 标志。
 */
export const REGEX_RULES = [
  // npm 作用域：@gehc-ux/xxx → @internal-ux/xxx
  [/@gehc-ux\//g, '@internal-ux/'],
  // 内部域名：apm.gehealthcloud.cn → <内部域名>
  [/[a-z0-9-]+\.gehealthcloud\.cn/gi, '<内部域名>'],
  // Java 包路径里的组织代号：com/apm/ → com/product/
  [/\bcom\/apm\//g, 'com/product/'],

  /* ---- 凭据与内网拓扑（2026-11-30 补）----
     补这两条的起因：闭环检查时在导出的 demo 资源里扫到
     ① 硬编码的 Bearer 令牌（注释里也藏着完整 JWT）
     ② 配置文件里的内网 IP 段
     两者都会随 demo 一起被搬到浏览器里，属于必须遮蔽的真凭据。

     ⚠ 替换时只换**值**、保留**键名**与**引号结构**：
     键名改了会破坏对象取值逻辑，引号丢了会直接语法报错——
     这就是「脱敏要彻底，但只保留功能完整逻辑」的具体含义。 */

  // 硬编码凭据：保留键名，只把字符串值换成占位符
  // 键名清单要覆盖 camelCase（\b 在词内部不成立，accessToken 不会被 \btoken 命中）
  [/\b((?:appId|appKey|appSecret|appSecretKey|app_secret|client_secret|apiKey|api_key|apiSecret|accessKey|access_key|accessToken|secretKey|secret_key|secretToken|authToken|privateKey|password|passwd|token)\s*[:=]\s*)(['"])[^'"\s]{8,}\2/gi,
    '$1$2<已脱敏凭据>$2'],
  // Authorization 头里的 Bearer 令牌
  [/\bBearer\s+[A-Za-z0-9_\-.=]{16,}/g, 'Bearer <已脱敏令牌>'],
  // 裸 JWT（三段式 base64url）
  [/\bey[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/g, '<已脱敏令牌>'],
  // 内网地址段（10 / 172.16-31 / 192.168）
  [/\b(?:10\.\d{1,3}\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3})\b/g,
    '<内网地址>'],
]

/**
 * 对一段文本做脱敏。
 * @param {string} text 原文
 * @returns {string} 脱敏后的文本
 */
export function sanitizeText(text) {
  if (typeof text !== 'string' || !text) return text
  let out = text
  for (const [from, to] of EXACT_RULES) {
    if (!out.includes(from)) continue
    out = out.split(from).join(to)
  }
  for (const [rx, to] of REGEX_RULES) {
    out = out.replace(rx, to)
  }
  return out
}

/**
 * 脱敏一个路径片段（模块目录 / 路由路径）。
 * 与文本脱敏同规则，但额外把「看起来像内部域名」的部分替换掉。
 * @param {string} path 路径
 * @returns {string} 脱敏后的路径
 */
export function sanitizePath(path) {
  return sanitizeText(path)
}

/**
 * 脱敏一个 npm 包名（去掉内部作用域，保留包主体名）。
 * @param {string} pkgName 包名
 * @returns {string} 脱敏后的包名
 */
export function sanitizePkgName(pkgName) {
  return sanitizeText(pkgName)
}

/**
 * 脱敏一个模块对象（含源码片段）。
 * 源码片段里的敏感串比描述更多：接口地址、npm 作用域、内部包路径都会出现在代码里，
 * 所以必须同样过一遍规则表。
 *
 * @param {object} mod 模块对象
 * @returns {object} 脱敏后的模块对象
 */
export function sanitizeModule(mod) {
  if (!mod?.snippet) {
    return {
      ...mod,
      label: sanitizeText(mod.label),
      dir: sanitizePath(mod.dir),
    }
  }
  return {
    ...mod,
    label: sanitizeText(mod.label),
    dir: sanitizePath(mod.dir),
    snippet: {
      ...mod.snippet,
      file: sanitizePath(mod.snippet.file),
      code: sanitizeText(mod.snippet.code),
    },
  }
}

/**
 * 全量脱敏一个项目对象（浅拷贝，不改原对象）。
 * 项目名（id / name）保持原样——它是菜单 key 与识别锚点。
 *
 * @param {object} project 扫描器产出的项目对象
 * @returns {object} 脱敏后的项目对象
 */
export function sanitizeProject(project) {
  return {
    ...project,
    pkgName: project.pkgName ? sanitizePkgName(project.pkgName) : project.pkgName,
    description: sanitizeText(project.description),
    readmeTitle: sanitizeText(project.readmeTitle),
    modules: project.modules.map(sanitizeModule),
    backendModules: project.backendModules.map(sanitizeModule),
    routes: project.routes.map((r) => ({
      ...r,
      path: sanitizePath(r.path),
      name: r.name ? sanitizeText(r.name) : r.name,
    })),
  }
}

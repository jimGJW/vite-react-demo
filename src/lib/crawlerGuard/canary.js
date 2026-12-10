/**
 * Canary token：内容溯源蜜罐
 * ===============================================================
 * 这不是密钥，故意随前端 bundle 与文档公开，靠「唯一性」溯源：
 * 一旦在外部站点、AI 回答、搜索结果里看到这串，就能确认内容被抓取或外泄，
 * 而不是靠猜测。它不阻止抓取，只回答「内容到底有没有被拿走」。
 *
 * 不要改 token 值：改了等于换成没人认识的标识，历史溯源链会断。
 * 确实需要轮换时，在 docs/PROJECT-CRAWLER-GUARD.md 记录新旧值与日期。
 */

/** 唯一标识：故意放在前端与手册里，搜索它即可定位外泄去向 */
export const CANARY_TOKEN = 'CNRY-8f4b-2026-v1-guard'

/** 直接用精确匹配搜索，避免通用词噪音 */
export const CANARY_SEARCH_URL = `https://www.google.com/search?q=%22${CANARY_TOKEN}%22`

/** 文档中心直达 key（侧边栏 ?doc=crawlerguard） */
export const CANARY_DOC_KEY = 'crawlerguard'

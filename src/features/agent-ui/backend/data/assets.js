/**
 * backend/data/assets.js · 静态资产（后端资源库）
 * ===============================================================
 * 真实产品里这些是 CDN / 对象存储上的图片地址，由接口下发给前端。
 * 演示里用内联 SVG(data:image) 保证离线可跑，但归属不变：**前端不内置资源**。
 * 页面拿到的只是响应体里的一个 url 字段。
 */
/** 周报封面：内联 SVG，data:image 协议，离线可用 */
export const REPORT_COVER = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%230f172a'/%3E%3Cstop offset='1' stop-color='%232563eb'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='360' fill='url(%23g)'/%3E%3Ccircle cx='540' cy='72' r='64' fill='%23ffffff' opacity='0.12'/%3E%3Ctext x='48' y='178' font-size='40' fill='%23ffffff' font-family='sans-serif'%3E%E6%9C%AC%E5%91%A8%E7%BB%8F%E8%90%A5%E5%91%A8%E6%8A%A5%3C/text%3E%3Ctext x='48' y='220' font-size='20' fill='%23ffffff' opacity='0.75' font-family='sans-serif'%3E11-04 ~ 11-10 %C2%B7 %E8%87%AA%E5%8A%A8%E7%94%9F%E6%88%90%3C/text%3E%3C/svg%3E"

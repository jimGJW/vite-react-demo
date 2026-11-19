/**
 * mock/profiles.js · 传输档位（「怎么发」而不是「发什么」）
 * ===============================================================
 * 同一份数据用不同档位发出去，就是不同的线上事故：
 *   standard 正常流      slow 卡顿      drop 中途断      liar 头被网关改写
 *   flood 混入没见过的字段               empty 网关吞流   hang 迟迟不响应
 *
 * 数据样本（fixtures/）与传输档位（这里）分开，才能在页面上自由组合：
 * 「同一份客服事件流，用正常速发一次，再用断流发一次」—— 前端代码一行不用改。
 */

/** 分块与节奏的档位 */
export const TRANSPORT_PROFILES = Object.freeze({
  /** 正常后端：首字节 70ms，每条之间 14ms，隔条把 JSON 切成两半 */
  standard: { ttfb: 70, gap: 14, splitEvery: 2, heartbeatEvery: 5 },

  /** 卡顿后端：每块间隔 260ms —— 用来看加载态、取消、以及「首块迟迟不来」 */
  slow: { ttfb: 220, gap: 260, splitEvery: 3, heartbeatEvery: 4 },

  /** 一次性 JSON：没有流，整段给（但大 JSON 同样会被网络分片） */
  json: { ttfb: 120, gap: 6, splitEvery: 99 },

  /** NDJSON：一行一条，行间 36ms */
  ndjson: { ttfb: 70, gap: 36, splitEvery: 1 },

  /** 纯文本：按段落逐个到 */
  text: { ttfb: 90, gap: 40, splitEvery: 99 },

  /** 中途断流：发到 60% 直接关连接，不发结束标记 */
  drop: { ttfb: 70, gap: 14, splitEvery: 2, cutRatio: 0.6 },

  /**
   * 谎报 Content-Type：内容是 SSE，头写 text/plain，且**不给** X-Agent-Protocol。
   * 这是网关改写响应头后的真实表现，也是「只信 Content-Type 就全盘皆输」的来源。
   */
  liar: {
    ttfb: 60,
    gap: 14,
    splitEvery: 3,
    overrideHeaders: { 'Content-Type': 'text/plain; charset=utf-8' },
    dropDeclared: true,
  },

  /**
   * 混入未知字段：在合法事件之间夹几条「认不出的东西」。
   * 前端应当只计数、不崩、不污染正文 —— 后端新增事件类型时全靠这条兜住。
   */
  flood: {
    ttfb: 60,
    gap: 14,
    splitEvery: 4,
    heartbeatEvery: 5,
    injectEvery: 3,
    inject: [
      { foo: 'bar', nested: { a: 1 } },
      { type: 'BRAND_NEW_EVENT_FROM_FUTURE', payload: { x: 1 } },
      { weird: [1, 2, 3] },
    ],
  },

  /** 200 但没有 body：网关吞流的典型表现，界面不能一直转圈 */
  empty: { ttfb: 40, noBody: true },

  /** 连接建立后一个字节都不给：验证超时与取消 */
  hang: { ttfb: 0, hang: true },

  /** 错误响应：体是 JSON，没有分块的必要 */
  error: { ttfb: 40, splitEvery: 99 },
})

/** 常用档位名（端点目录里写字符串即可） */
export const PROFILE_NAMES = Object.freeze(Object.keys(TRANSPORT_PROFILES))

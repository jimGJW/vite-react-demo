/**
 * 远端书源 API 客户端：调用 vite-novel-proxy.mjs 的 /api/novel/* 端点。
 * 全部 POST + JSON；代理仅 dev server 存在，生产构建请求会 404，前端据此给明确提示。
 */

async function post(action, payload) {
  let res
  try {
    res = await fetch(`/api/novel/${action}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new Error('无法连接本地开发服务（代理仅在 dev 模式可用）')
  }
  let data
  try {
    data = await res.json()
  } catch {
    throw new Error(`代理返回了非 JSON（HTTP ${res.status}）`)
  }
  if (!res.ok || !data.ok) {
    throw new Error(data.error || `代理请求失败（HTTP ${res.status}）`)
  }
  return data
}

export function searchRemote(source, key) {
  return post('search', { source, key })
}

export function fetchCatalog(source, url) {
  return post('catalog', { source, url })
}

export function fetchChapter(source, url) {
  return post('chapter', { source, url })
}

export function probeSource(source) {
  return post('probe', { source, key: '三体' })
}

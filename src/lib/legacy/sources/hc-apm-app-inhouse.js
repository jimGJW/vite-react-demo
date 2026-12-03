/**
 * lib/legacy/sources/ · hc-apm-app-inhouse 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 hc-apm-app-inhouse，正文已在扫描阶段完成脱敏。
 * 共 1 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "build",
    "label": "build",
    "dir": "app/build",
    "file": "app/build/intermediates/assets/debug/index.html",
    "lang": "html",
    "lines": 79,
    "code": "<!DOCTYPE html>\n<html>\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>Custom Fetch Demo</title>\n</head>\n<body>\n<div id=\"result\"></div>\n\n<script>\n    // 实现 JSBridge 回调处理\n    window.JSBridge = {\n        _callbacks: new Map(),\n        _requestId: 0,\n\n        _handleResponse(response) {\n            const callback = this._callbacks.get(response.requestId);\n            if (callback) {\n                callback.resolve(response);\n                this._callbacks.delete(response.requestId);\n            }\n        },\n\n        _handleError(error) {\n            const callback = this._callbacks.get(error.requestId);\n            if (callback) {\n                callback.reject(error);\n                this._callbacks.delete(error.requestId);\n            }\n        }\n    };\n\n    // 实现 fetch\n    window.fetch = function(url, options = {}) {\n        return new Promise((resolve, reject) => {\n            const requestId = JSBridge._requestId++;\n            JSBridge._callbacks.set(requestId, { resolve, reject });\n\n            const requestParams = {\n                url,\n                method: options.method || 'GET',\n                headers: options.headers,\n                body: options.body,\n                timeout: options.timeout,\n                requestId\n            };\n\n            JSBridge.request(JSON.stringify(requestParams));\n        });\n    };\n\n    // 测试代码\n    async function testFetch() {\n        try {\n            const response = await fetch('https://api.github.com/users/github');\n            const data = await response.json();\n            document.getElementById('result').textContent = JSON.stringify(data, null, 2);\n        } catch (error) {\n            document.getElementById('result').textContent = 'Error: ' + error.message;"
  }
]

export default PROJECT_SOURCES

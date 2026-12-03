/**
 * lib/legacy/sources/ · SPEC 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 SPEC，正文已在扫描阶段完成脱敏。
 * 共 3 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "my-first-speckit",
    "label": "测试（子工程）",
    "dir": "my-first-speckit",
    "file": "my-first-speckit/index.html",
    "lang": "html",
    "lines": 51,
    "code": "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>简易加法工具</title>\n  <style>\n    body { font-family: system-ui, sans-serif; max-width: 420px; margin: 60px auto; padding: 0 16px; }\n    h1 { font-size: 20px; }\n    .row { display: flex; gap: 8px; align-items: center; margin: 16px 0; }\n    input { width: 100px; padding: 8px; font-size: 16px; }\n    button { padding: 8px 16px; font-size: 16px; cursor: pointer; }\n    #result { font-size: 18px; margin-top: 16px; min-height: 24px; }\n    .error { color: #c0392b; }\n  </style>\n</head>\n<body>\n  <h1>简易加法工具</h1>\n  <div class=\"row\">\n    <input id=\"a\" type=\"text\" placeholder=\"数字 a\" value=\"1\">\n    <span>+</span>\n    <input id=\"b\" type=\"text\" placeholder=\"数字 b\" value=\"2\">\n    <button id=\"calc\">计算</button>\n  </div>\n  <div id=\"result\"></div>\n\n  <script type=\"module\">\n    import { add } from './add.js';\n\n    const $ = (id) => document.getElementById(id);\n    const result = $('result');\n\n    function parse(v) {\n      const t = v.trim();\n      return t === '' ? NaN : Number(t);\n    }\n\n    $('calc').addEventListener('click', () => {\n      try {\n        const sum = add(parse($('a').value), parse($('b').value));\n        result.textContent = `结果：${sum}`;\n        result.className = '';\n      } catch (e) {\n        result.textContent = `错误：${e.message}`;\n        result.className = 'error';\n      }\n    });\n  </script>\n</body>\n</html>\n"
  },
  {
    "name": "2048",
    "label": "2048",
    "dir": "2048",
    "file": "2048/index.html",
    "lang": "html",
    "lines": 358,
    "code": "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0, viewport-fit=cover\" />\n  <title>2048 · Speckit Edition</title>\n\n  <!-- PWA Manifest -->\n  <link rel=\"manifest\" href=\"manifest.json\" />\n\n  <!-- iOS PWA 支持 -->\n  <meta name=\"apple-mobile-web-app-capable\" content=\"yes\" />\n  <meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black-translucent\" />\n  <meta name=\"apple-mobile-web-app-title\" content=\"2048\" />\n  <link rel=\"apple-touch-icon\" href=\"apple-touch-icon.png\" />\n\n  <!-- Android / 通用 -->\n  <meta name=\"mobile-web-app-capable\" content=\"yes\" />\n  <meta name=\"theme-color\" content=\"#bbada0\" />\n  <style>\n    /* ── 全局重置与基础变量 ── */\n    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }\n\n    :root {\n      --bg: #faf8ef;\n      --header-bg: #bbada0;\n      --cell-bg: #cdc1b4;\n      --radius: 6px;\n      --gap: 12px;\n      --cell-size: 100px;\n      /* 各数值对应的背景色与文字色 */\n      --c2:    #eee4da; --t2:    #776e65;\n      --c4:    #ede0c8; --t4:    #776e65;\n      --c8:    #f2b179; --t8:    #f9f6f2;\n      --c16:   #f59563; --t16:   #f9f6f2;\n      --c32:   #f67c5f; --t32:   #f9f6f2;\n      --c64:   #f65e3b; --t64:   #f9f6f2;\n      --c128:  #edcf72; --t128:  #f9f6f2;\n      --c256:  #edcc61; --t256:  #f9f6f2;\n      --c512:  #edc850; --t512:  #f9f6f2;\n      --c1024: #edc53f; --t1024: #f9f6f2;\n      --c2048: #edc22e; --t2048: #f9f6f2;\n    }\n\n    body {\n      background: var(--bg);\n      display: flex;\n      flex-direction: column;\n      align-items: center;\n      min-height: 100vh;\n      /* iOS 刘海屏 safe area */\n      padding: max(24px, env(safe-area-inset-top)) 16px\n               max(16px, env(safe-area-inset-bottom))\n               16px;\n      font-family: \"Clear Sans\", \"Helvetica Neue\", Arial, sans-serif;\n      color: #776e65;\n      user-select: none;\n      touch-action: none; /* 防止触摸事件触发页面滚动 */\n    }\n"
  },
  {
    "name": "my-first-speckit",
    "label": "测试（规格）",
    "dir": "my-first-speckit",
    "file": "my-first-speckit/index.html",
    "lang": "html",
    "lines": 51,
    "code": "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>简易加法工具</title>\n  <style>\n    body { font-family: system-ui, sans-serif; max-width: 420px; margin: 60px auto; padding: 0 16px; }\n    h1 { font-size: 20px; }\n    .row { display: flex; gap: 8px; align-items: center; margin: 16px 0; }\n    input { width: 100px; padding: 8px; font-size: 16px; }\n    button { padding: 8px 16px; font-size: 16px; cursor: pointer; }\n    #result { font-size: 18px; margin-top: 16px; min-height: 24px; }\n    .error { color: #c0392b; }\n  </style>\n</head>\n<body>\n  <h1>简易加法工具</h1>\n  <div class=\"row\">\n    <input id=\"a\" type=\"text\" placeholder=\"数字 a\" value=\"1\">\n    <span>+</span>\n    <input id=\"b\" type=\"text\" placeholder=\"数字 b\" value=\"2\">\n    <button id=\"calc\">计算</button>\n  </div>\n  <div id=\"result\"></div>\n\n  <script type=\"module\">\n    import { add } from './add.js';\n\n    const $ = (id) => document.getElementById(id);\n    const result = $('result');\n\n    function parse(v) {\n      const t = v.trim();\n      return t === '' ? NaN : Number(t);\n    }\n\n    $('calc').addEventListener('click', () => {\n      try {\n        const sum = add(parse($('a').value), parse($('b').value));\n        result.textContent = `结果：${sum}`;\n        result.className = '';\n      } catch (e) {\n        result.textContent = `错误：${e.message}`;\n        result.className = 'error';\n      }\n    });\n  </script>\n</body>\n</html>\n"
  }
]

export default PROJECT_SOURCES

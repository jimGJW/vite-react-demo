/**
 * lib/legacy/sources/ · svg 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 svg，正文已在扫描阶段完成脱敏。
 * 共 2 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "jquery.js",
    "label": "jquery",
    "dir": "jquery.js",
    "file": "jquery.js",
    "lang": "js",
    "lines": 4710,
    "code": "/*! jQuery v3.5.1 | (c) JS Foundation and other contributors | jquery.org/license */\n!(function (e, t) {\n  \"use strict\"\n  \"object\" == typeof module && \"object\" == typeof module.exports\n    ? (module.exports = e.document\n        ? t(e, !0)\n        : function (e) {\n            if (!e.document) throw new Error(\"jQuery requires a window with a document\")\n            return t(e)\n          })\n    : t(e)\n})(\"undefined\" != typeof window ? window : this, function (C, e) {\n  \"use strict\"\n  var t = [],\n    r = Object.getPrototypeOf,\n    s = t.slice,\n    g = t.flat\n      ? function (e) {\n          return t.flat.call(e)\n        }\n      : function (e) {\n          return t.concat.apply([], e)\n        },\n    u = t.push,\n    i = t.indexOf,\n    n = {},\n    o = n.toString,\n    v = n.hasOwnProperty,\n    a = v.toString,\n    l = a.call(Object),\n    y = {},\n    m = function (e) {\n      return \"function\" == typeof e && \"number\" != typeof e.nodeType\n    },\n    x = function (e) {\n      return null != e && e === e.window\n    },\n    E = C.document,\n    c = { type: !0, src: !0, nonce: !0, noModule: !0 }\n  function b(e, t, n) {\n    var r,\n      i,\n      o = (n = n || E).createElement(\"script\")\n    if (((o.text = e), t)) for (r in c) (i = t[r] || (t.getAttribute && t.getAttribute(r))) && o.setAttribute(r, i)\n    n.head.appendChild(o).parentNode.removeChild(o)\n  }\n  function w(e) {\n    return null == e ? e + \"\" : \"object\" == typeof e || \"function\" == typeof e ? n[o.call(e)] || \"object\" : typeof e\n  }\n  var f = \"3.5.1\",\n    S = function (e, t) {\n      return new S.fn.init(e, t)\n    }\n  function p(e) {\n    var t = !!e && \"length\" in e && e.length,\n      n = w(e)\n    return !m(e) && !x(e) && (\"array\" === n || 0 === t || (\"number\" == typeof t && 0 < t && t - 1 in e))\n  }\n  ;(S.fn = S.prototype = {\n    jquery: f,"
  },
  {
    "name": "svg.html",
    "label": "svg",
    "dir": "svg.html",
    "file": "svg.html",
    "lang": "html",
    "lines": 133,
    "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <meta http-equiv=\"X-UA-Compatible\" content=\"ie=edge\">\n    <script src='./jquery.js'></script>\n    <title>Document</title>\n</head>\n<body>\n    <svg width=\"100\" height=\"100\">\n        <circle cx=\"50\" cy=\"50\" r=\"40\" fill=\"red\" stroke=\"green\" stroke-width=\"10\" id=\"1.1\">\n    \n        </circle>\n    </svg> \n\n    <svg width=\"100%\" height=\"200\">\n        <rect x=\"50\" y=\"50\" r=\"40\" width=\"300\" height=\"100\" style=stroke:green;fill:pink>\n    \n        </rect>\n    </svg> \n</body>\n<script>\nfunction chineseLetter (arr, dataLeven) {\n    var letter = 'abcdefghjklmnopqrstwxyz'.split('')\n    var zh = \"阿八嚓哒妸发旮哈讥咔垃痳拏噢妑七呥扨它穵夕丫帀\".split('')\n    /* 获取数组元素比较的值 */\n    function getValue (option) {\n      if (!dataLeven) return option\n      var data = option\n      dataLeven.split('.').filter(function (item) {\n        data = data[item]\n      })\n      return data + ''\n    }\n    /* 进行排序 */\n    arr.sort(function (item1, item2) {\n      return getValue(item1).localeCompare(getValue(item2), 'zh-Hans-CN')\n    })\n    /* 判断需要排序的字符串是否含有中文字符 */\n    if (/[\\u4e00-\\u9fff]/.test(getValue(arr[0])) && typeof arr[0] === 'object') pySegSort(0, 0)\n    /* 给省列表中添加首字符 */\n    function pySegSort (letterIndex, zhIndex) {\n      var first = true // 首次是否加 字母标识\n      for (var i = zhIndex; i < arr.length; i++) {\n        var item = arr[i]\n        //      是否有值 && 当前值大于等于本次字母的最小值 && (最后一位 || 当前值小于下次字母的最小值)\n        var state = zh[letterIndex] && getValue(item).localeCompare(zh[letterIndex], 'zh') >= 0 && (letterIndex === letter.length - 1 || getValue(item).localeCompare(zh[letterIndex+1], 'zh') < 0)\n        if (state) { // 满足条件，同一个首字母下的：例如 A 下的所有省份\n          if (first) { //是否是第一次出现\n            item.letter = letter[letterIndex].toUpperCase()\n            first = false\n          } else {\n            item.letter = ''\n          }\n        } else { // 递归调用 函数，进行下次字母下的排列\n          letterIndex++\n          if (letterIndex < letter.length) {\n            pySegSort(letterIndex, i)\n            break"
  }
]

export default PROJECT_SOURCES

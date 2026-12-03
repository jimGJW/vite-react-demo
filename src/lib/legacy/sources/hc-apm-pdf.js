/**
 * lib/legacy/sources/ · hc-apm-pdf 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 hc-apm-pdf，正文已在扫描阶段完成脱敏。
 * 共 3 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "debugger",
    "label": "debugger",
    "dir": "web/debugger",
    "file": "web/debugger.js",
    "lang": "js",
    "lines": 625,
    "code": "/* Copyright 2012 Mozilla Foundation\n *\n * Licensed under the Apache License, Version 2.0 (the \"License\");\n * you may not use this file except in compliance with the License.\n * You may obtain a copy of the License at\n *\n *     http://www.apache.org/licenses/LICENSE-2.0\n *\n * Unless required by applicable law or agreed to in writing, software\n * distributed under the License is distributed on an \"AS IS\" BASIS,\n * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\n * See the License for the specific language governing permissions and\n * limitations under the License.\n */\n/* eslint-disable no-var */\n\n\"use strict\";\n\nvar FontInspector = (function FontInspectorClosure() {\n  var fonts;\n  var active = false;\n  var fontAttribute = \"data-font-name\";\n  function removeSelection() {\n    const divs = document.querySelectorAll(`span[${fontAttribute}]`);\n    for (const div of divs) {\n      div.className = \"\";\n    }\n  }\n  function resetSelection() {\n    const divs = document.querySelectorAll(`span[${fontAttribute}]`);\n    for (const div of divs) {\n      div.className = \"debuggerHideText\";\n    }\n  }\n  function selectFont(fontName, show) {\n    const divs = document.querySelectorAll(\n      `span[${fontAttribute}=${fontName}]`\n    );\n    for (const div of divs) {\n      div.className = show ? \"debuggerShowText\" : \"debuggerHideText\";\n    }\n  }\n  function textLayerClick(e) {\n    if (\n      !e.target.dataset.fontName ||\n      e.target.tagName.toUpperCase() !== \"SPAN\"\n    ) {\n      return;\n    }\n    var fontName = e.target.dataset.fontName;\n    var selects = document.getElementsByTagName(\"input\");\n    for (var i = 0; i < selects.length; ++i) {\n      var select = selects[i];\n      if (select.dataset.fontName !== fontName) {\n        continue;\n      }\n      select.checked = !select.checked;\n      selectFont(fontName, select.checked);\n      select.scrollIntoView();\n    }"
  },
  {
    "name": "util",
    "label": "工具函数",
    "dir": "web/util",
    "file": "web/util.js",
    "lang": "js",
    "lines": 7,
    "code": ";(function () {\n  if (window.frames.length !== parent.frames.length) {\n    document.getElementById(\"secondaryDownload\").className += \" hideButton\"\n    document.getElementById(\"download\").className += \" hideButton\"\n  }\n})()\n"
  },
  {
    "name": "viewer",
    "label": "viewer",
    "dir": "web/viewer",
    "file": "web/viewer.html",
    "lang": "html",
    "lines": 406,
    "code": "<!DOCTYPE html>\n<!--\nCopyright 2012 Mozilla Foundation\n\nLicensed under the Apache License, Version 2.0 (the \"License\");\nyou may not use this file except in compliance with the License.\nYou may obtain a copy of the License at\n\n    http://www.apache.org/licenses/LICENSE-2.0\n\nUnless required by applicable law or agreed to in writing, software\ndistributed under the License is distributed on an \"AS IS\" BASIS,\nWITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\nSee the License for the specific language governing permissions and\nlimitations under the License.\n\nAdobe CMap resources are covered by their own copyright but the same license:\n\n    Copyright 1990-2015 Adobe Systems Incorporated.\n\nSee https://github.com/adobe-type-tools/cmap-resources\n-->\n<html dir=\"ltr\" mozdisallowselectionprint>\n  <head>\n    <meta charset=\"utf-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1, maximum-scale=1\">\n    <meta name=\"google\" content=\"notranslate\">\n    <meta http-equiv=\"X-UA-Compatible\" content=\"IE=edge\">\n    <title>PDF.js viewer</title>\n\n\n    <link rel=\"stylesheet\" href=\"viewer.css\">\n    <link rel=\"stylesheet\" href=\"index.css\">\n\n\n<!-- This snippet is used in production (included from viewer.html) -->\n<link rel=\"resource\" type=\"application/l10n\" href=\"locale/locale.properties\">\n<script src=\"../build/pdf.js\"></script>\n\n\n  <script src=\"viewer.js\"></script>\n\n\n  </head>\n\n  <body tabindex=\"1\" class=\"loadingInProgress\">\n    <div id=\"outerContainer\">\n\n      <div id=\"sidebarContainer\">\n        <div id=\"toolbarSidebar\">\n          <div class=\"splitToolbarButton toggled\">\n            <button id=\"viewThumbnail\" class=\"toolbarButton toggled\" title=\"Show Thumbnails\" tabindex=\"2\" data-l10n-id=\"thumbs\">\n               <span data-l10n-id=\"thumbs_label\">Thumbnails</span>\n            </button>\n            <button id=\"viewOutline\" class=\"toolbarButton\" title=\"Show Document Outline (double-click to expand/collapse all items)\" tabindex=\"3\" data-l10n-id=\"document_outline\">\n               <span data-l10n-id=\"document_outline_label\">Document Outline</span>\n            </button>\n            <button id=\"viewAttachments\" class=\"toolbarButton\" title=\"Show Attachments\" tabindex=\"4\" data-l10n-id=\"attachments\">\n               <span data-l10n-id=\"attachments_label\">Attachments</span>\n            </button>"
  }
]

export default PROJECT_SOURCES

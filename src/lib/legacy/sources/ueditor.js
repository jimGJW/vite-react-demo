/**
 * lib/legacy/sources/ · ueditor 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 ueditor，正文已在扫描阶段完成脱敏。
 * 共 1 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "utf8-php",
    "label": "utf8 php",
    "dir": "dist/utf8-php",
    "file": "dist/utf8-php/index.html",
    "lang": "html",
    "lines": 175,
    "code": "<!DOCTYPE HTML>\r\n<html>\r\n<head>\r\n    <title>完整demo</title>\r\n    <meta http-equiv=\"Content-Type\" content=\"text/html;charset=utf-8\"/>\r\n    <script type=\"text/javascript\" charset=\"utf-8\" src=\"ueditor.config.js\"></script>\r\n    <script type=\"text/javascript\" charset=\"utf-8\" src=\"ueditor.all.min.js\"> </script>\r\n    <!--建议手动加在语言，避免在ie下有时因为加载语言失败导致编辑器加载失败-->\r\n    <!--这里加载的语言文件会覆盖你在配置项目里添加的语言类型，比如你在配置项目里配置的是英文，这里加载的中文，那最后就是中文-->\r\n    <script type=\"text/javascript\" charset=\"utf-8\" src=\"lang/zh-cn/zh-cn.js\"></script>\r\n\r\n    <style type=\"text/css\">\r\n        .clear {\r\n            clear: both;\r\n        }\r\n    </style>\r\n</head>\r\n<body>\r\n<div>\r\n    <h1>完整demo</h1>\r\n    <script id=\"editor\" type=\"text/plain\" style=\"width:1024px;height:500px;\"></script>\r\n</div>\r\n<div id=\"btns\">\r\n    <div>\r\n        <button onclick=\"getAllHtml()\">获得整个html的内容</button>\r\n        <button onclick=\"getContent()\">获得内容</button>\r\n        <button onclick=\"setContent()\">写入内容</button>\r\n        <button onclick=\"setContent(true)\">追加内容</button>\r\n        <button onclick=\"getContentTxt()\">获得纯文本</button>\r\n        <button onclick=\"getPlainTxt()\">获得带格式的纯文本</button>\r\n        <button onclick=\"hasContent()\">判断是否有内容</button>\r\n        <button onclick=\"setFocus()\">使编辑器获得焦点</button>\r\n        <button onmousedown=\"isFocus(event)\">编辑器是否获得焦点</button>\r\n        <button onmousedown=\"setblur(event)\" >编辑器失去焦点</button>\r\n\r\n    </div>\r\n    <div>\r\n        <button onclick=\"getText()\">获得当前选中的文本</button>\r\n        <button onclick=\"insertHtml()\">插入给定的内容</button>\r\n        <button id=\"enable\" onclick=\"setEnabled()\">可以编辑</button>\r\n        <button onclick=\"setDisabled()\">不可编辑</button>\r\n        <button onclick=\" UE.getEditor('editor').setHide()\">隐藏编辑器</button>\r\n        <button onclick=\" UE.getEditor('editor').setShow()\">显示编辑器</button>\r\n        <button onclick=\" UE.getEditor('editor').setHeight(300)\">设置编辑器的高度为300</button>\r\n    </div>\r\n\r\n    <div>\r\n        <button onclick=\"getLocalData()\" >获取草稿箱内容</button>\r\n        <button onclick=\"clearLocalData()\" >清空草稿箱</button>\r\n    </div>\r\n\r\n</div>\r\n<div>\r\n    <button onclick=\"createEditor()\"/>\r\n    创建编辑器</button>\r\n    <button onclick=\"deleteEditor()\"/>\r\n    删除编辑器</button>\r\n</div>\r\n\r\n</body>\r"
  }
]

export default PROJECT_SOURCES

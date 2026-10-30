/**
 * Studio · 表格组件出口
 * ===============================================================
 * 统一收口 table 目录的对外导出（含 splitByKeyword 高亮分词工具），
 * 业务侧从 '@components/Studio/table' 引入。
 */
export { default as Highlighter } from './Highlighter.jsx'
export { default as TreeTable } from './TreeTable.jsx'
export { default as EditableTable } from './EditableTable.jsx'
export { splitByKeyword } from './highlight.js'

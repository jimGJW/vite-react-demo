/**
 * lib/legacy/sources/ · Back Program 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 Back Program，正文已在扫描阶段完成脱敏。
 * 共 1 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "com",
    "label": "com",
    "dir": "src/main/java/com",
    "file": "src/main/java/com/example/backprogram/service/TableService.java",
    "lang": "java",
    "lines": 525,
    "code": "package com.example.backprogram.service;\n\nimport com.example.backprogram.model.ColumnInfo;\nimport com.example.backprogram.model.PageResult;\nimport com.example.backprogram.model.TableInfo;\nimport com.example.backprogram.web.ApiException;\nimport org.springframework.dao.DataAccessException;\nimport org.springframework.jdbc.core.ConnectionCallback;\nimport org.springframework.jdbc.core.JdbcTemplate;\nimport org.springframework.jdbc.support.GeneratedKeyHolder;\nimport org.springframework.jdbc.support.KeyHolder;\nimport org.springframework.stereotype.Service;\n\nimport java.math.BigDecimal;\nimport java.sql.Connection;\nimport java.sql.DatabaseMetaData;\nimport java.sql.PreparedStatement;\nimport java.sql.ResultSet;\nimport java.sql.SQLException;\nimport java.sql.Statement;\nimport java.sql.Time;\nimport java.sql.Timestamp;\nimport java.sql.Types;\nimport java.time.LocalDate;\nimport java.time.LocalDateTime;\nimport java.time.LocalTime;\nimport java.time.format.DateTimeFormatter;\nimport java.util.ArrayList;\nimport java.util.Comparator;\nimport java.util.HashMap;\nimport java.util.HashSet;\nimport java.util.LinkedHashMap;\nimport java.util.List;\nimport java.util.Locale;\nimport java.util.Map;\nimport java.util.Set;\nimport java.util.stream.Collectors;\n\n/**\n * 通用的表数据读写服务。\n *\n * <p>表名、字段名全部来自数据库元数据，并对标识符做引号转义；\n * 因此新增一张表（或视图）后，不需要修改任何 Java 代码。</p>\n */\n@Service\npublic class TableService {\n\n    private static final DateTimeFormatter DATE_TIME_FORMAT = DateTimeFormatter.ofPattern(\"yyyy-MM-dd HH:mm:ss\");\n    private static final DateTimeFormatter TIME_FORMAT = DateTimeFormatter.ofPattern(\"HH:mm:ss\");\n\n    private static final Set<Integer> TEXT_TYPES = Set.of(\n            Types.CHAR, Types.VARCHAR, Types.LONGVARCHAR,\n            Types.NCHAR, Types.NVARCHAR, Types.LONGNVARCHAR,\n            Types.CLOB, Types.NCLOB);\n\n    private final JdbcTemplate jdbc;\n\n    public TableService(JdbcTemplate jdbc) {\n        this.jdbc = jdbc;\n    }"
  }
]

export default PROJECT_SOURCES

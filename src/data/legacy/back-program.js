/**
 * data/legacy/back-program.js · Back Program 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 Back Program（Java）。
 *
 * 这一层只放**数据**：按业务域组织的列 / 表单项 / 动作 / 枚举 / 示例数据行。
 * 页面层（src/pages/legacy/）只负责渲染与交互，不硬编码任何业务字段。
 *
 * 体例对齐手工精修的 VehicleConfig（车型配置中心）：
 * 一个业务域 = 一个可筛选、可增删改的表，域与域之间并列成 Tab。
 *
 * ⚠ 全部为脱敏的通用示例数据（示例中心 / 示例用户 A / 正常 / 待处理…），
 *   不含任何真实客户名、内部域名、人名或凭据。
 *
 * ⚠ 本文件由 scripts/legacy-port-react.mjs 生成，勿手改；
 *   改数据请改扫描器 / 抽取器后重跑生成器。
 */

/** 项目元信息（来源 / 技术栈 / 规模） */
export const BACKPROGRAM_PROJECT = {
  name: "Back Program",
  slug: "back-program",
  stack: ["Java"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "一个开箱即用的 Java 后端示例项目：Spring Boot 3 + H2 本地文件数据库 + 原生 HTML 页面。",
  domainCount: 2,
  moduleCount: 3,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const BACKPROGRAM_DOMAINS = [
  {
    "key": "Back Program::java",
    "label": "java",
    "name": "java",
    "page": null,
    "modules": [
      {
        "name": "com",
        "label": "com",
        "dir": "src/main/java/com",
        "type": "功能目录",
        "file": "src/main/java/com/example/backprogram/service/TableService.java",
        "lines": 525,
        "fileCount": 7,
        "empty": "",
        "pattern": "table-list",
        "patternLabel": "表格列表",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "com.example.backprogram.model.ColumnInfo",
            "com.example.backprogram.model.PageResult",
            "com.example.backprogram.model.TableInfo",
            "com.example.backprogram.web.ApiException",
            "org.springframework.dao.DataAccessException",
            "org.springframework.jdbc.core.ConnectionCallback",
            "org.springframework.jdbc.core.JdbcTemplate",
            "org.springframework.jdbc.support.GeneratedKeyHolder",
            "org.springframework.jdbc.support.KeyHolder",
            "org.springframework.stereotype.Service",
            "java.math.BigDecimal",
            "java.sql.Connection",
            "java.sql.DatabaseMetaData",
            "java.sql.PreparedStatement",
            "java.sql.ResultSet",
            "java.sql.SQLException",
            "java.sql.Statement",
            "java.sql.Time",
            "java.sql.Timestamp",
            "java.sql.Types",
            "java.time.LocalDate",
            "java.time.LocalDateTime",
            "java.time.LocalTime",
            "java.time.format.DateTimeFormatter"
          ],
          "elements": [
            "Integer",
            "String",
            "Map",
            "ColumnInfo",
            "OrderDto",
            "Object"
          ],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [
            "health",
            "info",
            "tables",
            "table",
            "row",
            "insert",
            "update",
            "delete",
            "addCorsMappings",
            "backProgramOpenAPI",
            "list",
            "get",
            "create"
          ],
          "classes": [
            "TableService",
            "TableController",
            "WebConfig",
            "OpenApiConfig",
            "OrderService"
          ],
          "routes": [
            "/api",
            "/health",
            "/info",
            "/tables",
            "/tables/{table}",
            "/tables/{table}/rows",
            "/tables/{table}/rows/{id}"
          ],
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": [
            {
              "file": "src/main/java/com/example/backprogram/service/TableService.java",
              "lines": 525
            },
            {
              "file": "src/main/java/com/example/backprogram/service/OrderService.java",
              "lines": 229
            },
            {
              "file": "src/main/java/com/example/backprogram/service/ProductService.java",
              "lines": 228
            },
            {
              "file": "src/main/java/com/example/backprogram/service/UserService.java",
              "lines": 219
            },
            {
              "file": "src/main/java/com/example/backprogram/service/Validation.java",
              "lines": 129
            },
            {
              "file": "src/main/java/com/example/backprogram/web/TableController.java",
              "lines": 100
            },
            {
              "file": "src/main/java/com/example/backprogram/web/ApiExceptionHandler.java",
              "lines": 87
            },
            {
              "file": "src/main/java/com/example/backprogram/api/OrderApiController.java",
              "lines": 75
            },
            {
              "file": "src/main/java/com/example/backprogram/api/ProductApiController.java",
              "lines": 74
            },
            {
              "file": "src/main/java/com/example/backprogram/api/UserApiController.java",
              "lines": 74
            },
            {
              "file": "src/main/java/com/example/backprogram/api/SystemApiController.java",
              "lines": 42
            },
            {
              "file": "src/main/java/com/example/backprogram/service/OverviewService.java",
              "lines": 40
            },
            {
              "file": "src/main/java/com/example/backprogram/config/WebConfig.java",
              "lines": 36
            },
            {
              "file": "src/main/java/com/example/backprogram/config/StartupLogger.java",
              "lines": 35
            },
            {
              "file": "src/main/java/com/example/backprogram/web/ApiException.java",
              "lines": 33
            },
            {
              "file": "src/main/java/com/example/backprogram/service/Timestamps.java",
              "lines": 25
            },
            {
              "file": "src/main/java/com/example/backprogram/config/OpenApiConfig.java",
              "lines": 22
            },
            {
              "file": "src/main/java/com/example/backprogram/dto/OrderDto.java",
              "lines": 22
            },
            {
              "file": "src/main/java/com/example/backprogram/dto/OverviewDto.java",
              "lines": 21
            },
            {
              "file": "src/main/java/com/example/backprogram/dto/PageResponse.java",
              "lines": 20
            },
            {
              "file": "src/main/java/com/example/backprogram/dto/ProductDto.java",
              "lines": 19
            },
            {
              "file": "src/main/java/com/example/backprogram/BackProgramApplication.java",
              "lines": 18
            },
            {
              "file": "src/main/java/com/example/backprogram/model/TableInfo.java",
              "lines": 18
            },
            {
              "file": "src/main/java/com/example/backprogram/dto/ProductRequest.java",
              "lines": 17
            },
            {
              "file": "src/main/java/com/example/backprogram/model/ColumnInfo.java",
              "lines": 17
            },
            {
              "file": "src/main/java/com/example/backprogram/dto/UserDto.java",
              "lines": 16
            },
            {
              "file": "src/main/java/com/example/backprogram/model/PageResult.java",
              "lines": 16
            },
            {
              "file": "src/main/java/com/example/backprogram/dto/CreateOrderRequest.java",
              "lines": 14
            },
            {
              "file": "src/main/java/com/example/backprogram/dto/UserRequest.java",
              "lines": 14
            },
            {
              "file": "src/main/java/com/example/backprogram/dto/OrderStatusRequest.java",
              "lines": 8
            }
          ]
        }
      }
    ],
    "pattern": "table-list",
    "patternLabel": "表格列表",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [],
      "imports": [
        "com.example.backprogram.model.ColumnInfo",
        "com.example.backprogram.model.PageResult",
        "com.example.backprogram.model.TableInfo",
        "com.example.backprogram.web.ApiException",
        "org.springframework.dao.DataAccessException",
        "org.springframework.jdbc.core.ConnectionCallback",
        "org.springframework.jdbc.core.JdbcTemplate",
        "org.springframework.jdbc.support.GeneratedKeyHolder",
        "org.springframework.jdbc.support.KeyHolder",
        "org.springframework.stereotype.Service",
        "java.math.BigDecimal",
        "java.sql.Connection",
        "java.sql.DatabaseMetaData",
        "java.sql.PreparedStatement",
        "java.sql.ResultSet",
        "java.sql.SQLException",
        "java.sql.Statement",
        "java.sql.Time",
        "java.sql.Timestamp",
        "java.sql.Types",
        "java.time.LocalDate",
        "java.time.LocalDateTime",
        "java.time.LocalTime",
        "java.time.format.DateTimeFormatter"
      ],
      "elements": [
        "Integer",
        "String",
        "Map",
        "ColumnInfo",
        "OrderDto",
        "Object"
      ],
      "props": [],
      "state": [],
      "apis": [],
      "functions": [
        "health",
        "info",
        "tables",
        "table",
        "row",
        "insert",
        "update",
        "delete",
        "addCorsMappings",
        "backProgramOpenAPI",
        "list",
        "get",
        "create"
      ],
      "classes": [
        "TableService",
        "TableController",
        "WebConfig",
        "OpenApiConfig",
        "OrderService"
      ],
      "routes": [
        "/api",
        "/health",
        "/info",
        "/tables",
        "/tables/{table}",
        "/tables/{table}/rows",
        "/tables/{table}/rows/{id}"
      ],
      "sections": [],
      "entries": [],
      "libs": [],
      "assets": []
    },
    "files": [
      {
        "file": "src/main/java/com/example/backprogram/service/TableService.java",
        "lines": 525
      },
      {
        "file": "src/main/java/com/example/backprogram/service/OrderService.java",
        "lines": 229
      },
      {
        "file": "src/main/java/com/example/backprogram/service/ProductService.java",
        "lines": 228
      },
      {
        "file": "src/main/java/com/example/backprogram/service/UserService.java",
        "lines": 219
      },
      {
        "file": "src/main/java/com/example/backprogram/service/Validation.java",
        "lines": 129
      },
      {
        "file": "src/main/java/com/example/backprogram/web/TableController.java",
        "lines": 100
      },
      {
        "file": "src/main/java/com/example/backprogram/web/ApiExceptionHandler.java",
        "lines": 87
      },
      {
        "file": "src/main/java/com/example/backprogram/api/OrderApiController.java",
        "lines": 75
      },
      {
        "file": "src/main/java/com/example/backprogram/api/ProductApiController.java",
        "lines": 74
      },
      {
        "file": "src/main/java/com/example/backprogram/api/UserApiController.java",
        "lines": 74
      },
      {
        "file": "src/main/java/com/example/backprogram/api/SystemApiController.java",
        "lines": 42
      },
      {
        "file": "src/main/java/com/example/backprogram/service/OverviewService.java",
        "lines": 40
      },
      {
        "file": "src/main/java/com/example/backprogram/config/WebConfig.java",
        "lines": 36
      },
      {
        "file": "src/main/java/com/example/backprogram/config/StartupLogger.java",
        "lines": 35
      },
      {
        "file": "src/main/java/com/example/backprogram/web/ApiException.java",
        "lines": 33
      },
      {
        "file": "src/main/java/com/example/backprogram/service/Timestamps.java",
        "lines": 25
      },
      {
        "file": "src/main/java/com/example/backprogram/config/OpenApiConfig.java",
        "lines": 22
      },
      {
        "file": "src/main/java/com/example/backprogram/dto/OrderDto.java",
        "lines": 22
      },
      {
        "file": "src/main/java/com/example/backprogram/dto/OverviewDto.java",
        "lines": 21
      },
      {
        "file": "src/main/java/com/example/backprogram/dto/PageResponse.java",
        "lines": 20
      },
      {
        "file": "src/main/java/com/example/backprogram/dto/ProductDto.java",
        "lines": 19
      },
      {
        "file": "src/main/java/com/example/backprogram/BackProgramApplication.java",
        "lines": 18
      },
      {
        "file": "src/main/java/com/example/backprogram/model/TableInfo.java",
        "lines": 18
      },
      {
        "file": "src/main/java/com/example/backprogram/dto/ProductRequest.java",
        "lines": 17
      },
      {
        "file": "src/main/java/com/example/backprogram/model/ColumnInfo.java",
        "lines": 17
      },
      {
        "file": "src/main/java/com/example/backprogram/dto/UserDto.java",
        "lines": 16
      },
      {
        "file": "src/main/java/com/example/backprogram/model/PageResult.java",
        "lines": 16
      },
      {
        "file": "src/main/java/com/example/backprogram/dto/CreateOrderRequest.java",
        "lines": 14
      },
      {
        "file": "src/main/java/com/example/backprogram/dto/UserRequest.java",
        "lines": 14
      },
      {
        "file": "src/main/java/com/example/backprogram/dto/OrderStatusRequest.java",
        "lines": 8
      }
    ],
    "confidence": 0
  },
  {
    "key": "Back Program::backprogram",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "client-sdk",
        "label": "client sdk（子工程）",
        "dir": "client-sdk",
        "type": "子工程",
        "file": "",
        "lines": 0,
        "fileCount": 1,
        "empty": "no-source",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": [
            {
              "file": "client-sdk/README.md",
              "lines": 303
            },
            {
              "file": "client-sdk/target/back-program-client-1.0.0.jar",
              "lines": 165
            },
            {
              "file": "client-sdk/pom.xml",
              "lines": 65
            },
            {
              "file": "client-sdk/target/surefire-reports/TEST-com.example.backprogram.client.BackProgramClientTest.xml",
              "lines": 64
            },
            {
              "file": "client-sdk/target/surefire-reports/com.example.backprogram.client.BackProgramClientTest.txt",
              "lines": 5
            },
            {
              "file": "client-sdk/target/maven-archiver/pom.properties",
              "lines": 4
            }
          ]
        }
      },
      {
        "name": "service",
        "label": "服务层",
        "dir": "src/main/java/com/example/backprogram/service",
        "type": "后端模块",
        "file": "",
        "lines": 0,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [],
          "elements": [],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [],
          "classes": [],
          "routes": [],
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": []
        }
      }
    ],
    "pattern": "unknown",
    "patternLabel": "源码档案",
    "columns": [],
    "fields": [],
    "filters": [],
    "actions": [],
    "options": [],
    "metrics": [],
    "rows": [],
    "profile": {
      "exports": [],
      "imports": [],
      "elements": [],
      "props": [],
      "state": [],
      "apis": [],
      "functions": [],
      "classes": [],
      "routes": [],
      "sections": [],
      "entries": [],
      "libs": [],
      "assets": []
    },
    "files": [
      {
        "file": "client-sdk/README.md",
        "lines": 303
      },
      {
        "file": "client-sdk/target/back-program-client-1.0.0.jar",
        "lines": 165
      },
      {
        "file": "client-sdk/pom.xml",
        "lines": 65
      },
      {
        "file": "client-sdk/target/surefire-reports/TEST-com.example.backprogram.client.BackProgramClientTest.xml",
        "lines": 64
      },
      {
        "file": "client-sdk/target/surefire-reports/com.example.backprogram.client.BackProgramClientTest.txt",
        "lines": 5
      },
      {
        "file": "client-sdk/target/maven-archiver/pom.properties",
        "lines": 4
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "Back Program::backprogram",
        "name": "backprogram",
        "label": "backprogram",
        "path": "",
        "dir": "",
        "modules": 1
      }
    ],
    "family": "archive",
    "familyLabel": "源码档案",
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const BACKPROGRAM_BY_PATTERN = BACKPROGRAM_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function BACKPROGRAM_findDomain(key) {
  return BACKPROGRAM_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: BACKPROGRAM_PROJECT,
  domains: BACKPROGRAM_DOMAINS,
  byPattern: BACKPROGRAM_BY_PATTERN,
}

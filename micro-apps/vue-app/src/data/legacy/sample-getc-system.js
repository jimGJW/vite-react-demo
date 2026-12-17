/**
 * data/legacy/sample-getc-system.js · sample-getc-system 存量功能内容层
 * ===============================================================
 * 脱敏重实现自存量项目 sample-getc-system（Vue）。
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
 * ⚠ 本文件由 scripts/legacy-port-vue.mjs 生成，勿手改；
 *   改数据请改扫描器 / 抽取器后重跑生成器。
 */

/** 项目元信息（来源 / 技术栈 / 规模） */
export const SAMPLEGETCSYSTEM_PROJECT = {
  name: "sample-getc-system",
  slug: "sample-getc-system",
  stack: ["Vue"],
  source: "front-end",
  sourceLabel: "前端项目库",
  description: "",
  domainCount: 1,
  moduleCount: 4,
}

/** 业务域清单：每个域是一张能筛选、能增删改的表 */
export const SAMPLEGETCSYSTEM_DOMAINS = [
  {
    "key": "sample-getc-system::ConnectConfig.vue",
    "label": "源码档案",
    "name": "源码档案",
    "page": null,
    "modules": [
      {
        "name": "FileReader",
        "label": "文件管理",
        "dir": "src/main/resources/front-end/src/components/FileReader.vue",
        "type": "自研组件",
        "file": "src/main/resources/front-end/src/components/FileReader.vue",
        "lines": 32,
        "fileCount": 1,
        "empty": "",
        "pattern": "unknown",
        "patternLabel": "通用页面",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "vue"
          ],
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
      },
      {
        "name": "LayoutHeader",
        "label": "LayoutHeader",
        "dir": "src/main/resources/front-end/src/components/LayoutHeader.vue",
        "type": "自研组件",
        "file": "src/main/resources/front-end/src/components/LayoutHeader.vue",
        "lines": 49,
        "fileCount": 1,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "vue",
            "vue-router"
          ],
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
      },
      {
        "name": "SideNav",
        "label": "SideNav",
        "dir": "src/main/resources/front-end/src/components/SideNav.vue",
        "type": "自研组件",
        "file": "src/main/resources/front-end/src/components/SideNav.vue",
        "lines": 54,
        "fileCount": 1,
        "empty": "",
        "pattern": "settings",
        "patternLabel": "设置配置",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "vue",
            "vue-router",
            "vuex"
          ],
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
      },
      {
        "name": "com",
        "label": "com",
        "dir": "src/main/java/com",
        "type": "功能目录",
        "file": "src/main/java/com/getc/system/utils/Constant.java",
        "lines": 368,
        "fileCount": 7,
        "empty": "",
        "pattern": "login",
        "patternLabel": "登录注册",
        "confidence": 0,
        "columnCount": 0,
        "fieldCount": 0,
        "profile": {
          "exports": [],
          "imports": [
            "java.math.BigDecimal",
            "com.getc.system.security.filter.JwtAuthenticationFilter",
            "com.getc.system.security.handler.AccessDeniedHandlerImpl",
            "com.getc.system.security.handler.AuthenticationEntryPointImpl",
            "com.getc.system.security.handler.LogoutSuccessHandlerImpl",
            "lombok.AllArgsConstructor",
            "org.springframework.beans.factory.annotation.Autowired",
            "org.springframework.context.annotation.Bean",
            "org.springframework.context.annotation.Configuration",
            "org.springframework.http.HttpMethod",
            "org.springframework.security.authentication.AuthenticationManager",
            "org.springframework.security.authentication.AuthenticationProvider",
            "org.springframework.security.authentication.ProviderManager",
            "org.springframework.security.authentication.dao.DaoAuthenticationProvider",
            "org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity",
            "org.springframework.security.config.annotation.web.builders.HttpSecurity",
            "org.springframework.security.config.annotation.web.configuration.EnableWebSecurity",
            "org.springframework.security.config.annotation.web.configuration.WebSecurityCustomizer",
            "org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer",
            "org.springframework.security.config.annotation.web.configurers.HeadersConfigurer",
            "org.springframework.security.core.context.SecurityContextHolder",
            "org.springframework.security.core.userdetails.UserDetailsService",
            "org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder",
            "org.springframework.security.crypto.password.PasswordEncoder"
          ],
          "elements": [
            "AuthenticationProvider"
          ],
          "props": [],
          "state": [],
          "apis": [],
          "functions": [
            "passwordEncoder",
            "daoAuthenticationProvider",
            "authenticationManager",
            "ignoringCustomizer",
            "getDb1DataSource",
            "getMysqlDataSource",
            "corsFilter",
            "addResourceHandlers",
            "claimSetVerifier",
            "registerWebSocketHandlers"
          ],
          "classes": [
            "Constant",
            "WebSecurityConfig",
            "DataSourceConfigForGetc",
            "DataSourceConfigForMysql",
            "ConfigurerAdapter",
            "SysStartConfig",
            "WebSocketConfig"
          ],
          "routes": [],
          "sections": [],
          "entries": [],
          "libs": [],
          "assets": [],
          "dirFiles": [
            {
              "file": "src/main/java/com/getc/system/utils/DateUtil.java",
              "lines": 445
            },
            {
              "file": "src/main/java/com/getc/system/utils/Constant.java",
              "lines": 368
            },
            {
              "file": "src/main/java/com/getc/system/utils/DateEncodeUtil.java",
              "lines": 341
            },
            {
              "file": "src/main/java/com/getc/system/controller/GetcEquipmentController.java",
              "lines": 327
            },
            {
              "file": "src/main/java/com/getc/system/utils/JwtTokenUtils.java",
              "lines": 286
            },
            {
              "file": "src/main/java/com/getc/system/dome/AssetInfo.java",
              "lines": 265
            },
            {
              "file": "src/main/java/com/getc/system/config/RSAUtil.java",
              "lines": 257
            },
            {
              "file": "src/main/java/com/getc/system/utils/HttpClientUtil.java",
              "lines": 224
            },
            {
              "file": "src/main/java/com/getc/system/utils/FileUtils.java",
              "lines": 218
            },
            {
              "file": "src/main/java/com/getc/system/config/LoggingAspect.java",
              "lines": 215
            },
            {
              "file": "src/main/java/com/getc/system/dome/GetcEquipmentVO.java",
              "lines": 204
            },
            {
              "file": "src/main/java/com/getc/system/utils/ExpiryMap.java",
              "lines": 200
            },
            {
              "file": "src/main/java/com/getc/system/utils/MailUtils.java",
              "lines": 178
            },
            {
              "file": "src/main/java/com/getc/system/utils/SSH2Utils.java",
              "lines": 163
            },
            {
              "file": "src/main/java/com/getc/system/config/WebSecurityConfig.java",
              "lines": 160
            },
            {
              "file": "src/main/java/com/getc/system/config/BaseResponse.java",
              "lines": 130
            },
            {
              "file": "src/main/java/com/getc/system/bean/CommonResult.java",
              "lines": 126
            },
            {
              "file": "src/main/java/com/getc/system/utils/SecurityUtils.java",
              "lines": 123
            },
            {
              "file": "src/main/java/com/getc/system/dome/GetcEquipment.java",
              "lines": 121
            },
            {
              "file": "src/main/java/com/getc/system/utils/CacheUtils.java",
              "lines": 121
            },
            {
              "file": "src/main/java/com/getc/system/controller/GetcUserController.java",
              "lines": 120
            },
            {
              "file": "src/main/java/com/getc/system/utils/RsaUtil.java",
              "lines": 109
            },
            {
              "file": "src/main/java/com/getc/system/service/GetcEquipmentService.java",
              "lines": 107
            },
            {
              "file": "src/main/java/com/getc/system/config/SysStartJudge.java",
              "lines": 102
            },
            {
              "file": "src/main/java/com/getc/system/utils/JwtUtils.java",
              "lines": 102
            },
            {
              "file": "src/main/java/com/getc/system/dome/AllEquipment.java",
              "lines": 100
            },
            {
              "file": "src/main/java/com/getc/system/utils/JacksonUtil.java",
              "lines": 93
            },
            {
              "file": "src/main/java/com/getc/system/utils/SpringContextUtil.java",
              "lines": 87
            },
            {
              "file": "src/main/java/com/getc/system/dome/ParamTemplate.java",
              "lines": 80
            },
            {
              "file": "src/main/java/com/getc/system/bean/Checksso.java",
              "lines": 78
            },
            {
              "file": "src/main/java/com/getc/system/utils/ThreadPool.java",
              "lines": 75
            },
            {
              "file": "src/main/java/com/getc/system/utils/AesUtil.java",
              "lines": 73
            },
            {
              "file": "src/main/java/com/getc/system/config/DataSourceConfigForGetc.java",
              "lines": 71
            },
            {
              "file": "src/main/java/com/getc/system/dome/GetcEquipmentForm.java",
              "lines": 70
            },
            {
              "file": "src/main/java/com/getc/system/config/DataSourceConfigForMysql.java",
              "lines": 69
            },
            {
              "file": "src/main/java/com/getc/system/config/ConfigurerAdapter.java",
              "lines": 62
            },
            {
              "file": "src/main/java/com/getc/system/dome/OrgInfo.java",
              "lines": 61
            },
            {
              "file": "src/main/java/com/getc/system/dome/ParamTemplate2.java",
              "lines": 60
            },
            {
              "file": "src/main/java/com/getc/system/utils/MACUtils.java",
              "lines": 59
            },
            {
              "file": "src/main/java/com/getc/system/dome/GetcEquipmentModel.java",
              "lines": 55
            }
          ]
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
      "imports": [
        "org.springframework.security.core.userdetails.UserDetailsService",
        "org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder",
        "org.springframework.security.crypto.password.PasswordEncoder"
      ],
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
        "file": "src/main/java/com/getc/system/utils/DateUtil.java",
        "lines": 445
      },
      {
        "file": "src/main/java/com/getc/system/utils/Constant.java",
        "lines": 368
      },
      {
        "file": "src/main/java/com/getc/system/utils/DateEncodeUtil.java",
        "lines": 341
      },
      {
        "file": "src/main/java/com/getc/system/controller/GetcEquipmentController.java",
        "lines": 327
      },
      {
        "file": "src/main/java/com/getc/system/utils/JwtTokenUtils.java",
        "lines": 286
      },
      {
        "file": "src/main/java/com/getc/system/dome/AssetInfo.java",
        "lines": 265
      },
      {
        "file": "src/main/java/com/getc/system/config/RSAUtil.java",
        "lines": 257
      },
      {
        "file": "src/main/java/com/getc/system/utils/HttpClientUtil.java",
        "lines": 224
      },
      {
        "file": "src/main/java/com/getc/system/utils/FileUtils.java",
        "lines": 218
      },
      {
        "file": "src/main/java/com/getc/system/config/LoggingAspect.java",
        "lines": 215
      },
      {
        "file": "src/main/java/com/getc/system/dome/GetcEquipmentVO.java",
        "lines": 204
      },
      {
        "file": "src/main/java/com/getc/system/utils/ExpiryMap.java",
        "lines": 200
      },
      {
        "file": "src/main/java/com/getc/system/utils/MailUtils.java",
        "lines": 178
      },
      {
        "file": "src/main/java/com/getc/system/utils/SSH2Utils.java",
        "lines": 163
      },
      {
        "file": "src/main/java/com/getc/system/config/WebSecurityConfig.java",
        "lines": 160
      },
      {
        "file": "src/main/java/com/getc/system/config/BaseResponse.java",
        "lines": 130
      },
      {
        "file": "src/main/java/com/getc/system/bean/CommonResult.java",
        "lines": 126
      },
      {
        "file": "src/main/java/com/getc/system/utils/SecurityUtils.java",
        "lines": 123
      },
      {
        "file": "src/main/java/com/getc/system/dome/GetcEquipment.java",
        "lines": 121
      },
      {
        "file": "src/main/java/com/getc/system/utils/CacheUtils.java",
        "lines": 121
      },
      {
        "file": "src/main/java/com/getc/system/controller/GetcUserController.java",
        "lines": 120
      },
      {
        "file": "src/main/java/com/getc/system/utils/RsaUtil.java",
        "lines": 109
      },
      {
        "file": "src/main/java/com/getc/system/service/GetcEquipmentService.java",
        "lines": 107
      },
      {
        "file": "src/main/java/com/getc/system/config/SysStartJudge.java",
        "lines": 102
      },
      {
        "file": "src/main/java/com/getc/system/utils/JwtUtils.java",
        "lines": 102
      },
      {
        "file": "src/main/java/com/getc/system/dome/AllEquipment.java",
        "lines": 100
      },
      {
        "file": "src/main/java/com/getc/system/utils/JacksonUtil.java",
        "lines": 93
      },
      {
        "file": "src/main/java/com/getc/system/utils/SpringContextUtil.java",
        "lines": 87
      },
      {
        "file": "src/main/java/com/getc/system/dome/ParamTemplate.java",
        "lines": 80
      },
      {
        "file": "src/main/java/com/getc/system/bean/Checksso.java",
        "lines": 78
      },
      {
        "file": "src/main/java/com/getc/system/utils/ThreadPool.java",
        "lines": 75
      },
      {
        "file": "src/main/java/com/getc/system/utils/AesUtil.java",
        "lines": 73
      },
      {
        "file": "src/main/java/com/getc/system/config/DataSourceConfigForGetc.java",
        "lines": 71
      },
      {
        "file": "src/main/java/com/getc/system/dome/GetcEquipmentForm.java",
        "lines": 70
      },
      {
        "file": "src/main/java/com/getc/system/config/DataSourceConfigForMysql.java",
        "lines": 69
      },
      {
        "file": "src/main/java/com/getc/system/config/ConfigurerAdapter.java",
        "lines": 62
      },
      {
        "file": "src/main/java/com/getc/system/dome/OrgInfo.java",
        "lines": 61
      },
      {
        "file": "src/main/java/com/getc/system/dome/ParamTemplate2.java",
        "lines": 60
      },
      {
        "file": "src/main/java/com/getc/system/utils/MACUtils.java",
        "lines": 59
      },
      {
        "file": "src/main/java/com/getc/system/dome/GetcEquipmentModel.java",
        "lines": 55
      }
    ],
    "confidence": 0,
    "aliases": [
      {
        "key": "sample-getc-system::java",
        "name": "java",
        "label": "java",
        "path": "",
        "dir": "",
        "modules": 1
      },
      {
        "key": "sample-getc-system::login",
        "name": "登录",
        "label": "登录",
        "path": "/login",
        "dir": "",
        "modules": 0
      },
      {
        "key": "sample-getc-system::activedevice",
        "name": "activedevice",
        "label": "activedevice",
        "path": "/activedevice",
        "dir": "",
        "modules": 0
      },
      {
        "key": "sample-getc-system::ActiveDevice.vue",
        "name": "ActiveDevice.vue",
        "label": "ActiveDevice.vue",
        "path": "/activedevice",
        "dir": "",
        "modules": 0
      },
      {
        "key": "sample-getc-system::ccm",
        "name": "ccm",
        "label": "ccm",
        "path": "/ccm",
        "dir": "",
        "modules": 0
      },
      {
        "key": "sample-getc-system::ccm.vue",
        "name": "ccm.vue",
        "label": "ccm.vue",
        "path": "/ccm",
        "dir": "",
        "modules": 0
      },
      {
        "key": "sample-getc-system::ConnectConfig.vue",
        "name": "ConnectConfig.vue",
        "label": "ConnectConfig.vue",
        "path": "/info",
        "dir": "",
        "modules": 0
      },
      {
        "key": "sample-getc-system::deviceList",
        "name": "deviceList",
        "label": "deviceList",
        "path": "/deviceList",
        "dir": "",
        "modules": 0
      },
      {
        "key": "sample-getc-system::DeviceList.vue",
        "name": "DeviceList.vue",
        "label": "DeviceList.vue",
        "path": "/deviceList",
        "dir": "",
        "modules": 0
      },
      {
        "key": "sample-getc-system::index",
        "name": "index",
        "label": "index",
        "path": "/",
        "dir": "",
        "modules": 0
      },
      {
        "key": "sample-getc-system::info",
        "name": "info",
        "label": "info",
        "path": "/info",
        "dir": "",
        "modules": 0
      },
      {
        "key": "sample-getc-system::network",
        "name": "network",
        "label": "network",
        "path": "/network",
        "dir": "",
        "modules": 0
      },
      {
        "key": "sample-getc-system::NetworkSetup.vue",
        "name": "NetworkSetup.vue",
        "label": "NetworkSetup.vue",
        "path": "/network",
        "dir": "",
        "modules": 0
      },
      {
        "key": "sample-getc-system::ssh",
        "name": "ssh",
        "label": "ssh",
        "path": "/ssh",
        "dir": "",
        "modules": 0
      },
      {
        "key": "sample-getc-system::Ssh.vue",
        "name": "Ssh.vue",
        "label": "Ssh.vue",
        "path": "/ssh",
        "dir": "",
        "modules": 0
      }
    ],
    "family": "archive",
    "familyLabel": "源码档案",
    "archive": true
  }
]

/** 按 UI 形态分组，便于页面分区展示 */
export const SAMPLEGETCSYSTEM_BY_PATTERN = SAMPLEGETCSYSTEM_DOMAINS.reduce((acc, d) => {
  const key = d.patternLabel || '通用页面'
  if (!acc[key]) acc[key] = []
  acc[key].push(d)
  return acc
}, {})

/** 查单个业务域（按 key） */
export function SAMPLEGETCSYSTEM_findDomain(key) {
  return SAMPLEGETCSYSTEM_DOMAINS.find((d) => d.key === key) || null
}

export default {
  project: SAMPLEGETCSYSTEM_PROJECT,
  domains: SAMPLEGETCSYSTEM_DOMAINS,
  byPattern: SAMPLEGETCSYSTEM_BY_PATTERN,
}

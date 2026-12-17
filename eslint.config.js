import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // 忽略根目录与各子包的构建产物（dist / dist-local 不参与 lint）
  // 同时忽略 .vue 文件（由 Vite + Vue SFC 编译器处理，eslint 原生不支持 SFC 语法）
  // public/ 是纯静态资源目录（构建时整目录拷贝，不参与编译）：
  //   legacy-demo 是**旧项目导出的已脱敏资源**（里面有旧项目自带的 eslint.config.js，
  //   若参与 lint，eslint 会把它当自己的配置加载并直接报错）；
  //   data-viz-gallery 等是历史大屏产物残留，同样不该被 lint 扫。
  globalIgnores([
    'dist', 'dist-screen', 'dist-local', 'packages/**/dist', 'packages/**/dist-local', '**/*.vue', 'micro-apps', 'micro-apps/**', 'public', 'public/**',
    // legacy 扫描器生成的纯数据文件（合计 ~21MB，勿手改）：ESLint 每次都要全量解析，
    // 实测 lint 194s 里大半耗在它们身上，且 babel 会报 "exceeds 500KB" deoptimise。
    // 只列这 6 个超大生成物，lib/legacy/ 下手写的工具模块（hub/pageKind/sanitize 等）仍参与 lint。
    'src/lib/legacy/projects.js',
    'src/lib/legacy/projectsExtra.js',
    'src/lib/legacy/modules.js',
    'src/lib/legacy/subset/projects.js',
    'src/lib/legacy/subset/projectsExtra.js',
    'src/data/legacy/e-commerce-wap.js',
  ]),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  // vite.config.js 运行在 Node 环境（__dirname 等）
  {
    files: ['**/vite.config.js', 'eslint.config.js', '*.config.js'],
    languageOptions: { globals: globals.node },
  },
  // 图表共享层：刻意的「工具函数 + 通用组件」混合模块（src 与包双副本维护，
  // 拆分会导致两份代码长期不同步），此处豁免 fast refresh 单文件导出限制
  {
    files: [
      'src/components/Charts/shared.jsx',
      'packages/@myorg/react-svg-charts/src/shared.jsx',
    ],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  // 跨框架桥接 / 上下文等「组件 + Hook/函数」混合模块，豁免 fast refresh 单文件导出限制
  {
    files: [
      'src/contexts/StyleModeContext.jsx',
      'src/components/ChatBot/ChatContext.jsx',
      // 助手中心：事件常量 + 控制函数 + Provider + useAssistants 属于同一个 Context 单元；
      // index.jsx 是这些能力的统一出口（桶文件），拆开反而割裂调用方
      'src/components/Assistants/AssistantContext.jsx',
      'src/components/Assistants/index.jsx',
      // 功能版本时间轴：Provider + useChangelog 属于同一 Context 单元
      'src/contexts/ChangelogContext.jsx',
      // 子应用注册表：Provider + useSubApps 属于同一 Context 单元
      'src/contexts/SubAppContext.jsx',
      // 三块数据看板（geo / ocean / astro）的 ui.jsx：Panel/Metric 等展示组件
      // 与 fmtUTC/depthClass/magColor 等纯函数 + 主题常量同文件导出，属同一看板工具单元，
      // 拆开会切断各 Tab 与词典的引用关系，故按「组件 + 函数」混合模块豁免
      'src/pages/GeoBoard/components/ui.jsx',
      'src/pages/OceanBoard/components/ui.jsx',
      'src/pages/AstroBoard/components/ui.jsx',
      // 演示页的「分区零件」模块：每个演示页把若干分区（表格 / 表单 / 图表）
      // 的数据常量与配套小组件放在同一文件导出，页面 index.jsx 只做组装。
      // 与 Charts/shared.jsx 同构——拆成两文件会让「分区数据 + 它的展示组件」
      // 长期不同步，故按同一模式豁免
      'src/pages/AntdDemo/components/antdSections.jsx',
      'src/pages/EChartsDemo/components/echartsParts.jsx',
      'src/pages/ChatBotShare/components/shareParts.jsx',
      'src/pages/StudioDemo/components/StudioDemos.jsx',
    ],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
])

/**
 * lib/legacy/sources/ · mobvue.git 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 mobvue.git，正文已在扫描阶段完成脱敏。
 * 共 15 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "demo",
    "label": "示例",
    "dir": "src/pages/demo",
    "file": "src/pages/demo/watermark.vue",
    "lang": "vue",
    "lines": 78,
    "code": "<script setup lang=\"ts\">\nimport { useWatermark } from \"@@/composables/useWatermark\"\nimport NoticeBar from \"./components/NoticeBar.vue\"\n\nconst localRef = ref<HTMLElement | null>(null)\n\nconst { setWatermark, clearWatermark } = useWatermark(localRef)\n\nconst { setWatermark: setGlobalWatermark, clearWatermark: clearGlobalWatermark } = useWatermark()\n</script>\n\n<template>\n  <div un-mb-20px>\n    <NoticeBar text=\"支持局部、全局、自定义样式，并自带防御和自适应功能\" />\n    <div\n      ref=\"localRef\"\n      class=\"local\"\n      un-mt-40px\n      un-h-35vh\n      un-b-2px\n      un-b-dashed\n      un-b-primary\n    />\n    <div un-mt-40px un-flex-x-center>\n      <van-button\n        type=\"primary\"\n        size=\"small\"\n        square\n        @click=\"setWatermark('局部水印', { color: '#409eff', width: 200, height: 150 })\"\n      >\n        创建局部水印\n      </van-button>\n      <van-button\n        type=\"warning\"\n        size=\"small\"\n        square\n        @click=\"setWatermark('没有防御功能的局部水印', { color: '#e6a23c', defense: false, width: 200, height: 150 })\"\n      >\n        创建无防御局部水印\n      </van-button>\n      <van-button\n        type=\"danger\"\n        size=\"small\"\n        square\n        @click=\"clearWatermark\"\n      >\n        清除局部水印\n      </van-button>\n    </div>\n    <div un-mt-20px un-flex-x-center>\n      <van-button\n        type=\"primary\"\n        size=\"small\"\n        square\n        @click=\"setGlobalWatermark('全局水印', { color: '#409eff', width: 200, height: 150 })\"\n      >\n        创建全局水印\n      </van-button>\n      <van-button\n        type=\"warning\""
  },
  {
    "name": "error",
    "label": "error",
    "dir": "src/pages/error",
    "file": "src/pages/error/403.vue",
    "lang": "vue",
    "lines": 11,
    "code": "<script setup lang=\"ts\">\nimport Layout from \"./components/Layout.vue\"\nimport Svg403 from \"./images/403.svg?component\" // vite-svg-loader 插件的功能\n</script>\n\n<template>\n  <Layout>\n    <Svg403 />\n  </Layout>\n</template>\n"
  },
  {
    "name": "home",
    "label": "首页 / 工作台",
    "dir": "src/pages/home",
    "file": "src/pages/home/index.vue",
    "lang": "vue",
    "lines": 34,
    "code": "<script setup lang=\"ts\">\nimport { demoRoutes, emptyDemoRoutes, systemRoutes } from \"@/router\"\nimport Description from \"@@/components/Description.vue\"\nimport Cell from \"./components/Cell.vue\"\nimport Title from \"./components/Title.vue\"\n</script>\n\n<template>\n  <div un-px-20px un-py-26px un-select-none>\n    <Description un-pl-16px />\n    <div un-mt-40px>\n      <Title text=\"示例集合\" />\n      <Cell\n        v-for=\"route in [...demoRoutes, ...systemRoutes]\"\n        :key=\"route.path\"\n        :title=\"route.meta?.title || ''\"\n        :path=\"route.path\"\n        un-mt-12px\n      />\n    </div>\n    <div un-my-20px>\n      <Title text=\"更多示例\" />\n      <Cell\n        v-for=\"route in emptyDemoRoutes\"\n        :key=\"route.path\"\n        :title=\"route.meta?.title || ''\"\n        :path=\"route.path\"\n        un-mt-12px\n      />\n    </div>\n    <van-divider>🔥 更多优秀示例，期待你的 PR 👏🏻</van-divider>\n  </div>\n</template>\n"
  },
  {
    "name": "login",
    "label": "登录",
    "dir": "src/pages/login",
    "file": "src/pages/login/index.vue",
    "lang": "vue",
    "lines": 67,
    "code": "<script setup lang=\"ts\">\nimport type { LoginRequestData } from \"./apis/type\"\nimport { useUserStore } from \"@/pinia/stores/user\"\nimport Description from \"@@/components/Description.vue\"\nimport { loginApi } from \"./apis\"\n\nconst router = useRouter()\n\nconst userStore = useUserStore()\n\nconst loading = ref(false)\n\nconst loginFormData: LoginRequestData = reactive({\n  username: \"admin\",\n  password: \"<已脱敏凭据>\"\n})\n\nfunction onSubmit() {\n  loading.value = true\n  loginApi(loginFormData).then(({ data }) => {\n    userStore.setToken(data.token)\n    router.push(\"/\")\n  }).catch(() => {\n    loginFormData.password = \"\"\n  }).finally(() => {\n    loading.value = false\n  })\n}\n</script>\n\n<template>\n  <div un-h-full un-flex-center un-flex-col un-select-none>\n    <Description un-mb-20px />\n    <van-form @submit=\"onSubmit\">\n      <van-cell-group inset>\n        <van-field\n          v-model=\"loginFormData.username\"\n          name=\"username\"\n          label=\"用户名\"\n          size=\"large\"\n          :rules=\"[{ required: true, message: '请填写用户名' }]\"\n        />\n        <van-field\n          v-model=\"loginFormData.password\"\n          type=\"password\"\n          name=\"password\"\n          label=\"密码\"\n          size=\"large\"\n          :rules=\"[{ required: true, message: '请填写密码' }]\"\n        />\n      </van-cell-group>\n      <div un-mx-16px un-my-32px>\n        <van-button\n          :loading=\"loading\"\n          type=\"primary\"\n          native-type=\"submit\"\n          size=\"large\"\n          round\n          block\n        >"
  },
  {
    "name": "me",
    "label": "me",
    "dir": "src/pages/me",
    "file": "src/pages/me/index.vue",
    "lang": "vue",
    "lines": 54,
    "code": "<script setup lang=\"ts\">\nimport { useUserStore } from \"@/pinia/stores/user\"\nimport { useDark } from \"@@/composables/useDark\"\nimport faviconUrl from \"/favicon.png?url\"\n\nconst router = useRouter()\n\nconst userStore = useUserStore()\n\nconst { isDark, changeDark } = useDark()\n\nfunction onClick() {\n  showToast(\"更多功能，敬请期待 ~\")\n}\n\nfunction onLogout() {\n  userStore.resetToken()\n  router.push(\"/login\")\n}\n</script>\n\n<template>\n  <div un-py-16px>\n    <van-cell-group un-mb-8px>\n      <van-cell size=\"large\" is-link center @click=\"onClick\">\n        <template #title>\n          <div un-flex-y-center un-gap-16px>\n            <van-image :src=\"faviconUrl\" un-w-44px un-h-44px />\n            <div un-flex un-flex-col>\n              <span un-fw-600>{{ userStore.username }}</span>\n              <span un-text-14px un-color-hex-969799>个人资料</span>\n            </div>\n          </div>\n        </template>\n      </van-cell>\n    </van-cell-group>\n    <van-cell-group un-mb-8px>\n      <van-cell title=\"🌗 Dark Mode 黑暗模式\" center>\n        <template #right-icon>\n          <van-switch :model-value=\"isDark\" size=\"min(5.333vw, 40px)\" @click=\"changeDark\" />\n        </template>\n      </van-cell>\n      <van-cell title=\"📚 Documentation 文档教程\" is-link url=\"https://juejin.cn/column/7472609448201666599\" />\n      <van-cell title=\"📦️ GitHub 代码仓库\" is-link url=\"https://github.com/un-pany/mobvue\" />\n      <van-cell title=\"☕ Donate 捐赠\" is-link url=\"https://github.com/un-pany/mobvue/issues/1\" />\n      <van-cell title=\"💰 Pay 付费服务\" is-link url=\"https://github.com/un-pany/mobvue/issues/2\" />\n      <van-cell title=\"💬 Group 交流群\" is-link url=\"https://github.com/un-pany/mobvue/issues/3\" />\n    </van-cell-group>\n    <van-button block @click=\"onLogout\" un-b-0px un-rounded-0px>\n      退出登录\n    </van-button>\n  </div>\n</template>\n"
  },
  {
    "name": "Description",
    "label": "Description",
    "dir": "src/common/components/Description.vue",
    "file": "src/common/components/Description.vue",
    "lang": "vue",
    "lines": 22,
    "code": "<script setup lang=\"ts\">\ninterface Props {\n  text?: string\n}\n\nconst props = withDefaults(defineProps<Props>(), {\n  text: \"一个精心制作的移动端 H5 模板\"\n})\n</script>\n\n<template>\n  <div>\n    <h1 un-flex-y-center>\n      <img src=\"/favicon.png\" un-w-38px un-h-38px>\n      <span un-ml-16px un-text-32px un-fw400>MobVue</span>\n    </h1>\n    <h2 un-color-hex-969799 un-text-14px un-fw400>\n      {{ props.text }}\n    </h2>\n  </div>\n</template>\n"
  },
  {
    "name": "Footer",
    "label": "Footer",
    "dir": "src/layout/components/Footer.vue",
    "file": "src/layout/components/Footer.vue",
    "lang": "vue",
    "lines": 10,
    "code": "<script setup lang=\"ts\">\nconst VITE_APP_TITLE = import.meta.env.VITE_APP_TITLE\n</script>\n\n<template>\n  <footer un-flex-center un-mb-20px un-text-14px un-color-hex-969799>\n    MIT © 2025-PRESENT {{ VITE_APP_TITLE }}\n  </footer>\n</template>\n"
  },
  {
    "name": "NavBar",
    "label": "NavBar",
    "dir": "src/layout/components/NavBar.vue",
    "file": "src/layout/components/NavBar.vue",
    "lang": "vue",
    "lines": 23,
    "code": "<script setup lang=\"ts\">\nconst route = useRoute()\n\nconst title = computed(() => route.meta.title)\n\nconst showLeftArrow = computed(() => route.meta.layout?.navBar?.showLeftArrow)\n\nfunction onClickLeft() {\n  history.back()\n}\n</script>\n\n<template>\n  <van-nav-bar\n    :title=\"title\"\n    :left-arrow=\"showLeftArrow\"\n    fixed\n    placeholder\n    safe-area-inset-top\n    @click-left=\"onClickLeft\"\n  />\n</template>\n"
  },
  {
    "name": "Tabbar",
    "label": "Tabbar",
    "dir": "src/layout/components/Tabbar.vue",
    "file": "src/layout/components/Tabbar.vue",
    "lang": "vue",
    "lines": 32,
    "code": "<script setup lang=\"ts\">\nconst router = useRouter()\n\nconst tabbarItemList = computed(() => {\n  const routes = router.getRoutes()\n  return routes.filter(route => route.meta.layout?.tabbar?.showTabbar).map(route => ({\n    title: route.meta.title,\n    icon: route.meta.layout?.tabbar?.icon,\n    path: route.path\n  }))\n})\n</script>\n\n<template>\n  <van-tabbar\n    route\n    fixed\n    placeholder\n    safe-area-inset-bottom\n  >\n    <van-tabbar-item\n      v-for=\"item in tabbarItemList\"\n      :key=\"item.path\"\n      :icon=\"item.icon\"\n      :to=\"item.path\"\n      replace\n    >\n      {{ item.title }}\n    </van-tabbar-item>\n  </van-tabbar>\n</template>\n"
  },
  {
    "name": "NoticeBar",
    "label": "消息通知",
    "dir": "src/pages/demo/components/NoticeBar.vue",
    "file": "src/pages/demo/components/NoticeBar.vue",
    "lang": "vue",
    "lines": 17,
    "code": "<script setup lang=\"ts\">\ninterface Props {\n  text: string\n}\n\nconst props = defineProps<Props>()\n</script>\n\n<template>\n  <van-notice-bar\n    color=\"var(--mobvue-primary-color)\"\n    background=\"#ecf9ff\"\n    left-icon=\"bulb-o\"\n    :text=\"props.text\"\n  />\n</template>\n"
  },
  {
    "name": "Layout",
    "label": "Layout",
    "dir": "src/pages/error/components/Layout.vue",
    "file": "src/pages/error/components/Layout.vue",
    "lang": "vue",
    "lines": 11,
    "code": "<template>\n  <div un-h-full un-flex-center un-flex-col>\n    <div un-w-250px un-mb-50px>\n      <slot />\n    </div>\n    <van-button type=\"primary\" to=\"/\" replace>\n      回到首页\n    </van-button>\n  </div>\n</template>\n"
  },
  {
    "name": "Cell",
    "label": "Cell",
    "dir": "src/pages/home/components/Cell.vue",
    "file": "src/pages/home/components/Cell.vue",
    "lang": "vue",
    "lines": 36,
    "code": "<script setup lang=\"ts\">\nimport { router } from \"@/router\"\n\ninterface Props {\n  title: string\n  path: string\n}\n\nconst props = defineProps<Props>()\n\nfunction onClick() {\n  router.push(props.path)\n}\n</script>\n\n<template>\n  <div\n    @click=\"onClick\"\n    un-h-40px\n    un-px-20px\n    un-rounded-99px\n    un-bg-bg\n    un-color-hex-34495e\n    un-dark:color-hex-ffffffbf\n    un-text-14px\n    un-fw-600\n    un-flex-y-center\n    un-justify-between\n    un-transition-opacity-300\n    un-active-opacity-60\n  >\n    <span>{{ props.title }}</span>\n    <van-icon name=\"arrow\" color=\"#B6C3D2\" />\n  </div>\n</template>\n"
  },
  {
    "name": "Title",
    "label": "Title",
    "dir": "src/pages/home/components/Title.vue",
    "file": "src/pages/home/components/Title.vue",
    "lang": "vue",
    "lines": 14,
    "code": "<script setup lang=\"ts\">\ninterface Props {\n  text: string\n}\n\nconst props = defineProps<Props>()\n</script>\n\n<template>\n  <span un-pl-16px un-color-hex-969799 un-text-14px un-fw400>\n    {{ props.text }}\n  </span>\n</template>\n"
  },
  {
    "name": "index.html",
    "label": "首页 / 工作台",
    "dir": "index.html",
    "file": "index.html",
    "lang": "html",
    "lines": 23,
    "code": "<!doctype html>\n<html lang=\"zh-CN\">\n  <head>\n    <meta charset=\"UTF-8\" />\n    <meta\n      name=\"viewport\"\n      content=\"width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover\"\n    />\n    <meta name=\"description\" content=\"%VITE_PWA_DESCRIPTION%\" />\n    <meta name=\"theme-color\" content=\"%VITE_PWA_THEME_COLOR%\" />\n    <link rel=\"apple-touch-icon\" href=\"/apple-touch-icon.png\" />\n    <link rel=\"icon\" href=\"/favicon.png\" type=\"image/png\" />\n    <link rel=\"stylesheet\" href=\"/app-loading.css\" />\n    <title>%VITE_APP_TITLE%</title>\n  </head>\n  <body ontouchstart>\n    <div id=\"app\">\n      <div id=\"app-loading\"></div>\n    </div>\n    <script type=\"module\" src=\"/src/main.ts\"></script>\n  </body>\n</html>\n"
  },
  {
    "name": "uno.config.ts",
    "label": "配置中心",
    "dir": "uno.config.ts",
    "file": "uno.config.ts",
    "lang": "ts",
    "lines": 47,
    "code": "import presetRemToPx from \"@unocss/preset-rem-to-px\"\nimport { defineConfig, presetAttributify, presetWind3 } from \"unocss\"\n\nexport default defineConfig({\n  // 预设\n  presets: [\n    // 属性化模式 & 无值的属性模式\n    presetAttributify({\n      prefix: \"un-\",\n      prefixedOnly: true\n    }),\n    // 默认预设\n    presetWind3({\n      important: \"#app\"\n    }),\n    // 将 unocss 默认采用的 rem 单位转为 px 单位\n    presetRemToPx()\n  ],\n  // 自定义主题\n  theme: {\n    colors: {\n      primary: \"var(--mobvue-primary-color)\",\n      bg: \"var(--mobvue-bg-color)\"\n    }\n  },\n  // 自定义规则\n  rules: [\n    // use un-after-clearfix\n    [\"clearfix\", { content: \"''\", display: \"table\", clear: \"both\" }],\n    // use un-no-select\n    [\"no-select\", { \"user-select\": \"none\", \"touch-action\": \"none\" }],\n    // use un-ellipsis\n    [\"ellipsis\", { \"white-space\": \"nowrap\", \"overflow\": \"hidden\", \"text-overflow\": \"ellipsis\" }],\n    // use un-multi-ellipsis-2\n    [/^multi-ellipsis-(\\d+)$/, ([, d]) => ({ \"display\": \"-webkit-box\", \"-webkit-line-clamp\": d, \"-webkit-box-orient\": \"vertical\", \"overflow\": \"hidden\", \"text-overflow\": \"ellipsis\" })],\n    // use un-color-hex-000000\n    [/^color-hex-(.+)$/, ([, color]) => ({ color: `#${color}` })]\n  ],\n  // 自定义快捷方式\n  shortcuts: {\n    \"wh-full\": \"w-full h-full\",\n    \"flex-center\": \"flex justify-center items-center\",\n    \"flex-x-center\": \"flex justify-center\",\n    \"flex-y-center\": \"flex items-center\"\n  }\n})\n"
  }
]

export default PROJECT_SOURCES

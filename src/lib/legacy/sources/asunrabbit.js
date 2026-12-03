/**
 * lib/legacy/sources/ · asunrabbit 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 asunrabbit，正文已在扫描阶段完成脱敏。
 * 共 2 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "user",
    "label": "用户 / 账号",
    "dir": "src/views/user",
    "file": "src/views/user/register/index.vue",
    "lang": "vue",
    "lines": 82,
    "code": "<script setup lang=\"ts\">\nimport { reactive, ref } from \"vue\";\nconst form = reactive({\n  type: \"\",\n  mobile: \"\",\n  email: \"\",\n  code: \"\",\n  pwd: \"\",\n  nickName: \"\",\n  sex: \"\",\n  birthDate: \"\",\n});\n// 倒计时60秒\nconst countDownTime = ref(60);\nlet countDown: any = reactive({});\nlet countDownText = ref<string>();\nconst handleSendCode = () => {\n  \n  const currentDate = new Date().getTime();\n  let targetDate = currentDate + countDownTime.value * 1000;\n  countDown = setInterval(() => {\n    const nowDate: number = new Date().getTime();\n    const ct: number = targetDate - nowDate;\n    if (ct > 0) {\n      countDownText.value = `${Math.floor(ct / 1000)}S`;\n    } else {\n      countDownText.value = \"\";\n      clearInterval(countDown);\n    }\n  }, 1000);\n};\n</script>\n<template>\n  <div class=\"register flex justify-center\">\n    <el-form :model=\"form\" label-width=\"80px\" style=\"width: 480px\" size=\"large\">\n      <!-- <el-form-item label=\"邮箱\" class=\"flex\">\n        <el-input v-model=\"form.email\" type=\"email\" class=\"flex-full\" />\n        <el-button class=\"ml-md\" v-if=\"!countDownText\" @click=\"handleSendCode\">发送验证码</el-button>\n        <el-button class=\"ml-md\" v-else>{{ countDownText }}</el-button>\n      </el-form-item> -->\n      <el-form-item label=\"手机号\">\n        <el-input v-model=\"form.mobile\" type=\"tel\" />\n        <el-button class=\"ml-md\" v-if=\"!countDownText\" @click=\"handleSendCode\">发送验证码</el-button>\n        <el-button class=\"ml-md\" v-else>{{ countDownText }}</el-button>\n      </el-form-item>\n      <el-form-item label=\"验证码\">\n        <el-input v-model=\"form.code\" type=\"number\" />\n      </el-form-item>\n      <el-form-item label=\"密码\" type=\"password\">\n        <el-input v-model=\"form.pwd\" />\n      </el-form-item>\n      <el-form-item label=\"昵称\">\n        <el-input v-model=\"form.nickName\" />\n      </el-form-item>\n      <el-form-item label=\"性别\">\n        <el-select v-model=\"form.sex\" placeholder=\"请选择性别\">\n          <el-option label=\"男\" value=\"1\" />\n          <el-option label=\"女\" value=\"2\" />\n        </el-select>\n      </el-form-item>"
  },
  {
    "name": "env.d.ts",
    "label": "env.d",
    "dir": "env.d.ts",
    "file": "env.d.ts",
    "lang": "ts",
    "lines": 5,
    "code": "declare module \"*.vue\" { \n  import type { DefineComponent } from \"vue\"\n  const vueComponent: DefineComponent<{}, {}, any>\n  export default vueComponent\n}"
  }
]

export default PROJECT_SOURCES

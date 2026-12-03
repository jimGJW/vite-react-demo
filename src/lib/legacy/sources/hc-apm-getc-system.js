/**
 * lib/legacy/sources/ · hc-apm-getc-system 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 hc-apm-getc-system，正文已在扫描阶段完成脱敏。
 * 共 4 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "com",
    "label": "com",
    "dir": "src/main/java/com",
    "file": "src/main/java/com/getc/system/utils/Constant.java",
    "lang": "java",
    "lines": 368,
    "code": "package com.getc.system.utils;\n\nimport java.math.BigDecimal;\n\npublic class Constant {\n\n    /**\n     * 链接方式\n     */\n\n    public static final String SSH = \"ssh\";// ssh链接\n    public static final String FTP = \"ftp\"; // ftp链接\n    public static final String COMMAND = \"command\";// connect命令\n    public static final String SH = \"sh\";//sh脚本\n\n    /**\n     * 机器类型\n     */\n    public static final String MR=\"MR\"; //MR机器\";\n    public static final String CT=\"CT\"; // CT机器\";\n\n    /**\n     * 文件类型\n     */\n    public static final String lOG = \".log\"; //log文件\";\n    public static final String XML = \".xml\"; //xml文件\";\n    public static final String CSV = \".csv\"; //csv文件\";\n    public static final String DAT = \".Dat\"; //Dat文件\";\n    public static final String CONSOLE = \"command\"; //控制台打印信息\";\n\n    /**\n     * 文件类型种类\n     */\n    public static final String LOG_CT_1 = \"log_ct_1\"; //log文件类型种类一！;// mr ct 机器通用\n    public static final String LOG_MR_1 = \"log_mr_1\"; //log文件类型种类一！;// mr ct 机器通用\n    public static final String XML_CT_1 = \"xml_ct_1\"; //xml文件类型种类一！;\n    public static final String XML_MR_1 = \"xml_mr_1\"; //xml文件类型种类一！;\n    public static final String XML_CT_2 = \"xml_ct_2\"; //xml文件类型种类二！;\n    public static final String DAT_MR_1 = \"dat_mr_1\"; //mm3规则！;\n    public static final String CSV_MR_1 = \"csv_mr_1\";\n    public static final String CSV_CT_1 = \"csv_ct_1\";\n    public static final String CONSOLE_CT_1 = \"console_ct_1\"; // tubeUsage -tty  , 1 , q\n    public static final String CONSOLE_CT_2 = \"console_ct_2\"; // tubeUsage -tty  , 1 , d, q\n    public static final String CONSOLE_MR_1 =\"console_mr_1\" ; // df -k\n\n    /**\n     * 链接 断开\n     */\n    public static final String LINK_STATE_0 =\"0\" ; // 链接\n    public static final String LINK_STATE_1 =\"1\" ; // 断开\n\n    /**\n     * 链接 开始 结束\n     */\n    public static final String LOG_CAPTURE_0 =\"0\" ; // 开始\n    public static final String LOG_CAPTURE_1 =\"1\" ; // 开始\n\n    /**\n     * 文件 开始 结束\n     */"
  },
  {
    "name": "FileReader",
    "label": "文件管理",
    "dir": "src/main/resources/front-end/src/components/FileReader.vue",
    "file": "src/main/resources/front-end/src/components/FileReader.vue",
    "lang": "vue",
    "lines": 32,
    "code": "<template>\n  <input type=\"file\" id=\"jsonFile\" accept=\".json\" @change=\"handleFile\" />\n</template>\n\n<script setup>\nimport { ref, onMounted, onBeforeUnmount } from \"vue\"\n\nconst emit = defineEmits()\n\nconst handleFile = (event) => {\n  const file = event.target.files[0]\n  const reader = new FileReader()\n  reader.onload = (e) => {\n    const content = e.target.result\n    const jsonObject = JSON.parse(content)\n    emit(\"load\", jsonObject)\n  }\n  reader.onerror = () => {\n    alert(\"导入失败，请重试\")\n  }\n  reader.readAsText(file)\n}\n\nonMounted(() => {\n  // 这里不再需要手动添加事件监听器\n})\n\nonBeforeUnmount(() => {\n  // 这里不再需要手动移除事件监听器\n})\n</script>\n"
  },
  {
    "name": "LayoutHeader",
    "label": "LayoutHeader",
    "dir": "src/main/resources/front-end/src/components/LayoutHeader.vue",
    "file": "src/main/resources/front-end/src/components/LayoutHeader.vue",
    "lang": "vue",
    "lines": 49,
    "code": "<template>\n  <div>\n    <div class=\"header flex spaceBetween itemsCenter\">\n      <div class=\"flex\">\n        <div class=\"logo\">\n          <img src=\"../images/navLogo.png\" alt=\"\" />\n        </div>\n      </div>\n      <div class=\"flex itemsCenter\">\n        <div class=\"flex itemsCenter txWrap\">\n          <div class=\"tx\">\n            <img src=\"../images/touxiang.png\" alt=\"\" />\n          </div>\n          <div class=\"name\" style=\"width: 100px\">\n            <div id=\"loadPerson\">{{ userName }}</div>\n          </div>\n        </div>\n        <div class=\"logout\" @click=\"handleLogout\">\n          <img src=\"../images/logout.png\" alt=\"\" />\n        </div>\n      </div>\n    </div>\n  </div>\n</template>\n\n<script setup>\nimport { ref, onMounted } from \"vue\"\nimport { useRouter } from \"vue-router\"\n\nconst userName = ref(\"\")\nconst router = useRouter()\n\nonMounted(() => {\n  userName.value = window.sessionStorage.getItem(\"userName\") || \"未登录\"\n})\n\nconst handleLogout = () => {\n  // 定义登出方法\n  window.sessionStorage.setItem(\"userName\", \"\")\n  window.sessionStorage.setItem(\"roleId\", \"\")\n  window.sessionStorage.setItem(\"roleName\", \"\")\n  router.push(\"/login\")\n}\n</script>\n\n<style scoped>\n/* 在这里添加样式 */\n</style>\n"
  },
  {
    "name": "SideNav",
    "label": "SideNav",
    "dir": "src/main/resources/front-end/src/components/SideNav.vue",
    "file": "src/main/resources/front-end/src/components/SideNav.vue",
    "lang": "vue",
    "lines": 54,
    "code": "<template>\n  <div>\n    <div class=\"navSideList borderBox bgWhite\">\n      <div\n        class=\"li\"\n        v-for=\"item in navItems\"\n        :key=\"item.id\"\n        :class=\"{ active: isActive(item.id) }\"\n        :id=\"item.id\"\n        @click=\"setActive(item.id)\"\n      >\n        {{ item.name }}\n      </div>\n    </div>\n  </div>\n</template>\n\n<script setup>\nimport { ref, onMounted, onBeforeMount, computed } from \"vue\"\nimport { useRouter, useRoute } from \"vue-router\"\nimport { useStore } from \"vuex\"\nconst store = useStore()\n\nconst activeId = ref(\"\") // 用于存储当前激活的 id\nconst navItems = ref([\n  { id: \"/deviceList\", name: \"设备列表\" },\n  { id: \"/ssh\", name: \"SSH\" },\n  { id: \"/network\", name: \"主机网络配置\" },\n  { id: \"/activeDevice\", name: \"初装结果\" },\n  { id: \"/info\", name: \"连接配置\" },\n  { id: \"/ccm\", name: \"CCM\" },\n])\nconst router = useRouter()\nconst route = useRoute(); // 获取当前路由\n\nonMounted(() => {\n  activeId.value = route.path\n})\n\nconst setActive = (id) => {\n  activeId.value = id // 设置当前激活的 id\n  router.push(id)\n}\n\nconst isActive = computed(() => {\n  return (id) => activeId.value === id // 检查当前 id 是否为激活状态\n})\n\n// 监听路由变化\nwatch(() => route.path, (newPath) => {\n  activeId.value = newPath; // 更新 activeId\n});\n</script>\n"
  }
]

export default PROJECT_SOURCES

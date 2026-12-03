/**
 * lib/legacy/sources/ · vue-cli-pc 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 vue-cli-pc，正文已在扫描阶段完成脱敏。
 * 共 10 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "About",
    "label": "About",
    "dir": "src/views/About",
    "file": "src/views/About.vue",
    "lang": "vue",
    "lines": 6,
    "code": "<template>\n  <div class=\"about\">\n    <h1>This is an about page</h1>\n  </div>\n</template>\n"
  },
  {
    "name": "ErrorPage",
    "label": "ErrorPage",
    "dir": "src/views/ErrorPage",
    "file": "src/views/ErrorPage/404.vue",
    "lang": "vue",
    "lines": 12,
    "code": "<template>\n  <div>404</div>\n</template>\n<script>\nexport default {\n  name: 'errorPage'\n}\n</script>\n<style lang=\"scss\" scoped>\n\n</style>\n"
  },
  {
    "name": "Home",
    "label": "首页 / 工作台",
    "dir": "src/views/Home",
    "file": "src/views/Home.vue",
    "lang": "vue",
    "lines": 19,
    "code": "<template>\n  <div class=\"home\">\n    <img alt=\"Vue logo\" src=\"../assets/logo.png\">\n    <HelloWorld msg=\"Welcome to Your Vue.js App\"/>\n  </div>\n</template>\n\n<script>\n// @ is an alias to /src\nimport HelloWorld from '@/components/HelloWorld.vue'\n\nexport default {\n  name: 'home',\n  components: {\n    HelloWorld\n  }\n}\n</script>\n"
  },
  {
    "name": "HomePage",
    "label": "HomePage",
    "dir": "src/views/HomePage",
    "file": "src/views/HomePage/index.vue",
    "lang": "vue",
    "lines": 11,
    "code": "<template>\n  <div>home page</div>\n</template>\n<script>\n\texport default {\n\t\tname: 'homePage'\n\t}\n</script>\n<style lang=\"scss\" scoped>\n\n</style>"
  },
  {
    "name": "Punctuate",
    "label": "Punctuate",
    "dir": "src/views/Punctuate",
    "file": "src/views/Punctuate/index.vue",
    "lang": "vue",
    "lines": 89,
    "code": "<template>\n  <div class=\"punctuate\">\n    <div class=\"punctuate-div\"\n         @mousedown=\"handleDown\"\n         @mouseup=\"handleUp\"\n         @mousemove=\"handleMouseMove\">\n      <div class=\"punctuate-rect\"\n           v-for=\"(item, index) in rect\" :key=\"index\"\n           :style=\"{top: dealNum2Px(item.top), left: dealNum2Px(item.left), width: dealNum2Px(item.width), height: dealNum2Px(item.height)}\"></div>\n      <!--<img src=\"./迪丽热巴.jpeg\" class=\"punctuate-img\" alt=\"\">-->\n    </div>\n  </div>\n</template>\n<script>\n\texport default {\n\t\tname: 'Punctuate',\n\t\tdata() {\n\t\t\treturn {\n\t\t\t\tcanMove: false,\n\t\t\t\tisMouseDown: false,\n\t\t\t\trect: []\n\t\t\t}\n\t\t},\n\t\tmethods: {\n\t\t\thandleImg(e) {\n\t\t\t\tconsole.log('handleImg', e)\n\t\t\t\tthis.canMove = true;\n\t\t\t},\n\t\t\thandleDown(e) {\n\t\t\t\tconsole.log('handleDown', e)\n\t\t\t\tthis.isMouseDown = true;\n\t\t\t\tconst {offsetY, offsetX} = e;\n\t\t\t\tthis.rect.push({\n\t\t\t\t\ttop: offsetY,\n\t\t\t\t\tleft: offsetX\n\t\t\t\t});\n\t\t\t\tconsole.log(this.rect)\n\t\t\t},\n\t\t\thandleUp(e) {\n\t\t\t\tconsole.log('handleUp', e)\n\t\t\t\tthis.isMouseDown = false;\n\t\t\t},\n\t\t\thandleMouseMove(e) {\n\t\t\t\tif (! this.isMouseDown) return;\n//        console.log('handleMouseMove', e)\n\t\t\t\tconst {offsetY, offsetX} = e;\n\t\t\t\tconst rect = Object.assign([], this.rect);\n\t\t\t\tconst item = rect[rect.length - 1];\n\t\t\t\titem.height = offsetY - item.top;\n\t\t\t\titem.width = offsetX - item.left\n\t\t\t\tthis.rect = rect;\n\t\t\t},\n\t\t\tdealRectStyle(rect) {\n\t\t\t\tconst {top, left} = rect;\n\t\t\t\treturn {\n\t\t\t\t\ttop,\n\t\t\t\t\tleft\n\t\t\t\t}\n\t\t\t},\n\t\t\tdealNum2Px(num) {"
  },
  {
    "name": "Purchase",
    "label": "Purchase",
    "dir": "src/views/Purchase",
    "file": "src/views/Purchase/index.vue",
    "lang": "vue",
    "lines": 8,
    "code": "<template>\n  <router-view></router-view>\n</template>\n<script>\n\texport default {\n\t\tname: 'Purchase'\n\t}\n</script>"
  },
  {
    "name": "Sell",
    "label": "Sell",
    "dir": "src/views/Sell",
    "file": "src/views/Sell/index.vue",
    "lang": "vue",
    "lines": 8,
    "code": "<template>\n  <router-view></router-view>\n</template>\n<script>\n\texport default {\n\t\tname: 'Sell'\n\t}\n</script>"
  },
  {
    "name": "TimePlan",
    "label": "TimePlan",
    "dir": "src/views/TimePlan",
    "file": "src/views/TimePlan/index.vue",
    "lang": "vue",
    "lines": 176,
    "code": "<template>\n  <div class=\"time-plan\">\n    <article class=\"time-article\">\n      <div class=\"time-left\">\n        <ul>\n          <li v-for=\"(item, index) in weeks\" :key=\"index\">{{item.label}}</li>\n        </ul>\n      </div>\n      <div class=\"time-right\">\n        <ul class=\"time-head\">\n          <li v-for=\"item in hours\" :key=\"item\" :class=\"{numTwo: item >= 9}\">{{item - 1}}</li>\n        </ul>\n        <ul class=\"time-container\">\n          <li v-for=\"(line, index) in weeks\" :key=\"`line${index}`\">\n          <span v-for=\"row in hours\" :key=\"`row${row}`\"\n                :class=\"{active: dealActive(line.value, row-1)}\"\n                @click=\"handleSpan(line.value, row-1)\"></span>\n          </li>\n        </ul>\n      </div>\n    </article>\n    <div class=\"time-btn\">\n      <el-button type=\"primary\" plain @click=\"handleAll\">区域全选</el-button>\n      <el-button type=\"danger\" plain @click=\"handleDelete\">删除全部</el-button>\n    </div>\n  </div>\n</template>\n<script>\nexport default {\n  name: 'timePlan',\n  model: {\n    prop: 'result',\n    event: 'change'\n  },\n  props: {\n    result: {\n      type: Object,\n      default: () => {}\n    }\n  },\n  data () {\n    return {\n      weeks: [{\n        label: '周一',\n        value: 'monday'\n      }, {\n        label: '周二',\n        value: 'tuesday'\n      }, {\n        label: '周三',\n        value: 'wednesday'\n      }, {\n        label: '周四',\n        value: 'thursday'\n      }, {\n        label: '周五',\n        value: 'friday'\n      }, {\n        label: '周六',\n        value: 'saturday'"
  },
  {
    "name": "User",
    "label": "用户 / 账号",
    "dir": "src/views/User",
    "file": "src/views/User/login.vue",
    "lang": "vue",
    "lines": 104,
    "code": "<template>\n  <div class=\"app-login\">\n    <div class=\"login-container\">\n      <p class=\"title\">用户登录</p>\n      <el-form :model=\"form\" status-icon :rules=\"rules\" ref=\"form\">\n        <el-form-item prop=\"email\">\n          <el-input type=\"text\" suffix-icon=\"el-icon-user\" placeholder=\"请输入邮箱\"\n                    v-model=\"form.email\"></el-input>\n        </el-form-item>\n        <el-form-item prop=\"password\">\n          <el-input type=\"password\" suffix-icon=\"el-icon-lock\" placeholder=\"请输入密码\"\n                    v-model=\"form.password\"></el-input>\n        </el-form-item>\n      </el-form>\n      <el-button type=\"primary\" @click=\"login\">登 录</el-button>\n      <p class=\"login-other\">\n        <el-link href=\"https://element.eleme.io\" type=\"primary\" target=\"_blank\">联系管理员</el-link>\n        <el-link href=\"https://element.eleme.io\" type=\"primary\" target=\"_blank\">联系我们</el-link>\n        <el-link href=\"https://element.eleme.io\" type=\"primary\" target=\"_blank\">使用说明</el-link>\n      </p>\n    </div>\n  </div>\n</template>\n<script>\n\timport {getRole} from '../../config'\n\timport {userLogin} from '../../api/user'\n\n\texport default {\n\t\tname: 'Login',\n\t\tdata() {\n\t\t\treturn {\n\t\t\t\tform: {\n\t\t\t\t\temail: '',\n\t\t\t\t\tpassword: ''\n\t\t\t\t},\n\t\t\t\trules: {\n\t\t\t\t\temail: [{\n\t\t\t\t\t\trequired: true, message: '请输入邮箱', trigger: 'blur'\n\t\t\t\t\t}],\n\t\t\t\t\tpassword: [{\n\t\t\t\t\t\trequired: true, message: '请输入密码', trigger: 'blur'\n\t\t\t\t\t}]\n\t\t\t\t}\n\t\t\t}\n\t\t},\n\t\tmethods: {\n\t\t\tlogin() {\n\t\t\t\tthis.$refs['form'].validate((valid) => {\n\t\t\t\t\tif (valid) {\n\t\t\t\t\t\tconst token = 'isLogin';\n\t\t\t\t\t\tuserLogin(this.form).then(res => {\n\t\t\t\t\t\t\tconst {status, desc} = res;\n\t\t\t\t\t\t\tif (status == 1) {\n\t\t\t\t\t\t\t\tconst userType = getRole(desc.role_code)\n\t\t\t\t\t\t\t\tif (!(userType || userType === 0)) return this.$message.error('role error');\n\t\t\t\t\t\t\t\tthis.$store.dispatch('user/login', {token, email: this.form.email, userType,}).then(() => {\n\t\t\t\t\t\t\t\t\tconst route = ['/purchase/order', 'sell/order']\n\t\t\t\t\t\t\t\t\tthis.$router.push(route[userType])\n\t\t\t\t\t\t\t\t})\n\t\t\t\t\t\t\t} else {"
  },
  {
    "name": "HelloWorld",
    "label": "HelloWorld",
    "dir": "src/components/HelloWorld.vue",
    "file": "src/components/HelloWorld.vue",
    "lang": "vue",
    "lines": 59,
    "code": "<template>\n  <div class=\"hello\">\n    <h1>{{ msg }}</h1>\n    <p>\n      For a guide and recipes on how to configure / customize this project,<br>\n      check out the\n      <a href=\"https://cli.vuejs.org\" target=\"_blank\" rel=\"noopener\">vue-cli documentation</a>.\n    </p>\n    <h3>Installed CLI Plugins</h3>\n    <ul>\n      <li><a href=\"https://github.com/vuejs/vue-cli/tree/dev/packages/%40vue/cli-plugin-babel\" target=\"_blank\" rel=\"noopener\">babel</a></li>\n      <li><a href=\"https://github.com/vuejs/vue-cli/tree/dev/packages/%40vue/cli-plugin-eslint\" target=\"_blank\" rel=\"noopener\">eslint</a></li>\n    </ul>\n    <h3>Essential Links</h3>\n    <ul>\n      <li><a href=\"https://vuejs.org\" target=\"_blank\" rel=\"noopener\">Core Docs</a></li>\n      <li><a href=\"https://forum.vuejs.org\" target=\"_blank\" rel=\"noopener\">Forum</a></li>\n      <li><a href=\"https://chat.vuejs.org\" target=\"_blank\" rel=\"noopener\">Community Chat</a></li>\n      <li><a href=\"https://twitter.com/vuejs\" target=\"_blank\" rel=\"noopener\">Twitter</a></li>\n      <li><a href=\"https://news.vuejs.org\" target=\"_blank\" rel=\"noopener\">News</a></li>\n    </ul>\n    <h3>Ecosystem</h3>\n    <ul>\n      <li><a href=\"https://router.vuejs.org\" target=\"_blank\" rel=\"noopener\">vue-router</a></li>\n      <li><a href=\"https://vuex.vuejs.org\" target=\"_blank\" rel=\"noopener\">vuex</a></li>\n      <li><a href=\"https://github.com/vuejs/vue-devtools#vue-devtools\" target=\"_blank\" rel=\"noopener\">vue-devtools</a></li>\n      <li><a href=\"https://vue-loader.vuejs.org\" target=\"_blank\" rel=\"noopener\">vue-loader</a></li>\n      <li><a href=\"https://github.com/vuejs/awesome-vue\" target=\"_blank\" rel=\"noopener\">awesome-vue</a></li>\n    </ul>\n  </div>\n</template>\n\n<script>\nexport default {\n  name: 'HelloWorld',\n  props: {\n    msg: String\n  }\n}\n</script>\n\n<!-- Add \"scoped\" attribute to limit CSS to this component only -->\n<style scoped lang=\"scss\">\nh3 {\n  margin: 40px 0 0;\n}\nul {\n  list-style-type: none;\n  padding: 0;\n}\nli {\n  display: inline-block;\n  margin: 0 10px;\n}\na {\n  color: #42b983;\n}\n</style>\n"
  }
]

export default PROJECT_SOURCES

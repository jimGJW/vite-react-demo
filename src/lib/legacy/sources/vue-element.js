/**
 * lib/legacy/sources/ · vue-element 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 vue-element，正文已在扫描阶段完成脱敏。
 * 共 65 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "charts",
    "label": "可视化看板",
    "dir": "src/views/charts",
    "file": "src/views/charts/keyboard.vue",
    "lang": "vue",
    "lines": 24,
    "code": "<template>\n  <div class=\"chart-container\">\n    <chart height=\"100%\" width=\"100%\" />\n  </div>\n</template>\n\n<script>\nimport Chart from '@/components/Charts/Keyboard'\n\nexport default {\n  name: 'KeyboardChart',\n  components: { Chart }\n}\n</script>\n\n<style scoped>\n.chart-container{\n  position: relative;\n  width: 100%;\n  height: calc(100vh - 84px);\n}\n</style>\n\n"
  },
  {
    "name": "clipboard",
    "label": "可视化看板",
    "dir": "src/views/clipboard",
    "file": "src/views/clipboard/index.vue",
    "lang": "vue",
    "lines": 50,
    "code": "<template>\n  <div class=\"app-container\">\n    <el-tabs v-model=\"activeName\">\n      <el-tab-pane label=\"use clipboard  directly\" name=\"directly\">\n        <el-input v-model=\"inputData\" placeholder=\"Please input\" style=\"width:400px;max-width:100%;\" />\n        <el-button type=\"primary\" icon=\"el-icon-document\" @click=\"handleCopy(inputData,$event)\">\n          copy\n        </el-button>\n      </el-tab-pane>\n      <el-tab-pane label=\"use clipboard by v-directive\" name=\"v-directive\">\n        <el-input v-model=\"inputData\" placeholder=\"Please input\" style=\"width:400px;max-width:100%;\" />\n        <el-button v-clipboard:copy=\"inputData\" v-clipboard:success=\"clipboardSuccess\" type=\"primary\" icon=\"el-icon-document\">\n          copy\n        </el-button>\n      </el-tab-pane>\n    </el-tabs>\n  </div>\n</template>\n\n<script>\nimport clip from '@/utils/clipboard' // use clipboard directly\nimport clipboard from '@/directive/clipboard/index.js' // use clipboard by v-directive\n\nexport default {\n  name: 'ClipboardDemo',\n  directives: {\n    clipboard\n  },\n  data() {\n    return {\n      activeName: 'directly',\n      inputData: 'https://github.com/PanJiaChen/vue-element-admin'\n    }\n  },\n  methods: {\n    handleCopy(text, event) {\n      clip(text, event)\n    },\n    clipboardSuccess() {\n      this.$message({\n        message: 'Copy successfully',\n        type: 'success',\n        duration: 1500\n      })\n    }\n  }\n}\n</script>\n\n"
  },
  {
    "name": "components-demo",
    "label": "示例",
    "dir": "src/views/components-demo",
    "file": "src/views/components-demo/count-to.vue",
    "lang": "vue",
    "lines": 219,
    "code": "<template>\n  <div class=\"components-container\">\n    <aside>\n      <a href=\"https://github.com/PanJiaChen/vue-countTo\" target=\"_blank\">countTo-component</a>\n    </aside>\n    <count-to\n      ref=\"example\"\n      :start-val=\"_startVal\"\n      :end-val=\"_endVal\"\n      :duration=\"_duration\"\n      :decimals=\"_decimals\"\n      :separator=\"_separator\"\n      :prefix=\"_prefix\"\n      :suffix=\"_suffix\"\n      :autoplay=\"false\"\n      class=\"example\"\n    />\n    <div style=\"margin-left: 25%;margin-top: 40px;\">\n      <label class=\"label\" for=\"startValInput\">startVal:\n        <input v-model.number=\"setStartVal\" type=\"number\" name=\"startValInput\">\n      </label>\n      <label class=\"label\" for=\"endValInput\">endVal:\n        <input v-model.number=\"setEndVal\" type=\"number\" name=\"endVaInput\">\n      </label>\n      <label class=\"label\" for=\"durationInput\">duration:\n        <input v-model.number=\"setDuration\" type=\"number\" name=\"durationInput\">\n      </label>\n      <div class=\"startBtn example-btn\" @click=\"start\">\n        Start\n      </div>\n      <div class=\"pause-resume-btn example-btn\" @click=\"pauseResume\">\n        pause/resume\n      </div>\n      <br>\n      <label class=\"label\" for=\"decimalsInput\">decimals:\n        <input v-model.number=\"setDecimals\" type=\"number\" name=\"decimalsInput\">\n      </label>\n      <label class=\"label\" for=\"separatorInput\">separator:\n        <input v-model=\"setSeparator\" name=\"separatorInput\">\n      </label>\n      <label class=\"label\" for=\"prefixInput\">prefix:\n        <input v-model=\"setPrefix\" name=\"prefixInput\">\n      </label>\n      <label class=\"label\" for=\"suffixInput\">suffix:\n        <input v-model=\"setSuffix\" name=\"suffixInput\">\n      </label>\n    </div>\n    <aside>&lt;count-to :start-val=&#x27;{{ _startVal }}&#x27; :end-val=&#x27;{{ _endVal }}&#x27; :duration=&#x27;{{ _duration }}&#x27;\n      :decimals=&#x27;{{ _decimals }}&#x27; :separator=&#x27;{{ _separator }}&#x27; :prefix=&#x27;{{ _prefix }}&#x27; :suffix=&#x27;{{ _suffix }}&#x27;\n      :autoplay=false&gt;</aside>\n  </div>\n</template>\n\n<script>\nimport countTo from 'vue-count-to'\n\nexport default {\n  name: 'CountToDemo',\n  components: { countTo },\n  data() {"
  },
  {
    "name": "dashboard",
    "label": "仪表盘",
    "dir": "src/views/dashboard",
    "file": "src/views/dashboard/admin/components/TodoList/index.vue",
    "lang": "vue",
    "lines": 128,
    "code": "<template>\n  <section class=\"todoapp\">\n    <!-- header -->\n    <header class=\"header\">\n      <input class=\"new-todo\" autocomplete=\"off\" placeholder=\"Todo List\" @keyup.enter=\"addTodo\">\n    </header>\n    <!-- main section -->\n    <section v-show=\"todos.length\" class=\"main\">\n      <input id=\"toggle-all\" :checked=\"allChecked\" class=\"toggle-all\" type=\"checkbox\" @change=\"toggleAll({ done: !allChecked })\">\n      <label for=\"toggle-all\" />\n      <ul class=\"todo-list\">\n        <todo\n          v-for=\"(todo, index) in filteredTodos\"\n          :key=\"index\"\n          :todo=\"todo\"\n          @toggleTodo=\"toggleTodo\"\n          @editTodo=\"editTodo\"\n          @deleteTodo=\"deleteTodo\"\n        />\n      </ul>\n    </section>\n    <!-- footer -->\n    <footer v-show=\"todos.length\" class=\"footer\">\n      <span class=\"todo-count\">\n        <strong>{{ remaining }}</strong>\n        {{ remaining | pluralize('item') }} left\n      </span>\n      <ul class=\"filters\">\n        <li v-for=\"(val, key) in filters\" :key=\"key\">\n          <a :class=\"{ selected: visibility === key }\" @click.prevent=\"visibility = key\">{{ key | capitalize }}</a>\n        </li>\n      </ul>\n      <!-- <button class=\"clear-completed\" v-show=\"todos.length > remaining\" @click=\"clearCompleted\">\n        Clear completed\n      </button> -->\n    </footer>\n  </section>\n</template>\n\n<script>\nimport Todo from './Todo.vue'\n\nconst STORAGE_KEY = 'todos'\nconst filters = {\n  all: todos => todos,\n  active: todos => todos.filter(todo => !todo.done),\n  completed: todos => todos.filter(todo => todo.done)\n}\nconst defalutList = [\n  { text: 'star this repository', done: false },\n  { text: 'fork this repository', done: false },\n  { text: 'follow author', done: false },\n  { text: 'vue-element-admin', done: true },\n  { text: 'vue', done: true },\n  { text: 'element-ui', done: true },\n  { text: 'axios', done: true },\n  { text: 'webpack', done: true }\n]\nexport default {\n  components: { Todo },"
  },
  {
    "name": "documentation",
    "label": "文档",
    "dir": "src/views/documentation",
    "file": "src/views/documentation/index.vue",
    "lang": "vue",
    "lines": 58,
    "code": "<template>\n  <div class=\"app-container documentation-container\">\n    <a class=\"document-btn\" target=\"_blank\" href=\"https://store.akveo.com/products/vue-java-admin-dashboard-spring?utm_campaign=akveo_store-Vue-Vue_demo%2Fgithub&utm_source=vue_admin&utm_medium=referral&utm_content=demo_English_button\">Java backend integration</a>\n    <a class=\"document-btn\" target=\"_blank\" href=\"https://panjiachen.github.io/vue-element-admin-site/\">Documentation</a>\n    <a class=\"document-btn\" target=\"_blank\" href=\"https://github.com/PanJiaChen/vue-element-admin/\">Github Repository</a>\n    <a class=\"document-btn\" target=\"_blank\" href=\"https://panjiachen.gitee.io/vue-element-admin-site/zh/\">国内文档</a>\n    <dropdown-menu class=\"document-btn\" :items=\"articleList\" title=\"系列文章\" />\n    <a class=\"document-btn\" target=\"_blank\" href=\"https://panjiachen.github.io/vue-element-admin-site/zh/job/\">内推招聘</a>\n  </div>\n</template>\n\n<script>\nimport DropdownMenu from '@/components/Share/DropdownMenu'\n\nexport default {\n  name: 'Documentation',\n  components: { DropdownMenu },\n  data() {\n    return {\n      articleList: [\n        { title: '基础篇', href: 'https://juejin.im/post/59097cd7a22b9d0065fb61d2' },\n        { title: '登录权限篇', href: 'https://juejin.im/post/591aa14f570c35006961acac' },\n        { title: '实战篇', href: 'https://juejin.im/post/593121aa0ce4630057f70d35' },\n        { title: 'vue-admin-template 篇', href: 'https://juejin.im/post/595b4d776fb9a06bbe7dba56' },\n        { title: 'v4.0 篇', href: 'https://juejin.im/post/5c92ff94f265da6128275a85' },\n        { title: '自行封装 component', href: 'https://segmentfault.com/a/1190000009090836' },\n        { title: '优雅的使用 icon', href: 'https://juejin.im/post/59bb864b5188257e7a427c09' },\n        { title: 'webpack4（上）', href: 'https://juejin.im/post/59bb864b5188257e7a427c09' },\n        { title: 'webpack4（下）', href: 'https://juejin.im/post/5b5d6d6f6fb9a04fea58aabc' }\n      ]\n    }\n  }\n}\n</script>\n\n<style lang=\"scss\" scoped>\n.documentation-container {\n  margin: 50px;\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-start;\n\n  .document-btn {\n    flex-shrink: 0;\n    display: block;\n    cursor: pointer;\n    background: black;\n    color: white;\n    height: 60px;\n    padding: 0 16px;\n    margin: 16px;\n    line-height: 60px;\n    font-size: 20px;\n    text-align: center;\n  }\n}\n</style>\n"
  },
  {
    "name": "error-log",
    "label": "日志",
    "dir": "src/views/error-log",
    "file": "src/views/error-log/index.vue",
    "lang": "vue",
    "lines": 33,
    "code": "<template>\n  <div class=\"errPage-container\">\n    <ErrorA />\n    <ErrorB />\n    <h3>Please click the bug icon in the upper right corner</h3>\n    <aside>\n      Now the management system are basically the form of the spa, it enhances the user experience, but it also increases the possibility of page problems, a small negligence may lead to the entire page deadlock. Fortunately Vue provides a way to catch handling exceptions, where you can handle errors or report exceptions.\n      <a target=\"_blank\" class=\"link-type\" href=\"https://panjiachen.github.io/vue-element-admin-site/guide/advanced/error.html\">\n        Document introduction\n      </a>\n    </aside>\n    <a href=\"#\">\n      <img src=\"https://wpimg.wallstcn.com/360e4842-4db5-42d0-b078-f9a84a825546.gif\">\n    </a>\n  </div>\n</template>\n\n<script>\nimport ErrorA from './components/ErrorTestA'\nimport ErrorB from './components/ErrorTestB'\n\nexport default {\n  name: 'ErrorLog',\n  components: { ErrorA, ErrorB }\n}\n</script>\n\n<style scoped>\n  .errPage-container {\n    padding: 30px;\n  }\n</style>\n"
  },
  {
    "name": "error-page",
    "label": "error page",
    "dir": "src/views/error-page",
    "file": "src/views/error-page/404.vue",
    "lang": "vue",
    "lines": 229,
    "code": "<template>\n  <div class=\"wscn-http404-container\">\n    <div class=\"wscn-http404\">\n      <div class=\"pic-404\">\n        <img class=\"pic-404__parent\" src=\"@/assets/404_images/404.png\" alt=\"404\">\n        <img class=\"pic-404__child left\" src=\"@/assets/404_images/404_cloud.png\" alt=\"404\">\n        <img class=\"pic-404__child mid\" src=\"@/assets/404_images/404_cloud.png\" alt=\"404\">\n        <img class=\"pic-404__child right\" src=\"@/assets/404_images/404_cloud.png\" alt=\"404\">\n      </div>\n      <div class=\"bullshit\">\n        <div class=\"bullshit__oops\">OOPS!</div>\n        <div class=\"bullshit__info\">All rights reserved\n          <a style=\"color:#20a0ff\" href=\"https://wallstreetcn.com\" target=\"_blank\">wallstreetcn</a>\n        </div>\n        <div class=\"bullshit__headline\">{{ message }}</div>\n        <div class=\"bullshit__info\">Please check that the URL you entered is correct, or click the button below to return to the homepage.</div>\n        <a href=\"\" class=\"bullshit__return-home\">Back to home</a>\n      </div>\n    </div>\n  </div>\n</template>\n\n<script>\n\nexport default {\n  name: 'Page404',\n  computed: {\n    message() {\n      return 'The webmaster said that you can not enter this page...'\n    }\n  }\n}\n</script>\n\n<style lang=\"scss\" scoped>\n.wscn-http404-container{\n  transform: translate(-50%,-50%);\n  position: absolute;\n  top: 40%;\n  left: 50%;\n}\n.wscn-http404 {\n  position: relative;\n  width: 1200px;\n  padding: 0 50px;\n  overflow: hidden;\n  .pic-404 {\n    position: relative;\n    float: left;\n    width: 600px;\n    overflow: hidden;\n    &__parent {\n      width: 100%;\n    }\n    &__child {\n      position: absolute;\n      &.left {\n        width: 80px;\n        top: 17px;\n        left: 220px;"
  },
  {
    "name": "example",
    "label": "example",
    "dir": "src/views/example",
    "file": "src/views/example/components/Dropdown/index.js",
    "lang": "js",
    "lines": 4,
    "code": "export { default as CommentDropdown } from './Comment'\nexport { default as PlatformDropdown } from './Platform'\nexport { default as SourceUrlDropdown } from './SourceUrl'\n"
  },
  {
    "name": "excel",
    "label": "excel",
    "dir": "src/views/excel",
    "file": "src/views/excel/components/BookTypeOption.vue",
    "lang": "vue",
    "lines": 40,
    "code": "<template>\n  <div style=\"display:inline-block;\">\n    <label class=\"radio-label\">Book Type: </label>\n    <el-select v-model=\"bookType\" style=\"width:120px;\">\n      <el-option\n        v-for=\"item in options\"\n        :key=\"item\"\n        :label=\"item\"\n        :value=\"item\"\n      />\n    </el-select>\n  </div>\n</template>\n\n<script>\nexport default {\n  props: {\n    value: {\n      type: String,\n      default: 'xlsx'\n    }\n  },\n  data() {\n    return {\n      options: ['xlsx', 'csv', 'txt']\n    }\n  },\n  computed: {\n    bookType: {\n      get() {\n        return this.value\n      },\n      set(val) {\n        this.$emit('input', val)\n      }\n    }\n  }\n}\n</script>\n"
  },
  {
    "name": "guide",
    "label": "guide",
    "dir": "src/views/guide",
    "file": "src/views/guide/index.vue",
    "lang": "vue",
    "lines": 37,
    "code": "<template>\n  <div class=\"app-container\">\n    <aside>\n      The guide page is useful for some people who entered the project for the first time. You can briefly introduce the\n      features of the project. Demo is based on\n      <a href=\"https://github.com/kamranahmedse/driver.js\" target=\"_blank\">driver.js.</a>\n    </aside>\n    <el-button icon=\"el-icon-question\" type=\"primary\" @click.prevent.stop=\"guide\">\n      Show Guide\n    </el-button>\n  </div>\n</template>\n\n<script>\nimport Driver from 'driver.js' // import driver.js\nimport 'driver.js/dist/driver.min.css' // import driver.js css\nimport steps from './steps'\n\nexport default {\n  name: 'Guide',\n  data() {\n    return {\n      driver: null\n    }\n  },\n  mounted() {\n    this.driver = new Driver()\n  },\n  methods: {\n    guide() {\n      this.driver.defineSteps(steps)\n      this.driver.start()\n    }\n  }\n}\n</script>\n"
  },
  {
    "name": "icons",
    "label": "icons",
    "dir": "src/views/icons",
    "file": "src/views/icons/index.vue",
    "lang": "vue",
    "lines": 102,
    "code": "<template>\n  <div class=\"icons-container\">\n    <aside>\n      <a href=\"https://panjiachen.github.io/vue-element-admin-site/guide/advanced/icon.html\" target=\"_blank\">Add and use\n      </a>\n    </aside>\n    <el-tabs type=\"border-card\">\n      <el-tab-pane label=\"Icons\">\n        <div class=\"grid\">\n          <div v-for=\"item of svgIcons\" :key=\"item\" @click=\"handleClipboard(generateIconCode(item),$event)\">\n            <el-tooltip placement=\"top\">\n              <div slot=\"content\">\n                {{ generateIconCode(item) }}\n              </div>\n              <div class=\"icon-item\">\n                <svg-icon :icon-class=\"item\" class-name=\"disabled\" />\n                <span>{{ item }}</span>\n              </div>\n            </el-tooltip>\n          </div>\n        </div>\n      </el-tab-pane>\n      <el-tab-pane label=\"Element-UI Icons\">\n        <div class=\"grid\">\n          <div v-for=\"item of elementIcons\" :key=\"item\" @click=\"handleClipboard(generateElementIconCode(item),$event)\">\n            <el-tooltip placement=\"top\">\n              <div slot=\"content\">\n                {{ generateElementIconCode(item) }}\n              </div>\n              <div class=\"icon-item\">\n                <i :class=\"'el-icon-' + item\" />\n                <span>{{ item }}</span>\n              </div>\n            </el-tooltip>\n          </div>\n        </div>\n      </el-tab-pane>\n    </el-tabs>\n  </div>\n</template>\n\n<script>\nimport clipboard from '@/utils/clipboard'\nimport svgIcons from './svg-icons'\nimport elementIcons from './element-icons'\n\nexport default {\n  name: 'Icons',\n  data() {\n    return {\n      svgIcons,\n      elementIcons\n    }\n  },\n  methods: {\n    generateIconCode(symbol) {\n      return `<svg-icon icon-class=\"${symbol}\" />`\n    },\n    generateElementIconCode(symbol) {\n      return `<i class=\"el-icon-${symbol}\" />`"
  },
  {
    "name": "login",
    "label": "登录",
    "dir": "src/views/login",
    "file": "src/views/login/index.vue",
    "lang": "vue",
    "lines": 325,
    "code": "<template>\n  <div class=\"login-container\">\n    <el-form ref=\"loginForm\" :model=\"loginForm\" :rules=\"loginRules\" class=\"login-form\" autocomplete=\"on\" label-position=\"left\">\n\n      <div class=\"title-container\">\n        <h3 class=\"title\">Login Form</h3>\n      </div>\n\n      <el-form-item prop=\"username\">\n        <span class=\"svg-container\">\n          <svg-icon icon-class=\"user\" />\n        </span>\n        <el-input\n          ref=\"username\"\n          v-model=\"loginForm.username\"\n          placeholder=\"Username\"\n          name=\"username\"\n          type=\"text\"\n          tabindex=\"1\"\n          autocomplete=\"on\"\n        />\n      </el-form-item>\n\n      <el-tooltip v-model=\"capsTooltip\" content=\"Caps lock is On\" placement=\"right\" manual>\n        <el-form-item prop=\"password\">\n          <span class=\"svg-container\">\n            <svg-icon icon-class=\"password\" />\n          </span>\n          <el-input\n            :key=\"passwordType\"\n            ref=\"password\"\n            v-model=\"loginForm.password\"\n            :type=\"passwordType\"\n            placeholder=\"Password\"\n            name=\"password\"\n            tabindex=\"2\"\n            autocomplete=\"on\"\n            @keyup.native=\"checkCapslock\"\n            @blur=\"capsTooltip = false\"\n            @keyup.enter.native=\"handleLogin\"\n          />\n          <span class=\"show-pwd\" @click=\"showPwd\">\n            <svg-icon :icon-class=\"passwordType === 'password' ? 'eye' : 'eye-open'\" />\n          </span>\n        </el-form-item>\n      </el-tooltip>\n\n      <el-button :loading=\"loading\" type=\"primary\" style=\"width:100%;margin-bottom:30px;\" @click.native.prevent=\"handleLogin\">Login</el-button>\n\n      <div style=\"position:relative\">\n        <div class=\"tips\">\n          <span>Username : admin</span>\n          <span>Password : any</span>\n        </div>\n        <div class=\"tips\">\n          <span style=\"margin-right:18px;\">Username : editor</span>\n          <span>Password : any</span>\n        </div>\n\n        <el-button class=\"thirdparty-button\" type=\"primary\" @click=\"showDialog=true\">"
  },
  {
    "name": "nested",
    "label": "nested",
    "dir": "src/views/nested",
    "file": "src/views/nested/menu1/index.vue",
    "lang": "vue",
    "lines": 8,
    "code": "<template>\n  <div style=\"padding:30px;\">\n    <el-alert :closable=\"false\" title=\"menu 1\">\n      <router-view />\n    </el-alert>\n  </div>\n</template>\n"
  },
  {
    "name": "pdf",
    "label": "pdf",
    "dir": "src/views/pdf",
    "file": "src/views/pdf/index.vue",
    "lang": "vue",
    "lines": 14,
    "code": "<template>\n  <div class=\"app-container\">\n    <aside style=\"margin-top:15px;\">\n      Here we use window.print() to implement the feature of downloading PDF.\n    </aside>\n    <router-link target=\"_blank\" to=\"/pdf/download\">\n      <el-button type=\"primary\">\n        Click to download PDF\n      </el-button>\n    </router-link>\n  </div>\n</template>\n\n"
  },
  {
    "name": "permission",
    "label": "permission",
    "dir": "src/views/permission",
    "file": "src/views/permission/role.vue",
    "lang": "vue",
    "lines": 271,
    "code": "<template>\n  <div class=\"app-container\">\n    <el-button type=\"primary\" @click=\"handleAddRole\">New Role</el-button>\n\n    <el-table :data=\"rolesList\" style=\"width: 100%;margin-top:30px;\" border>\n      <el-table-column align=\"center\" label=\"Role Key\" width=\"220\">\n        <template slot-scope=\"scope\">\n          {{ scope.row.key }}\n        </template>\n      </el-table-column>\n      <el-table-column align=\"center\" label=\"Role Name\" width=\"220\">\n        <template slot-scope=\"scope\">\n          {{ scope.row.name }}\n        </template>\n      </el-table-column>\n      <el-table-column align=\"header-center\" label=\"Description\">\n        <template slot-scope=\"scope\">\n          {{ scope.row.description }}\n        </template>\n      </el-table-column>\n      <el-table-column align=\"center\" label=\"Operations\">\n        <template slot-scope=\"scope\">\n          <el-button type=\"primary\" size=\"small\" @click=\"handleEdit(scope)\">Edit</el-button>\n          <el-button type=\"danger\" size=\"small\" @click=\"handleDelete(scope)\">Delete</el-button>\n        </template>\n      </el-table-column>\n    </el-table>\n\n    <el-dialog :visible.sync=\"dialogVisible\" :title=\"dialogType==='edit'?'Edit Role':'New Role'\">\n      <el-form :model=\"role\" label-width=\"80px\" label-position=\"left\">\n        <el-form-item label=\"Name\">\n          <el-input v-model=\"role.name\" placeholder=\"Role Name\" />\n        </el-form-item>\n        <el-form-item label=\"Desc\">\n          <el-input\n            v-model=\"role.description\"\n            :autosize=\"{ minRows: 2, maxRows: 4}\"\n            type=\"textarea\"\n            placeholder=\"Role Description\"\n          />\n        </el-form-item>\n        <el-form-item label=\"Menus\">\n          <el-tree\n            ref=\"tree\"\n            :check-strictly=\"checkStrictly\"\n            :data=\"routesData\"\n            :props=\"defaultProps\"\n            show-checkbox\n            node-key=\"path\"\n            class=\"permission-tree\"\n          />\n        </el-form-item>\n      </el-form>\n      <div style=\"text-align:right;\">\n        <el-button type=\"danger\" @click=\"dialogVisible=false\">Cancel</el-button>\n        <el-button type=\"primary\" @click=\"confirmRole\">Confirm</el-button>\n      </div>\n    </el-dialog>\n  </div>\n</template>"
  },
  {
    "name": "profile",
    "label": "用户 / 账号",
    "dir": "src/views/profile",
    "file": "src/views/profile/index.vue",
    "lang": "vue",
    "lines": 69,
    "code": "<template>\n  <div class=\"app-container\">\n    <div v-if=\"user\">\n      <el-row :gutter=\"20\">\n\n        <el-col :span=\"6\" :xs=\"24\">\n          <user-card :user=\"user\" />\n        </el-col>\n\n        <el-col :span=\"18\" :xs=\"24\">\n          <el-card>\n            <el-tabs v-model=\"activeTab\">\n              <el-tab-pane label=\"Activity\" name=\"activity\">\n                <activity />\n              </el-tab-pane>\n              <el-tab-pane label=\"Timeline\" name=\"timeline\">\n                <timeline />\n              </el-tab-pane>\n              <el-tab-pane label=\"Account\" name=\"account\">\n                <account :user=\"user\" />\n              </el-tab-pane>\n            </el-tabs>\n          </el-card>\n        </el-col>\n\n      </el-row>\n    </div>\n  </div>\n</template>\n\n<script>\nimport { mapGetters } from 'vuex'\nimport UserCard from './components/UserCard'\nimport Activity from './components/Activity'\nimport Timeline from './components/Timeline'\nimport Account from './components/Account'\n\nexport default {\n  name: 'Profile',\n  components: { UserCard, Activity, Timeline, Account },\n  data() {\n    return {\n      user: {},\n      activeTab: 'activity'\n    }\n  },\n  computed: {\n    ...mapGetters([\n      'name',\n      'avatar',\n      'roles'\n    ])\n  },\n  created() {\n    this.getUser()\n  },\n  methods: {\n    getUser() {\n      this.user = {\n        name: this.name,"
  },
  {
    "name": "qiniu",
    "label": "qiniu",
    "dir": "src/views/qiniu",
    "file": "src/views/qiniu/upload.vue",
    "lang": "vue",
    "lines": 42,
    "code": "<template>\n  <el-upload :data=\"dataObj\" :multiple=\"true\" :before-upload=\"beforeUpload\" action=\"https://upload.qbox.me\" drag>\n    <i class=\"el-icon-upload\" />\n    <div class=\"el-upload__text\">\n      将文件拖到此处，或<em>点击上传</em>\n    </div>\n  </el-upload>\n</template>\n\n<script>\nimport { getToken } from '@/api/qiniu'\n// 获取七牛token 后端通过Access Key,Secret Key,bucket等生成token\n// 七牛官方sdk https://developer.qiniu.com/sdk#official-sdk\n\nexport default {\n  data() {\n    return {\n      dataObj: { token: '', key: '' },\n      image_uri: [],\n      fileList: []\n    }\n  },\n  methods: {\n    beforeUpload() {\n      const _self = this\n      return new Promise((resolve, reject) => {\n        getToken().then(response => {\n          const key = response.data.qiniu_key\n          const token = response.data.qiniu_token\n          _self._data.dataObj.token = token\n          _self._data.dataObj.key = key\n          resolve(true)\n        }).catch(err => {\n          console.log(err)\n          reject(false)\n        })\n      })\n    }\n  }\n}\n</script>\n"
  },
  {
    "name": "redirect",
    "label": "redirect",
    "dir": "src/views/redirect",
    "file": "src/views/redirect/index.vue",
    "lang": "vue",
    "lines": 13,
    "code": "<script>\nexport default {\n  created() {\n    const { params, query } = this.$route\n    const { path } = params\n    this.$router.replace({ path: '/' + path, query })\n  },\n  render: function(h) {\n    return h() // avoid warning message\n  }\n}\n</script>\n"
  },
  {
    "name": "tab",
    "label": "tab",
    "dir": "src/views/tab",
    "file": "src/views/tab/index.vue",
    "lang": "vue",
    "lines": 58,
    "code": "<template>\n  <div class=\"tab-container\">\n    <el-tag>mounted times ：{{ createdTimes }}</el-tag>\n    <el-alert :closable=\"false\" style=\"width:200px;display:inline-block;vertical-align: middle;margin-left:30px;\" title=\"Tab with keep-alive\" type=\"success\" />\n    <el-tabs v-model=\"activeName\" style=\"margin-top:15px;\" type=\"border-card\">\n      <el-tab-pane v-for=\"item in tabMapOptions\" :key=\"item.key\" :label=\"item.label\" :name=\"item.key\">\n        <keep-alive>\n          <tab-pane v-if=\"activeName==item.key\" :type=\"item.key\" @create=\"showCreatedTimes\" />\n        </keep-alive>\n      </el-tab-pane>\n    </el-tabs>\n  </div>\n</template>\n\n<script>\nimport TabPane from './components/TabPane'\n\nexport default {\n  name: 'Tab',\n  components: { TabPane },\n  data() {\n    return {\n      tabMapOptions: [\n        { label: 'China', key: 'CN' },\n        { label: 'USA', key: 'US' },\n        { label: 'Japan', key: 'JP' },\n        { label: 'Eurozone', key: 'EU' }\n      ],\n      activeName: 'CN',\n      createdTimes: 0\n    }\n  },\n  watch: {\n    activeName(val) {\n      this.$router.push(`${this.$route.path}?tab=${val}`)\n    }\n  },\n  created() {\n    // init the default selected tab\n    const tab = this.$route.query.tab\n    if (tab) {\n      this.activeName = tab\n    }\n  },\n  methods: {\n    showCreatedTimes() {\n      this.createdTimes = this.createdTimes + 1\n    }\n  }\n}\n</script>\n\n<style scoped>\n  .tab-container {\n    margin: 30px;\n  }\n</style>\n"
  },
  {
    "name": "table",
    "label": "table",
    "dir": "src/views/table",
    "file": "src/views/table/dynamic-table/index.vue",
    "lang": "vue",
    "lines": 25,
    "code": "<template>\n  <div class=\"app-container\">\n    <div style=\"margin:0 0 5px 20px\">\n      Fixed header, sorted by header order,\n    </div>\n    <fixed-thead />\n\n    <div style=\"margin:30px 0 5px 20px\">\n      Not fixed header, sorted by click order\n    </div>\n    <unfixed-thead />\n  </div>\n</template>\n\n<script>\nimport FixedThead from './components/FixedThead'\nimport UnfixedThead from './components/UnfixedThead'\n\nexport default {\n  name: 'DynamicTable',\n  components: { FixedThead, UnfixedThead }\n}\n</script>\n\n"
  },
  {
    "name": "zip",
    "label": "zip",
    "dir": "src/views/zip",
    "file": "src/views/zip/index.vue",
    "lang": "vue",
    "lines": 78,
    "code": "<template>\n  <div class=\"app-container\">\n    <el-input v-model=\"filename\" placeholder=\"Please enter the file name (default file)\" style=\"width:300px;\" prefix-icon=\"el-icon-document\" />\n    <el-button :loading=\"downloadLoading\" style=\"margin-bottom:20px;\" type=\"primary\" icon=\"el-icon-document\" @click=\"handleDownload\">\n      Export Zip\n    </el-button>\n    <el-table v-loading=\"listLoading\" :data=\"list\" element-loading-text=\"拼命加载中\" border fit highlight-current-row>\n      <el-table-column align=\"center\" label=\"ID\" width=\"95\">\n        <template slot-scope=\"scope\">\n          {{ scope.$index }}\n        </template>\n      </el-table-column>\n      <el-table-column label=\"Title\">\n        <template slot-scope=\"scope\">\n          {{ scope.row.title }}\n        </template>\n      </el-table-column>\n      <el-table-column label=\"Author\" width=\"95\" align=\"center\">\n        <template slot-scope=\"scope\">\n          <el-tag>{{ scope.row.author }}</el-tag>\n        </template>\n      </el-table-column>\n      <el-table-column label=\"Readings\" width=\"115\" align=\"center\">\n        <template slot-scope=\"scope\">\n          {{ scope.row.pageviews }}\n        </template>\n      </el-table-column>\n      <el-table-column align=\"center\" label=\"Date\" width=\"220\">\n        <template slot-scope=\"scope\">\n          <i class=\"el-icon-time\" />\n          <span>{{ scope.row.display_time }}</span>\n        </template>\n      </el-table-column>\n    </el-table>\n  </div>\n</template>\n\n<script>\nimport { fetchList } from '@/api/article'\n\nexport default {\n  name: 'ExportZip',\n  data() {\n    return {\n      list: null,\n      listLoading: true,\n      downloadLoading: false,\n      filename: ''\n    }\n  },\n  created() {\n    this.fetchData()\n  },\n  methods: {\n    async fetchData() {\n      this.listLoading = true\n      const { data } = await fetchList()\n      this.list = data.items\n      this.listLoading = false\n    },"
  },
  {
    "name": "Keyboard",
    "label": "可视化看板",
    "dir": "src/components/Charts/Keyboard.vue",
    "file": "src/components/Charts/Keyboard.vue",
    "lang": "vue",
    "lines": 156,
    "code": "<template>\n  <div :id=\"id\" :class=\"className\" :style=\"{height:height,width:width}\" />\n</template>\n\n<script>\nimport echarts from 'echarts'\nimport resize from './mixins/resize'\n\nexport default {\n  mixins: [resize],\n  props: {\n    className: {\n      type: String,\n      default: 'chart'\n    },\n    id: {\n      type: String,\n      default: 'chart'\n    },\n    width: {\n      type: String,\n      default: '200px'\n    },\n    height: {\n      type: String,\n      default: '200px'\n    }\n  },\n  data() {\n    return {\n      chart: null\n    }\n  },\n  mounted() {\n    this.initChart()\n  },\n  beforeDestroy() {\n    if (!this.chart) {\n      return\n    }\n    this.chart.dispose()\n    this.chart = null\n  },\n  methods: {\n    initChart() {\n      this.chart = echarts.init(document.getElementById(this.id))\n\n      const xAxisData = []\n      const data = []\n      const data2 = []\n      for (let i = 0; i < 50; i++) {\n        xAxisData.push(i)\n        data.push((Math.sin(i / 5) * (i / 5 - 10) + i / 6) * 5)\n        data2.push((Math.sin(i / 5) * (i / 5 + 10) + i / 6) * 3)\n      }\n      this.chart.setOption({\n        backgroundColor: '#08263a',\n        grid: {\n          left: '5%',\n          right: '5%'"
  },
  {
    "name": "LineMarker",
    "label": "LineMarker",
    "dir": "src/components/Charts/LineMarker.vue",
    "file": "src/components/Charts/LineMarker.vue",
    "lang": "vue",
    "lines": 228,
    "code": "<template>\n  <div :id=\"id\" :class=\"className\" :style=\"{height:height,width:width}\" />\n</template>\n\n<script>\nimport echarts from 'echarts'\nimport resize from './mixins/resize'\n\nexport default {\n  mixins: [resize],\n  props: {\n    className: {\n      type: String,\n      default: 'chart'\n    },\n    id: {\n      type: String,\n      default: 'chart'\n    },\n    width: {\n      type: String,\n      default: '200px'\n    },\n    height: {\n      type: String,\n      default: '200px'\n    }\n  },\n  data() {\n    return {\n      chart: null\n    }\n  },\n  mounted() {\n    this.initChart()\n  },\n  beforeDestroy() {\n    if (!this.chart) {\n      return\n    }\n    this.chart.dispose()\n    this.chart = null\n  },\n  methods: {\n    initChart() {\n      this.chart = echarts.init(document.getElementById(this.id))\n\n      this.chart.setOption({\n        backgroundColor: '#394056',\n        title: {\n          top: 20,\n          text: 'Requests',\n          textStyle: {\n            fontWeight: 'normal',\n            fontSize: 16,\n            color: '#F1F1F3'\n          },\n          left: '1%'\n        },\n        tooltip: {"
  },
  {
    "name": "MixChart",
    "label": "可视化看板",
    "dir": "src/components/Charts/MixChart.vue",
    "file": "src/components/Charts/MixChart.vue",
    "lang": "vue",
    "lines": 272,
    "code": "<template>\n  <div :id=\"id\" :class=\"className\" :style=\"{height:height,width:width}\" />\n</template>\n\n<script>\nimport echarts from 'echarts'\nimport resize from './mixins/resize'\n\nexport default {\n  mixins: [resize],\n  props: {\n    className: {\n      type: String,\n      default: 'chart'\n    },\n    id: {\n      type: String,\n      default: 'chart'\n    },\n    width: {\n      type: String,\n      default: '200px'\n    },\n    height: {\n      type: String,\n      default: '200px'\n    }\n  },\n  data() {\n    return {\n      chart: null\n    }\n  },\n  mounted() {\n    this.initChart()\n  },\n  beforeDestroy() {\n    if (!this.chart) {\n      return\n    }\n    this.chart.dispose()\n    this.chart = null\n  },\n  methods: {\n    initChart() {\n      this.chart = echarts.init(document.getElementById(this.id))\n      const xData = (function() {\n        const data = []\n        for (let i = 1; i < 13; i++) {\n          data.push(i + 'month')\n        }\n        return data\n      }())\n      this.chart.setOption({\n        backgroundColor: '#344b58',\n        title: {\n          text: 'statistics',\n          x: '20',\n          top: '20',\n          textStyle: {"
  },
  {
    "name": "DropdownMenu",
    "label": "菜单导航",
    "dir": "src/components/Share/DropdownMenu.vue",
    "file": "src/components/Share/DropdownMenu.vue",
    "lang": "vue",
    "lines": 104,
    "code": "<template>\n  <div :class=\"{active:isActive}\" class=\"share-dropdown-menu\">\n    <div class=\"share-dropdown-menu-wrapper\">\n      <span class=\"share-dropdown-menu-title\" @click.self=\"clickTitle\">{{ title }}</span>\n      <div v-for=\"(item,index) of items\" :key=\"index\" class=\"share-dropdown-menu-item\">\n        <a v-if=\"item.href\" :href=\"item.href\" target=\"_blank\">{{ item.title }}</a>\n        <span v-else>{{ item.title }}</span>\n      </div>\n    </div>\n  </div>\n</template>\n\n<script>\nexport default {\n  props: {\n    items: {\n      type: Array,\n      default: function() {\n        return []\n      }\n    },\n    title: {\n      type: String,\n      default: 'vue'\n    }\n  },\n  data() {\n    return {\n      isActive: false\n    }\n  },\n  methods: {\n    clickTitle() {\n      this.isActive = !this.isActive\n    }\n  }\n}\n</script>\n\n<style lang=\"scss\" >\n$n: 9; //和items.length 相同\n$t: .1s;\n.share-dropdown-menu {\n  width: 250px;\n  position: relative;\n  z-index: 1;\n  height: auto!important;\n  &-title {\n    width: 100%;\n    display: block;\n    cursor: pointer;\n    background: black;\n    color: white;\n    height: 60px;\n    line-height: 60px;\n    font-size: 20px;\n    text-align: center;\n    z-index: 2;\n    transform: translate3d(0,0,0);\n  }"
  },
  {
    "name": "Mallki",
    "label": "Mallki",
    "dir": "src/components/TextHoverEffect/Mallki.vue",
    "file": "src/components/TextHoverEffect/Mallki.vue",
    "lang": "vue",
    "lines": 114,
    "code": "<template>\n  <a :class=\"className\" class=\"link--mallki\" href=\"#\">\n    {{ text }}\n    <span :data-letters=\"text\" />\n    <span :data-letters=\"text\" />\n  </a>\n</template>\n\n<script>\nexport default {\n  props: {\n    className: {\n      type: String,\n      default: ''\n    },\n    text: {\n      type: String,\n      default: 'vue-element-admin'\n    }\n  }\n}\n</script>\n\n<style>\n/* Mallki */\n\n.link--mallki {\n  font-weight: 800;\n  color: #4dd9d5;\n  font-family: 'Dosis', sans-serif;\n  -webkit-transition: color 0.5s 0.25s;\n  transition: color 0.5s 0.25s;\n  overflow: hidden;\n  position: relative;\n  display: inline-block;\n  line-height: 1;\n  outline: none;\n  text-decoration: none;\n}\n\n.link--mallki:hover {\n  -webkit-transition: none;\n  transition: none;\n  color: transparent;\n}\n\n.link--mallki::before {\n  content: '';\n  width: 100%;\n  height: 6px;\n  margin: -3px 0 0 0;\n  background: #3888fa;\n  position: absolute;\n  left: 0;\n  top: 50%;\n  -webkit-transform: translate3d(-100%, 0, 0);\n  transform: translate3d(-100%, 0, 0);\n  -webkit-transition: -webkit-transform 0.4s;\n  transition: transform 0.4s;\n  -webkit-transition-timing-function: cubic-bezier(0.7, 0, 0.3, 1);"
  },
  {
    "name": "SingleImage",
    "label": "SingleImage",
    "dir": "src/components/Upload/SingleImage.vue",
    "file": "src/components/Upload/SingleImage.vue",
    "lang": "vue",
    "lines": 135,
    "code": "<template>\n  <div class=\"upload-container\">\n    <el-upload\n      :data=\"dataObj\"\n      :multiple=\"false\"\n      :show-file-list=\"false\"\n      :on-success=\"handleImageSuccess\"\n      class=\"image-uploader\"\n      drag\n      action=\"https://httpbin.org/post\"\n    >\n      <i class=\"el-icon-upload\" />\n      <div class=\"el-upload__text\">\n        将文件拖到此处，或<em>点击上传</em>\n      </div>\n    </el-upload>\n    <div class=\"image-preview\">\n      <div v-show=\"imageUrl.length>1\" class=\"image-preview-wrapper\">\n        <img :src=\"imageUrl+'?imageView2/1/w/200/h/200'\">\n        <div class=\"image-preview-action\">\n          <i class=\"el-icon-delete\" @click=\"rmImage\" />\n        </div>\n      </div>\n    </div>\n  </div>\n</template>\n\n<script>\nimport { getToken } from '@/api/qiniu'\n\nexport default {\n  name: 'SingleImageUpload',\n  props: {\n    value: {\n      type: String,\n      default: ''\n    }\n  },\n  data() {\n    return {\n      tempUrl: '',\n      dataObj: { token: '', key: '' }\n    }\n  },\n  computed: {\n    imageUrl() {\n      return this.value\n    }\n  },\n  methods: {\n    rmImage() {\n      this.emitInput('')\n    },\n    emitInput(val) {\n      this.$emit('input', val)\n    },\n    handleImageSuccess() {\n      this.emitInput(this.tempUrl)\n    },\n    beforeUpload() {"
  },
  {
    "name": "SingleImage2",
    "label": "SingleImage2",
    "dir": "src/components/Upload/SingleImage2.vue",
    "file": "src/components/Upload/SingleImage2.vue",
    "lang": "vue",
    "lines": 131,
    "code": "<template>\n  <div class=\"singleImageUpload2 upload-container\">\n    <el-upload\n      :data=\"dataObj\"\n      :multiple=\"false\"\n      :show-file-list=\"false\"\n      :on-success=\"handleImageSuccess\"\n      class=\"image-uploader\"\n      drag\n      action=\"https://httpbin.org/post\"\n    >\n      <i class=\"el-icon-upload\" />\n      <div class=\"el-upload__text\">\n        Drag或<em>点击上传</em>\n      </div>\n    </el-upload>\n    <div v-show=\"imageUrl.length>0\" class=\"image-preview\">\n      <div v-show=\"imageUrl.length>1\" class=\"image-preview-wrapper\">\n        <img :src=\"imageUrl\">\n        <div class=\"image-preview-action\">\n          <i class=\"el-icon-delete\" @click=\"rmImage\" />\n        </div>\n      </div>\n    </div>\n  </div>\n</template>\n\n<script>\nimport { getToken } from '@/api/qiniu'\n\nexport default {\n  name: 'SingleImageUpload2',\n  props: {\n    value: {\n      type: String,\n      default: ''\n    }\n  },\n  data() {\n    return {\n      tempUrl: '',\n      dataObj: { token: '', key: '' }\n    }\n  },\n  computed: {\n    imageUrl() {\n      return this.value\n    }\n  },\n  methods: {\n    rmImage() {\n      this.emitInput('')\n    },\n    emitInput(val) {\n      this.$emit('input', val)\n    },\n    handleImageSuccess() {\n      this.emitInput(this.tempUrl)\n    },\n    beforeUpload() {"
  },
  {
    "name": "SingleImage3",
    "label": "SingleImage3",
    "dir": "src/components/Upload/SingleImage3.vue",
    "file": "src/components/Upload/SingleImage3.vue",
    "lang": "vue",
    "lines": 158,
    "code": "<template>\n  <div class=\"upload-container\">\n    <el-upload\n      :data=\"dataObj\"\n      :multiple=\"false\"\n      :show-file-list=\"false\"\n      :on-success=\"handleImageSuccess\"\n      class=\"image-uploader\"\n      drag\n      action=\"https://httpbin.org/post\"\n    >\n      <i class=\"el-icon-upload\" />\n      <div class=\"el-upload__text\">\n        将文件拖到此处，或<em>点击上传</em>\n      </div>\n    </el-upload>\n    <div class=\"image-preview image-app-preview\">\n      <div v-show=\"imageUrl.length>1\" class=\"image-preview-wrapper\">\n        <img :src=\"imageUrl\">\n        <div class=\"image-preview-action\">\n          <i class=\"el-icon-delete\" @click=\"rmImage\" />\n        </div>\n      </div>\n    </div>\n    <div class=\"image-preview\">\n      <div v-show=\"imageUrl.length>1\" class=\"image-preview-wrapper\">\n        <img :src=\"imageUrl\">\n        <div class=\"image-preview-action\">\n          <i class=\"el-icon-delete\" @click=\"rmImage\" />\n        </div>\n      </div>\n    </div>\n  </div>\n</template>\n\n<script>\nimport { getToken } from '@/api/qiniu'\n\nexport default {\n  name: 'SingleImageUpload3',\n  props: {\n    value: {\n      type: String,\n      default: ''\n    }\n  },\n  data() {\n    return {\n      tempUrl: '',\n      dataObj: { token: '', key: '' }\n    }\n  },\n  computed: {\n    imageUrl() {\n      return this.value\n    }\n  },\n  methods: {\n    rmImage() {\n      this.emitInput('')"
  },
  {
    "name": "AppMain",
    "label": "AppMain",
    "dir": "src/layout/components/AppMain.vue",
    "file": "src/layout/components/AppMain.vue",
    "lang": "vue",
    "lines": 58,
    "code": "<template>\n  <section class=\"app-main\">\n    <transition name=\"fade-transform\" mode=\"out-in\">\n      <keep-alive :include=\"cachedViews\">\n        <router-view :key=\"key\" />\n      </keep-alive>\n    </transition>\n  </section>\n</template>\n\n<script>\nexport default {\n  name: 'AppMain',\n  computed: {\n    cachedViews() {\n      return this.$store.state.tagsView.cachedViews\n    },\n    key() {\n      return this.$route.path\n    }\n  }\n}\n</script>\n\n<style lang=\"scss\" scoped>\n.app-main {\n  /* 50= navbar  50  */\n  min-height: calc(100vh - 50px);\n  width: 100%;\n  position: relative;\n  overflow: hidden;\n}\n\n.fixed-header+.app-main {\n  padding-top: 50px;\n}\n\n.hasTagsView {\n  .app-main {\n    /* 84 = navbar + tags-view = 50 + 34 */\n    min-height: calc(100vh - 84px);\n  }\n\n  .fixed-header+.app-main {\n    padding-top: 84px;\n  }\n}\n</style>\n\n<style lang=\"scss\">\n// fix css style bug in open el-dialog\n.el-popup-parent--hidden {\n  .fixed-header {\n    padding-right: 15px;\n  }\n}\n</style>\n"
  },
  {
    "name": "Navbar",
    "label": "Navbar",
    "dir": "src/layout/components/Navbar.vue",
    "file": "src/layout/components/Navbar.vue",
    "lang": "vue",
    "lines": 168,
    "code": "<template>\n  <div class=\"navbar\">\n    <hamburger id=\"hamburger-container\" :is-active=\"sidebar.opened\" class=\"hamburger-container\" @toggleClick=\"toggleSideBar\" />\n\n    <breadcrumb id=\"breadcrumb-container\" class=\"breadcrumb-container\" />\n\n    <div class=\"right-menu\">\n      <template v-if=\"device!=='mobile'\">\n        <search id=\"header-search\" class=\"right-menu-item\" />\n\n        <error-log class=\"errLog-container right-menu-item hover-effect\" />\n\n        <screenfull id=\"screenfull\" class=\"right-menu-item hover-effect\" />\n\n        <el-tooltip content=\"Global Size\" effect=\"dark\" placement=\"bottom\">\n          <size-select id=\"size-select\" class=\"right-menu-item hover-effect\" />\n        </el-tooltip>\n\n      </template>\n\n      <el-dropdown class=\"avatar-container right-menu-item hover-effect\" trigger=\"click\">\n        <div class=\"avatar-wrapper\">\n          <img :src=\"avatar+'?imageView2/1/w/80/h/80'\" class=\"user-avatar\">\n          <i class=\"el-icon-caret-bottom\" />\n        </div>\n        <el-dropdown-menu slot=\"dropdown\">\n          <router-link to=\"/profile/index\">\n            <el-dropdown-item>Profile</el-dropdown-item>\n          </router-link>\n          <router-link to=\"/\">\n            <el-dropdown-item>Dashboard</el-dropdown-item>\n          </router-link>\n          <a target=\"_blank\" href=\"https://github.com/PanJiaChen/vue-element-admin/\">\n            <el-dropdown-item>Github</el-dropdown-item>\n          </a>\n          <a target=\"_blank\" href=\"https://panjiachen.github.io/vue-element-admin-site/#/\">\n            <el-dropdown-item>Docs</el-dropdown-item>\n          </a>\n          <el-dropdown-item divided @click.native=\"logout\">\n            <span style=\"display:block;\">Log Out</span>\n          </el-dropdown-item>\n        </el-dropdown-menu>\n      </el-dropdown>\n    </div>\n  </div>\n</template>\n\n<script>\nimport { mapGetters } from 'vuex'\nimport Breadcrumb from '@/components/Breadcrumb'\nimport Hamburger from '@/components/Hamburger'\nimport ErrorLog from '@/components/ErrorLog'\nimport Screenfull from '@/components/Screenfull'\nimport SizeSelect from '@/components/SizeSelect'\nimport Search from '@/components/HeaderSearch'\n\nexport default {\n  components: {\n    Breadcrumb,\n    Hamburger,"
  },
  {
    "name": "FixiOSBug",
    "label": "FixiOSBug",
    "dir": "src/layout/components/Sidebar/FixiOSBug.js",
    "file": "src/layout/components/Sidebar/FixiOSBug.js",
    "lang": "js",
    "lines": 27,
    "code": "export default {\n  computed: {\n    device() {\n      return this.$store.state.app.device\n    }\n  },\n  mounted() {\n    // In order to fix the click on menu on the ios device will trigger the mouseleave bug\n    // https://github.com/PanJiaChen/vue-element-admin/issues/1135\n    this.fixBugIniOS()\n  },\n  methods: {\n    fixBugIniOS() {\n      const $subMenu = this.$refs.subMenu\n      if ($subMenu) {\n        const handleMouseleave = $subMenu.handleMouseleave\n        $subMenu.handleMouseleave = (e) => {\n          if (this.device === 'mobile') {\n            return\n          }\n          handleMouseleave(e)\n        }\n      }\n    }\n  }\n}\n"
  },
  {
    "name": "Item",
    "label": "Item",
    "dir": "src/layout/components/Sidebar/Item.vue",
    "file": "src/layout/components/Sidebar/Item.vue",
    "lang": "vue",
    "lines": 42,
    "code": "<script>\nexport default {\n  name: 'MenuItem',\n  functional: true,\n  props: {\n    icon: {\n      type: String,\n      default: ''\n    },\n    title: {\n      type: String,\n      default: ''\n    }\n  },\n  render(h, context) {\n    const { icon, title } = context.props\n    const vnodes = []\n\n    if (icon) {\n      if (icon.includes('el-icon')) {\n        vnodes.push(<i class={[icon, 'sub-el-icon']} />)\n      } else {\n        vnodes.push(<svg-icon icon-class={icon}/>)\n      }\n    }\n\n    if (title) {\n      vnodes.push(<span slot='title'>{(title)}</span>)\n    }\n    return vnodes\n  }\n}\n</script>\n\n<style scoped>\n.sub-el-icon {\n  color: currentColor;\n  width: 1em;\n  height: 1em;\n}\n</style>\n"
  },
  {
    "name": "Link",
    "label": "Link",
    "dir": "src/layout/components/Sidebar/Link.vue",
    "file": "src/layout/components/Sidebar/Link.vue",
    "lang": "vue",
    "lines": 44,
    "code": "<template>\n  <component :is=\"type\" v-bind=\"linkProps(to)\">\n    <slot />\n  </component>\n</template>\n\n<script>\nimport { isExternal } from '@/utils/validate'\n\nexport default {\n  props: {\n    to: {\n      type: String,\n      required: true\n    }\n  },\n  computed: {\n    isExternal() {\n      return isExternal(this.to)\n    },\n    type() {\n      if (this.isExternal) {\n        return 'a'\n      }\n      return 'router-link'\n    }\n  },\n  methods: {\n    linkProps(to) {\n      if (this.isExternal) {\n        return {\n          href: to,\n          target: '_blank',\n          rel: 'noopener'\n        }\n      }\n      return {\n        to: to\n      }\n    }\n  }\n}\n</script>\n"
  },
  {
    "name": "Logo",
    "label": "日志",
    "dir": "src/layout/components/Sidebar/Logo.vue",
    "file": "src/layout/components/Sidebar/Logo.vue",
    "lang": "vue",
    "lines": 83,
    "code": "<template>\n  <div class=\"sidebar-logo-container\" :class=\"{'collapse':collapse}\">\n    <transition name=\"sidebarLogoFade\">\n      <router-link v-if=\"collapse\" key=\"collapse\" class=\"sidebar-logo-link\" to=\"/\">\n        <img v-if=\"logo\" :src=\"logo\" class=\"sidebar-logo\">\n        <h1 v-else class=\"sidebar-title\">{{ title }} </h1>\n      </router-link>\n      <router-link v-else key=\"expand\" class=\"sidebar-logo-link\" to=\"/\">\n        <img v-if=\"logo\" :src=\"logo\" class=\"sidebar-logo\">\n        <h1 class=\"sidebar-title\">{{ title }} </h1>\n      </router-link>\n    </transition>\n  </div>\n</template>\n\n<script>\nexport default {\n  name: 'SidebarLogo',\n  props: {\n    collapse: {\n      type: Boolean,\n      required: true\n    }\n  },\n  data() {\n    return {\n      title: 'Vue Element Admin',\n      logo: 'https://wpimg.wallstcn.com/69a1c46c-eb1c-4b46-8bd4-e9e686ef5251.png'\n    }\n  }\n}\n</script>\n\n<style lang=\"scss\" scoped>\n.sidebarLogoFade-enter-active {\n  transition: opacity 1.5s;\n}\n\n.sidebarLogoFade-enter,\n.sidebarLogoFade-leave-to {\n  opacity: 0;\n}\n\n.sidebar-logo-container {\n  position: relative;\n  width: 100%;\n  height: 50px;\n  line-height: 50px;\n  background: #2b2f3a;\n  text-align: center;\n  overflow: hidden;\n\n  & .sidebar-logo-link {\n    height: 100%;\n    width: 100%;\n\n    & .sidebar-logo {\n      width: 32px;\n      height: 32px;\n      vertical-align: middle;"
  },
  {
    "name": "SidebarItem",
    "label": "SidebarItem",
    "dir": "src/layout/components/Sidebar/SidebarItem.vue",
    "file": "src/layout/components/Sidebar/SidebarItem.vue",
    "lang": "vue",
    "lines": 96,
    "code": "<template>\n  <div v-if=\"!item.hidden\">\n    <template v-if=\"hasOneShowingChild(item.children,item) && (!onlyOneChild.children||onlyOneChild.noShowingChildren)&&!item.alwaysShow\">\n      <app-link v-if=\"onlyOneChild.meta\" :to=\"resolvePath(onlyOneChild.path)\">\n        <el-menu-item :index=\"resolvePath(onlyOneChild.path)\" :class=\"{'submenu-title-noDropdown':!isNest}\">\n          <item :icon=\"onlyOneChild.meta.icon||(item.meta&&item.meta.icon)\" :title=\"onlyOneChild.meta.title\" />\n        </el-menu-item>\n      </app-link>\n    </template>\n\n    <el-submenu v-else ref=\"subMenu\" :index=\"resolvePath(item.path)\" popper-append-to-body>\n      <template slot=\"title\">\n        <item v-if=\"item.meta\" :icon=\"item.meta && item.meta.icon\" :title=\"item.meta.title\" />\n      </template>\n      <sidebar-item\n        v-for=\"child in item.children\"\n        :key=\"child.path\"\n        :is-nest=\"true\"\n        :item=\"child\"\n        :base-path=\"resolvePath(child.path)\"\n        class=\"nest-menu\"\n      />\n    </el-submenu>\n  </div>\n</template>\n\n<script>\nimport path from 'path'\nimport { isExternal } from '@/utils/validate'\nimport Item from './Item'\nimport AppLink from './Link'\nimport FixiOSBug from './FixiOSBug'\n\nexport default {\n  name: 'SidebarItem',\n  components: { Item, AppLink },\n  mixins: [FixiOSBug],\n  props: {\n    // route object\n    item: {\n      type: Object,\n      required: true\n    },\n    isNest: {\n      type: Boolean,\n      default: false\n    },\n    basePath: {\n      type: String,\n      default: ''\n    }\n  },\n  data() {\n    // To fix https://github.com/PanJiaChen/vue-admin-template/issues/237\n    // TODO: refactor with render function\n    this.onlyOneChild = null\n    return {}\n  },\n  methods: {\n    hasOneShowingChild(children = [], parent) {"
  },
  {
    "name": "ScrollPane",
    "label": "ScrollPane",
    "dir": "src/layout/components/TagsView/ScrollPane.vue",
    "file": "src/layout/components/TagsView/ScrollPane.vue",
    "lang": "vue",
    "lines": 95,
    "code": "<template>\n  <el-scrollbar ref=\"scrollContainer\" :vertical=\"false\" class=\"scroll-container\" @wheel.native.prevent=\"handleScroll\">\n    <slot />\n  </el-scrollbar>\n</template>\n\n<script>\nconst tagAndTagSpacing = 4 // tagAndTagSpacing\n\nexport default {\n  name: 'ScrollPane',\n  data() {\n    return {\n      left: 0\n    }\n  },\n  computed: {\n    scrollWrapper() {\n      return this.$refs.scrollContainer.$refs.wrap\n    }\n  },\n  mounted() {\n    this.scrollWrapper.addEventListener('scroll', this.emitScroll, true)\n  },\n  beforeDestroy() {\n    this.scrollWrapper.removeEventListener('scroll', this.emitScroll)\n  },\n  methods: {\n    handleScroll(e) {\n      const eventDelta = e.wheelDelta || -e.deltaY * 40\n      const $scrollWrapper = this.scrollWrapper\n      $scrollWrapper.scrollLeft = $scrollWrapper.scrollLeft + eventDelta / 4\n    },\n    emitScroll() {\n      this.$emit('scroll')\n    },\n    moveToTarget(currentTag) {\n      const $container = this.$refs.scrollContainer.$el\n      const $containerWidth = $container.offsetWidth\n      const $scrollWrapper = this.scrollWrapper\n      const tagList = this.$parent.$refs.tag\n\n      let firstTag = null\n      let lastTag = null\n\n      // find first tag and last tag\n      if (tagList.length > 0) {\n        firstTag = tagList[0]\n        lastTag = tagList[tagList.length - 1]\n      }\n\n      if (firstTag === currentTag) {\n        $scrollWrapper.scrollLeft = 0\n      } else if (lastTag === currentTag) {\n        $scrollWrapper.scrollLeft = $scrollWrapper.scrollWidth - $containerWidth\n      } else {\n        // find preTag and nextTag\n        const currentIndex = tagList.findIndex(item => item === currentTag)\n        const prevTag = tagList[currentIndex - 1]\n        const nextTag = tagList[currentIndex + 1]"
  },
  {
    "name": "BarChart",
    "label": "可视化看板",
    "dir": "src/views/dashboard/admin/components/BarChart.vue",
    "file": "src/views/dashboard/admin/components/BarChart.vue",
    "lang": "vue",
    "lines": 103,
    "code": "<template>\n  <div :class=\"className\" :style=\"{height:height,width:width}\" />\n</template>\n\n<script>\nimport echarts from 'echarts'\nrequire('echarts/theme/macarons') // echarts theme\nimport resize from './mixins/resize'\n\nconst animationDuration = 6000\n\nexport default {\n  mixins: [resize],\n  props: {\n    className: {\n      type: String,\n      default: 'chart'\n    },\n    width: {\n      type: String,\n      default: '100%'\n    },\n    height: {\n      type: String,\n      default: '300px'\n    }\n  },\n  data() {\n    return {\n      chart: null\n    }\n  },\n  mounted() {\n    this.$nextTick(() => {\n      this.initChart()\n    })\n  },\n  beforeDestroy() {\n    if (!this.chart) {\n      return\n    }\n    this.chart.dispose()\n    this.chart = null\n  },\n  methods: {\n    initChart() {\n      this.chart = echarts.init(this.$el, 'macarons')\n\n      this.chart.setOption({\n        tooltip: {\n          trigger: 'axis',\n          axisPointer: { // 坐标轴指示器，坐标轴触发有效\n            type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'\n          }\n        },\n        grid: {\n          top: 10,\n          left: '2%',\n          right: '2%',\n          bottom: '3%',"
  },
  {
    "name": "BoxCard",
    "label": "BoxCard",
    "dir": "src/views/dashboard/admin/components/BoxCard.vue",
    "file": "src/views/dashboard/admin/components/BoxCard.vue",
    "lang": "vue",
    "lines": 119,
    "code": "<template>\n  <el-card class=\"box-card-component\" style=\"margin-left:8px;\">\n    <div slot=\"header\" class=\"box-card-header\">\n      <img src=\"https://wpimg.wallstcn.com/e7d23d71-cf19-4b90-a1cc-f56af8c0903d.png\">\n    </div>\n    <div style=\"position:relative;\">\n      <pan-thumb :image=\"avatar\" class=\"panThumb\" />\n      <mallki class-name=\"mallki-text\" text=\"vue-element-admin\" />\n      <div style=\"padding-top:35px;\" class=\"progress-item\">\n        <span>Vue</span>\n        <el-progress :percentage=\"70\" />\n      </div>\n      <div class=\"progress-item\">\n        <span>JavaScript</span>\n        <el-progress :percentage=\"18\" />\n      </div>\n      <div class=\"progress-item\">\n        <span>CSS</span>\n        <el-progress :percentage=\"12\" />\n      </div>\n      <div class=\"progress-item\">\n        <span>ESLint</span>\n        <el-progress :percentage=\"100\" status=\"success\" />\n      </div>\n    </div>\n  </el-card>\n</template>\n\n<script>\nimport { mapGetters } from 'vuex'\nimport PanThumb from '@/components/PanThumb'\nimport Mallki from '@/components/TextHoverEffect/Mallki'\n\nexport default {\n  components: { PanThumb, Mallki },\n\n  filters: {\n    statusFilter(status) {\n      const statusMap = {\n        success: 'success',\n        pending: 'danger'\n      }\n      return statusMap[status]\n    }\n  },\n  data() {\n    return {\n      statisticsData: {\n        article_count: 1024,\n        pageviews_count: 1024\n      }\n    }\n  },\n  computed: {\n    ...mapGetters([\n      'name',\n      'avatar',\n      'roles'\n    ])\n  }"
  },
  {
    "name": "LineChart",
    "label": "可视化看板",
    "dir": "src/views/dashboard/admin/components/LineChart.vue",
    "file": "src/views/dashboard/admin/components/LineChart.vue",
    "lang": "vue",
    "lines": 136,
    "code": "<template>\n  <div :class=\"className\" :style=\"{height:height,width:width}\" />\n</template>\n\n<script>\nimport echarts from 'echarts'\nrequire('echarts/theme/macarons') // echarts theme\nimport resize from './mixins/resize'\n\nexport default {\n  mixins: [resize],\n  props: {\n    className: {\n      type: String,\n      default: 'chart'\n    },\n    width: {\n      type: String,\n      default: '100%'\n    },\n    height: {\n      type: String,\n      default: '350px'\n    },\n    autoResize: {\n      type: Boolean,\n      default: true\n    },\n    chartData: {\n      type: Object,\n      required: true\n    }\n  },\n  data() {\n    return {\n      chart: null\n    }\n  },\n  watch: {\n    chartData: {\n      deep: true,\n      handler(val) {\n        this.setOptions(val)\n      }\n    }\n  },\n  mounted() {\n    this.$nextTick(() => {\n      this.initChart()\n    })\n  },\n  beforeDestroy() {\n    if (!this.chart) {\n      return\n    }\n    this.chart.dispose()\n    this.chart = null\n  },\n  methods: {\n    initChart() {"
  },
  {
    "name": "PanelGroup",
    "label": "PanelGroup",
    "dir": "src/views/dashboard/admin/components/PanelGroup.vue",
    "file": "src/views/dashboard/admin/components/PanelGroup.vue",
    "lang": "vue",
    "lines": 182,
    "code": "<template>\n  <el-row :gutter=\"40\" class=\"panel-group\">\n    <el-col :xs=\"12\" :sm=\"12\" :lg=\"6\" class=\"card-panel-col\">\n      <div class=\"card-panel\" @click=\"handleSetLineChartData('newVisitis')\">\n        <div class=\"card-panel-icon-wrapper icon-people\">\n          <svg-icon icon-class=\"peoples\" class-name=\"card-panel-icon\" />\n        </div>\n        <div class=\"card-panel-description\">\n          <div class=\"card-panel-text\">\n            New Visits\n          </div>\n          <count-to :start-val=\"0\" :end-val=\"102400\" :duration=\"2600\" class=\"card-panel-num\" />\n        </div>\n      </div>\n    </el-col>\n    <el-col :xs=\"12\" :sm=\"12\" :lg=\"6\" class=\"card-panel-col\">\n      <div class=\"card-panel\" @click=\"handleSetLineChartData('messages')\">\n        <div class=\"card-panel-icon-wrapper icon-message\">\n          <svg-icon icon-class=\"message\" class-name=\"card-panel-icon\" />\n        </div>\n        <div class=\"card-panel-description\">\n          <div class=\"card-panel-text\">\n            Messages\n          </div>\n          <count-to :start-val=\"0\" :end-val=\"81212\" :duration=\"3000\" class=\"card-panel-num\" />\n        </div>\n      </div>\n    </el-col>\n    <el-col :xs=\"12\" :sm=\"12\" :lg=\"6\" class=\"card-panel-col\">\n      <div class=\"card-panel\" @click=\"handleSetLineChartData('purchases')\">\n        <div class=\"card-panel-icon-wrapper icon-money\">\n          <svg-icon icon-class=\"money\" class-name=\"card-panel-icon\" />\n        </div>\n        <div class=\"card-panel-description\">\n          <div class=\"card-panel-text\">\n            Purchases\n          </div>\n          <count-to :start-val=\"0\" :end-val=\"9280\" :duration=\"3200\" class=\"card-panel-num\" />\n        </div>\n      </div>\n    </el-col>\n    <el-col :xs=\"12\" :sm=\"12\" :lg=\"6\" class=\"card-panel-col\">\n      <div class=\"card-panel\" @click=\"handleSetLineChartData('shoppings')\">\n        <div class=\"card-panel-icon-wrapper icon-shopping\">\n          <svg-icon icon-class=\"shopping\" class-name=\"card-panel-icon\" />\n        </div>\n        <div class=\"card-panel-description\">\n          <div class=\"card-panel-text\">\n            Shoppings\n          </div>\n          <count-to :start-val=\"0\" :end-val=\"13600\" :duration=\"3600\" class=\"card-panel-num\" />\n        </div>\n      </div>\n    </el-col>\n  </el-row>\n</template>\n\n<script>\nimport CountTo from 'vue-count-to'\n"
  },
  {
    "name": "PieChart",
    "label": "可视化看板",
    "dir": "src/views/dashboard/admin/components/PieChart.vue",
    "file": "src/views/dashboard/admin/components/PieChart.vue",
    "lang": "vue",
    "lines": 80,
    "code": "<template>\n  <div :class=\"className\" :style=\"{height:height,width:width}\" />\n</template>\n\n<script>\nimport echarts from 'echarts'\nrequire('echarts/theme/macarons') // echarts theme\nimport resize from './mixins/resize'\n\nexport default {\n  mixins: [resize],\n  props: {\n    className: {\n      type: String,\n      default: 'chart'\n    },\n    width: {\n      type: String,\n      default: '100%'\n    },\n    height: {\n      type: String,\n      default: '300px'\n    }\n  },\n  data() {\n    return {\n      chart: null\n    }\n  },\n  mounted() {\n    this.$nextTick(() => {\n      this.initChart()\n    })\n  },\n  beforeDestroy() {\n    if (!this.chart) {\n      return\n    }\n    this.chart.dispose()\n    this.chart = null\n  },\n  methods: {\n    initChart() {\n      this.chart = echarts.init(this.$el, 'macarons')\n\n      this.chart.setOption({\n        tooltip: {\n          trigger: 'item',\n          formatter: '{a} <br/>{b} : {c} ({d}%)'\n        },\n        legend: {\n          left: 'center',\n          bottom: '10',\n          data: ['Industries', 'Technology', 'Forex', 'Gold', 'Forecasts']\n        },\n        series: [\n          {\n            name: 'WEEKLY WRITE ARTICLES',\n            type: 'pie',"
  },
  {
    "name": "RaddarChart",
    "label": "可视化看板",
    "dir": "src/views/dashboard/admin/components/RaddarChart.vue",
    "file": "src/views/dashboard/admin/components/RaddarChart.vue",
    "lang": "vue",
    "lines": 117,
    "code": "<template>\n  <div :class=\"className\" :style=\"{height:height,width:width}\" />\n</template>\n\n<script>\nimport echarts from 'echarts'\nrequire('echarts/theme/macarons') // echarts theme\nimport resize from './mixins/resize'\n\nconst animationDuration = 3000\n\nexport default {\n  mixins: [resize],\n  props: {\n    className: {\n      type: String,\n      default: 'chart'\n    },\n    width: {\n      type: String,\n      default: '100%'\n    },\n    height: {\n      type: String,\n      default: '300px'\n    }\n  },\n  data() {\n    return {\n      chart: null\n    }\n  },\n  mounted() {\n    this.$nextTick(() => {\n      this.initChart()\n    })\n  },\n  beforeDestroy() {\n    if (!this.chart) {\n      return\n    }\n    this.chart.dispose()\n    this.chart = null\n  },\n  methods: {\n    initChart() {\n      this.chart = echarts.init(this.$el, 'macarons')\n\n      this.chart.setOption({\n        tooltip: {\n          trigger: 'axis',\n          axisPointer: { // 坐标轴指示器，坐标轴触发有效\n            type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'\n          }\n        },\n        radar: {\n          radius: '66%',\n          center: ['50%', '42%'],\n          splitNumber: 8,\n          splitArea: {"
  },
  {
    "name": "Todo",
    "label": "Todo",
    "dir": "src/views/dashboard/admin/components/TodoList/Todo.vue",
    "file": "src/views/dashboard/admin/components/TodoList/Todo.vue",
    "lang": "vue",
    "lines": 82,
    "code": "<template>\n  <li :class=\"{ completed: todo.done, editing: editing }\" class=\"todo\">\n    <div class=\"view\">\n      <input\n        :checked=\"todo.done\"\n        class=\"toggle\"\n        type=\"checkbox\"\n        @change=\"toggleTodo( todo)\"\n      >\n      <label @dblclick=\"editing = true\" v-text=\"todo.text\" />\n      <button class=\"destroy\" @click=\"deleteTodo( todo )\" />\n    </div>\n    <input\n      v-show=\"editing\"\n      v-focus=\"editing\"\n      :value=\"todo.text\"\n      class=\"edit\"\n      @keyup.enter=\"doneEdit\"\n      @keyup.esc=\"cancelEdit\"\n      @blur=\"doneEdit\"\n    >\n  </li>\n</template>\n\n<script>\nexport default {\n  name: 'Todo',\n  directives: {\n    focus(el, { value }, { context }) {\n      if (value) {\n        context.$nextTick(() => {\n          el.focus()\n        })\n      }\n    }\n  },\n  props: {\n    todo: {\n      type: Object,\n      default: function() {\n        return {}\n      }\n    }\n  },\n  data() {\n    return {\n      editing: false\n    }\n  },\n  methods: {\n    deleteTodo(todo) {\n      this.$emit('deleteTodo', todo)\n    },\n    editTodo({ todo, value }) {\n      this.$emit('editTodo', { todo, value })\n    },\n    toggleTodo(todo) {\n      this.$emit('toggleTodo', todo)\n    },\n    doneEdit(e) {"
  },
  {
    "name": "TransactionTable",
    "label": "TransactionTable",
    "dir": "src/views/dashboard/admin/components/TransactionTable.vue",
    "file": "src/views/dashboard/admin/components/TransactionTable.vue",
    "lang": "vue",
    "lines": 56,
    "code": "<template>\n  <el-table :data=\"list\" style=\"width: 100%;padding-top: 15px;\">\n    <el-table-column label=\"Order_No\" min-width=\"200\">\n      <template slot-scope=\"scope\">\n        {{ scope.row.order_no | orderNoFilter }}\n      </template>\n    </el-table-column>\n    <el-table-column label=\"Price\" width=\"195\" align=\"center\">\n      <template slot-scope=\"scope\">\n        ¥{{ scope.row.price | toThousandFilter }}\n      </template>\n    </el-table-column>\n    <el-table-column label=\"Status\" width=\"100\" align=\"center\">\n      <template slot-scope=\"{row}\">\n        <el-tag :type=\"row.status | statusFilter\">\n          {{ row.status }}\n        </el-tag>\n      </template>\n    </el-table-column>\n  </el-table>\n</template>\n\n<script>\nimport { transactionList } from '@/api/remote-search'\n\nexport default {\n  filters: {\n    statusFilter(status) {\n      const statusMap = {\n        success: 'success',\n        pending: 'danger'\n      }\n      return statusMap[status]\n    },\n    orderNoFilter(str) {\n      return str.substring(0, 30)\n    }\n  },\n  data() {\n    return {\n      list: null\n    }\n  },\n  created() {\n    this.fetchData()\n  },\n  methods: {\n    fetchData() {\n      transactionList().then(response => {\n        this.list = response.data.items.slice(0, 8)\n      })\n    }\n  }\n}\n</script>\n"
  },
  {
    "name": "ErrorTestA",
    "label": "测试",
    "dir": "src/views/error-log/components/ErrorTestA.vue",
    "file": "src/views/error-log/components/ErrorTestA.vue",
    "lang": "vue",
    "lines": 14,
    "code": "<template>\n  <div>\n    <!--error code-->\n    {{ a.a }}\n    <!--error code-->\n  </div>\n</template>\n\n<script>\nexport default {\n  name: 'ErrorTestA'\n}\n</script>\n"
  },
  {
    "name": "ErrorTestB",
    "label": "测试",
    "dir": "src/views/error-log/components/ErrorTestB.vue",
    "file": "src/views/error-log/components/ErrorTestB.vue",
    "lang": "vue",
    "lines": 12,
    "code": "<template>\n  <div />\n</template>\n\n<script>\nexport default {\n  created() {\n    this.b = b // eslint-disable-line\n  }\n}\n</script>\n"
  },
  {
    "name": "ArticleDetail",
    "label": "详情页",
    "dir": "src/views/example/components/ArticleDetail.vue",
    "file": "src/views/example/components/ArticleDetail.vue",
    "lang": "vue",
    "lines": 290,
    "code": "<template>\n  <div class=\"createPost-container\">\n    <el-form ref=\"postForm\" :model=\"postForm\" :rules=\"rules\" class=\"form-container\">\n\n      <sticky :z-index=\"10\" :class-name=\"'sub-navbar '+postForm.status\">\n        <CommentDropdown v-model=\"postForm.comment_disabled\" />\n        <PlatformDropdown v-model=\"postForm.platforms\" />\n        <SourceUrlDropdown v-model=\"postForm.source_uri\" />\n        <el-button v-loading=\"loading\" style=\"margin-left: 10px;\" type=\"success\" @click=\"submitForm\">\n          Publish\n        </el-button>\n        <el-button v-loading=\"loading\" type=\"warning\" @click=\"draftForm\">\n          Draft\n        </el-button>\n      </sticky>\n\n      <div class=\"createPost-main-container\">\n        <el-row>\n          <Warning />\n\n          <el-col :span=\"24\">\n            <el-form-item style=\"margin-bottom: 40px;\" prop=\"title\">\n              <MDinput v-model=\"postForm.title\" :maxlength=\"100\" name=\"name\" required>\n                Title\n              </MDinput>\n            </el-form-item>\n\n            <div class=\"postInfo-container\">\n              <el-row>\n                <el-col :span=\"8\">\n                  <el-form-item label-width=\"60px\" label=\"Author:\" class=\"postInfo-container-item\">\n                    <el-select v-model=\"postForm.author\" :remote-method=\"getRemoteUserList\" filterable default-first-option remote placeholder=\"Search user\">\n                      <el-option v-for=\"(item,index) in userListOptions\" :key=\"item+index\" :label=\"item\" :value=\"item\" />\n                    </el-select>\n                  </el-form-item>\n                </el-col>\n\n                <el-col :span=\"10\">\n                  <el-form-item label-width=\"120px\" label=\"Publish Time:\" class=\"postInfo-container-item\">\n                    <el-date-picker v-model=\"displayTime\" type=\"datetime\" format=\"yyyy-MM-dd HH:mm:ss\" placeholder=\"Select date and time\" />\n                  </el-form-item>\n                </el-col>\n\n                <el-col :span=\"6\">\n                  <el-form-item label-width=\"90px\" label=\"Importance:\" class=\"postInfo-container-item\">\n                    <el-rate\n                      v-model=\"postForm.importance\"\n                      :max=\"3\"\n                      :colors=\"['#99A9BF', '#F7BA2A', '#FF9900']\"\n                      :low-threshold=\"1\"\n                      :high-threshold=\"3\"\n                      style=\"display:inline-block\"\n                    />\n                  </el-form-item>\n                </el-col>\n              </el-row>\n            </div>\n          </el-col>\n        </el-row>\n"
  },
  {
    "name": "Comment",
    "label": "Comment",
    "dir": "src/views/example/components/Dropdown/Comment.vue",
    "file": "src/views/example/components/Dropdown/Comment.vue",
    "lang": "vue",
    "lines": 42,
    "code": "<template>\n  <el-dropdown :show-timeout=\"100\" trigger=\"click\">\n    <el-button plain>\n      {{ !comment_disabled?'Comment: opened':'Comment: closed' }}\n      <i class=\"el-icon-caret-bottom el-icon--right\" />\n    </el-button>\n    <el-dropdown-menu slot=\"dropdown\" class=\"no-padding\">\n      <el-dropdown-item>\n        <el-radio-group v-model=\"comment_disabled\" style=\"padding: 10px;\">\n          <el-radio :label=\"true\">\n            Close comment\n          </el-radio>\n          <el-radio :label=\"false\">\n            Open comment\n          </el-radio>\n        </el-radio-group>\n      </el-dropdown-item>\n    </el-dropdown-menu>\n  </el-dropdown>\n</template>\n\n<script>\nexport default {\n  props: {\n    value: {\n      type: Boolean,\n      default: false\n    }\n  },\n  computed: {\n    comment_disabled: {\n      get() {\n        return this.value\n      },\n      set(val) {\n        this.$emit('input', val)\n      }\n    }\n  }\n}\n</script>\n"
  },
  {
    "name": "Platform",
    "label": "表单",
    "dir": "src/views/example/components/Dropdown/Platform.vue",
    "file": "src/views/example/components/Dropdown/Platform.vue",
    "lang": "vue",
    "lines": 47,
    "code": "<template>\n  <el-dropdown :hide-on-click=\"false\" :show-timeout=\"100\" trigger=\"click\">\n    <el-button plain>\n      Platfroms({{ platforms.length }})\n      <i class=\"el-icon-caret-bottom el-icon--right\" />\n    </el-button>\n    <el-dropdown-menu slot=\"dropdown\" class=\"no-border\">\n      <el-checkbox-group v-model=\"platforms\" style=\"padding: 5px 15px;\">\n        <el-checkbox v-for=\"item in platformsOptions\" :key=\"item.key\" :label=\"item.key\">\n          {{ item.name }}\n        </el-checkbox>\n      </el-checkbox-group>\n    </el-dropdown-menu>\n  </el-dropdown>\n</template>\n\n<script>\nexport default {\n  props: {\n    value: {\n      required: true,\n      default: () => [],\n      type: Array\n    }\n  },\n  data() {\n    return {\n      platformsOptions: [\n        { key: 'a-platform', name: 'a-platform' },\n        { key: 'b-platform', name: 'b-platform' },\n        { key: 'c-platform', name: 'c-platform' }\n      ]\n    }\n  },\n  computed: {\n    platforms: {\n      get() {\n        return this.value\n      },\n      set(val) {\n        this.$emit('input', val)\n      }\n    }\n  }\n}\n</script>\n"
  },
  {
    "name": "SourceUrl",
    "label": "SourceUrl",
    "dir": "src/views/example/components/Dropdown/SourceUrl.vue",
    "file": "src/views/example/components/Dropdown/SourceUrl.vue",
    "lang": "vue",
    "lines": 39,
    "code": "<template>\n  <el-dropdown :show-timeout=\"100\" trigger=\"click\">\n    <el-button plain>\n      Link\n      <i class=\"el-icon-caret-bottom el-icon--right\" />\n    </el-button>\n    <el-dropdown-menu slot=\"dropdown\" class=\"no-padding no-border\" style=\"width:400px\">\n      <el-form-item label-width=\"0px\" style=\"margin-bottom: 0px\" prop=\"source_uri\">\n        <el-input v-model=\"source_uri\" placeholder=\"Please enter the content\">\n          <template slot=\"prepend\">\n            URL\n          </template>\n        </el-input>\n      </el-form-item>\n    </el-dropdown-menu>\n  </el-dropdown>\n</template>\n\n<script>\nexport default {\n  props: {\n    value: {\n      type: String,\n      default: ''\n    }\n  },\n  computed: {\n    source_uri: {\n      get() {\n        return this.value\n      },\n      set(val) {\n        this.$emit('input', val)\n      }\n    }\n  }\n}\n</script>\n"
  },
  {
    "name": "Warning",
    "label": "Warning",
    "dir": "src/views/example/components/Warning.vue",
    "file": "src/views/example/components/Warning.vue",
    "lang": "vue",
    "lines": 14,
    "code": "<template>\n  <aside>\n    Creating and editing pages cannot be cached by keep-alive because keep-alive include does not currently support\n    caching based on routes, so it is currently cached based on component name. If you want to achieve a similar caching\n    effect, you can use a browser caching scheme such as localStorage. Or do not use keep-alive include to cache all\n    pages directly. See details\n    <a\n      href=\"https://panjiachen.github.io/vue-element-admin-site/guide/essentials/tags-view.html\"\n      target=\"_blank\"\n    >Document</a>\n  </aside>\n</template>\n\n"
  },
  {
    "name": "AutoWidthOption",
    "label": "AutoWidthOption",
    "dir": "src/views/excel/components/AutoWidthOption.vue",
    "file": "src/views/excel/components/AutoWidthOption.vue",
    "lang": "vue",
    "lines": 35,
    "code": "<template>\n  <div style=\"display:inline-block;\">\n    <label class=\"radio-label\">Cell Auto-Width: </label>\n    <el-radio-group v-model=\"autoWidth\">\n      <el-radio :label=\"true\" border>\n        True\n      </el-radio>\n      <el-radio :label=\"false\" border>\n        False\n      </el-radio>\n    </el-radio-group>\n  </div>\n</template>\n\n<script>\nexport default {\n  props: {\n    value: {\n      type: Boolean,\n      default: true\n    }\n  },\n  computed: {\n    autoWidth: {\n      get() {\n        return this.value\n      },\n      set(val) {\n        this.$emit('input', val)\n      }\n    }\n  }\n}\n</script>\n"
  },
  {
    "name": "BookTypeOption",
    "label": "BookTypeOption",
    "dir": "src/views/excel/components/BookTypeOption.vue",
    "file": "src/views/excel/components/BookTypeOption.vue",
    "lang": "vue",
    "lines": 40,
    "code": "<template>\n  <div style=\"display:inline-block;\">\n    <label class=\"radio-label\">Book Type: </label>\n    <el-select v-model=\"bookType\" style=\"width:120px;\">\n      <el-option\n        v-for=\"item in options\"\n        :key=\"item\"\n        :label=\"item\"\n        :value=\"item\"\n      />\n    </el-select>\n  </div>\n</template>\n\n<script>\nexport default {\n  props: {\n    value: {\n      type: String,\n      default: 'xlsx'\n    }\n  },\n  data() {\n    return {\n      options: ['xlsx', 'csv', 'txt']\n    }\n  },\n  computed: {\n    bookType: {\n      get() {\n        return this.value\n      },\n      set(val) {\n        this.$emit('input', val)\n      }\n    }\n  }\n}\n</script>\n"
  },
  {
    "name": "FilenameOption",
    "label": "文件管理",
    "dir": "src/views/excel/components/FilenameOption.vue",
    "file": "src/views/excel/components/FilenameOption.vue",
    "lang": "vue",
    "lines": 28,
    "code": "<template>\n  <div style=\"display:inline-block;\">\n    <label class=\"radio-label\" style=\"padding-left:0;\">Filename: </label>\n    <el-input v-model=\"filename\" placeholder=\"Please enter the file name (default excel-list)\" style=\"width:345px;\" prefix-icon=\"el-icon-document\" />\n  </div>\n</template>\n\n<script>\nexport default {\n  props: {\n    value: {\n      type: String,\n      default: ''\n    }\n  },\n  computed: {\n    filename: {\n      get() {\n        return this.value\n      },\n      set(val) {\n        this.$emit('input', val)\n      }\n    }\n  }\n}\n</script>\n"
  },
  {
    "name": "SocialSignin",
    "label": "SocialSignin",
    "dir": "src/views/login/components/SocialSignin.vue",
    "file": "src/views/login/components/SocialSignin.vue",
    "lang": "vue",
    "lines": 73,
    "code": "<template>\n  <div class=\"social-signup-container\">\n    <div class=\"sign-btn\" @click=\"wechatHandleClick('wechat')\">\n      <span class=\"wx-svg-container\"><svg-icon icon-class=\"wechat\" class=\"icon\" /></span>\n      WeChat\n    </div>\n    <div class=\"sign-btn\" @click=\"tencentHandleClick('tencent')\">\n      <span class=\"qq-svg-container\"><svg-icon icon-class=\"qq\" class=\"icon\" /></span>\n      QQ\n    </div>\n  </div>\n</template>\n\n<script>\n// import openWindow from '@/utils/open-window'\n\nexport default {\n  name: 'SocialSignin',\n  methods: {\n    wechatHandleClick(thirdpart) {\n      alert('ok')\n      // this.$store.commit('SET_AUTH_TYPE', thirdpart)\n      // const appid = 'xxxxx'\n      // const redirect_uri = encodeURIComponent('xxx/redirect?redirect=' + window.location.origin + '/auth-redirect')\n      // const url = 'https://open.weixin.qq.com/connect/qrconnect?appid=' + appid + '&redirect_uri=' + redirect_uri + '&response_type=code&scope=snsapi_login#wechat_redirect'\n      // openWindow(url, thirdpart, 540, 540)\n    },\n    tencentHandleClick(thirdpart) {\n      alert('ok')\n      // this.$store.commit('SET_AUTH_TYPE', thirdpart)\n      // const client_id = 'xxxxx'\n      // const redirect_uri = encodeURIComponent('xxx/redirect?redirect=' + window.location.origin + '/auth-redirect')\n      // const url = 'https://graph.qq.com/oauth2.0/authorize?response_type=code&client_id=' + client_id + '&redirect_uri=' + redirect_uri\n      // openWindow(url, thirdpart, 540, 540)\n    }\n  }\n}\n</script>\n\n<style lang=\"scss\" scoped>\n  .social-signup-container {\n    margin: 20px 0;\n    .sign-btn {\n      display: inline-block;\n      cursor: pointer;\n    }\n    .icon {\n      color: #fff;\n      font-size: 24px;\n      margin-top: 8px;\n    }\n    .wx-svg-container,\n    .qq-svg-container {\n      display: inline-block;\n      width: 40px;\n      height: 40px;\n      line-height: 40px;\n      text-align: center;\n      padding-top: 1px;\n      border-radius: 4px;"
  },
  {
    "name": "SwitchRoles",
    "label": "SwitchRoles",
    "dir": "src/views/permission/components/SwitchRoles.vue",
    "file": "src/views/permission/components/SwitchRoles.vue",
    "lang": "vue",
    "lines": 33,
    "code": "<template>\n  <div>\n    <div style=\"margin-bottom:15px;\">\n      Your roles: {{ roles }}\n    </div>\n    Switch roles:\n    <el-radio-group v-model=\"switchRoles\">\n      <el-radio-button label=\"editor\" />\n      <el-radio-button label=\"admin\" />\n    </el-radio-group>\n  </div>\n</template>\n\n<script>\nexport default {\n  computed: {\n    roles() {\n      return this.$store.getters.roles\n    },\n    switchRoles: {\n      get() {\n        return this.roles[0]\n      },\n      set(val) {\n        this.$store.dispatch('user/changeRoles', val).then(() => {\n          this.$emit('change')\n        })\n      }\n    }\n  }\n}\n</script>\n"
  },
  {
    "name": "Account",
    "label": "用户 / 账号",
    "dir": "src/views/profile/components/Account.vue",
    "file": "src/views/profile/components/Account.vue",
    "lang": "vue",
    "lines": 39,
    "code": "<template>\n  <el-form>\n    <el-form-item label=\"Name\">\n      <el-input v-model.trim=\"user.name\" />\n    </el-form-item>\n    <el-form-item label=\"Email\">\n      <el-input v-model.trim=\"user.email\" />\n    </el-form-item>\n    <el-form-item>\n      <el-button type=\"primary\" @click=\"submit\">Update</el-button>\n    </el-form-item>\n  </el-form>\n</template>\n\n<script>\nexport default {\n  props: {\n    user: {\n      type: Object,\n      default: () => {\n        return {\n          name: '',\n          email: ''\n        }\n      }\n    }\n  },\n  methods: {\n    submit() {\n      this.$message({\n        message: 'User information has been updated successfully',\n        type: 'success',\n        duration: 5 * 1000\n      })\n    }\n  }\n}\n</script>\n"
  },
  {
    "name": "Activity",
    "label": "Activity",
    "dir": "src/views/profile/components/Activity.vue",
    "file": "src/views/profile/components/Activity.vue",
    "lang": "vue",
    "lines": 186,
    "code": "<template>\n  <div class=\"user-activity\">\n    <div class=\"post\">\n      <div class=\"user-block\">\n        <img class=\"img-circle\" :src=\"'https://wpimg.wallstcn.com/57ed425a-c71e-4201-9428-68760c0537c4.jpg'+avatarPrefix\">\n        <span class=\"username text-muted\">Iron Man</span>\n        <span class=\"description\">Shared publicly - 7:30 PM today</span>\n      </div>\n      <p>\n        Lorem ipsum represents a long-held tradition for designers,\n        typographers and the like. Some people hate it and argue for\n        its demise, but others ignore the hate as they create awesome\n        tools to help create filler text for everyone from bacon lovers\n        to Charlie Sheen fans.\n      </p>\n      <ul class=\"list-inline\">\n        <li>\n          <span class=\"link-black text-sm\">\n            <i class=\"el-icon-share\" />\n            Share\n          </span>\n        </li>\n        <li>\n          <span class=\"link-black text-sm\">\n            <svg-icon icon-class=\"like\" />\n            Like\n          </span>\n        </li>\n      </ul>\n    </div>\n    <div class=\"post\">\n      <div class=\"user-block\">\n        <img class=\"img-circle\" :src=\"'https://wpimg.wallstcn.com/9e2a5d0a-bd5b-457f-ac8e-86554616c87b.jpg'+avatarPrefix\">\n        <span class=\"username text-muted\">Captain American</span>\n        <span class=\"description\">Sent you a message - yesterday</span>\n      </div>\n      <p>\n        Lorem ipsum represents a long-held tradition for designers,\n        typographers and the like. Some people hate it and argue for\n        its demise, but others ignore the hate as they create awesome\n        tools to help create filler text for everyone from bacon lovers\n        to Charlie Sheen fans.\n      </p>\n      <ul class=\"list-inline\">\n        <li>\n          <span class=\"link-black text-sm\">\n            <i class=\"el-icon-share\" />\n            Share\n          </span>\n        </li>\n        <li>\n          <span class=\"link-black text-sm\">\n            <svg-icon icon-class=\"like\" />\n            Like\n          </span>\n        </li>\n      </ul>\n    </div>\n    <div class=\"post\">\n      <div class=\"user-block\">"
  },
  {
    "name": "Timeline",
    "label": "Timeline",
    "dir": "src/views/profile/components/Timeline.vue",
    "file": "src/views/profile/components/Timeline.vue",
    "lang": "vue",
    "lines": 44,
    "code": "<template>\n  <div class=\"block\">\n    <el-timeline>\n      <el-timeline-item v-for=\"(item,index) of timeline\" :key=\"index\" :timestamp=\"item.timestamp\" placement=\"top\">\n        <el-card>\n          <h4>{{ item.title }}</h4>\n          <p>{{ item.content }}</p>\n        </el-card>\n      </el-timeline-item>\n    </el-timeline>\n  </div>\n</template>\n\n<script>\nexport default {\n  data() {\n    return {\n      timeline: [\n        {\n          timestamp: '2019/4/20',\n          title: 'Update Github template',\n          content: 'PanJiaChen committed 2019/4/20 20:46'\n        },\n        {\n          timestamp: '2019/4/21',\n          title: 'Update Github template',\n          content: 'PanJiaChen committed 2019/4/21 20:46'\n        },\n        {\n          timestamp: '2019/4/22',\n          title: 'Build Template',\n          content: 'PanJiaChen committed 2019/4/22 20:46'\n        },\n        {\n          timestamp: '2019/4/23',\n          title: 'Release New Version',\n          content: 'PanJiaChen committed 2019/4/23 20:46'\n        }\n      ]\n    }\n  }\n}\n</script>\n"
  },
  {
    "name": "TabPane",
    "label": "TabPane",
    "dir": "src/views/tab/components/TabPane.vue",
    "file": "src/views/tab/components/TabPane.vue",
    "lang": "vue",
    "lines": 104,
    "code": "<template>\n  <el-table :data=\"list\" border fit highlight-current-row style=\"width: 100%\">\n    <el-table-column\n      v-loading=\"loading\"\n      align=\"center\"\n      label=\"ID\"\n      width=\"65\"\n      element-loading-text=\"请给我点时间！\"\n    >\n      <template slot-scope=\"scope\">\n        <span>{{ scope.row.id }}</span>\n      </template>\n    </el-table-column>\n\n    <el-table-column width=\"180px\" align=\"center\" label=\"Date\">\n      <template slot-scope=\"scope\">\n        <span>{{ scope.row.timestamp | parseTime('{y}-{m}-{d} {h}:{i}') }}</span>\n      </template>\n    </el-table-column>\n\n    <el-table-column min-width=\"300px\" label=\"Title\">\n      <template slot-scope=\"{row}\">\n        <span>{{ row.title }}</span>\n        <el-tag>{{ row.type }}</el-tag>\n      </template>\n    </el-table-column>\n\n    <el-table-column width=\"110px\" align=\"center\" label=\"Author\">\n      <template slot-scope=\"scope\">\n        <span>{{ scope.row.author }}</span>\n      </template>\n    </el-table-column>\n\n    <el-table-column width=\"120px\" label=\"Importance\">\n      <template slot-scope=\"scope\">\n        <svg-icon v-for=\"n in +scope.row.importance\" :key=\"n\" icon-class=\"star\" />\n      </template>\n    </el-table-column>\n\n    <el-table-column align=\"center\" label=\"Readings\" width=\"95\">\n      <template slot-scope=\"scope\">\n        <span>{{ scope.row.pageviews }}</span>\n      </template>\n    </el-table-column>\n\n    <el-table-column class-name=\"status-col\" label=\"Status\" width=\"110\">\n      <template slot-scope=\"{row}\">\n        <el-tag :type=\"row.status | statusFilter\">\n          {{ row.status }}\n        </el-tag>\n      </template>\n    </el-table-column>\n  </el-table>\n</template>\n\n<script>\nimport { fetchList } from '@/api/article'\n\nexport default {\n  filters: {"
  },
  {
    "name": "FixedThead",
    "label": "FixedThead",
    "dir": "src/views/table/dynamic-table/components/FixedThead.vue",
    "file": "src/views/table/dynamic-table/components/FixedThead.vue",
    "lang": "vue",
    "lines": 63,
    "code": "<template>\n  <div class=\"app-container\">\n    <div class=\"filter-container\">\n      <el-checkbox-group v-model=\"checkboxVal\">\n        <el-checkbox label=\"apple\">\n          apple\n        </el-checkbox>\n        <el-checkbox label=\"banana\">\n          banana\n        </el-checkbox>\n        <el-checkbox label=\"orange\">\n          orange\n        </el-checkbox>\n      </el-checkbox-group>\n    </div>\n\n    <el-table :key=\"key\" :data=\"tableData\" border fit highlight-current-row style=\"width: 100%\">\n      <el-table-column prop=\"name\" label=\"fruitName\" width=\"180\" />\n      <el-table-column v-for=\"fruit in formThead\" :key=\"fruit\" :label=\"fruit\">\n        <template slot-scope=\"scope\">\n          {{ scope.row[fruit] }}\n        </template>\n      </el-table-column>\n    </el-table>\n  </div>\n</template>\n\n<script>\nconst defaultFormThead = ['apple', 'banana']\n\nexport default {\n  data() {\n    return {\n      tableData: [\n        {\n          name: 'fruit-1',\n          apple: 'apple-10',\n          banana: 'banana-10',\n          orange: 'orange-10'\n        },\n        {\n          name: 'fruit-2',\n          apple: 'apple-20',\n          banana: 'banana-20',\n          orange: 'orange-20'\n        }\n      ],\n      key: 1, // table key\n      formTheadOptions: ['apple', 'banana', 'orange'],\n      checkboxVal: defaultFormThead, // checkboxVal\n      formThead: defaultFormThead // 默认表头 Default header\n    }\n  },\n  watch: {\n    checkboxVal(valArr) {\n      this.formThead = this.formTheadOptions.filter(i => valArr.indexOf(i) >= 0)\n      this.key = this.key + 1// 为了保证table 每次都会重渲 In order to ensure the table will be re-rendered each time\n    }\n  }\n}"
  },
  {
    "name": "UnfixedThead",
    "label": "UnfixedThead",
    "dir": "src/views/table/dynamic-table/components/UnfixedThead.vue",
    "file": "src/views/table/dynamic-table/components/UnfixedThead.vue",
    "lang": "vue",
    "lines": 51,
    "code": "<template>\n  <div class=\"app-container\">\n    <div class=\"filter-container\">\n      <el-checkbox-group v-model=\"formThead\">\n        <el-checkbox label=\"apple\">\n          apple\n        </el-checkbox>\n        <el-checkbox label=\"banana\">\n          banana\n        </el-checkbox>\n        <el-checkbox label=\"orange\">\n          orange\n        </el-checkbox>\n      </el-checkbox-group>\n    </div>\n\n    <el-table :data=\"tableData\" border fit highlight-current-row style=\"width: 100%\">\n      <el-table-column prop=\"name\" label=\"fruitName\" width=\"180\" />\n      <el-table-column v-for=\"fruit in formThead\" :key=\"fruit\" :label=\"fruit\">\n        <template slot-scope=\"scope\">\n          {{ scope.row[fruit] }}\n        </template>\n      </el-table-column>\n    </el-table>\n  </div>\n</template>\n\n<script>\nexport default {\n  data() {\n    return {\n      tableData: [\n        {\n          name: 'fruit-1',\n          apple: 'apple-10',\n          banana: 'banana-10',\n          orange: 'orange-10'\n        },\n        {\n          name: 'fruit-2',\n          apple: 'apple-20',\n          banana: 'banana-20',\n          orange: 'orange-20'\n        }\n      ],\n      formThead: ['apple', 'banana']\n    }\n  }\n}\n</script>\n"
  },
  {
    "name": "plopfile.js",
    "label": "文件管理",
    "dir": "plopfile.js",
    "file": "plopfile.js",
    "lang": "js",
    "lines": 10,
    "code": "const viewGenerator = require('./plop-templates/view/prompt')\nconst componentGenerator = require('./plop-templates/component/prompt')\nconst storeGenerator = require('./plop-templates/store/prompt.js')\n\nmodule.exports = function(plop) {\n  plop.setGenerator('view', viewGenerator)\n  plop.setGenerator('component', componentGenerator)\n  plop.setGenerator('store', storeGenerator)\n}\n"
  },
  {
    "name": "plop-templates",
    "label": "plop templates",
    "dir": "plop-templates",
    "file": "plop-templates/store/prompt.js",
    "lang": "js",
    "lines": 63,
    "code": "const { notEmpty } = require('../utils.js')\n\nmodule.exports = {\n  description: 'generate store',\n  prompts: [{\n    type: 'input',\n    name: 'name',\n    message: 'store name please',\n    validate: notEmpty('name')\n  },\n  {\n    type: 'checkbox',\n    name: 'blocks',\n    message: 'Blocks:',\n    choices: [{\n      name: 'state',\n      value: 'state',\n      checked: true\n    },\n    {\n      name: 'mutations',\n      value: 'mutations',\n      checked: true\n    },\n    {\n      name: 'actions',\n      value: 'actions',\n      checked: true\n    }\n    ],\n    validate(value) {\n      if (!value.includes('state') || !value.includes('mutations')) {\n        return 'store require at least state and mutations'\n      }\n      return true\n    }\n  }\n  ],\n  actions(data) {\n    const name = '{{name}}'\n    const { blocks } = data\n    const options = ['state', 'mutations']\n    const joinFlag = `,\n  `\n    if (blocks.length === 3) {\n      options.push('actions')\n    }\n\n    const actions = [{\n      type: 'add',\n      path: `src/store/modules/${name}.js`,\n      templateFile: 'plop-templates/store/index.hbs',\n      data: {\n        options: options.join(joinFlag),\n        state: blocks.includes('state'),\n        mutations: blocks.includes('mutations'),\n        actions: blocks.includes('actions')\n      }\n    }]\n    return actions"
  }
]

export default PROJECT_SOURCES

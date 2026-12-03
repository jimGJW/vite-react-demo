/**
 * lib/legacy/sources/ · vue-typescript-admin-template 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 vue-typescript-admin-template，正文已在扫描阶段完成脱敏。
 * 共 54 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "charts",
    "label": "可视化看板",
    "dir": "src/views/charts",
    "file": "src/views/charts/bar-chart.vue",
    "lang": "vue",
    "lines": 30,
    "code": "<template>\n  <div class=\"chart-container\">\n    <bar-chart\n      height=\"100%\"\n      width=\"100%\"\n    />\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\nimport BarChart from '@/components/Charts/BarChart.vue'\n\n@Component({\n  name: 'BarChartDemo',\n  components: {\n    BarChart\n  }\n})\nexport default class extends Vue {}\n</script>\n\n<style lang=\"scss\" scoped>\n.chart-container {\n  position: relative;\n  width: 100%;\n  height: calc(100vh - 84px);\n}\n</style>\n"
  },
  {
    "name": "clipboard",
    "label": "可视化看板",
    "dir": "src/views/clipboard",
    "file": "src/views/clipboard/index.vue",
    "lang": "vue",
    "lines": 57,
    "code": "<template>\n  <div class=\"app-container\">\n    <el-tabs v-model=\"activeName\">\n      <el-tab-pane\n        label=\"use clipboard directly\"\n        name=\"directly\"\n      >\n        <el-input\n          v-model=\"inputData\"\n          placeholder=\"Please input\"\n          style=\"width:400px; max-width:100%;\"\n        />\n        <el-button\n          type=\"primary\"\n          icon=\"el-icon-document\"\n          @click=\"handleClipboard(inputData, $event)\"\n        >\n          copy\n        </el-button>\n      </el-tab-pane>\n      <el-tab-pane\n        label=\"use clipboard by v-directive\"\n        name=\"v-directive\"\n      >\n        <el-input\n          v-model=\"inputData\"\n          placeholder=\"Please input\"\n          style=\"width:400px; max-width:100%;\"\n        />\n        <el-button\n          v-clipboard:copy=\"inputData\"\n          v-clipboard:success=\"clipboardSuccess\"\n          type=\"primary\"\n          icon=\"el-icon-document\"\n        >\n          copy\n        </el-button>\n      </el-tab-pane>\n    </el-tabs>\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\nimport { handleClipboard, clipboardSuccess } from '@/utils/clipboard' // use clipboard directly\n\n@Component({\n  name: 'Clipboard'\n})\nexport default class extends Vue {\n  private activeName = 'directly'\n  private inputData = 'https://github.com/Armour/vue-typescript-admin-template'\n  private clipboardSuccess = clipboardSuccess\n  private handleClipboard = handleClipboard\n}\n</script>\n"
  },
  {
    "name": "components-demo",
    "label": "示例",
    "dir": "src/views/components-demo",
    "file": "src/views/components-demo/mixin.vue",
    "lang": "vue",
    "lines": 336,
    "code": "<template>\n  <div class=\"mixin-components-container\">\n    <el-row>\n      <el-card class=\"box-card\">\n        <div\n          slot=\"header\"\n          class=\"clearfix\"\n        >\n          <span>Buttons</span>\n        </div>\n        <div style=\"margin-bottom:50px;\">\n          <el-col\n            :span=\"4\"\n            class=\"text-center\"\n          >\n            <router-link\n              class=\"pan-btn blue-btn\"\n              to=\"/documentation/index\"\n            >\n              Documentation\n            </router-link>\n          </el-col>\n          <el-col\n            :span=\"4\"\n            class=\"text-center\"\n          >\n            <router-link\n              class=\"pan-btn light-blue-btn\"\n              to=\"/icon/index\"\n            >\n              Icons\n            </router-link>\n          </el-col>\n          <el-col\n            :span=\"4\"\n            class=\"text-center\"\n          >\n            <router-link\n              class=\"pan-btn pink-btn\"\n              to=\"/excel/export-excel\"\n            >\n              Excel\n            </router-link>\n          </el-col>\n          <el-col\n            :span=\"4\"\n            class=\"text-center\"\n          >\n            <router-link\n              class=\"pan-btn green-btn\"\n              to=\"/table/complex-table\"\n            >\n              Table\n            </router-link>\n          </el-col>\n          <el-col\n            :span=\"4\"\n            class=\"text-center\"\n          >\n            <router-link"
  },
  {
    "name": "dashboard",
    "label": "仪表盘",
    "dir": "src/views/dashboard",
    "file": "src/views/dashboard/admin/components/TodoList/index.vue",
    "lang": "vue",
    "lines": 529,
    "code": "<template>\n  <section class=\"todoapp\">\n    <!-- header -->\n    <header class=\"header\">\n      <input\n        class=\"new-todo\"\n        autocomplete=\"off\"\n        placeholder=\"Todo List\"\n        @keyup.enter=\"addTodo\"\n      >\n    </header>\n    <!-- main section -->\n    <section\n      v-show=\"todos.length\"\n      class=\"main\"\n    >\n      <input\n        id=\"toggle-all\"\n        :checked=\"allChecked\"\n        class=\"toggle-all\"\n        type=\"checkbox\"\n        @change=\"toggleAll({done: !allChecked})\"\n      >\n      <label for=\"toggle-all\" />\n      <ul class=\"todo-list\">\n        <todo\n          v-for=\"(todo, index) in filteredTodos\"\n          :key=\"index\"\n          :todo=\"todo\"\n          @toggle-todo=\"toggleTodo\"\n          @edit-todo=\"editTodo\"\n          @delete-todo=\"deleteTodo\"\n        />\n      </ul>\n    </section>\n    <!-- footer -->\n    <footer\n      v-show=\"todos.length\"\n      class=\"footer\"\n    >\n      <span class=\"todo-count\">\n        <strong>{{ remaining }}</strong>\n        {{ remaining | pluralize('item') }} left\n      </span>\n      <ul class=\"filters\">\n        <li\n          v-for=\"(val, key) in filters\"\n          :key=\"key\"\n        >\n          <a\n            :class=\"{selected: visibility === key}\"\n            @click.prevent=\"visibility = key\"\n          >{{ key | capitalize }}</a>\n        </li>\n      </ul>\n      <!-- <button class=\"clear-completed\" v-show=\"todos.length > remaining\" @click=\"clearCompleted\">\n        Clear completed\n      </button> -->\n    </footer>\n  </section>"
  },
  {
    "name": "error-log",
    "label": "日志",
    "dir": "src/views/error-log",
    "file": "src/views/error-log/index.vue",
    "lang": "vue",
    "lines": 42,
    "code": "<template>\n  <div class=\"errPage-container\">\n    <error-a />\n    <error-b />\n    <h3>{{ $t('errorLog.tips') }}</h3>\n    <aside>\n      {{ $t('errorLog.description') }}\n      <a\n        target=\"_blank\"\n        class=\"link-type\"\n        href=\"https://armour.github.io/vue-typescript-admin-docs/guide/advanced/error.html\"\n      >\n        {{ $t('errorLog.documentation') }}\n      </a>\n    </aside>\n    <a href=\"#\">\n      <img src=\"https://wpimg.wallstcn.com/360e4842-4db5-42d0-b078-f9a84a825546.gif\">\n    </a>\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\nimport ErrorA from './components/ErrorTestA.vue'\nimport ErrorB from './components/ErrorTestB.vue'\n\n@Component({\n  name: 'ErrorLog',\n  components: {\n    ErrorA,\n    ErrorB\n  }\n})\nexport default class extends Vue {}\n</script>\n\n<style lang=\"scss\" scoped>\n.errPage-container {\n  padding: 30px;\n}\n</style>\n"
  },
  {
    "name": "error-page",
    "label": "error page",
    "dir": "src/views/error-page",
    "file": "src/views/error-page/404.vue",
    "lang": "vue",
    "lines": 284,
    "code": "<template>\n  <div class=\"wscn-http404-container\">\n    <div class=\"wscn-http404\">\n      <div class=\"pic-404\">\n        <img\n          class=\"pic-404__parent\"\n          src=\"@/assets/404-images/404.png\"\n          alt=\"404\"\n        >\n        <img\n          class=\"pic-404__child left\"\n          src=\"@/assets/404-images/404-cloud.png\"\n          alt=\"404\"\n        >\n        <img\n          class=\"pic-404__child mid\"\n          src=\"@/assets/404-images/404-cloud.png\"\n          alt=\"404\"\n        >\n        <img\n          class=\"pic-404__child right\"\n          src=\"@/assets/404-images/404-cloud.png\"\n          alt=\"404\"\n        >\n      </div>\n      <div class=\"text-404\">\n        <div class=\"text-404__oops\">\n          OOPS!\n        </div>\n        <div class=\"text-404__info\">\n          All rights reserved\n          <a\n            style=\"color:#20a0ff\"\n            href=\"https://wallstreetcn.com\"\n            target=\"_blank\"\n          >wallstreetcn</a>\n        </div>\n        <div class=\"text-404__headline\">\n          {{ message }}\n        </div>\n        <div class=\"text-404__info\">\n          Please check that the URL you entered is correct, or click the button below to return to the homepage.\n        </div>\n        <a\n          href=\"\"\n          class=\"text-404__return-home\"\n        >Back to home</a>\n      </div>\n    </div>\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\n\n@Component({\n  name: 'Page404'\n})\nexport default class extends Vue {\n  private message = '404 Page Not Found'"
  },
  {
    "name": "example",
    "label": "example",
    "dir": "src/views/example",
    "file": "src/views/example/components/Dropdown/index.ts",
    "lang": "ts",
    "lines": 4,
    "code": "export { default as CommentDropdown } from './Comment.vue'\nexport { default as PlatformDropdown } from './Platform.vue'\nexport { default as SourceUrlDropdown } from './SourceUrl.vue'\n"
  },
  {
    "name": "excel",
    "label": "excel",
    "dir": "src/views/excel",
    "file": "src/views/excel/components/AutoWidthOption.vue",
    "lang": "vue",
    "lines": 39,
    "code": "<template>\n  <div style=\"display:inline-block;\">\n    <label class=\"radio-label\">Cell Auto-Width: </label>\n    <el-radio-group v-model=\"autoWidth\">\n      <el-radio\n        :label=\"true\"\n        border\n      >\n        True\n      </el-radio>\n      <el-radio\n        :label=\"false\"\n        border\n      >\n        False\n      </el-radio>\n    </el-radio-group>\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Prop, Vue } from 'vue-property-decorator'\n\n@Component({\n  name: 'AutoWidthOption'\n})\nexport default class extends Vue {\n  @Prop({ required: true }) private value!: boolean\n\n  get autoWidth() {\n    return this.value\n  }\n\n  set autoWidth(value) {\n    this.$emit('input', value)\n  }\n}\n</script>\n"
  },
  {
    "name": "guide",
    "label": "guide",
    "dir": "src/views/guide",
    "file": "src/views/guide/index.vue",
    "lang": "vue",
    "lines": 44,
    "code": "<template>\n  <div class=\"app-container\">\n    <aside>\n      {{ $t('guide.description') }}\n      <a\n        href=\"https://github.com/kamranahmedse/driver.js\"\n        target=\"_blank\"\n      >driver.js.</a>\n    </aside>\n    <el-button\n      icon=\"el-icon-question\"\n      type=\"primary\"\n      @click.prevent.stop=\"guide\"\n    >\n      {{ $t('guide.button') }}\n    </el-button>\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport Driver from 'driver.js'\nimport 'driver.js/dist/driver.min.css'\nimport { Component, Vue } from 'vue-property-decorator'\nimport steps from './steps'\n\n@Component({\n  name: 'Guide'\n})\nexport default class extends Vue {\n  private driver: Driver | null = null\n\n  mounted() {\n    this.driver = new Driver()\n  }\n\n  private guide() {\n    if (this.driver) {\n      this.driver.defineSteps(steps)\n      this.driver.start()\n    }\n  }\n}\n</script>\n"
  },
  {
    "name": "i18n-demo",
    "label": "示例",
    "dir": "src/views/i18n-demo",
    "file": "src/views/i18n-demo/index.vue",
    "lang": "vue",
    "lines": 262,
    "code": "<template>\n  <div>\n    <el-card\n      class=\"box-card\"\n      style=\"margin-top: 40px;\"\n    >\n      <div\n        slot=\"header\"\n        class=\"clearfix\"\n      >\n        <svg-icon name=\"international\" />\n        <span style=\"margin-left:10px;\">{{ $t('i18nView.title') }}</span>\n      </div>\n      <div>\n        <el-radio-group\n          v-model=\"lang\"\n          size=\"small\"\n        >\n          <el-radio\n            label=\"zh\"\n            border\n          >\n            简体中文\n          </el-radio>\n          <el-radio\n            label=\"en\"\n            border\n          >\n            English\n          </el-radio>\n          <el-radio\n            label=\"es\"\n            border\n          >\n            Español\n          </el-radio>\n          <el-radio\n            label=\"ja\"\n            border\n          >\n            日本語\n          </el-radio>\n          <el-radio\n            label=\"ko\"\n            border\n          >\n            한국어\n          </el-radio>\n          <el-radio\n            label=\"it\"\n            style=\"margin-left: 0; margin-top: 10px\"\n            border\n          >\n            Italiano\n          </el-radio>\n        </el-radio-group>\n        <el-tag\n          style=\"margin-top: 15px; display: block;\"\n          type=\"info\"\n        >"
  },
  {
    "name": "icons",
    "label": "icons",
    "dir": "src/views/icons",
    "file": "src/views/icons/index.vue",
    "lang": "vue",
    "lines": 113,
    "code": "<template>\n  <div class=\"icons-container\">\n    <aside>\n      <a\n        href=\"https://armour.github.io/vue-typescript-admin-docs/guide/advanced/icon.html\"\n        target=\"_blank\"\n      >Add and use\n      </a>\n    </aside>\n    <el-tabs type=\"border-card\">\n      <el-tab-pane label=\"Icons\">\n        <div class=\"grid\">\n          <div\n            v-for=\"item of svgIcons\"\n            :key=\"item\"\n            @click=\"handleClipboard(generateSvgIconCode(item),$event)\"\n          >\n            <el-tooltip placement=\"top\">\n              <div slot=\"content\">\n                {{ generateSvgIconCode(item) }}\n              </div>\n              <div class=\"icon-item\">\n                <svg-icon\n                  :name=\"item\"\n                  class=\"disabled\"\n                />\n                <span>{{ item }}</span>\n              </div>\n            </el-tooltip>\n          </div>\n        </div>\n      </el-tab-pane>\n      <el-tab-pane label=\"Element-UI Icons\">\n        <div class=\"grid\">\n          <div\n            v-for=\"item of elementIcons\"\n            :key=\"item\"\n            @click=\"handleClipboard(generateElementIconCode(item),$event)\"\n          >\n            <el-tooltip placement=\"top\">\n              <div slot=\"content\">\n                {{ generateElementIconCode(item) }}\n              </div>\n              <div class=\"icon-item\">\n                <i :class=\"'el-icon-' + item\" />\n                <span>{{ item }}</span>\n              </div>\n            </el-tooltip>\n          </div>\n        </div>\n      </el-tab-pane>\n    </el-tabs>\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\nimport { handleClipboard } from '@/utils/clipboard'\nimport elementIcons from './element-icons'\nimport svgIcons from './svg-icons'"
  },
  {
    "name": "login",
    "label": "登录",
    "dir": "src/views/login",
    "file": "src/views/login/index.vue",
    "lang": "vue",
    "lines": 346,
    "code": "<template>\n  <div class=\"login-container\">\n    <el-form\n      ref=\"loginForm\"\n      :model=\"loginForm\"\n      :rules=\"loginRules\"\n      class=\"login-form\"\n      autocomplete=\"on\"\n      label-position=\"left\"\n    >\n      <div class=\"title-container\">\n        <h3 class=\"title\">\n          {{ $t('login.title') }}\n        </h3>\n        <lang-select class=\"set-language\" />\n      </div>\n\n      <el-form-item prop=\"username\">\n        <span class=\"svg-container\">\n          <svg-icon name=\"user\" />\n        </span>\n        <el-input\n          ref=\"username\"\n          v-model=\"loginForm.username\"\n          :placeholder=\"$t('login.username')\"\n          name=\"username\"\n          type=\"text\"\n          tabindex=\"1\"\n          autocomplete=\"on\"\n        />\n      </el-form-item>\n\n      <el-tooltip\n        v-model=\"capsTooltip\"\n        content=\"Caps lock is On\"\n        placement=\"right\"\n        manual\n      >\n        <el-form-item prop=\"password\">\n          <span class=\"svg-container\">\n            <svg-icon name=\"password\" />\n          </span>\n          <el-input\n            :key=\"passwordType\"\n            ref=\"password\"\n            v-model=\"loginForm.password\"\n            :type=\"passwordType\"\n            :placeholder=\"$t('login.password')\"\n            name=\"password\"\n            tabindex=\"2\"\n            autocomplete=\"on\"\n            @keyup.native=\"checkCapslock\"\n            @blur=\"capsTooltip = false\"\n            @keyup.enter.native=\"handleLogin\"\n          />\n          <span\n            class=\"show-pwd\"\n            @click=\"showPwd\"\n          >\n            <svg-icon :name=\"passwordType === 'password' ? 'eye-off' : 'eye-on'\" />"
  },
  {
    "name": "nested",
    "label": "nested",
    "dir": "src/views/nested",
    "file": "src/views/nested/menu1/menu1-2/index.vue",
    "lang": "vue",
    "lines": 26,
    "code": "<template>\n  <div style=\"padding:30px;\">\n    <el-alert\n      :closable=\"false\"\n      title=\"menu 1-2\"\n      type=\"success\"\n    >\n      <transition\n        name=\"fade-transform\"\n        mode=\"out-in\"\n      >\n        <router-view />\n      </transition>\n    </el-alert>\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\n\n@Component({\n  name: 'Menu1-2'\n})\nexport default class extends Vue {}\n</script>\n"
  },
  {
    "name": "pdf",
    "label": "pdf",
    "dir": "src/views/pdf",
    "file": "src/views/pdf/index.vue",
    "lang": "vue",
    "lines": 25,
    "code": "<template>\n  <div class=\"app-container\">\n    <aside style=\"margin-top:15px;\">\n      {{ $t('pdf.tips') }}\n    </aside>\n    <router-link\n      target=\"_blank\"\n      to=\"/pdf-download-example\"\n    >\n      <el-button type=\"primary\">\n        Click to download PDF\n      </el-button>\n    </router-link>\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\n\n@Component({\n  name: 'PDF'\n})\nexport default class extends Vue {}\n</script>\n"
  },
  {
    "name": "permission",
    "label": "permission",
    "dir": "src/views/permission",
    "file": "src/views/permission/role.vue",
    "lang": "vue",
    "lines": 363,
    "code": "<template>\n  <div class=\"app-container\">\n    <el-button\n      type=\"primary\"\n      @click=\"handleCreateRole\"\n    >\n      {{ $t('permission.createRole') }}\n    </el-button>\n\n    <el-table\n      :data=\"rolesList\"\n      style=\"width: 100%;margin-top:30px;\"\n      border\n    >\n      <el-table-column\n        align=\"center\"\n        label=\"Role Key\"\n        width=\"220\"\n      >\n        <template slot-scope=\"{row}\">\n          {{ row.key }}\n        </template>\n      </el-table-column>\n      <el-table-column\n        align=\"center\"\n        label=\"Role Name\"\n        width=\"220\"\n      >\n        <template slot-scope=\"{row}\">\n          {{ row.name }}\n        </template>\n      </el-table-column>\n      <el-table-column\n        align=\"header-center\"\n        label=\"Description\"\n      >\n        <template slot-scope=\"{row}\">\n          {{ row.description }}\n        </template>\n      </el-table-column>\n      <el-table-column\n        align=\"center\"\n        label=\"Operations\"\n      >\n        <template slot-scope=\"scope\">\n          <el-button\n            type=\"primary\"\n            size=\"small\"\n            @click=\"handleEdit(scope)\"\n          >\n            {{ $t('permission.editPermission') }}\n          </el-button>\n          <el-button\n            type=\"danger\"\n            size=\"small\"\n            @click=\"handleDelete(scope)\"\n          >\n            {{ $t('permission.delete') }}\n          </el-button>\n        </template>"
  },
  {
    "name": "profile",
    "label": "用户 / 账号",
    "dir": "src/views/profile",
    "file": "src/views/profile/index.vue",
    "lang": "vue",
    "lines": 108,
    "code": "<template>\n  <div class=\"app-container\">\n    <div v-if=\"user\">\n      <el-row :gutter=\"20\">\n        <el-col\n          :span=\"6\"\n          :xs=\"24\"\n        >\n          <user-card :user=\"user\" />\n        </el-col>\n        <el-col\n          :span=\"18\"\n          :xs=\"24\"\n        >\n          <el-card>\n            <el-tabs v-model=\"activeTab\">\n              <el-tab-pane\n                label=\"Activity\"\n                name=\"activity\"\n              >\n                <activity />\n              </el-tab-pane>\n              <el-tab-pane\n                label=\"Timeline\"\n                name=\"timeline\"\n              >\n                <timeline />\n              </el-tab-pane>\n              <el-tab-pane\n                label=\"Account\"\n                name=\"account\"\n              >\n                <account :user=\"user\" />\n              </el-tab-pane>\n            </el-tabs>\n          </el-card>\n        </el-col>\n      </el-row>\n    </div>\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\nimport { UserModule } from '@/store/modules/user'\nimport Account from './components/Account.vue'\nimport Activity from './components/Activity.vue'\nimport Timeline from './components/Timeline.vue'\nimport UserCard from './components/UserCard.vue'\n\nexport interface IProfile {\n  name: string\n  email: string\n  avatar: string\n  roles: string\n}\n\nconst defaultProfile: IProfile = {\n  name: 'Loading...',\n  email: 'Loading...',"
  },
  {
    "name": "redirect",
    "label": "redirect",
    "dir": "src/views/redirect",
    "file": "src/views/redirect/index.vue",
    "lang": "vue",
    "lines": 21,
    "code": "<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\n\n@Component({\n  name: 'Redirect'\n})\nexport default class extends Vue {\n  created() {\n    const { params, query } = this.$route\n    const { path } = params\n    this.$router.replace({ path: '/' + path, query }).catch(err => {\n      console.warn(err)\n    })\n  }\n\n  render() {\n    // Avoid warning for missing template\n  }\n}\n</script>\n"
  },
  {
    "name": "tab",
    "label": "tab",
    "dir": "src/views/tab",
    "file": "src/views/tab/index.vue",
    "lang": "vue",
    "lines": 80,
    "code": "<template>\n  <div class=\"tab-container\">\n    <el-tag>mounted times ：{{ createdTimes }}</el-tag>\n    <el-alert\n      :closable=\"false\"\n      style=\"width:200px; display:inline-block; vertical-align:middle; margin-left:30px;\"\n      title=\"Tab with keep-alive\"\n      type=\"success\"\n    />\n    <el-tabs\n      v-model=\"activeName\"\n      style=\"margin-top:15px\"\n      type=\"border-card\"\n    >\n      <el-tab-pane\n        v-for=\"item in tabMapOptions\"\n        :key=\"item.key\"\n        :label=\"item.label\"\n        :name=\"item.key\"\n      >\n        <keep-alive>\n          <tab-pane\n            v-if=\"activeName === item.key\"\n            :type=\"item.key\"\n            @create=\"showCreatedTimes\"\n          />\n        </keep-alive>\n      </el-tab-pane>\n    </el-tabs>\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue, Watch } from 'vue-property-decorator'\nimport TabPane from './components/TabPane.vue'\n\n@Component({\n  name: 'Tab',\n  components: {\n    TabPane\n  }\n})\nexport default class extends Vue {\n  private tabMapOptions = [\n    { label: 'China', key: 'CN' },\n    { label: 'USA', key: 'US' },\n    { label: 'Japan', key: 'JP' },\n    { label: 'Eurozone', key: 'EU' }\n  ]\n\n  private activeName = 'CN'\n  private createdTimes = 0\n\n  @Watch('activeName')\n  private onActiveNameChange(value: string) {\n    this.$router.push(`${this.$route.path}?tab=${value}`).catch(err => {\n      console.warn(err)\n    })\n  }\n"
  },
  {
    "name": "table",
    "label": "table",
    "dir": "src/views/table",
    "file": "src/views/table/dynamic-table/index.vue",
    "lang": "vue",
    "lines": 29,
    "code": "<template>\n  <div class=\"app-container\">\n    <div style=\"margin:0 0 5px 20px\">\n      {{ $t('table.dynamicTips1') }}\n    </div>\n    <fixed-header-table />\n\n    <div style=\"margin:30px 0 5px 20px\">\n      {{ $t('table.dynamicTips2') }}\n    </div>\n    <unfixed-header-table />\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\nimport FixedHeaderTable from './components/FixedHeaderTable.vue'\nimport UnfixedHeaderTable from './components/UnfixedHeaderTable.vue'\n\n@Component({\n  name: 'DynamicTable',\n  components: {\n    FixedHeaderTable,\n    UnfixedHeaderTable\n  }\n})\nexport default class extends Vue {}\n</script>\n"
  },
  {
    "name": "zip",
    "label": "zip",
    "dir": "src/views/zip",
    "file": "src/views/zip/index.vue",
    "lang": "vue",
    "lines": 117,
    "code": "<template>\n  <div class=\"app-container\">\n    <el-input\n      v-model=\"filename\"\n      placeholder=\"Please enter the file name (default file)\"\n      style=\"width:300px;\"\n      prefix-icon=\"el-icon-document\"\n    />\n    <el-button\n      :loading=\"downloadLoading\"\n      style=\"margin-bottom:20px;\"\n      type=\"primary\"\n      icon=\"el-icon-document\"\n      @click=\"handleDownload\"\n    >\n      Export Zip\n    </el-button>\n    <el-table\n      v-loading=\"listLoading\"\n      :data=\"list\"\n      element-loading-text=\"Loading...\"\n      border\n      fit\n      highlight-current-row\n    >\n      <el-table-column\n        align=\"center\"\n        label=\"ID\"\n        width=\"95\"\n      >\n        <template slot-scope=\"{$index}\">\n          {{ $index }}\n        </template>\n      </el-table-column>\n      <el-table-column label=\"Title\">\n        <template slot-scope=\"{row}\">\n          {{ row.title }}\n        </template>\n      </el-table-column>\n      <el-table-column\n        label=\"Author\"\n        align=\"center\"\n        width=\"180\"\n      >\n        <template slot-scope=\"{row}\">\n          <el-tag>{{ row.author }}</el-tag>\n        </template>\n      </el-table-column>\n      <el-table-column\n        label=\"Readings\"\n        align=\"center\"\n        width=\"115\"\n      >\n        <template slot-scope=\"{row}\">\n          {{ row.pageviews }}\n        </template>\n      </el-table-column>\n      <el-table-column\n        label=\"Date\"\n        align=\"center\""
  },
  {
    "name": "BarChart",
    "label": "可视化看板",
    "dir": "src/components/Charts/BarChart.vue",
    "file": "src/components/Charts/BarChart.vue",
    "lang": "vue",
    "lines": 137,
    "code": "<template>\n  <div\n    :id=\"id\"\n    :class=\"className\"\n    :style=\"{height: height, width: width}\"\n  />\n</template>\n\n<script lang=\"ts\">\nimport * as echarts from 'echarts'\nimport { Component, Prop } from 'vue-property-decorator'\nimport { mixins } from 'vue-class-component'\nimport ResizeMixin from './mixins/resize'\n\n@Component({\n  name: 'BarChart'\n})\nexport default class extends mixins(ResizeMixin) {\n  @Prop({ default: 'chart' }) private className!: string\n  @Prop({ default: 'chart' }) private id!: string\n  @Prop({ default: '200px' }) private width!: string\n  @Prop({ default: '200px' }) private height!: string\n\n  mounted() {\n    this.$nextTick(() => {\n      this.initChart()\n    })\n  }\n\n  beforeDestroy() {\n    if (!this.chart) {\n      return\n    }\n    this.chart.dispose()\n    this.chart = null\n  }\n\n  private initChart() {\n    this.chart = echarts.init(document.getElementById(this.id) as HTMLDivElement)\n    const xAxisData: string[] = []\n    const data: number[] = []\n    const data2: number[] = []\n    for (let i = 0; i < 50; i++) {\n      xAxisData.push(i.toString())\n      data.push((Math.sin(i / 5) * (i / 5 - 10) + i / 6) * 5)\n      data2.push((Math.sin(i / 5) * (i / 5 + 10) + i / 6) * 3)\n    }\n    this.chart.setOption({\n      backgroundColor: '#08263a',\n      grid: {\n        left: '5%',\n        right: '5%'\n      },\n      xAxis: [{\n        show: false,\n        data: xAxisData\n      }, {\n        show: false,\n        data: xAxisData\n      }],"
  },
  {
    "name": "LineChart",
    "label": "可视化看板",
    "dir": "src/components/Charts/LineChart.vue",
    "file": "src/components/Charts/LineChart.vue",
    "lang": "vue",
    "lines": 193,
    "code": "<template>\n  <div\n    :id=\"id\"\n    :class=\"className\"\n    :style=\"{height: height, width: width}\"\n  />\n</template>\n\n<script lang=\"ts\">\nimport * as echarts from 'echarts'\nimport { Component, Prop } from 'vue-property-decorator'\nimport { mixins } from 'vue-class-component'\nimport ResizeMixin from './mixins/resize'\n\n@Component({\n  name: 'LineChart'\n})\nexport default class extends mixins(ResizeMixin) {\n  @Prop({ default: 'chart' }) private className!: string\n  @Prop({ default: 'chart' }) private id!: string\n  @Prop({ default: '200px' }) private width!: string\n  @Prop({ default: '200px' }) private height!: string\n\n  mounted() {\n    this.$nextTick(() => {\n      this.initChart()\n    })\n  }\n\n  beforeDestroy() {\n    if (!this.chart) {\n      return\n    }\n    this.chart.dispose()\n    this.chart = null\n  }\n\n  private initChart() {\n    this.chart = echarts.init(document.getElementById(this.id) as HTMLDivElement)\n    this.chart.setOption({\n      backgroundColor: '#394056',\n      title: {\n        top: 20,\n        text: 'Requests',\n        textStyle: {\n          fontWeight: 'normal',\n          fontSize: 16,\n          color: '#F1F1F3'\n        },\n        left: '1%'\n      },\n      tooltip: {\n        trigger: 'axis'\n      },\n      legend: {\n        top: 20,\n        icon: 'rect',\n        itemWidth: 14,\n        itemHeight: 5,\n        itemGap: 13,"
  },
  {
    "name": "MixedChart",
    "label": "可视化看板",
    "dir": "src/components/Charts/MixedChart.vue",
    "file": "src/components/Charts/MixedChart.vue",
    "lang": "vue",
    "lines": 249,
    "code": "<template>\n  <div\n    :id=\"id\"\n    :class=\"className\"\n    :style=\"{height: height, width: width}\"\n  />\n</template>\n\n<script lang=\"ts\">\nimport * as echarts from 'echarts'\nimport { Component, Prop } from 'vue-property-decorator'\nimport { mixins } from 'vue-class-component'\nimport ResizeMixin from './mixins/resize'\n\n@Component({\n  name: 'MixedChart'\n})\nexport default class extends mixins(ResizeMixin) {\n  @Prop({ default: 'chart' }) private className!: string\n  @Prop({ default: 'chart' }) private id!: string\n  @Prop({ default: '200px' }) private width!: string\n  @Prop({ default: '200px' }) private height!: string\n\n  mounted() {\n    this.$nextTick(() => {\n      this.initChart()\n    })\n  }\n\n  beforeDestroy() {\n    if (!this.chart) {\n      return\n    }\n    this.chart.dispose()\n    this.chart = null\n  }\n\n  private initChart() {\n    this.chart = echarts.init(document.getElementById(this.id) as HTMLDivElement)\n    const xData = (function() {\n      const data = []\n      for (let i = 1; i < 13; i++) {\n        data.push(i + 'month')\n      }\n      return data\n    }())\n    this.chart.setOption({\n      backgroundColor: '#344b58',\n      title: {\n        text: 'statistics',\n        top: '20',\n        textStyle: {\n          color: '#fff',\n          fontSize: 22\n        },\n        subtextStyle: {\n          color: '#90979c',\n          fontSize: 16\n        }\n      },"
  },
  {
    "name": "Mallki",
    "label": "Mallki",
    "dir": "src/components/TextHoverEffect/Mallki.vue",
    "file": "src/components/TextHoverEffect/Mallki.vue",
    "lang": "vue",
    "lines": 115,
    "code": "<template>\n  <a\n    :class=\"className\"\n    class=\"link--mallki\"\n    href=\"#\"\n  >\n    {{ text }}\n    <span :data-letters=\"text\" />\n    <span :data-letters=\"text\" />\n  </a>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Prop, Vue } from 'vue-property-decorator'\n\n@Component({\n  name: 'Mallki'\n})\nexport default class extends Vue {\n  @Prop({ default: '' }) private className!: string\n  @Prop({ default: 'vue-typescript-admin' }) private text!: string\n}\n</script>\n\n<style lang=\"scss\" scoped>\n/* Mallki */\n\n.link--mallki {\n  font-weight: 800;\n  color: #4dd9d5;\n  font-family: 'Dosis', sans-serif;\n  -webkit-transition: color 0.5s 0.25s;\n  transition: color 0.5s 0.25s;\n  overflow: hidden;\n  position: relative;\n  display: inline-block;\n  line-height: 1;\n  outline: none;\n  text-decoration: none;\n\n  &:hover {\n    -webkit-transition: none;\n    transition: none;\n    color: transparent;\n\n    &::before {\n      -webkit-transform: translate3d(100%, 0, 0);\n      transform: translate3d(100%, 0, 0);\n    }\n  }\n\n  &::before {\n    content: '';\n    width: 100%;\n    height: 6px;\n    margin: -3px 0 0 0;\n    background: #3888fa;\n    position: absolute;\n    left: 0;\n    top: 50%;"
  },
  {
    "name": "AppMain",
    "label": "AppMain",
    "dir": "src/layout/components/AppMain.vue",
    "file": "src/layout/components/AppMain.vue",
    "lang": "vue",
    "lines": 58,
    "code": "<template>\n  <section class=\"app-main\">\n    <transition\n      name=\"fade-transform\"\n      mode=\"out-in\"\n    >\n      <keep-alive :include=\"cachedViews\">\n        <router-view :key=\"key\" />\n      </keep-alive>\n    </transition>\n  </section>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\nimport { TagsViewModule } from '@/store/modules/tags-view'\n\n@Component({\n  name: 'AppMain'\n})\nexport default class extends Vue {\n  get cachedViews() {\n    return TagsViewModule.cachedViews\n  }\n\n  get key() {\n    return this.$route.path\n  }\n}\n</script>\n\n<style lang=\"scss\" scoped>\n.app-main {\n  /* 50= navbar  50  */\n  min-height: calc(100vh - 50px);\n  width: 100%;\n  position: relative;\n  overflow: hidden;\n}\n\n.fixed-header+.app-main {\n  padding-top: 50px;\n  height: 100vh;\n  overflow: auto;\n}\n\n.hasTagsView {\n  .app-main {\n    /* 84 = navbar + tags-view = 50 + 34 */\n    min-height: calc(100vh - 84px);\n  }\n\n  .fixed-header+.app-main {\n    padding-top: 84px;\n  }\n}\n</style>\n"
  },
  {
    "name": "SidebarItem",
    "label": "SidebarItem",
    "dir": "src/layout/components/Sidebar/SidebarItem.vue",
    "file": "src/layout/components/Sidebar/SidebarItem.vue",
    "lang": "vue",
    "lines": 184,
    "code": "<template>\n  <div\n    v-if=\"!item.meta || !item.meta.hidden\"\n    :class=\"[isCollapse ? 'simple-mode' : 'full-mode', {'first-level': isFirstLevel}]\"\n  >\n    <template v-if=\"!alwaysShowRootMenu && theOnlyOneChild && !theOnlyOneChild.children\">\n      <sidebar-item-link\n        v-if=\"theOnlyOneChild.meta\"\n        :to=\"resolvePath(theOnlyOneChild.path)\"\n      >\n        <el-menu-item\n          :index=\"resolvePath(theOnlyOneChild.path)\"\n          :class=\"{'submenu-title-noDropdown': isFirstLevel}\"\n        >\n          <svg-icon\n            v-if=\"theOnlyOneChild.meta.icon\"\n            :name=\"theOnlyOneChild.meta.icon\"\n          />\n          <span\n            v-if=\"theOnlyOneChild.meta.title\"\n            slot=\"title\"\n          >{{ $t('route.' + theOnlyOneChild.meta.title) }}</span>\n        </el-menu-item>\n      </sidebar-item-link>\n    </template>\n    <el-submenu\n      v-else\n      :index=\"resolvePath(item.path)\"\n      popper-append-to-body\n    >\n      <template slot=\"title\">\n        <svg-icon\n          v-if=\"item.meta && item.meta.icon\"\n          :name=\"item.meta.icon\"\n        />\n        <span\n          v-if=\"item.meta && item.meta.title\"\n          slot=\"title\"\n        >{{ $t('route.' + item.meta.title) }}</span>\n      </template>\n      <template v-if=\"item.children\">\n        <sidebar-item\n          v-for=\"child in item.children\"\n          :key=\"child.path\"\n          :item=\"child\"\n          :is-collapse=\"isCollapse\"\n          :is-first-level=\"false\"\n          :base-path=\"resolvePath(child.path)\"\n          class=\"nest-menu\"\n        />\n      </template>\n    </el-submenu>\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport path from 'path'\nimport { Component, Prop, Vue } from 'vue-property-decorator'\nimport { RouteConfig } from 'vue-router'\nimport { isExternal } from '@/utils/validate'"
  },
  {
    "name": "SidebarItemLink",
    "label": "SidebarItemLink",
    "dir": "src/layout/components/Sidebar/SidebarItemLink.vue",
    "file": "src/layout/components/Sidebar/SidebarItemLink.vue",
    "lang": "vue",
    "lines": 31,
    "code": "<template>\n  <a\n    v-if=\"isExternal(to)\"\n    :href=\"to\"\n    target=\"_blank\"\n    rel=\"noopener\"\n  >\n    <slot />\n  </a>\n  <router-link\n    v-else\n    :to=\"to\"\n  >\n    <slot />\n  </router-link>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Prop, Vue } from 'vue-property-decorator'\nimport { isExternal } from '@/utils/validate'\n\n@Component({\n  name: 'SidebarItemLink'\n})\nexport default class extends Vue {\n  @Prop({ required: true }) private to!: string\n\n  private isExternal = isExternal\n}\n</script>\n"
  },
  {
    "name": "SidebarLogo",
    "label": "日志",
    "dir": "src/layout/components/Sidebar/SidebarLogo.vue",
    "file": "src/layout/components/Sidebar/SidebarLogo.vue",
    "lang": "vue",
    "lines": 99,
    "code": "<template>\n  <div\n    class=\"sidebar-logo-container\"\n    :class=\"{'collapse': collapse}\"\n  >\n    <transition name=\"sidebarLogoFade\">\n      <router-link\n        v-if=\"collapse\"\n        key=\"collapse\"\n        class=\"sidebar-logo-link\"\n        to=\"/\"\n      >\n        <img\n          src=\"favicon.ico\"\n          class=\"sidebar-logo\"\n        >\n      </router-link>\n      <router-link\n        v-else\n        key=\"expand\"\n        class=\"sidebar-logo-link\"\n        to=\"/\"\n      >\n        <img\n          src=\"favicon.ico\"\n          class=\"sidebar-logo\"\n        >\n        <h1 class=\"sidebar-title\">\n          {{ title }}\n        </h1>\n      </router-link>\n    </transition>\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Prop, Vue } from 'vue-property-decorator'\nimport settings from '@/settings'\n\n@Component({\n  name: 'SidebarLogo'\n})\nexport default class extends Vue {\n  @Prop({ required: true }) private collapse!: boolean\n\n  private title = settings.title\n}\n</script>\n\n<style lang=\"scss\" scoped>\n.sidebarLogoFade-enter-active {\n  transition: opacity 1.5s;\n}\n\n.sidebarLogoFade-enter,\n.sidebarLogoFade-leave-to {\n  opacity: 0;\n}\n\n.sidebar-logo-container {"
  },
  {
    "name": "ScrollPane",
    "label": "ScrollPane",
    "dir": "src/layout/components/TagsView/ScrollPane.vue",
    "file": "src/layout/components/TagsView/ScrollPane.vue",
    "lang": "vue",
    "lines": 102,
    "code": "<template>\n  <el-scrollbar\n    ref=\"scrollContainer\"\n    :vertical=\"false\"\n    class=\"scroll-container\"\n    @wheel.native.prevent=\"handleScroll\"\n  >\n    <slot />\n  </el-scrollbar>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\n\nconst tagSpacing = 4\n\n@Component({\n  name: 'ScrollPane'\n})\nexport default class extends Vue {\n  get scrollWrapper() {\n    return (this.$refs.scrollContainer as Vue).$refs.wrap as HTMLElement\n  }\n\n  mounted() {\n    this.scrollWrapper.addEventListener('scroll', this.emitScroll, true)\n  }\n\n  beforeDestroy() {\n    this.scrollWrapper.removeEventListener('scroll', this.emitScroll)\n  }\n\n  private handleScroll(e: WheelEvent) {\n    const eventDelta = (e as any).wheelDelta || -e.deltaY * 40\n    const scrollWrapper = this.scrollWrapper\n    scrollWrapper.scrollLeft = scrollWrapper.scrollLeft + eventDelta / 4\n  }\n\n  private emitScroll() {\n    this.$emit('scroll')\n  }\n\n  public moveToTarget(currentTag: HTMLElement) {\n    const container = (this.$refs.scrollContainer as Vue).$el as HTMLElement\n    const containerWidth = container.offsetWidth\n    const scrollWrapper = this.scrollWrapper\n    const tagList = this.$parent.$refs.tag as any[]\n\n    let firstTag = null\n    let lastTag = null\n\n    // find first tag and last tag\n    if (tagList.length > 0) {\n      firstTag = tagList[0]\n      lastTag = tagList[tagList.length - 1]\n    }\n\n    if (firstTag === currentTag) {\n      scrollWrapper.scrollLeft = 0\n    } else if (lastTag === currentTag) {"
  },
  {
    "name": "ServiceWorkerUpdatePopup",
    "label": "服务层",
    "dir": "src/pwa/components/ServiceWorkerUpdatePopup.vue",
    "file": "src/pwa/components/ServiceWorkerUpdatePopup.vue",
    "lang": "vue",
    "lines": 68,
    "code": "<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\n\n@Component({\n  name: 'ServiceWorkerUpdatePopup'\n})\nexport default class extends Vue {\n  private refreshing = false\n  private notificationText = 'New content is available!'\n  private refreshButtonText = 'Refresh'\n  private registration: ServiceWorkerRegistration | null = null\n\n  created() {\n    // Listen for swUpdated event and display refresh notification as required.\n    document.addEventListener('swUpdated', this.showRefreshUI, { once: true })\n    // Refresh all open app tabs when a new service worker is installed.\n    navigator.serviceWorker.addEventListener('controllerchange', () => {\n      if (this.refreshing) return\n      this.refreshing = true\n      window.location.reload()\n    })\n  }\n\n  render() {\n    // Avoid warning for missing template\n  }\n\n  private showRefreshUI(e: Event) {\n    // Display a notification inviting the user to refresh/reload the app due\n    // to an app update being available.\n    // The new service worker is installed, but not yet active.\n    // Store the ServiceWorkerRegistration instance for later use.\n    const h = this.$createElement\n    this.registration = (e as CustomEvent).detail\n    this.$notify.info({\n      title: 'Update available',\n      message: h('div', { class: 'sw-update-popup' }, [\n        this.notificationText,\n        h('br'),\n        h('button', {\n          on: {\n            click: (e: Event) => {\n              e.preventDefault()\n              this.refreshApp()\n            }\n          }\n        }, this.refreshButtonText)\n      ]),\n      position: 'bottom-right',\n      duration: 0\n    })\n  }\n\n  private refreshApp() {\n    // Protect against missing registration.waiting.\n    if (!this.registration || !this.registration.waiting) return\n    this.registration.waiting.postMessage('skipWaiting')\n  }\n}\n</script>"
  },
  {
    "name": "BoxCard",
    "label": "BoxCard",
    "dir": "src/views/dashboard/admin/components/BoxCard.vue",
    "file": "src/views/dashboard/admin/components/BoxCard.vue",
    "lang": "vue",
    "lines": 138,
    "code": "<template>\n  <el-card\n    class=\"box-card-component\"\n    style=\"margin-left:8px;\"\n  >\n    <div\n      slot=\"header\"\n      class=\"box-card-header\"\n    >\n      <img src=\"https://wpimg.wallstcn.com/e7d23d71-cf19-4b90-a1cc-f56af8c0903d.png\">\n    </div>\n    <div style=\"position:relative;\">\n      <pan-thumb\n        :image=\"avatar\"\n        class=\"panThumb\"\n      />\n      <mallki\n        class=\"mallki-text\"\n        text=\"vue-typescript-admin\"\n      />\n      <div\n        style=\"padding-top:35px;\"\n        class=\"progress-item\"\n      >\n        <span>Vue</span>\n        <el-progress :percentage=\"51\" />\n      </div>\n      <div class=\"progress-item\">\n        <span>Typescript</span>\n        <el-progress :percentage=\"45\" />\n      </div>\n      <div class=\"progress-item\">\n        <span>CSS</span>\n        <el-progress :percentage=\"4\" />\n      </div>\n      <div class=\"progress-item\">\n        <span>ESLint</span>\n        <el-progress\n          :percentage=\"100\"\n          status=\"success\"\n        />\n      </div>\n    </div>\n  </el-card>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\nimport { UserModule } from '@/store/modules/user'\nimport PanThumb from '@/components/PanThumb/index.vue'\nimport Mallki from '@/components/TextHoverEffect/Mallki.vue'\n\n@Component({\n  name: 'BoxCard',\n  components: {\n    PanThumb,\n    Mallki\n  }\n})\nexport default class extends Vue {"
  },
  {
    "name": "PanelGroup",
    "label": "PanelGroup",
    "dir": "src/views/dashboard/admin/components/PanelGroup.vue",
    "file": "src/views/dashboard/admin/components/PanelGroup.vue",
    "lang": "vue",
    "lines": 251,
    "code": "<template>\n  <el-row\n    :gutter=\"40\"\n    class=\"panel-group\"\n  >\n    <el-col\n      :xs=\"12\"\n      :sm=\"12\"\n      :lg=\"6\"\n      class=\"card-panel-col\"\n    >\n      <div\n        class=\"card-panel\"\n        @click=\"handleSetLineChartData('newVisitis')\"\n      >\n        <div class=\"card-panel-icon-wrapper icon-people\">\n          <svg-icon\n            name=\"peoples\"\n            class=\"card-panel-icon\"\n          />\n        </div>\n        <div class=\"card-panel-description\">\n          <div class=\"card-panel-text\">\n            New Visits\n          </div>\n          <count-to\n            :start-val=\"0\"\n            :end-val=\"102400\"\n            :duration=\"2600\"\n            class=\"card-panel-num\"\n          />\n        </div>\n      </div>\n    </el-col>\n    <el-col\n      :xs=\"12\"\n      :sm=\"12\"\n      :lg=\"6\"\n      class=\"card-panel-col\"\n    >\n      <div\n        class=\"card-panel\"\n        @click=\"handleSetLineChartData('messages')\"\n      >\n        <div class=\"card-panel-icon-wrapper icon-message\">\n          <svg-icon\n            name=\"message\"\n            class=\"card-panel-icon\"\n          />\n        </div>\n        <div class=\"card-panel-description\">\n          <div class=\"card-panel-text\">\n            Messages\n          </div>\n          <count-to\n            :start-val=\"0\"\n            :end-val=\"81212\"\n            :duration=\"3000\"\n            class=\"card-panel-num\"\n          />"
  },
  {
    "name": "PieChart",
    "label": "可视化看板",
    "dir": "src/views/dashboard/admin/components/PieChart.vue",
    "file": "src/views/dashboard/admin/components/PieChart.vue",
    "lang": "vue",
    "lines": 70,
    "code": "<template>\n  <div\n    :class=\"className\"\n    :style=\"{height: height, width: width}\"\n  />\n</template>\n\n<script lang=\"ts\">\nimport * as echarts from 'echarts'\nimport { Component, Prop } from 'vue-property-decorator'\nimport { mixins } from 'vue-class-component'\nimport ResizeMixin from '@/components/Charts/mixins/resize'\n\n@Component({\n  name: 'PieChart'\n})\nexport default class extends mixins(ResizeMixin) {\n  @Prop({ default: 'chart' }) private className!: string\n  @Prop({ default: '100%' }) private width!: string\n  @Prop({ default: '300px' }) private height!: string\n\n  mounted() {\n    this.$nextTick(() => {\n      this.initChart()\n    })\n  }\n\n  beforeDestroy() {\n    if (!this.chart) {\n      return\n    }\n    this.chart.dispose()\n    this.chart = null\n  }\n\n  private initChart() {\n    this.chart = echarts.init(this.$el as HTMLDivElement, 'macarons')\n    this.chart.setOption({\n      tooltip: {\n        trigger: 'item',\n        formatter: '{a} <br/>{b} : {c} ({d}%)'\n      },\n      legend: {\n        left: 'center',\n        bottom: '10',\n        data: ['Industries', 'Technology', 'Forex', 'Gold', 'Forecasts']\n      },\n      series: [\n        {\n          name: 'WEEKLY WRITE ARTICLES',\n          type: 'pie',\n          roseType: 'radius',\n          radius: [15, 95],\n          center: ['50%', '38%'],\n          data: [\n            { value: 320, name: 'Industries' },\n            { value: 240, name: 'Technology' },\n            { value: 149, name: 'Forex' },\n            { value: 100, name: 'Gold' },\n            { value: 59, name: 'Forecasts' }"
  },
  {
    "name": "RadarChart",
    "label": "可视化看板",
    "dir": "src/views/dashboard/admin/components/RadarChart.vue",
    "file": "src/views/dashboard/admin/components/RadarChart.vue",
    "lang": "vue",
    "lines": 105,
    "code": "<template>\n  <div\n    :class=\"className\"\n    :style=\"{height: height, width: width}\"\n  />\n</template>\n\n<script lang=\"ts\">\nimport * as echarts from 'echarts'\nimport { Component, Prop } from 'vue-property-decorator'\nimport { mixins } from 'vue-class-component'\nimport ResizeMixin from '@/components/Charts/mixins/resize'\n\nconst animationDuration = 3000\n\n@Component({\n  name: 'RadarChart'\n})\nexport default class extends mixins(ResizeMixin) {\n  @Prop({ default: 'chart' }) private className!: string\n  @Prop({ default: '100%' }) private width!: string\n  @Prop({ default: '300px' }) private height!: string\n\n  mounted() {\n    this.$nextTick(() => {\n      this.initChart()\n    })\n  }\n\n  beforeDestroy() {\n    if (!this.chart) {\n      return\n    }\n    this.chart.dispose()\n    this.chart = null\n  }\n\n  private initChart() {\n    this.chart = echarts.init(this.$el as HTMLDivElement, 'macarons')\n    this.chart.setOption({\n      tooltip: {\n        trigger: 'axis',\n        axisPointer: {\n          type: 'shadow'\n        }\n      },\n      radar: {\n        radius: '66%',\n        center: ['50%', '42%'],\n        splitNumber: 8,\n        splitArea: {\n          areaStyle: {\n            color: 'rgba(127,95,132,.3)',\n            opacity: 1,\n            shadowBlur: 45,\n            shadowColor: 'rgba(0,0,0,.5)',\n            shadowOffsetX: 0,\n            shadowOffsetY: 15\n          }\n        },"
  },
  {
    "name": "Todo",
    "label": "Todo",
    "dir": "src/views/dashboard/admin/components/TodoList/Todo.vue",
    "file": "src/views/dashboard/admin/components/TodoList/Todo.vue",
    "lang": "vue",
    "lines": 93,
    "code": "<template>\n  <li\n    :class=\"{completed: todo.done, editing: editing}\"\n    class=\"todo\"\n  >\n    <div class=\"view\">\n      <input\n        :checked=\"todo.done\"\n        class=\"toggle\"\n        type=\"checkbox\"\n        @change=\"toggleTodo( todo)\"\n      >\n      <label\n        @dblclick=\"editing = true\"\n        v-text=\"todo.text\"\n      />\n      <button\n        class=\"destroy\"\n        @click=\"deleteTodo( todo )\"\n      />\n    </div>\n    <input\n      v-show=\"editing\"\n      v-focus=\"editing\"\n      :value=\"todo.text\"\n      class=\"edit\"\n      @keyup.enter=\"doneEdit\"\n      @keyup.esc=\"cancelEdit\"\n      @blur=\"doneEdit\"\n    >\n  </li>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Prop, Vue } from 'vue-property-decorator'\n\nexport interface ITodo {\n  text: string\n  done: boolean\n}\n\n@Component({\n  name: 'TodoDemo',\n  directives: {\n    focus: (el, { value }, { context }) => {\n      if (value) {\n        if (context) {\n          context.$nextTick(() => {\n            el.focus()\n          })\n        }\n      }\n    }\n  }\n})\nexport default class extends Vue {\n  @Prop({ default: { text: '', done: false } }) private todo!: ITodo\n\n  private editing = false\n"
  },
  {
    "name": "TransactionTable",
    "label": "TransactionTable",
    "dir": "src/views/dashboard/admin/components/TransactionTable.vue",
    "file": "src/views/dashboard/admin/components/TransactionTable.vue",
    "lang": "vue",
    "lines": 72,
    "code": "<template>\n  <el-table\n    :data=\"list\"\n    style=\"width: 100%;padding-top: 15px;\"\n  >\n    <el-table-column\n      label=\"OrderID\"\n      min-width=\"200\"\n    >\n      <template slot-scope=\"{row}\">\n        {{ row.orderId | orderNoFilter }}\n      </template>\n    </el-table-column>\n    <el-table-column\n      label=\"Price\"\n      width=\"195\"\n      align=\"center\"\n    >\n      <template slot-scope=\"{row}\">\n        ¥{{ row.price | toThousandFilter }}\n      </template>\n    </el-table-column>\n    <el-table-column\n      label=\"Status\"\n      width=\"100\"\n      align=\"center\"\n    >\n      <template slot-scope=\"{row}\">\n        <el-tag :type=\"row.status | transactionStatusFilter\">\n          {{ row.status }}\n        </el-tag>\n      </template>\n    </el-table-column>\n  </el-table>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\nimport { getTransactions } from '@/api/transactions'\nimport { ITransactionData } from '@/api/types'\n\n@Component({\n  name: 'TransactionTable',\n  filters: {\n    transactionStatusFilter: (status: string) => {\n      const statusMap: { [key: string]: string } = {\n        success: 'success',\n        pending: 'danger'\n      }\n      return statusMap[status]\n    },\n    orderNoFilter: (str: string) => str.substring(0, 30),\n    // Input 10000 => Output \"10,000\"\n    toThousandFilter: (num: number) => {\n      return (+num || 0).toString().replace(/^-?\\d+/g, m => m.replace(/(?=(?!\\b)(\\d{3})+$)/g, ','))\n    }\n  }\n})\nexport default class extends Vue {\n  private list: ITransactionData[] = []"
  },
  {
    "name": "ErrorTestA",
    "label": "测试",
    "dir": "src/views/error-log/components/ErrorTestA.vue",
    "file": "src/views/error-log/components/ErrorTestA.vue",
    "lang": "vue",
    "lines": 17,
    "code": "<template>\n  <div>\n    <!--error code-->\n    {{ a.a }}\n    <!--error code-->\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\n\n@Component({\n  name: 'ErrorTestA'\n})\nexport default class extends Vue {}\n</script>\n"
  },
  {
    "name": "ErrorTestB",
    "label": "测试",
    "dir": "src/views/error-log/components/ErrorTestB.vue",
    "file": "src/views/error-log/components/ErrorTestB.vue",
    "lang": "vue",
    "lines": 17,
    "code": "<template>\n  <div>\n    <!--error code-->\n    {{ b = b.b }}\n    <!--error code-->\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\n\n@Component({\n  name: 'ErrorTestB'\n})\nexport default class extends Vue {}\n</script>\n"
  },
  {
    "name": "ArticleDetail",
    "label": "详情页",
    "dir": "src/views/example/components/ArticleDetail.vue",
    "file": "src/views/example/components/ArticleDetail.vue",
    "lang": "vue",
    "lines": 388,
    "code": "<template>\n  <div class=\"createPost-container\">\n    <el-form\n      ref=\"postForm\"\n      :model=\"postForm\"\n      :rules=\"rules\"\n      class=\"form-container\"\n    >\n      <sticky\n        :z-index=\"10\"\n        :class-name=\"'sub-navbar '+postForm.status\"\n      >\n        <comment-dropdown v-model=\"postForm.disableComment\" />\n        <platform-dropdown v-model=\"postForm.platforms\" />\n        <source-url-dropdown v-model=\"postForm.sourceURL\" />\n        <el-button\n          v-loading=\"loading\"\n          style=\"margin-left: 10px;\"\n          type=\"success\"\n          @click=\"submitForm\"\n        >\n          Publish\n        </el-button>\n        <el-button\n          v-loading=\"loading\"\n          type=\"warning\"\n          @click=\"draftForm\"\n        >\n          Draft\n        </el-button>\n      </sticky>\n\n      <div class=\"createPost-main-container\">\n        <el-row>\n          <warning />\n\n          <el-col :span=\"24\">\n            <el-form-item\n              style=\"margin-bottom: 40px;\"\n              prop=\"title\"\n            >\n              <material-input\n                v-model=\"postForm.title\"\n                :maxlength=\"100\"\n                name=\"name\"\n                required\n              >\n                Title\n              </material-input>\n            </el-form-item>\n\n            <div class=\"postInfo-container\">\n              <el-row>\n                <el-col :span=\"8\">\n                  <el-form-item\n                    label-width=\"60px\"\n                    label=\"Author:\"\n                    class=\"postInfo-container-item\"\n                  >\n                    <el-select"
  },
  {
    "name": "Comment",
    "label": "Comment",
    "dir": "src/views/example/components/Dropdown/Comment.vue",
    "file": "src/views/example/components/Dropdown/Comment.vue",
    "lang": "vue",
    "lines": 49,
    "code": "<template>\n  <el-dropdown\n    :show-timeout=\"100\"\n    trigger=\"click\"\n  >\n    <el-button plain>\n      {{ !disableComment?'Comment: opened':'Comment: closed' }}\n      <i class=\"el-icon-caret-bottom el-icon--right\" />\n    </el-button>\n    <el-dropdown-menu\n      slot=\"dropdown\"\n      class=\"no-padding\"\n    >\n      <el-dropdown-item>\n        <el-radio-group\n          v-model=\"disableComment\"\n          style=\"padding: 10px;\"\n        >\n          <el-radio :label=\"true\">\n            Close comment\n          </el-radio>\n          <el-radio :label=\"false\">\n            Open comment\n          </el-radio>\n        </el-radio-group>\n      </el-dropdown-item>\n    </el-dropdown-menu>\n  </el-dropdown>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Prop, Vue } from 'vue-property-decorator'\n\n@Component({\n  name: 'CommentDropdown'\n})\nexport default class extends Vue {\n  @Prop({ required: true }) private value!: boolean\n\n  get disableComment() {\n    return this.value\n  }\n\n  set disableComment(value) {\n    this.$emit('input', value)\n  }\n}\n</script>\n"
  },
  {
    "name": "Platform",
    "label": "表单",
    "dir": "src/views/example/components/Dropdown/Platform.vue",
    "file": "src/views/example/components/Dropdown/Platform.vue",
    "lang": "vue",
    "lines": 52,
    "code": "<template>\n  <el-dropdown\n    :hide-on-click=\"false\"\n    :show-timeout=\"100\"\n    trigger=\"click\"\n  >\n    <el-button plain>\n      Platfroms({{ platforms.length }})\n      <i class=\"el-icon-caret-bottom el-icon--right\" />\n    </el-button>\n    <el-dropdown-menu slot=\"dropdown\">\n      <el-checkbox-group\n        v-model=\"platforms\"\n        style=\"padding: 5px 15px;\"\n      >\n        <el-checkbox\n          v-for=\"item in platformsOptions\"\n          :key=\"item.key\"\n          :label=\"item.key\"\n        >\n          {{ item.name }}\n        </el-checkbox>\n      </el-checkbox-group>\n    </el-dropdown-menu>\n  </el-dropdown>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Prop, Vue } from 'vue-property-decorator'\n\n@Component({\n  name: 'PlatformDropdown'\n})\nexport default class extends Vue {\n  @Prop({ required: true }) private value!: string[]\n\n  private platformsOptions = [\n    { key: 'a-platform', name: 'a-platform' },\n    { key: 'b-platform', name: 'b-platform' },\n    { key: 'c-platform', name: 'c-platform' }\n  ]\n\n  get platforms() {\n    return this.value\n  }\n\n  set platforms(value) {\n    this.$emit('input', value)\n  }\n}\n</script>\n"
  },
  {
    "name": "SourceUrl",
    "label": "SourceUrl",
    "dir": "src/views/example/components/Dropdown/SourceUrl.vue",
    "file": "src/views/example/components/Dropdown/SourceUrl.vue",
    "lang": "vue",
    "lines": 51,
    "code": "<template>\n  <el-dropdown\n    :show-timeout=\"100\"\n    trigger=\"click\"\n  >\n    <el-button plain>\n      Link\n      <i class=\"el-icon-caret-bottom el-icon--right\" />\n    </el-button>\n    <el-dropdown-menu\n      slot=\"dropdown\"\n      class=\"no-padding\"\n      style=\"width:400px\"\n    >\n      <el-form-item\n        label-width=\"0px\"\n        style=\"margin-bottom: 0px\"\n        prop=\"sourceURL\"\n      >\n        <el-input\n          v-model=\"sourceURL\"\n          placeholder=\"Please enter the content\"\n        >\n          <template slot=\"prepend\">\n            URL\n          </template>\n        </el-input>\n      </el-form-item>\n    </el-dropdown-menu>\n  </el-dropdown>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Prop, Vue } from 'vue-property-decorator'\n\n@Component({\n  name: 'SourceUrlDropdown'\n})\nexport default class extends Vue {\n  @Prop({ required: true }) private value!: string\n\n  get sourceURL() {\n    return this.value\n  }\n\n  set sourceURL(value) {\n    this.$emit('input', value)\n  }\n}\n</script>\n"
  },
  {
    "name": "Warning",
    "label": "Warning",
    "dir": "src/views/example/components/Warning.vue",
    "file": "src/views/example/components/Warning.vue",
    "lang": "vue",
    "lines": 19,
    "code": "<template>\n  <aside>\n    {{ $t('example.warning') }}\n    <a\n      href=\"https://armour.github.io/vue-typescript-admin-docs/guide/essentials/tags-view.html\"\n      target=\"_blank\"\n    >Document</a>\n  </aside>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\n\n@Component({\n  name: 'Warning'\n})\nexport default class extends Vue {}\n</script>\n"
  },
  {
    "name": "AutoWidthOption",
    "label": "AutoWidthOption",
    "dir": "src/views/excel/components/AutoWidthOption.vue",
    "file": "src/views/excel/components/AutoWidthOption.vue",
    "lang": "vue",
    "lines": 39,
    "code": "<template>\n  <div style=\"display:inline-block;\">\n    <label class=\"radio-label\">Cell Auto-Width: </label>\n    <el-radio-group v-model=\"autoWidth\">\n      <el-radio\n        :label=\"true\"\n        border\n      >\n        True\n      </el-radio>\n      <el-radio\n        :label=\"false\"\n        border\n      >\n        False\n      </el-radio>\n    </el-radio-group>\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Prop, Vue } from 'vue-property-decorator'\n\n@Component({\n  name: 'AutoWidthOption'\n})\nexport default class extends Vue {\n  @Prop({ required: true }) private value!: boolean\n\n  get autoWidth() {\n    return this.value\n  }\n\n  set autoWidth(value) {\n    this.$emit('input', value)\n  }\n}\n</script>\n"
  },
  {
    "name": "BookTypeOption",
    "label": "BookTypeOption",
    "dir": "src/views/excel/components/BookTypeOption.vue",
    "file": "src/views/excel/components/BookTypeOption.vue",
    "lang": "vue",
    "lines": 38,
    "code": "<template>\n  <div style=\"display:inline-block;\">\n    <label class=\"radio-label\">Book Type: </label>\n    <el-select\n      v-model=\"bookType\"\n      style=\"width:120px;\"\n    >\n      <el-option\n        v-for=\"item in options\"\n        :key=\"item\"\n        :label=\"item\"\n        :value=\"item\"\n      />\n    </el-select>\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Prop, Vue } from 'vue-property-decorator'\n\n@Component({\n  name: 'BookTypeOption'\n})\nexport default class extends Vue {\n  @Prop({ required: true }) private value!: string\n\n  private options = ['xlsx', 'csv', 'txt']\n\n  get bookType() {\n    return this.value\n  }\n\n  set bookType(value) {\n    this.$emit('input', value)\n  }\n}\n</script>\n"
  },
  {
    "name": "FilenameOption",
    "label": "文件管理",
    "dir": "src/views/excel/components/FilenameOption.vue",
    "file": "src/views/excel/components/FilenameOption.vue",
    "lang": "vue",
    "lines": 34,
    "code": "<template>\n  <div style=\"display:inline-block;\">\n    <label\n      class=\"radio-label\"\n      style=\"padding-left:0;\"\n    >Filename: </label>\n    <el-input\n      v-model=\"filename\"\n      :placeholder=\"$t('excel.placeholder')\"\n      style=\"width:345px;\"\n      prefix-icon=\"el-icon-document\"\n    />\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Prop, Vue } from 'vue-property-decorator'\n\n@Component({\n  name: 'FilenameOption'\n})\nexport default class extends Vue {\n  @Prop({ required: true }) private value!: string\n\n  get filename() {\n    return this.value\n  }\n\n  set filename(value) {\n    this.$emit('input', value)\n  }\n}\n</script>\n"
  },
  {
    "name": "SocialSignin",
    "label": "SocialSignin",
    "dir": "src/views/login/components/SocialSignin.vue",
    "file": "src/views/login/components/SocialSignin.vue",
    "lang": "vue",
    "lines": 88,
    "code": "<template>\n  <div class=\"social-signup-container\">\n    <div\n      class=\"sign-btn\"\n      @click=\"wechatHandleClick('wechat')\"\n    >\n      <span class=\"wx-svg-container\"><svg-icon\n        name=\"wechat\"\n        class=\"icon\"\n      /></span> 微信\n    </div>\n    <div\n      class=\"sign-btn\"\n      @click=\"tencentHandleClick('tencent')\"\n    >\n      <span class=\"qq-svg-container\"><svg-icon\n        name=\"qq\"\n        class=\"icon\"\n      /></span> QQ\n    </div>\n  </div>\n</template>\n\n<script lang=\"ts\">\n// import openWindow from '@/utils/openWindow'\nimport { Component, Vue } from 'vue-property-decorator'\n\n@Component({\n  name: 'SocialSignin'\n})\nexport default class extends Vue {\n  private wechatHandleClick(param: string) {\n    alert('handle ' + param + ' here')\n    // const appid = 'xxxxx'\n    // const redirect_uri = encodeURIComponent('xxx/redirect?redirect=' + window.location.origin + '/auth-redirect')\n    // const url = 'https://open.weixin.qq.com/connect/qrconnect?appid=' + appid + '&redirect_uri=' + redirect_uri + '&response_type=code&scope=snsapi_login#wechat_redirect'\n    // openWindow(url, 'wechat', 540, 540)\n  }\n\n  private tencentHandleClick(param: string) {\n    alert('handle ' + param + ' here')\n    // const client_id = 'xxxxx'\n    // const redirect_uri = encodeURIComponent('xxx/redirect?redirect=' + window.location.origin + '/auth-redirect')\n    // const url = 'https://graph.qq.com/oauth2.0/authorize?response_type=code&client_id=' + client_id + '&redirect_uri=' + redirect_uri\n    // openWindow(url, 'tencent', 540, 540)\n  }\n}\n</script>\n\n<style lang=\"scss\" scoped>\n.social-signup-container {\n  margin: 20px 0;\n\n  .sign-btn {\n    display: inline-block;\n    cursor: pointer;\n  }\n\n  .icon {\n    color: #fff;"
  },
  {
    "name": "SwitchRoles",
    "label": "SwitchRoles",
    "dir": "src/views/permission/components/SwitchRoles.vue",
    "file": "src/views/permission/components/SwitchRoles.vue",
    "lang": "vue",
    "lines": 37,
    "code": "<template>\n  <div>\n    <div style=\"margin-bottom:15px;\">\n      {{ $t('permission.roles') }}： {{ roles }}\n    </div>\n    {{ $t('permission.switchRoles') }}：\n    <el-radio-group v-model=\"switchRoles\">\n      <el-radio-button label=\"editor\" />\n      <el-radio-button label=\"admin\" />\n    </el-radio-group>\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\nimport { UserModule } from '@/store/modules/user'\n\n@Component({\n  name: 'SwitchRoles'\n})\nexport default class extends Vue {\n  get roles() {\n    return UserModule.roles\n  }\n\n  get switchRoles() {\n    return this.roles[0]\n  }\n\n  set switchRoles(value) {\n    UserModule.ChangeRoles(value).then(() => {\n      this.$emit('change')\n    })\n  }\n}\n</script>\n"
  },
  {
    "name": "Account",
    "label": "用户 / 账号",
    "dir": "src/views/profile/components/Account.vue",
    "file": "src/views/profile/components/Account.vue",
    "lang": "vue",
    "lines": 39,
    "code": "<template>\n  <el-form>\n    <el-form-item label=\"Name\">\n      <el-input v-model.trim=\"user.name\" />\n    </el-form-item>\n    <el-form-item label=\"Email\">\n      <el-input v-model.trim=\"user.email\" />\n    </el-form-item>\n    <el-form-item>\n      <el-button\n        type=\"primary\"\n        @click=\"submit\"\n      >\n        Update\n      </el-button>\n    </el-form-item>\n  </el-form>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Prop, Vue } from 'vue-property-decorator'\nimport { IProfile } from '../index.vue'\n\n@Component({\n  name: 'Account'\n})\nexport default class extends Vue {\n  @Prop({ required: true }) private user!: IProfile\n\n  private submit() {\n    this.$message({\n      message: 'User information has been updated successfully',\n      type: 'success',\n      duration: 5 * 1000\n    })\n  }\n}\n</script>\n"
  },
  {
    "name": "Activity",
    "label": "Activity",
    "dir": "src/views/profile/components/Activity.vue",
    "file": "src/views/profile/components/Activity.vue",
    "lang": "vue",
    "lines": 200,
    "code": "<template>\n  <div class=\"user-activity\">\n    <div class=\"post\">\n      <div class=\"user-block\">\n        <img\n          class=\"img-circle\"\n          :src=\"'https://wpimg.wallstcn.com/57ed425a-c71e-4201-9428-68760c0537c4.jpg'+avatarPrefix\"\n        >\n        <span class=\"username text-muted\">Iron Man</span>\n        <span class=\"description\">Shared publicly - 7:30 PM today</span>\n      </div>\n      <p>\n        Lorem ipsum represents a long-held tradition for designers,\n        typographers and the like. Some people hate it and argue for\n        its demise, but others ignore the hate as they create awesome\n        tools to help create filler text for everyone from bacon lovers\n        to Charlie Sheen fans.\n      </p>\n      <ul class=\"list-inline\">\n        <li>\n          <span class=\"link-black text-sm\">\n            <i class=\"el-icon-share\" />\n            Share\n          </span>\n        </li>\n        <li>\n          <span class=\"link-black text-sm\">\n            <svg-icon name=\"like\" />\n            Like\n          </span>\n        </li>\n      </ul>\n    </div>\n    <div class=\"post\">\n      <div class=\"user-block\">\n        <img\n          class=\"img-circle\"\n          :src=\"'https://wpimg.wallstcn.com/9e2a5d0a-bd5b-457f-ac8e-86554616c87b.jpg'+avatarPrefix\"\n        >\n        <span class=\"username text-muted\">Captain American</span>\n        <span class=\"description\">Sent you a message - yesterday</span>\n      </div>\n      <p>\n        Lorem ipsum represents a long-held tradition for designers,\n        typographers and the like. Some people hate it and argue for\n        its demise, but others ignore the hate as they create awesome\n        tools to help create filler text for everyone from bacon lovers\n        to Charlie Sheen fans.\n      </p>\n      <ul class=\"list-inline\">\n        <li>\n          <span class=\"link-black text-sm\">\n            <i class=\"el-icon-share\" />\n            Share\n          </span>\n        </li>\n        <li>\n          <span class=\"link-black text-sm\">\n            <svg-icon name=\"like\" />\n            Like"
  },
  {
    "name": "Timeline",
    "label": "Timeline",
    "dir": "src/views/profile/components/Timeline.vue",
    "file": "src/views/profile/components/Timeline.vue",
    "lang": "vue",
    "lines": 50,
    "code": "<template>\n  <div class=\"block\">\n    <el-timeline>\n      <el-timeline-item\n        v-for=\"(item, index) of timeline\"\n        :key=\"index\"\n        :timestamp=\"item.timestamp\"\n        placement=\"top\"\n      >\n        <el-card>\n          <h4>{{ item.title }}</h4>\n          <p>{{ item.content }}</p>\n        </el-card>\n      </el-timeline-item>\n    </el-timeline>\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\n\n@Component({\n  name: 'Timeline'\n})\nexport default class extends Vue {\n  private timeline = [\n    {\n      timestamp: '2019/4/20',\n      title: 'Update Github template',\n      content: 'Armour committed 2019/4/20 20:46'\n    },\n    {\n      timestamp: '2019/4/21',\n      title: 'Update Github template',\n      content: 'Armour committed 2019/4/21 20:46'\n    },\n    {\n      timestamp: '2019/4/22',\n      title: 'Build Template',\n      content: 'Armour committed 2019/4/22 20:46'\n    },\n    {\n      timestamp: '2019/4/23',\n      title: 'Release New Version',\n      content: 'Armour committed 2019/4/23 20:46'\n    }\n  ]\n}\n</script>\n"
  },
  {
    "name": "TabPane",
    "label": "TabPane",
    "dir": "src/views/tab/components/TabPane.vue",
    "file": "src/views/tab/components/TabPane.vue",
    "lang": "vue",
    "lines": 124,
    "code": "<template>\n  <el-table\n    :data=\"list\"\n    border\n    fit\n    highlight-current-row\n    style=\"width: 100%\"\n  >\n    <el-table-column\n      v-loading=\"loading\"\n      align=\"center\"\n      label=\"ID\"\n      width=\"65\"\n      element-loading-text=\"请给我点时间！\"\n    >\n      <template slot-scope=\"{row}\">\n        <span>{{ row.id }}</span>\n      </template>\n    </el-table-column>\n\n    <el-table-column\n      width=\"180px\"\n      align=\"center\"\n      label=\"Date\"\n    >\n      <template slot-scope=\"{row}\">\n        <span>{{ row.timestamp | parseTime }}</span>\n      </template>\n    </el-table-column>\n\n    <el-table-column\n      min-width=\"240px\"\n      label=\"Title\"\n    >\n      <template slot-scope=\"{row}\">\n        <span>{{ row.title }}</span>\n        <el-tag>{{ row.type }}</el-tag>\n      </template>\n    </el-table-column>\n\n    <el-table-column\n      width=\"180px\"\n      align=\"center\"\n      label=\"Author\"\n    >\n      <template slot-scope=\"{row}\">\n        <span>{{ row.author }}</span>\n      </template>\n    </el-table-column>\n\n    <el-table-column\n      width=\"120px\"\n      label=\"Importance\"\n    >\n      <template slot-scope=\"{row}\">\n        <svg-icon\n          v-for=\"n in +row.importance\"\n          :key=\"n\"\n          name=\"star\"\n        />"
  },
  {
    "name": "FixedHeaderTable",
    "label": "FixedHeaderTable",
    "dir": "src/views/table/dynamic-table/components/FixedHeaderTable.vue",
    "file": "src/views/table/dynamic-table/components/FixedHeaderTable.vue",
    "lang": "vue",
    "lines": 79,
    "code": "<template>\n  <div class=\"app-container\">\n    <div class=\"filter-container\">\n      <el-checkbox-group v-model=\"checkboxVal\">\n        <el-checkbox label=\"apple\">\n          apple\n        </el-checkbox>\n        <el-checkbox label=\"banana\">\n          banana\n        </el-checkbox>\n        <el-checkbox label=\"orange\">\n          orange\n        </el-checkbox>\n      </el-checkbox-group>\n    </div>\n\n    <el-table\n      :key=\"key\"\n      :data=\"tableData\"\n      border\n      fit\n      highlight-current-row\n      style=\"width: 100%\"\n    >\n      <el-table-column\n        prop=\"name\"\n        label=\"fruitName\"\n        width=\"180\"\n      />\n      <el-table-column\n        v-for=\"fruit in formThead\"\n        :key=\"fruit\"\n        :label=\"fruit\"\n      >\n        <template slot-scope=\"{row}\">\n          {{ row[fruit] }}\n        </template>\n      </el-table-column>\n    </el-table>\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue, Watch } from 'vue-property-decorator'\n\nconst defaultFormThead = ['apple', 'banana']\n\n@Component({\n  name: 'FixedHeaderTable'\n})\nexport default class extends Vue {\n  private tableData = [\n    {\n      name: 'fruit-1',\n      apple: 'apple-10',\n      banana: 'banana-10',\n      orange: 'orange-10'\n    },\n    {\n      name: 'fruit-2',"
  },
  {
    "name": "UnfixedHeaderTable",
    "label": "UnfixedHeaderTable",
    "dir": "src/views/table/dynamic-table/components/UnfixedHeaderTable.vue",
    "file": "src/views/table/dynamic-table/components/UnfixedHeaderTable.vue",
    "lang": "vue",
    "lines": 67,
    "code": "<template>\n  <div class=\"app-container\">\n    <div class=\"filter-container\">\n      <el-checkbox-group v-model=\"formThead\">\n        <el-checkbox label=\"apple\">\n          apple\n        </el-checkbox>\n        <el-checkbox label=\"banana\">\n          banana\n        </el-checkbox>\n        <el-checkbox label=\"orange\">\n          orange\n        </el-checkbox>\n      </el-checkbox-group>\n    </div>\n\n    <el-table\n      :data=\"tableData\"\n      border\n      fit\n      highlight-current-row\n      style=\"width: 100%\"\n    >\n      <el-table-column\n        prop=\"name\"\n        label=\"fruitName\"\n        width=\"180\"\n      />\n      <el-table-column\n        v-for=\"fruit in formThead\"\n        :key=\"fruit\"\n        :label=\"fruit\"\n      >\n        <template slot-scope=\"{row}\">\n          {{ row[fruit] }}\n        </template>\n      </el-table-column>\n    </el-table>\n  </div>\n</template>\n\n<script lang=\"ts\">\nimport { Component, Vue } from 'vue-property-decorator'\n\n@Component({\n  name: 'UnfixedHeaderTable'\n})\nexport default class extends Vue {\n  private tableData = [\n    {\n      name: 'fruit-1',\n      apple: 'apple-10',\n      banana: 'banana-10',\n      orange: 'orange-10'\n    },\n    {\n      name: 'fruit-2',\n      apple: 'apple-20',\n      banana: 'banana-20',\n      orange: 'orange-20'"
  }
]

export default PROJECT_SOURCES

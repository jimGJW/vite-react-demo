/**
 * lib/legacy/sources/ · vue-3.0 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 vue-3.0，正文已在扫描阶段完成脱敏。
 * 共 5 个模块带源码片段。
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
    "lines": 45,
    "code": "<template>\n  <div class='tinymce'>\n    <h1>tinymce</h1>\n    <editor id='tinymce' v-model='tinymceHtml' :init='init'></editor>\n    <div v-html='tinymceHtml'></div>\n  </div>\n</template>\n\n<script>\n  import tinymce from 'tinymce/tinymce'\n  import 'tinymce/themes/modern/theme'\n  import Editor from '@tinymce/tinymce-vue'\n  import 'tinymce/plugins/image'\n  import 'tinymce/plugins/link'\n  import 'tinymce/plugins/code'\n  import 'tinymce/plugins/table'\n  import 'tinymce/plugins/lists'\n  import 'tinymce/plugins/contextmenu'\n  import 'tinymce/plugins/wordcount'\n  import 'tinymce/plugins/colorpicker'\n  import 'tinymce/plugins/textcolor'\n  export default {\n    name: 'tinymce',\n    data () {\n      return {\n        tinymceHtml: '请输入内容',\n        init: {\n          language_url: '/static/tinymce/zh_CN.js',\n          language: 'zh_CN',\n          skin_url: '/static/tinymce/skins/lightgray',\n          height: 300,\n          plugins: 'link lists image code table colorpicker textcolor wordcount contextmenu',\n          toolbar:\n            'bold italic underline strikethrough | fontsizeselect | forecolor backcolor | alignleft aligncenter alignright alignjustify | bullist numlist | outdent indent blockquote | undo redo | link unlink image code | removeformat',\n          branding: false\n        }\n      }\n    },\n    mounted () {\n      tinymce.init({})\n    },\n    components: {Editor}\n  }\n</script>\n"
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
    "name": "flex",
    "label": "flex",
    "dir": "src/views/flex",
    "file": "src/views/flex/flex.vue",
    "lang": "vue",
    "lines": 125,
    "code": "<template>\n    <div>\n        <div>Flex 布局</div>\n        <div class=\"flex-demo\">\n            <div class=\"flex01\">\n                <div class=\"item01\">1</div>\n                <div class=\"item02\">2</div>\n                <div class=\"item03\">3</div>\n                <div class=\"item04\">4</div>\n            </div>\n            <div class=\"flex02\">\n                <div>1</div>\n                <div>2</div>\n                <div>3</div>\n                <div>4</div>\n            </div>\n            <div class=\"flex03\">\n                <div class=\"item01\">1</div>\n                <div class=\"item02\">2</div>\n                <div class=\"item03\">3</div>\n                <div class=\"item04\">4</div>\n            </div>\n            <div class=\"flex04\">\n                <div>1</div>\n                <div>2</div>\n                <div>3</div>\n                <div>4</div>\n            </div>\n        </div>\n    </div>\n</template>\n\n<script>\n  export default {\n    name: \"flex\",\n    created() {\n      console.log(this.setMethod())\n    },\n    methods: {\n      setMethod() {\n        var a = new Set()\n        a.add(2).add(23).add(2222).add(23).add(432)\n        a.delete(2)\n        return a\n      }\n    }\n  }\n</script>\n\n<style scoped lang=\"less\">\n    .colors(@color:black;@margin:10px;@backgroundColor:green){\n        color:@color;\n        margin:@margin;\n        background-color: @backgroundColor;\n    }\n    .mixin(dark; @color) {\n        color: darken(@color, 10%);\n    }\n    .mixin(light; @color) {\n        color: lighten(@color, 10%);"
  },
  {
    "name": "homepage",
    "label": "homepage",
    "dir": "src/views/homepage",
    "file": "src/views/homepage/homepage.vue",
    "lang": "vue",
    "lines": 184,
    "code": "<template>\n  <div class=\"homepage\">\n    这是测试\n    <div class=\"home-body\" flex=\"dir:bottom\">\n      <div class=\"home-content\">\n        hello this is testing scss\n      </div>\n      <div class=\"home-text\">\n        CHINA\n      </div>\n    </div>\n\n    <div class=\"form\" flex=\"main:center\" ref=\"form\">\n      <form class=\"home-form\" :model=\"form\" action=\"\" flex=\"dir:top\">\n        <div flex=\"dir:left\">姓名 <input type=\"text\" v-model=\"form.name\"></div>\n        <div flex=\"dir:left\">电话 <input type=\"text\" v-model=\"form.number\"></div>\n        性别\n        <div>\n          <input type=\"radio\" name=\"sex\" value=\"man\" id=\"man\" v-model=\"form.sex\">男\n          <input type=\"radio\" name=\"sex\" value=\"women\" id=\"women\" v-model=\"form.sex\">女\n        </div>\n\n        <select v-model=\"form.city\" name=\"\" id=\"\">\n          <option v-for=\"option in country\" :value=\"option.value\">{{option.city}}</option>\n        </select>\n      </form>\n    </div>\n  </div>\n</template>\n\n<script>\n\n  import {demo} from '../../utils/constant'\n  // import {fetchList} from '@/axios/index'\n\n  // import {getters} from '../../store/getter'\n  import axios from 'axios'\n  import {mapGetters} from 'vuex'\n\n\n  export default {\n    name: \"homepage\",\n    data() {\n      return {\n        message: 'Vue的生命周期',\n        country: [\n          {city: '江苏', value: '1'},\n          {city: '上海', value: '2'},\n          {city: '北京', value: '3'},\n          {city: '杭州', value: '4'},\n        ],\n        form: {\n          name: '顾佳炜',\n          number: 15202127436,\n          sex: 'man',\n          city: '1',\n        }\n      }\n\n    },"
  },
  {
    "name": "HelloWorld",
    "label": "HelloWorld",
    "dir": "src/components/HelloWorld.vue",
    "file": "src/components/HelloWorld.vue",
    "lang": "vue",
    "lines": 130,
    "code": "<template>\n  <div class=\"hello\">\n    <input type=\"file\" accept=\"images/*\"/>\n    <h1 @click=\"link\">{{ msg }}</h1>\n    <p>\n      For guide and recipes on how to configure / customize this project,<br>\n      check out the\n      <a href=\"https://cli.vuejs.org\" target=\"_blank\" rel=\"noopener\">vue-cli documentation</a>.\n    </p>\n    <h3>Installed CLI Plugins</h3>\n    <ul>\n      <li><a href=\"https://github.com/vuejs/vue-cli/tree/dev/packages/%40vue/cli-plugin-babel\" target=\"_blank\"\n             rel=\"noopener\">babel</a></li>\n      <li><a href=\"https://github.com/vuejs/vue-cli/tree/dev/packages/%40vue/cli-plugin-eslint\" target=\"_blank\"\n             rel=\"noopener\">eslint</a></li>\n    </ul>\n    <h3>Essential Links</h3>\n    <ul>\n      <li><a href=\"https://vuejs.org\" target=\"_blank\" rel=\"noopener\">Core Docs</a></li>\n      <li><a href=\"https://forum.vuejs.org\" target=\"_blank\" rel=\"noopener\">Forum</a></li>\n      <li><a href=\"https://chat.vuejs.org\" target=\"_blank\" rel=\"noopener\">Community Chat</a></li>\n      <li><a href=\"https://twitter.com/vuejs\" target=\"_blank\" rel=\"noopener\">Twitter</a></li>\n      <li><a href=\"https://news.vuejs.org\" target=\"_blank\" rel=\"noopener\">News</a></li>\n    </ul>\n    <h3>Ecosystem</h3>\n    <ul>\n      <li><a href=\"https://router.vuejs.org\" target=\"_blank\" rel=\"noopener\">vue-router</a></li>\n      <li><a href=\"https://vuex.vuejs.org\" target=\"_blank\" rel=\"noopener\">vuex</a></li>\n      <li><a href=\"https://github.com/vuejs/vue-devtools#vue-devtools\" target=\"_blank\"\n             rel=\"noopener\">vue-devtools</a></li>\n      <li><a href=\"https://vue-loader.vuejs.org\" target=\"_blank\" rel=\"noopener\">vue-loader</a></li>\n      <li><a href=\"https://github.com/vuejs/awesome-vue\" target=\"_blank\" rel=\"noopener\">awesome-vue</a></li>\n    </ul>\n\n    <div>\n      213\n    </div>\n  </div>\n</template>\n\n<script>\n  import utils from '@/utils/index'\n\n  export default {\n    name: 'HelloWorld',\n    data() {\n      return {\n        data: {\n          user_name: 'jim',\n          pass_word: 'admin123'\n        },\n        sort_data: [],\n        search_data: {\n          title: '',\n          sort_id: '',\n          read_type: '',\n          page: 1,\n          pageSize: 10\n        },\n      }"
  }
]

export default PROJECT_SOURCES

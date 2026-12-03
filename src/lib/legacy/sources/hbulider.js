/**
 * lib/legacy/sources/ · HBulider 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 HBulider，正文已在扫描阶段完成脱敏。
 * 共 7 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "HelloWorld",
    "label": "HelloWorld",
    "dir": "vue-uni-app/src/components/HelloWorld.vue",
    "file": "vue-uni-app/src/components/HelloWorld.vue",
    "lang": "vue",
    "lines": 58,
    "code": "<template>\n  <div class=\"hello\">\n    <h1>{{ msg }}</h1>\n    <p>\n      For a guide and recipes on how to configure / customize this project,<br>\n      check out the\n      <a href=\"https://cli.vuejs.org\" target=\"_blank\" rel=\"noopener\">vue-cli documentation</a>.\n    </p>\n    <h3>Installed CLI Plugins</h3>\n    <ul>\n      <li><a href=\"https://github.com/vuejs/vue-cli/tree/dev/packages/%40vue/cli-plugin-babel\" target=\"_blank\" rel=\"noopener\">babel</a></li>\n    </ul>\n    <h3>Essential Links</h3>\n    <ul>\n      <li><a href=\"https://vuejs.org\" target=\"_blank\" rel=\"noopener\">Core Docs</a></li>\n      <li><a href=\"https://forum.vuejs.org\" target=\"_blank\" rel=\"noopener\">Forum</a></li>\n      <li><a href=\"https://chat.vuejs.org\" target=\"_blank\" rel=\"noopener\">Community Chat</a></li>\n      <li><a href=\"https://twitter.com/vuejs\" target=\"_blank\" rel=\"noopener\">Twitter</a></li>\n      <li><a href=\"https://news.vuejs.org\" target=\"_blank\" rel=\"noopener\">News</a></li>\n    </ul>\n    <h3>Ecosystem</h3>\n    <ul>\n      <li><a href=\"https://router.vuejs.org\" target=\"_blank\" rel=\"noopener\">vue-router</a></li>\n      <li><a href=\"https://vuex.vuejs.org\" target=\"_blank\" rel=\"noopener\">vuex</a></li>\n      <li><a href=\"https://github.com/vuejs/vue-devtools#vue-devtools\" target=\"_blank\" rel=\"noopener\">vue-devtools</a></li>\n      <li><a href=\"https://vue-loader.vuejs.org\" target=\"_blank\" rel=\"noopener\">vue-loader</a></li>\n      <li><a href=\"https://github.com/vuejs/awesome-vue\" target=\"_blank\" rel=\"noopener\">awesome-vue</a></li>\n    </ul>\n  </div>\n</template>\n\n<script>\nexport default {\n  name: 'HelloWorld',\n  props: {\n    msg: String\n  }\n}\n</script>\n\n<!-- Add \"scoped\" attribute to limit CSS to this component only -->\n<style scoped>\nh3 {\n  margin: 40px 0 0;\n}\nul {\n  list-style-type: none;\n  padding: 0;\n}\nli {\n  display: inline-block;\n  margin: 0 10px;\n}\na {\n  color: #42b983;\n}\n</style>\n"
  },
  {
    "name": "uni-app-ios",
    "label": "uni app ios（子工程）",
    "dir": "uni-app-ios",
    "file": "uni-app-ios/components/mpvueGestureLock/index.vue",
    "lang": "vue",
    "lines": 139,
    "code": "<template>\r\n\t<view class=\"gesture-lock\" :class=\"{error:error}\" :style=\"{width: containerWidth +'rpx', height:containerWidth +'rpx'}\"\r\n\t @touchstart.stop=\"onTouchStart\" @touchmove.stop=\"onTouchMove\" @touchend.stop=\"onTouchEnd\">\r\n\t\t<!-- 同级 v-for 的 key 重复会有问题，需要套一层。 -->\r\n\t\t<!-- 9 个圆 -->\r\n\t\t<view>\r\n\t\t\t<view v-for=\"(item,i) in circleArray\" :key=\"i\" class=\"cycle\" :class=\"{check:item.check}\" :style=\"{left:item.style.left,top:item.style.top,width:item.style.width,height:item.style.width}\">\r\n\t\t\t</view>\r\n\t\t</view>\r\n\t\t<view>\r\n\t\t\t<!-- 已激活锁之间的线段 -->\r\n\t\t\t<view v-for=\"(item,i) in lineArray\" :key=\"i\" class=\"line\" :style=\"{left:item.activeLeft,top:item.activeTop,width:item.activeWidth,'-webkit-transform':'rotate('+item.activeRotate+')',transform:'rotate('+item.activeRotate+')'}\">\r\n\t\t\t</view>\r\n\t\t</view>\r\n\t\t<!-- 最后一个激活的锁与当前位置之间的线段 -->\r\n\t\t<view class=\"line\" :style=\"{left:activeLine.activeLeft,top:activeLine.activeTop,width:activeLine.activeWidth,'-webkit-transform':'rotate('+activeLine.activeRotate+')',transform:'rotate('+activeLine.activeRotate+')'}\">\r\n\t\t</view>\r\n\t</view>\r\n</template>\r\n<script>\r\n\timport GestureLock from './gestureLock';\r\n\r\n\texport default {\r\n\t\tname: 'index',\r\n\t\tprops: {\r\n\t\t\t/**\r\n\t\t\t * 容器宽度\r\n\t\t\t */\r\n\t\t\tcontainerWidth: {\r\n\t\t\t\ttype: [Number, String],\r\n\t\t\t\tdefault: 0\r\n\t\t\t},\r\n\t\t\t/**\r\n\t\t\t * 圆的半径\r\n\t\t\t */\r\n\t\t\tcycleRadius: {\r\n\t\t\t\ttype: [Number, String],\r\n\t\t\t\tdefault: 0\r\n\t\t\t},\r\n\t\t\t/**\r\n\t\t\t * 已设定的密码\r\n\t\t\t */\r\n\t\t\tpassword: {\r\n\t\t\t\ttype: Array,\r\n\t\t\t\tdefault () {\r\n\t\t\t\t\treturn []\r\n\t\t\t\t}\r\n\t\t\t},\r\n\t\t},\r\n\t\tdata() {\r\n\t\t\treturn {\r\n\t\t\t\tgestureLock: {}, // 锁对象\r\n\t\t\t\tcircleArray: [], // 圆对象数组\r\n\t\t\t\tlineArray: [], // 已激活锁之间的线段\r\n\t\t\t\tactiveLine: {}, // 最后一个激活的锁与当前位置之间的线段\r\n\t\t\t\terror: false\r\n\t\t\t}\r\n\t\t},\r\n\t\tmethods: {\r\n\t\t\tonTouchStart(e) {\r"
  },
  {
    "name": "vue-element-app",
    "label": "vue element app（子工程）",
    "dir": "vue-element-app",
    "file": "vue-element-app/src/index.html",
    "lang": "html",
    "lines": 13,
    "code": "<!DOCTYPE html>\n<html lang=\"en\">\n\n<head>\n  <meta charset=\"utf-8\">\n  <title>element-starter</title>\n</head>\n\n<body>\n  <div id=\"app\"></div>\n</body>\n\n</html>"
  },
  {
    "name": "vue-uni-app",
    "label": "vue uni app（子工程）",
    "dir": "vue-uni-app",
    "file": "vue-uni-app/src/views/HomePage/index.vue",
    "lang": "vue",
    "lines": 225,
    "code": "<template>\r\n\t<div>\r\n\t\t<el-button type=\"primary\">主要按钮</el-button>\r\n\t\t<el-table :data=\"tableData\" border style=\"width: 100%\">\r\n\t\t\t<div v-for=\"(item,index) in tableHeader\" :key='index'>\r\n\t\t\t\t<el-table-column v-if=\"!item.edit\" :fixed='item.fixed' :prop=\"item.prop\" :width=\"item.width\"\r\n\t\t\t\t\t:label=\"item.label\" />\r\n\t\t\t\t<el-table-column v-else :fixed='item.fixed' :prop=\"item.prop\" :width=\"item.width\" :label=\"item.label\">\r\n\t\t\t\t\t<template slot-scope=\"scope\">\r\n\t\t\t\t\t\t<el-button v-for=\"(i,index) in item.button\" @click=\"handleClick(scope.row,i.methods)\"\r\n\t\t\t\t\t\t\t:key='index' :type=\"i.type\" :size=\"i.size\">\r\n\t\t\t\t\t\t\t{{i.label}}\r\n\t\t\t\t\t\t</el-button>\r\n\t\t\t\t\t</template>\r\n\t\t\t\t</el-table-column>\r\n\t\t\t</div>\r\n\t\t</el-table>\r\n\t\t<el-dialog title=\"提示\" :visible.sync=\"dialogVisible\" width=\"60%\" :before-close=\"handleClose\">\r\n\t\t\t<el-form ref=\"form\" :model=\"form\" label-width=\"80px\">\r\n\t\t\t\t<el-form-item label=\"活动名称\">\r\n\t\t\t\t\t<el-input v-model=\"form.name\"></el-input>\r\n\t\t\t\t</el-form-item>\r\n\t\t\t\t<el-form-item label=\"活动区域\">\r\n\t\t\t\t\t<el-select v-model=\"form.region\" placeholder=\"请选择活动区域\">\r\n\t\t\t\t\t\t<el-option label=\"区域一\" value=\"shanghai\"></el-option>\r\n\t\t\t\t\t\t<el-option label=\"区域二\" value=\"beijing\"></el-option>\r\n\t\t\t\t\t</el-select>\r\n\t\t\t\t</el-form-item>\r\n\t\t\t\t<el-form-item label=\"活动时间\">\r\n\t\t\t\t\t<el-col :span=\"11\">\r\n\t\t\t\t\t\t<el-date-picker type=\"date\" value-format='yyyy-MM-DD' format='yyyy-MM-DD' placeholder=\"选择日期\"\r\n\t\t\t\t\t\t\tv-model=\"form.date1\" style=\"width: 100%;\">\r\n\t\t\t\t\t\t</el-date-picker>\r\n\t\t\t\t\t</el-col>\r\n\t\t\t\t\t<el-col class=\"line\" :span=\"2\">-</el-col>\r\n\t\t\t\t\t<el-col :span=\"11\">\r\n\t\t\t\t\t\t<el-time-picker placeholder=\"选择时间\" value-format='HH:mm:ss' format='HH:mm:ss'\r\n\t\t\t\t\t\t\tv-model=\"form.date2\" style=\"width: 100%;\"></el-time-picker>\r\n\t\t\t\t\t</el-col>\r\n\t\t\t\t</el-form-item>\r\n\t\t\t\t<el-form-item label=\"即时配送\">\r\n\t\t\t\t\t<el-switch v-model=\"form.delivery\"></el-switch>\r\n\t\t\t\t</el-form-item>\r\n\t\t\t\t<el-form-item label=\"活动性质\">\r\n\t\t\t\t\t<el-checkbox-group v-model=\"form.type\">\r\n\t\t\t\t\t\t<el-checkbox label=\"美食/餐厅线上活动\" name=\"type\"></el-checkbox>\r\n\t\t\t\t\t\t<el-checkbox label=\"地推活动\" name=\"type\"></el-checkbox>\r\n\t\t\t\t\t\t<el-checkbox label=\"线下主题活动\" name=\"type\"></el-checkbox>\r\n\t\t\t\t\t\t<el-checkbox label=\"单纯品牌曝光\" name=\"type\"></el-checkbox>\r\n\t\t\t\t\t</el-checkbox-group>\r\n\t\t\t\t</el-form-item>\r\n\t\t\t\t<el-form-item label=\"特殊资源\">\r\n\t\t\t\t\t<el-radio-group v-model=\"form.resource\">\r\n\t\t\t\t\t\t<el-radio label=\"线上品牌商赞助\"></el-radio>\r\n\t\t\t\t\t\t<el-radio label=\"线下场地免费\"></el-radio>\r\n\t\t\t\t\t</el-radio-group>\r\n\t\t\t\t</el-form-item>\r\n\t\t\t\t<el-form-item label=\"活动形式\">\r\n\t\t\t\t\t<el-input type=\"textarea\" v-model=\"form.desc\"></el-input>\r\n\t\t\t\t</el-form-item>\r"
  },
  {
    "name": "uni-app-ios",
    "label": "uni app ios",
    "dir": "uni-app-ios",
    "file": "uni-app-ios/components/mpvueGestureLock/index.vue",
    "lang": "vue",
    "lines": 139,
    "code": "<template>\r\n\t<view class=\"gesture-lock\" :class=\"{error:error}\" :style=\"{width: containerWidth +'rpx', height:containerWidth +'rpx'}\"\r\n\t @touchstart.stop=\"onTouchStart\" @touchmove.stop=\"onTouchMove\" @touchend.stop=\"onTouchEnd\">\r\n\t\t<!-- 同级 v-for 的 key 重复会有问题，需要套一层。 -->\r\n\t\t<!-- 9 个圆 -->\r\n\t\t<view>\r\n\t\t\t<view v-for=\"(item,i) in circleArray\" :key=\"i\" class=\"cycle\" :class=\"{check:item.check}\" :style=\"{left:item.style.left,top:item.style.top,width:item.style.width,height:item.style.width}\">\r\n\t\t\t</view>\r\n\t\t</view>\r\n\t\t<view>\r\n\t\t\t<!-- 已激活锁之间的线段 -->\r\n\t\t\t<view v-for=\"(item,i) in lineArray\" :key=\"i\" class=\"line\" :style=\"{left:item.activeLeft,top:item.activeTop,width:item.activeWidth,'-webkit-transform':'rotate('+item.activeRotate+')',transform:'rotate('+item.activeRotate+')'}\">\r\n\t\t\t</view>\r\n\t\t</view>\r\n\t\t<!-- 最后一个激活的锁与当前位置之间的线段 -->\r\n\t\t<view class=\"line\" :style=\"{left:activeLine.activeLeft,top:activeLine.activeTop,width:activeLine.activeWidth,'-webkit-transform':'rotate('+activeLine.activeRotate+')',transform:'rotate('+activeLine.activeRotate+')'}\">\r\n\t\t</view>\r\n\t</view>\r\n</template>\r\n<script>\r\n\timport GestureLock from './gestureLock';\r\n\r\n\texport default {\r\n\t\tname: 'index',\r\n\t\tprops: {\r\n\t\t\t/**\r\n\t\t\t * 容器宽度\r\n\t\t\t */\r\n\t\t\tcontainerWidth: {\r\n\t\t\t\ttype: [Number, String],\r\n\t\t\t\tdefault: 0\r\n\t\t\t},\r\n\t\t\t/**\r\n\t\t\t * 圆的半径\r\n\t\t\t */\r\n\t\t\tcycleRadius: {\r\n\t\t\t\ttype: [Number, String],\r\n\t\t\t\tdefault: 0\r\n\t\t\t},\r\n\t\t\t/**\r\n\t\t\t * 已设定的密码\r\n\t\t\t */\r\n\t\t\tpassword: {\r\n\t\t\t\ttype: Array,\r\n\t\t\t\tdefault () {\r\n\t\t\t\t\treturn []\r\n\t\t\t\t}\r\n\t\t\t},\r\n\t\t},\r\n\t\tdata() {\r\n\t\t\treturn {\r\n\t\t\t\tgestureLock: {}, // 锁对象\r\n\t\t\t\tcircleArray: [], // 圆对象数组\r\n\t\t\t\tlineArray: [], // 已激活锁之间的线段\r\n\t\t\t\tactiveLine: {}, // 最后一个激活的锁与当前位置之间的线段\r\n\t\t\t\terror: false\r\n\t\t\t}\r\n\t\t},\r\n\t\tmethods: {\r\n\t\t\tonTouchStart(e) {\r"
  },
  {
    "name": "vue-element-app",
    "label": "vue element app",
    "dir": "vue-element-app",
    "file": "vue-element-app/src/index.html",
    "lang": "html",
    "lines": 13,
    "code": "<!DOCTYPE html>\n<html lang=\"en\">\n\n<head>\n  <meta charset=\"utf-8\">\n  <title>element-starter</title>\n</head>\n\n<body>\n  <div id=\"app\"></div>\n</body>\n\n</html>"
  },
  {
    "name": "vue-uni-app",
    "label": "vue uni app",
    "dir": "vue-uni-app",
    "file": "vue-uni-app/src/views/HomePage/index.vue",
    "lang": "vue",
    "lines": 225,
    "code": "<template>\r\n\t<div>\r\n\t\t<el-button type=\"primary\">主要按钮</el-button>\r\n\t\t<el-table :data=\"tableData\" border style=\"width: 100%\">\r\n\t\t\t<div v-for=\"(item,index) in tableHeader\" :key='index'>\r\n\t\t\t\t<el-table-column v-if=\"!item.edit\" :fixed='item.fixed' :prop=\"item.prop\" :width=\"item.width\"\r\n\t\t\t\t\t:label=\"item.label\" />\r\n\t\t\t\t<el-table-column v-else :fixed='item.fixed' :prop=\"item.prop\" :width=\"item.width\" :label=\"item.label\">\r\n\t\t\t\t\t<template slot-scope=\"scope\">\r\n\t\t\t\t\t\t<el-button v-for=\"(i,index) in item.button\" @click=\"handleClick(scope.row,i.methods)\"\r\n\t\t\t\t\t\t\t:key='index' :type=\"i.type\" :size=\"i.size\">\r\n\t\t\t\t\t\t\t{{i.label}}\r\n\t\t\t\t\t\t</el-button>\r\n\t\t\t\t\t</template>\r\n\t\t\t\t</el-table-column>\r\n\t\t\t</div>\r\n\t\t</el-table>\r\n\t\t<el-dialog title=\"提示\" :visible.sync=\"dialogVisible\" width=\"60%\" :before-close=\"handleClose\">\r\n\t\t\t<el-form ref=\"form\" :model=\"form\" label-width=\"80px\">\r\n\t\t\t\t<el-form-item label=\"活动名称\">\r\n\t\t\t\t\t<el-input v-model=\"form.name\"></el-input>\r\n\t\t\t\t</el-form-item>\r\n\t\t\t\t<el-form-item label=\"活动区域\">\r\n\t\t\t\t\t<el-select v-model=\"form.region\" placeholder=\"请选择活动区域\">\r\n\t\t\t\t\t\t<el-option label=\"区域一\" value=\"shanghai\"></el-option>\r\n\t\t\t\t\t\t<el-option label=\"区域二\" value=\"beijing\"></el-option>\r\n\t\t\t\t\t</el-select>\r\n\t\t\t\t</el-form-item>\r\n\t\t\t\t<el-form-item label=\"活动时间\">\r\n\t\t\t\t\t<el-col :span=\"11\">\r\n\t\t\t\t\t\t<el-date-picker type=\"date\" value-format='yyyy-MM-DD' format='yyyy-MM-DD' placeholder=\"选择日期\"\r\n\t\t\t\t\t\t\tv-model=\"form.date1\" style=\"width: 100%;\">\r\n\t\t\t\t\t\t</el-date-picker>\r\n\t\t\t\t\t</el-col>\r\n\t\t\t\t\t<el-col class=\"line\" :span=\"2\">-</el-col>\r\n\t\t\t\t\t<el-col :span=\"11\">\r\n\t\t\t\t\t\t<el-time-picker placeholder=\"选择时间\" value-format='HH:mm:ss' format='HH:mm:ss'\r\n\t\t\t\t\t\t\tv-model=\"form.date2\" style=\"width: 100%;\"></el-time-picker>\r\n\t\t\t\t\t</el-col>\r\n\t\t\t\t</el-form-item>\r\n\t\t\t\t<el-form-item label=\"即时配送\">\r\n\t\t\t\t\t<el-switch v-model=\"form.delivery\"></el-switch>\r\n\t\t\t\t</el-form-item>\r\n\t\t\t\t<el-form-item label=\"活动性质\">\r\n\t\t\t\t\t<el-checkbox-group v-model=\"form.type\">\r\n\t\t\t\t\t\t<el-checkbox label=\"美食/餐厅线上活动\" name=\"type\"></el-checkbox>\r\n\t\t\t\t\t\t<el-checkbox label=\"地推活动\" name=\"type\"></el-checkbox>\r\n\t\t\t\t\t\t<el-checkbox label=\"线下主题活动\" name=\"type\"></el-checkbox>\r\n\t\t\t\t\t\t<el-checkbox label=\"单纯品牌曝光\" name=\"type\"></el-checkbox>\r\n\t\t\t\t\t</el-checkbox-group>\r\n\t\t\t\t</el-form-item>\r\n\t\t\t\t<el-form-item label=\"特殊资源\">\r\n\t\t\t\t\t<el-radio-group v-model=\"form.resource\">\r\n\t\t\t\t\t\t<el-radio label=\"线上品牌商赞助\"></el-radio>\r\n\t\t\t\t\t\t<el-radio label=\"线下场地免费\"></el-radio>\r\n\t\t\t\t\t</el-radio-group>\r\n\t\t\t\t</el-form-item>\r\n\t\t\t\t<el-form-item label=\"活动形式\">\r\n\t\t\t\t\t<el-input type=\"textarea\" v-model=\"form.desc\"></el-input>\r\n\t\t\t\t</el-form-item>\r"
  }
]

export default PROJECT_SOURCES

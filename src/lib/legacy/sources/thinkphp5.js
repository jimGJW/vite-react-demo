/**
 * lib/legacy/sources/ · ThinkPHP5 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 ThinkPHP5，正文已在扫描阶段完成脱敏。
 * 共 3 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "index",
    "label": "首页 / 工作台",
    "dir": "application/index",
    "file": "application/index/view/Index/index.html",
    "lang": "html",
    "lines": 325,
    "code": "<!DOCTYPE html>\r\n<html>\r\n<head>\r\n  <meta charset=\"utf-8\">\r\n  <title>商品特性智能辅助画像管理平台</title>\r\n  <meta name=\"renderer\" content=\"webkit\">\r\n  <meta http-equiv=\"X-UA-Compatible\" content=\"IE=edge,chrome=1\">\r\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=0\">\r\n  <link rel=\"stylesheet\" href=\"__PUBLIC__layui/css/layui.css\" media=\"all\">\r\n  <link rel=\"stylesheet\" href=\"__PUBLIC__style/admin.css\" media=\"all\">\r\n  <script type=\"text/javascript\" src=\"__PUBLIC__Js/jquery-2.0.3.min.js\"></script>\r\n  <script>\r\n  $(document).ready(function(){\r\n      var a=$('#LAY-system-side-menu').children(\"li:eq(0)\").children(\"dl:eq(0)\").children(\"dd:eq(0)\").children(\"a:eq(0)\").attr('lay-href');\r\n      $('#aaa').attr('src',a);\r\n      $('#bbb').attr('lay-attr',a);\r\n      $('#bbb').attr('lay-id',a);\r\n      \r\n    });\r\n    $(function(){\r\n      var b=$('#LAY-system-side-menu').children(\"li:eq(0)\");\r\n      var bb=$(b).addClass(\"layui-nav-itemed\");\r\n      var c=$('#LAY-system-side-menu').children(\"li:eq(0)\").children(\"dl:eq(0)\").children(\"dd:eq(0)\");\r\n      var cc=$(c).addClass(\"layui-this\");\r\n      \r\n    });\r\nfunction xianshi() {\r\n      $(\"#layui-layer-shade7\").css(\"display\",\"block\");\r\n      $(\"#layui-layer7\").css(\"display\",\"block\");\r\n      \r\n      \r\n    }\r\n    function yinying(){\r\n      $(\"#layui-layer-shade7\").css(\"display\",\"none\");\r\n      $(\"#layui-layer7\").css(\"display\",\"none\");\r\n      $(\"#xiugaimima\").css(\"display\",\"none\");\r\n  $('input[name=\"oldpwd\"]').val(\"\");\r\n  $('input[name=\"newpwd\"]').val(\"\");\r\n  $('input[name=\"renewpwd\"]').val(\"\");\r\n    }\r\n    function xiugai(){\r\n      $(\"#xiugaimima\").css(\"display\",\"block\");\r\n    }\r\n\r\nfunction quxiao(){\r\n  $(\"#xiugaimima\").css(\"display\",\"none\");\r\n  $('input[name=\"oldpwd\"]').val(\"\");\r\n  $('input[name=\"newpwd\"]').val(\"\");\r\n  $('input[name=\"renewpwd\"]').val(\"\");\r\n  // $(\"#layui-layer-shade7\").css(\"display\",\"none\");\r\n  // $(\"#layui-layer7\").css(\"display\",\"none\");\r\n}\r\n</script>\r\n<style type=\"text/css\" media=\"screen\">\r\n .layui-form-label {\r\n  float: left;\r\n  display: block;\r\n  padding: 9px 5px;\r\n  width: 70px;\r\n  font-weight: 400;\r"
  },
  {
    "name": "thinkphp",
    "label": "thinkphp（子工程）",
    "dir": "thinkphp",
    "file": "thinkphp/library/think/Config.php",
    "lang": "php",
    "lines": 215,
    "code": "<?php\r\n// +----------------------------------------------------------------------\r\n// | ThinkPHP [ WE CAN DO IT JUST THINK ]\r\n// +----------------------------------------------------------------------\r\n// | Copyright (c) 2006~2018 http://thinkphp.cn All rights reserved.\r\n// +----------------------------------------------------------------------\r\n// | Licensed ( http://www.apache.org/licenses/LICENSE-2.0 )\r\n// +----------------------------------------------------------------------\r\n// | Author: liu21st <liu21st@gmail.com>\r\n// +----------------------------------------------------------------------\r\n\r\nnamespace think;\r\n\r\nclass Config\r\n{\r\n    /**\r\n     * @var array 配置参数\r\n     */\r\n    private static $config = [];\r\n\r\n    /**\r\n     * @var string 参数作用域\r\n     */\r\n    private static $range = '_sys_';\r\n\r\n    /**\r\n     * 设定配置参数的作用域\r\n     * @access public\r\n     * @param  string $range 作用域\r\n     * @return void\r\n     */\r\n    public static function range($range)\r\n    {\r\n        self::$range = $range;\r\n\r\n        if (!isset(self::$config[$range])) self::$config[$range] = [];\r\n    }\r\n\r\n    /**\r\n     * 解析配置文件或内容\r\n     * @access public\r\n     * @param  string $config 配置文件路径或内容\r\n     * @param  string $type   配置解析类型\r\n     * @param  string $name   配置名（如设置即表示二级配置）\r\n     * @param  string $range  作用域\r\n     * @return mixed\r\n     */\r\n    public static function parse($config, $type = '', $name = '', $range = '')\r\n    {\r\n        $range = $range ?: self::$range;\r\n\r\n        if (empty($type)) $type = pathinfo($config, PATHINFO_EXTENSION);\r\n\r\n        $class = false !== strpos($type, '\\\\') ?\r\n            $type :\r\n            '\\\\think\\\\config\\\\driver\\\\' . ucwords($type);\r\n\r\n        return self::set((new $class())->parse($config), $name, $range);\r\n    }\r\n\r"
  },
  {
    "name": "thinkphp",
    "label": "thinkphp",
    "dir": "thinkphp",
    "file": "thinkphp/library/think/Config.php",
    "lang": "php",
    "lines": 215,
    "code": "<?php\r\n// +----------------------------------------------------------------------\r\n// | ThinkPHP [ WE CAN DO IT JUST THINK ]\r\n// +----------------------------------------------------------------------\r\n// | Copyright (c) 2006~2018 http://thinkphp.cn All rights reserved.\r\n// +----------------------------------------------------------------------\r\n// | Licensed ( http://www.apache.org/licenses/LICENSE-2.0 )\r\n// +----------------------------------------------------------------------\r\n// | Author: liu21st <liu21st@gmail.com>\r\n// +----------------------------------------------------------------------\r\n\r\nnamespace think;\r\n\r\nclass Config\r\n{\r\n    /**\r\n     * @var array 配置参数\r\n     */\r\n    private static $config = [];\r\n\r\n    /**\r\n     * @var string 参数作用域\r\n     */\r\n    private static $range = '_sys_';\r\n\r\n    /**\r\n     * 设定配置参数的作用域\r\n     * @access public\r\n     * @param  string $range 作用域\r\n     * @return void\r\n     */\r\n    public static function range($range)\r\n    {\r\n        self::$range = $range;\r\n\r\n        if (!isset(self::$config[$range])) self::$config[$range] = [];\r\n    }\r\n\r\n    /**\r\n     * 解析配置文件或内容\r\n     * @access public\r\n     * @param  string $config 配置文件路径或内容\r\n     * @param  string $type   配置解析类型\r\n     * @param  string $name   配置名（如设置即表示二级配置）\r\n     * @param  string $range  作用域\r\n     * @return mixed\r\n     */\r\n    public static function parse($config, $type = '', $name = '', $range = '')\r\n    {\r\n        $range = $range ?: self::$range;\r\n\r\n        if (empty($type)) $type = pathinfo($config, PATHINFO_EXTENSION);\r\n\r\n        $class = false !== strpos($type, '\\\\') ?\r\n            $type :\r\n            '\\\\think\\\\config\\\\driver\\\\' . ucwords($type);\r\n\r\n        return self::set((new $class())->parse($config), $name, $range);\r\n    }\r\n\r"
  }
]

export default PROJECT_SOURCES

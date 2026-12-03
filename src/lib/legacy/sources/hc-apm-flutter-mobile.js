/**
 * lib/legacy/sources/ · hc-apm-flutter-mobile 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 hc-apm-flutter-mobile，正文已在扫描阶段完成脱敏。
 * 共 6 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "flash",
    "label": "flash",
    "dir": "lib/flash",
    "file": "lib/flash/index.dart",
    "lang": "dart",
    "lines": 73,
    "code": "import 'package:flash/flash.dart';\nimport 'package:flutter/material.dart';\n\nclass FlashFactory {\n  static void showCenterFlash(BuildContext context, String content) {\n    showFlash(\n      context: context,\n      duration: Duration(seconds: 5),\n      builder: (_, controller) {\n        return Flash(\n          controller: controller,\n          backgroundColor: Colors.black87,\n          borderRadius: BorderRadius.circular(8.0),\n          //borderColor: Colors.blue,\n          position: null,\n          style: null,\n          alignment: Alignment.center,\n          enableDrag: false,\n          onTap: () => controller.dismiss(),\n          child: Padding(\n            padding: const EdgeInsets.all(12.0),\n            child: DefaultTextStyle(\n              style: TextStyle(color: Colors.white),\n              child: Text(\n                content,\n              ),\n            ),\n          ),\n        );\n      },\n    ).then((_) {\n      if (_ != null) {\n        print('flash====================');\n        print(_);\n      }\n    });\n  }\n\n  static void showErrorFlash(BuildContext context, String content) {\n    showFlash(\n      context: context,\n      duration: Duration(seconds: 5),\n      builder: (_, controller) {\n        return Flash(\n          controller: controller,\n          backgroundColor: Colors.white,\n          borderRadius: BorderRadius.circular(8.0),\n          borderColor: Colors.blue[50],\n          position: null,\n          style: null,\n          alignment: Alignment.topCenter,\n          enableDrag: false,\n          onTap: () => controller.dismiss(),\n          child: Padding(\n            padding: const EdgeInsets.all(12.0),\n            child: DefaultTextStyle(\n              style: TextStyle(color: Colors.red[100]),\n              child: Text(\n                content,\n              ),"
  },
  {
    "name": "generated",
    "label": "generated",
    "dir": "lib/generated",
    "file": "lib/generated/l10n.dart",
    "lang": "dart",
    "lines": 248,
    "code": "// GENERATED CODE - DO NOT MODIFY BY HAND\nimport 'package:flutter/material.dart';\nimport 'package:intl/intl.dart';\nimport 'intl/messages_all.dart';\n\n// **************************************************************************\n// Generator: Flutter Intl IDE plugin\n// Made by Localizely\n// **************************************************************************\n\n// ignore_for_file: non_constant_identifier_names, lines_longer_than_80_chars\n// ignore_for_file: join_return_with_assignment, prefer_final_in_for_each\n// ignore_for_file: avoid_redundant_argument_values\n\nclass S {\n  S();\n  \n  static S current;\n  \n  static const AppLocalizationDelegate delegate =\n    AppLocalizationDelegate();\n\n  static Future<S> load(Locale locale) {\n    final name = (locale.countryCode?.isEmpty ?? false) ? locale.languageCode : locale.toString();\n    final localeName = Intl.canonicalizedLocale(name); \n    return initializeMessages(localeName).then((_) {\n      Intl.defaultLocale = localeName;\n      S.current = S();\n      \n      return S.current;\n    });\n  } \n\n  static S of(BuildContext context) {\n    return Localizations.of<S>(context, S);\n  }\n\n  /// `This is a route page`\n  String get routePage {\n    return Intl.message(\n      'This is a route page',\n      name: 'routePage',\n      desc: '',\n      args: [],\n    );\n  }\n\n  /// `welcome {name}`\n  String welcome(Object name) {\n    return Intl.message(\n      'welcome $name',\n      name: 'welcome',\n      desc: '',\n      args: [name],\n    );\n  }\n\n  /// `This is a scaffold with {intl}、{provider}、{local}integrated into`\n  String guide(Object provider, Object intl, Object local) {\n    return Intl.message("
  },
  {
    "name": "localStorage",
    "label": "localStorage",
    "dir": "lib/localStorage",
    "file": "lib/localStorage/storage.dart",
    "lang": "dart",
    "lines": 61,
    "code": "import 'dart:ui';\n\nimport 'package:hc_apm_flutter_mobile/config/keys.dart';\nimport 'package:hc_apm_flutter_mobile/generated/l10n.dart';\nimport 'package:intl/intl.dart';\nimport 'package:shared_preferences/shared_preferences.dart';\n\nclass Storage {\n  static SharedPreferences storage;\n\n  static init() async {\n    storage = await SharedPreferences.getInstance();\n    initKeys();\n    initAliasList();\n    initServer();\n  }\n\n  static initAliasList() {\n    List<String> aliasSetted = Storage.storage.getStringList(Keys.aliasList);\n    if (aliasSetted == null) {\n      Storage.storage.setStringList(Keys.aliasList, []);\n    }\n  }\n\n  static initLocale() {\n    List<String> _l = Storage.storage.getStringList(Keys.locale);\n    if (_l == null) {\n      String _locale = Intl.getCurrentLocale();\n      List<String> _lan = _locale.split('_');\n      S.load(Locale(_lan.first, _lan.last));\n      Storage.storage.setStringList(Keys.locale, _lan);\n    } else {\n      S.load(Locale(_l.first, _l.last));\n    }\n  }\n\n  static getToken() {\n    int _stamp = Storage.storage.getInt(Keys.timeStamp);\n    String _token = Storage.storage.getString(Keys.token);\n    if (_token == null) return null;\n    DateTime _now = DateTime.now();\n    DateTime _before = DateTime.fromMillisecondsSinceEpoch(_stamp);\n    Duration _duration = _now.difference(_before);\n    if (_duration.inHours > 24) {\n      Storage.storage.setString(Keys.token, '');\n      Storage.storage.setInt(Keys.timeStamp, 0);\n      return null;\n    }\n    return _token;\n  }\n\n  static void initServer() {\n    bool val = Storage.storage.getBool(Keys.serverPicked);\n    if (val == null) {\n      Storage.storage.setBool(Keys.serverPicked, false);\n    }\n  }\n\n  static void initKeys() {}\n}"
  },
  {
    "name": "page",
    "label": "page",
    "dir": "lib/page",
    "file": "lib/page/apmview/circleMenu/index.dart",
    "lang": "dart",
    "lines": 263,
    "code": "import 'dart:convert';\n\nimport 'package:barcode_scan/barcode_scan.dart';\nimport 'package:circular_menu/circular_menu.dart';\nimport 'package:flutter/material.dart';\nimport 'package:flutter_inappwebview/flutter_inappwebview.dart';\nimport 'package:flutter_sound/public/flutter_sound_player.dart';\nimport 'package:hc_apm_flutter_mobile/config/keys.dart';\nimport 'package:hc_apm_flutter_mobile/generated/l10n.dart';\nimport 'package:hc_apm_flutter_mobile/localStorage/storage.dart' as lStorage;\nimport 'package:hc_apm_flutter_mobile/localStorage/temp_global.dart';\nimport 'package:hc_apm_flutter_mobile/provider/jpush_model.dart';\nimport 'package:flutter_sound/flutter_sound.dart';\nimport 'package:hc_apm_flutter_mobile/utils/utils.dart';\n\nFlutterSoundPlayer player = GlobalStorage.player;\n\nclass CricleMenu extends StatelessWidget {\n  final JPushWrapped model;\n  final InAppWebViewController _controller;\n  final BuildContext context;\n  final List<String> uids =\n      lStorage.Storage.storage.getStringList(Keys.aliasList);\n\n  CricleMenu(this._controller, this.context, this.model, {Key key})\n      : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    List<String> notificationList = [];\n    if (uids.isNotEmpty) {\n      notificationList =\n          lStorage.Storage.storage.getStringList(uids.elementAt(0)) ?? [];\n    }\n    if (model.openNotification.keys.length > 0 &&\n        !model.openNotification['load']) {\n      model.openNotification['load'] = true;\n      _controller.loadUrl(\n          urlRequest: URLRequest(\n              url: Uri.parse(\n                  '${Keys.domain}/wx/${model.openNotification['extras']['path']}')));\n    }\n    return CircularMenu(\n      alignment: Alignment.bottomRight,\n      toggleButtonColor: Color.fromRGBO(0, 185, 230, 1),\n      items: [\n        CircularMenuItem(\n            icon: Icons.home,\n            color: Color.fromRGBO(247, 113, 140, 1),\n            onTap: () {\n              if (_controller != null) {\n                _controller.loadUrl(\n                    urlRequest:\n                        URLRequest(url: Uri.parse('${Keys.domain}/wx/')));\n              }\n            }),\n        CircularMenuItem(\n            icon: Icons.filter_center_focus,\n            color: Colors.blue,\n            onTap: () async {"
  },
  {
    "name": "provider",
    "label": "provider",
    "dir": "lib/provider",
    "file": "lib/provider/jpush_model.dart",
    "lang": "dart",
    "lines": 148,
    "code": "import 'dart:convert';\nimport 'dart:io';\nimport 'package:flutter/material.dart';\nimport 'package:hc_apm_flutter_mobile/config/keys.dart';\nimport 'package:hc_apm_flutter_mobile/localStorage/storage.dart';\nimport 'package:intl/intl.dart';\n\nString convertMsg(value, read) {\n  bool _android = Platform.isAndroid;\n  bool _ios = Platform.isIOS;\n  String notification;\n  if (_android) {\n    Map _nofify = {\n      \"msg\": {\n        \"body\": value['alert'].toString(),\n        \"title\": value['title'].toString(),\n        \"date\": DateFormat(\"MM/dd\", \"en\").format(DateTime.now()),\n        \"time\": DateFormat(\"\", \"en\").add_jm().format(DateTime.now())\n      },\n      \"extras\": json.decode(value['extras']['cn.jpush.android.EXTRA']),\n      \"read\": read\n    };\n    notification = json.encode(_nofify);\n  }\n  if (_ios) {\n    Map _nofify = {\n      \"msg\": {\n        \"body\": value['aps']['alert'].runtimeType == String\n            ? value['aps']['alert']\n            : value['aps']['alert']['body'],\n        \"title\": value['aps']['alert'].runtimeType == String\n            ? ''\n            : value['aps']['alert']['title'],\n        \"date\": DateFormat(\"MM/dd\", \"en\").format(DateTime.now()),\n        \"time\": DateFormat(\"\", \"en\").add_jm().format(DateTime.now())\n      },\n      \"extras\": value['extras'],\n      \"read\": read\n    };\n    notification = json.encode(_nofify);\n  }\n  return notification;\n}\n\nclass JPushWrapped with ChangeNotifier {\n  final _jpush;\n  JPushWrapped(this._jpush);\n  get instance => _jpush;\n  int _badge = 0;\n  get badge {\n    return _badge;\n  }\n\n  set badge(v) {\n    _badge = v < 0 ? 0 : v;\n    _jpush.setBadge(_badge);\n    notifyListeners();\n  }\n\n  String _registerID;"
  },
  {
    "name": "route",
    "label": "route",
    "dir": "lib/route",
    "file": "lib/route/route.dart",
    "lang": "dart",
    "lines": 25,
    "code": "import 'package:flutter/material.dart';\nimport 'package:hc_apm_flutter_mobile/page/apmview/index.dart';\nimport 'package:hc_apm_flutter_mobile/page/notfound/index.dart';\nimport 'package:hc_apm_flutter_mobile/page/serverpick/index.dart';\n\nMaterialPageRoute generateRoute(RouteSettings settings) {\n  dynamic page;\n  String routeName = settings.name;\n  switch (routeName) {\n    case APMView.routeName:\n      page = APMView(\n        data: settings.arguments,\n      );\n      break;\n    case ServerPicker.routeName:\n      page = ServerPicker(\n        data: settings.arguments,\n      );\n      break;\n    default:\n      page = NotFound();\n  }\n  return MaterialPageRoute(builder: (context) => page);\n}\n"
  }
]

export default PROJECT_SOURCES

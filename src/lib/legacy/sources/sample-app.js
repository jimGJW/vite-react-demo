/**
 * lib/legacy/sources/ · sample-app 的脱敏原始源码索引（生成物，勿手改）
 * ===============================================================
 * 采集自存量项目 sample-app，正文已在扫描阶段完成脱敏。
 * 共 19 个模块带源码片段。
 *
 * ⚠ 由 scripts/legacy-sources.mjs 生成；改数据请改扫描器后重跑。
 */
export const PROJECT_SOURCES = [
  {
    "name": "auth_wraper",
    "label": "auth wraper",
    "dir": "lib/pages/auth_wraper",
    "file": "lib/pages/auth_wraper/main_content.dart/header_info/bar_btn/index.dart",
    "lang": "dart",
    "lines": 90,
    "code": "import 'package:flutter/material.dart';\nimport 'package:flutter_bloc/flutter_bloc.dart';\nimport 'package:flutter_screenutil/flutter_screenutil.dart';\nimport 'package:offline_solution/global_respository/common.dart';\nimport 'package:offline_solution/map_to_blocs/global_bloc/bloc.dart';\nimport 'package:offline_solution/map_to_blocs/offline_bloc/bloc.dart';\nimport 'package:offline_solution/utils/utils.dart';\n\nimport '../setModelOfOfflineJs.dart';\n\nclass AppBarBtn extends StatefulWidget {\n  AppBarBtn({Key? key}) : super(key: key);\n\n  @override\n  State<AppBarBtn> createState() => AppBarBtnState();\n}\n\nclass AppBarBtnState extends State<AppBarBtn> {\n  bool tapped = false;\n  @override\n  Widget build(BuildContext context) {\n    MaterialColor textColor =\n        context.read<CommonRespository>().textColor['white']!;\n    OfflineState offlineState = context.read<OfflineBloc>().state;\n    List<String> activeOfflineModuleName =\n        getActiveOfflineModelNames(offlineState);\n    return Row(\n      mainAxisAlignment: MainAxisAlignment.spaceAround,\n      children: [\n        InkWell(\n          onTap: () async {\n            if (!goToLogin()) {\n              Navigator.of(context).pushNamed('/workbench', arguments: {\n                \"path\": 'scanQrCode',\n                \"onFinishedJs\": getSetOfflineModulesJs(\n                    activeOfflineModuleName, offlineState.offline)\n              });\n            }\n          },\n          child: Column(\n            mainAxisSize: MainAxisSize.min,\n            children: [\n              Icon(\n                const IconData(0xe68b, fontFamily: 'geicon'),\n                color: tapped ? textColor[900] : textColor[500],\n                size: 50.sm,\n              ),\n              Text(\n                '扫一扫',\n                style: TextStyle(\n                    color: tapped ? textColor[900] : textColor[500],\n                    fontSize: 30.sm),\n              )\n            ],\n          ),\n        ),\n        InkWell(\n          onTap: () {\n            if (!goToLogin(true)) {\n              if (offlineState.offline && activeOfflineModuleName.isEmpty) {"
  },
  {
    "name": "empty",
    "label": "empty",
    "dir": "lib/pages/empty",
    "file": "lib/pages/empty/empty.dart",
    "lang": "dart",
    "lines": 13,
    "code": "import 'package:flutter/material.dart';\n\nclass EmptyPage extends StatelessWidget {\n  const EmptyPage({Key? key}) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    return Container(\n      color: Colors.blue,\n    );\n  }\n}\n"
  },
  {
    "name": "home",
    "label": "首页 / 工作台",
    "dir": "lib/pages/home",
    "file": "lib/pages/home/home/about_apm/index.dart",
    "lang": "dart",
    "lines": 147,
    "code": "import 'package:flutter/material.dart';\nimport 'package:video_player/video_player.dart';\n\nclass AboutAPM extends StatefulWidget {\n  AboutAPM({Key? key}) : super(key: key);\n\n  @override\n  State<AboutAPM> createState() => _AboutAPMState();\n}\n\nclass _AboutAPMState extends State<AboutAPM> {\n  late VideoPlayerController _controller;\n  @override\n  void initState() {\n    super.initState();\n    _controller = VideoPlayerController.asset('lib/assets/video/apm_intro.mp4');\n\n    _controller.addListener(() {\n      setState(() {});\n    });\n    _controller.setLooping(true);\n    _controller.initialize().then((_) => setState(() {}));\n    _controller.play();\n  }\n\n  @override\n  void dispose() {\n    _controller.dispose();\n    super.dispose();\n  }\n\n  @override\n  Widget build(BuildContext context) {\n    return SingleChildScrollView(\n      child: Column(\n        children: <Widget>[\n          Container(\n            padding: const EdgeInsets.only(top: 20.0),\n          ),\n          Container(\n            padding: const EdgeInsets.all(20),\n            child: AspectRatio(\n              aspectRatio: _controller.value.aspectRatio,\n              child: Stack(\n                alignment: Alignment.bottomCenter,\n                children: <Widget>[\n                  VideoPlayer(_controller),\n                  _ControlsOverlay(controller: _controller),\n                  VideoProgressIndicator(_controller, allowScrubbing: true),\n                ],\n              ),\n            ),\n          ),\n        ],\n      ),\n    );\n  }\n}\n\nclass _ControlsOverlay extends StatelessWidget {"
  },
  {
    "name": "login",
    "label": "登录",
    "dir": "lib/pages/login",
    "file": "lib/pages/login/view/form.dart",
    "lang": "dart",
    "lines": 151,
    "code": "// ignore_for_file: deprecated_member_use\n\nimport 'package:flutter/material.dart';\nimport 'package:flutter_bloc/flutter_bloc.dart';\nimport 'package:flutter_screenutil/flutter_screenutil.dart';\nimport 'package:offline_solution/generated/l10n.dart';\nimport 'package:offline_solution/global_respository/common.dart';\nimport 'package:offline_solution/map_to_blocs/login_bloc/bloc/bloc.dart';\nimport 'package:offline_solution/widgets/avoid_over_lapping.dart';\nimport 'package:offline_solution/widgets/modal.dart';\nimport 'package:offline_solution/widgets/textform.dart';\n\nimport 'components/a.dart';\nimport 'components/short_key_login.dart';\n\nclass LoginForm extends StatefulWidget {\n  const LoginForm({Key? key}) : super(key: key);\n\n  @override\n  _LoginFormState createState() => _LoginFormState();\n}\n\nclass _LoginFormState extends State<LoginForm> {\n  final _formKey = GlobalKey<FormState>();\n  bool _isObscure = true;\n  void switchObscure() {}\n  _validate(String content) {\n    return (String? value) {\n      if (value == null || value.isEmpty) {\n        return content;\n      }\n      return null;\n    };\n  }\n\n  @override\n  Widget build(BuildContext context) {\n    return BlocConsumer<LoginBloc, LoginState>(listener: (context, state) {\n      if (state.status == LoginStatus.logged) {\n        Navigator.of(context).pop();\n      }\n    }, builder: (context, state) {\n      return AvoidOverLapping(\n          child: Form(\n        key: _formKey,\n        autovalidateMode: AutovalidateMode.always,\n        child: Column(children: [\n          ItemContainer(TextFrom(\n              value: state.account,\n              onChanged: (value) {\n                context.read<LoginBloc>().add(AccountChanged(value));\n              },\n              validator: _validate(S.current.account_not_null),\n              hintText: S.current.stateinformation(S.current.account),\n              labelText: S.current.account,\n              preicon: Icons.person)),\n          ItemContainer(TextFrom(\n              value: state.password,\n              onChanged: (value) {\n                context.read<LoginBloc>().add(PasswordChanged(value));"
  },
  {
    "name": "notification",
    "label": "notification",
    "dir": "lib/pages/notification",
    "file": "lib/pages/notification/index.dart",
    "lang": "dart",
    "lines": 195,
    "code": "import 'package:flutter/material.dart';\nimport 'package:flutter_bloc/flutter_bloc.dart';\nimport 'package:offline_solution/global_respository/common.dart';\nimport 'package:offline_solution/pages/notification/list.dart';\nimport 'package:offline_solution/map_to_blocs/notification_bloc/models/cm_extras/cm_extras.dart';\nimport 'package:offline_solution/map_to_blocs/notification_bloc/bloc/bloc.dart';\nimport 'package:offline_solution/map_to_blocs/offline_bloc/bloc.dart';\nimport 'package:offline_solution/map_to_blocs/map_blocs.dart';\nimport 'package:offline_solution/map_to_blocs/global_bloc/bloc.dart';\nimport 'package:offline_solution/utils/utils.dart';\n\nimport './setModelOfOfflineJs.dart';\n\nclass NotificationContainer extends StatefulWidget {\n  NotificationContainer({Key? key}) : super(key: key);\n\n  @override\n  _NotificationContainerState createState() => _NotificationContainerState();\n}\n\nclass _NotificationContainerState extends State<NotificationContainer>\n    with SingleTickerProviderStateMixin {\n  String cmFilter = '';\n\n  List<CmExtras> filterCmList(List<CmExtras> list) {\n    var filter = cmFilter.isEmpty ? RegExp(r'.*') : cmFilter.toLowerCase();\n    return list\n        .where((element) =>\n            (element.messageTitle ?? 'null').toLowerCase().contains(filter) ||\n            (element.messageContent ?? 'null').toLowerCase().contains(filter))\n        .toList();\n  }\n\n  @override\n  void initState() {\n    super.initState();\n    mapBlocs[\"NotificationBloc\"]?.add(GetUnreadCountEvent());\n  }\n\n  @override\n  void dispose() {\n    super.dispose();\n  }\n\n  @override\n  Widget build(BuildContext context) {\n    MaterialColor textColor =\n        context.read<CommonRespository>().textColor['white']!;\n    MaterialColor basicColor = context.read<CommonRespository>().basicColor;\n    var notificationBloc = context.watch<NotificationBloc>();\n    var notificationState = notificationBloc.state;\n    List<CmExtras> msgList = notificationState.cmMsgList;\n\n    OfflineState offlineState = context.read<OfflineBloc>().state;\n    List<String> activeOfflineModuleName = getActiveOfflineModelNames(offlineState);\n\n    final ButtonStyle buttonStyle = TextButton.styleFrom(\n      foregroundColor: Theme.of(context).colorScheme.onPrimary,\n    );\n"
  },
  {
    "name": "profile",
    "label": "用户 / 账号",
    "dir": "lib/pages/profile",
    "file": "lib/pages/profile/body/offline_summary/body/pm_order/index.dart",
    "lang": "dart",
    "lines": 198,
    "code": "import 'package:flutter/material.dart';\nimport 'package:flutter_bloc/flutter_bloc.dart';\nimport 'package:flutter_screenutil/flutter_screenutil.dart';\nimport 'package:offline_solution/config/global.dart';\nimport 'package:offline_solution/global_respository/common.dart';\nimport 'package:offline_solution/map_to_blocs/offline_summary_bloc/bloc.dart';\nimport 'package:offline_solution/task/pm_work_order.dart';\nimport 'package:offline_solution/widgets/order_card.dart';\nimport 'package:offline_solution/widgets/row_item.dart';\n\nimport '../task_item.dart';\n\nclass PmOrderUI extends StatelessWidget {\n  const PmOrderUI({Key? key}) : super(key: key);\n\n  @override\n  Widget build(BuildContext context) {\n    OfflineSummaryBloc bloc = context.read<OfflineSummaryBloc>();\n    PmOrderSummary pmOrderSummary =\n        context.select<OfflineSummaryBloc, PmOrderSummary>(\n      (v) => v.state.pmOrderSummary,\n    );\n    List<MaterialColor> cardcolors =\n        context.read<CommonRespository>().cardColors;\n    Widget _taskTitle(String name) {\n      return Container(\n        padding: EdgeInsets.only(left: 25.sm, right: 20.sm),\n        child: Text(\n          name,\n          style: TextStyle(color: cardcolors[6]),\n        ),\n      );\n    }\n\n    return OrderCard(\n        title: Row(\n          mainAxisAlignment: MainAxisAlignment.spaceBetween,\n          children: [\n            Text(myMaintainanceOrders,\n                style: TextStyle(fontSize: 30.sp, color: Colors.white)),\n            if (pmOrderSummary.pmOrderList.length > 0)\n              TextButton(\n                  onPressed: () {\n                    bloc.add(BatchPmOrderSyncTaskEvent());\n                  },\n                  child: Text('上传同步',\n                      style: TextStyle(\n                          fontSize: 30.sp,\n                          decoration: TextDecoration.underline)))\n          ],\n        ),\n        content:\n            Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [\n          Container(\n            margin: EdgeInsets.only(bottom: 20.sm),\n            child: Text(\"离线工单任务:${pmOrderSummary.pmOrderList.length}条\",\n                style: TextStyle(fontSize: 27.sm)),\n          ),\n          ...pmOrderSummary.pmOrderList.map((task) {\n            return AssetTaskItem("
  },
  {
    "name": "splash",
    "label": "splash",
    "dir": "lib/pages/splash",
    "file": "lib/pages/splash/splash.dart",
    "lang": "dart",
    "lines": 42,
    "code": "import 'package:animated_text_kit/animated_text_kit.dart';\nimport 'package:flutter/material.dart';\nimport 'package:flutter_bloc/flutter_bloc.dart';\nimport 'package:flutter_screenutil/flutter_screenutil.dart';\nimport 'package:shimmer/shimmer.dart';\n\nimport 'package:offline_solution/global_respository/common.dart';\n\nclass Splash extends StatelessWidget {\n  const Splash({Key? key}) : super(key: key);\n  @override\n  Widget build(BuildContext context) {\n    MaterialColor basicColor = context.read<CommonRespository>().basicColor;\n    return DefaultTextStyle(\n        style: TextStyle(\n            color: Colors.white,\n            fontSize: 70.sp,\n            decoration: TextDecoration.none,\n            fontWeight: FontWeight.w400),\n        child: Container(\n            color: basicColor[900],\n            child: Center(\n                child: Column(\n              mainAxisAlignment: MainAxisAlignment.center,\n              children: [\n                Shimmer.fromColors(\n                  child: AnimatedTextKit(totalRepeatCount: 1, animatedTexts: [\n                    TyperAnimatedText('Imagination At Work',\n                        speed: const Duration(milliseconds: 100)),\n                  ]),\n                  baseColor: context\n                      .read<CommonRespository>()\n                      .textColor[\"black\"]![200]!,\n                  highlightColor: context\n                      .read<CommonRespository>()\n                      .textColor[\"white\"]![300]!,\n                )\n              ],\n            ))));\n  }\n}\n"
  },
  {
    "name": "workbench",
    "label": "首页 / 工作台",
    "dir": "lib/pages/workbench",
    "file": "lib/pages/workbench/index.dart",
    "lang": "dart",
    "lines": 146,
    "code": "import 'package:flutter/material.dart';\nimport 'package:flutter_bloc/flutter_bloc.dart';\nimport 'package:flutter_screenutil/flutter_screenutil.dart';\nimport 'package:offline_solution/map_to_blocs/global_bloc/bloc.dart';\nimport 'package:offline_solution/map_to_blocs/map_blocs.dart';\nimport 'package:offline_solution/map_to_blocs/offline_bloc/bloc.dart';\nimport 'package:offline_solution/map_to_blocs/server_bloc/bloc.dart';\nimport 'package:offline_solution/models/user_info/user_info.dart';\nimport 'package:offline_solution/widgets/webview.dart';\n\nimport './js_bridge/index.dart';\n\nclass WorkBench extends StatefulWidget {\n  WorkBench({Key? key}) : super(key: key);\n\n  @override\n  WorkBenchState createState() => WorkBenchState();\n}\n\nclass WorkBenchState extends State<WorkBench> {\n  @override\n  void initState() {\n    super.initState();\n    ServerBloc bloc = (mapBlocs[\"ServerBloc\"] as ServerBloc);\n    bloc\n      ..add(OpenRecorderEvent())\n      ..add(OpenPlayerEvent());\n    bloc.state.requestSubscription?.resume();\n  }\n\n  @override\n  void dispose() {\n    super.dispose();\n    ServerBloc bloc = (mapBlocs[\"ServerBloc\"] as ServerBloc);\n    bloc\n      ..add(CloseRecorderEvent())\n      ..add(ClosePlayerEvent());\n    recorderSubscription?.cancel();\n  }\n\n  /**\n   Map<String,String> {\n     \"path\"\n     \"query\"\n     \"onStartJs\"\n     \"onFinishedJs\"\n   }\n  **/\n\n  @override\n  Widget build(BuildContext context) {\n    UserInfo? user = context.read<GlobalBloc>().state.user;\n    ServerState state = context.watch<ServerBloc>().state;\n    bool offlineActive =\n        context.select<OfflineBloc, bool>(((value) => value.state.offline));\n    Object? arguments = ModalRoute.of(context)?.settings.arguments;\n    late Uri path;\n    Map<String, String> defaultquery = {\n      \"token\": Uri.encodeComponent(user.data?.jwtToken?.idToken ?? '')\n    };"
  },
  {
    "name": "abstract",
    "label": "abstract",
    "dir": "lib/abstract",
    "file": "lib/abstract/value_text.dart",
    "lang": "dart",
    "lines": 9,
    "code": "abstract class ValueText {\n  String get itemValue;\n  String get itemText;\n}\n\nabstract class ToJsonNeeded {\n  Map<String, dynamic> toJson();\n}\n"
  },
  {
    "name": "generated",
    "label": "generated",
    "dir": "lib/generated",
    "file": "lib/generated/l10n.dart",
    "lang": "dart",
    "lines": 330,
    "code": "// GENERATED CODE - DO NOT MODIFY BY HAND\nimport 'package:flutter/material.dart';\nimport 'package:intl/intl.dart';\nimport 'intl/messages_all.dart';\n\n// **************************************************************************\n// Generator: Flutter Intl IDE plugin\n// Made by Localizely\n// **************************************************************************\n\n// ignore_for_file: non_constant_identifier_names, lines_longer_than_80_chars\n// ignore_for_file: join_return_with_assignment, prefer_final_in_for_each\n// ignore_for_file: avoid_redundant_argument_values, avoid_escaping_inner_quotes\n\nclass S {\n  S();\n\n  static S? _current;\n\n  static S get current {\n    assert(_current != null,\n        'No instance of S was loaded. Try to initialize the S delegate before accessing S.current.');\n    return _current!;\n  }\n\n  static const AppLocalizationDelegate delegate = AppLocalizationDelegate();\n\n  static Future<S> load(Locale locale) {\n    final name = (locale.countryCode?.isEmpty ?? false)\n        ? locale.languageCode\n        : locale.toString();\n    final localeName = Intl.canonicalizedLocale(name);\n    return initializeMessages(localeName).then((_) {\n      Intl.defaultLocale = localeName;\n      final instance = S();\n      S._current = instance;\n\n      return instance;\n    });\n  }\n\n  static S of(BuildContext context) {\n    final instance = S.maybeOf(context);\n    assert(instance != null,\n        'No instance of S present in the widget tree. Did you add S.delegate in localizationsDelegates?');\n    return instance!;\n  }\n\n  static S? maybeOf(BuildContext context) {\n    return Localizations.of<S>(context, S);\n  }\n\n  /// `please type your {something}`\n  String stateinformation(Object something) {\n    return Intl.message(\n      'please type your $something',\n      name: 'stateinformation',\n      desc: '',\n      args: [something],\n    );"
  },
  {
    "name": "global_respository",
    "label": "global respository",
    "dir": "lib/global_respository",
    "file": "lib/global_respository/common.dart",
    "lang": "dart",
    "lines": 20,
    "code": "import 'package:flutter/material.dart';\n\nclass CommonRespository {\n  final MaterialColor _basicColor;\n  final Map<String, MaterialColor> _textColor;\n  final List<MaterialColor> _cardColors;\n  MaterialColor get basicColor => _basicColor;\n  Map<String, MaterialColor> get textColor => _textColor;\n  List<MaterialColor> get cardColors => _cardColors;\n\n  CommonRespository(\n      {required MaterialColor basicColor,\n      required MaterialColor textColorWhite,\n      required MaterialColor textColorBlack,\n      required List<MaterialColor> cardColors})\n      : _basicColor = basicColor,\n        _textColor = {\"white\": textColorWhite, \"black\": textColorBlack},\n        _cardColors = cardColors;\n}\n"
  },
  {
    "name": "map_to_blocs",
    "label": "地图",
    "dir": "lib/map_to_blocs",
    "file": "lib/map_to_blocs/offline_bloc/pm_work_order/query_params/index.dart",
    "lang": "dart",
    "lines": 89,
    "code": "const String ruleLevelK = \"ruleLevel\";\nconst String clinicalIdK = \"clinicalId\";\nconst String planTimeK = \"planTime\";\nconst String assetNameK = \"assetName\";\nconst String pageSizeK = \"pageSize\";\n\nclass QueryParamsForPm {\n  final Map<String, String?> ruleLevel;\n  final Map<String, String?> clinicalId;\n  final Map<String, String?> planTime;\n  final Map<String, String?> assetName;\n  final Map<String, int> pageSize;\n  final Map<String, int> page;\n  final Map<String, int> status;\n  final Map<String, int> batch;\n  QueryParamsForPm({\n    this.ruleLevel = const {},\n    this.clinicalId = const {},\n    this.planTime = const {},\n    this.assetName = const {},\n    this.pageSize = const {},\n    this.status = const {\"status\": 0},\n    this.batch = const {\"batch\": 0},\n    this.page = const {\"page\": 0},\n  });\n  factory QueryParamsForPm.fromJson(Map<String, dynamic> json) {\n    return QueryParamsForPm(\n      ruleLevel: (json[ruleLevelK] as Map?)?.map(\n              (key, value) => MapEntry(key as String, value as String?)) ??\n          {ruleLevelK: null},\n      clinicalId: (json[clinicalIdK] as Map?)?.map(\n              (key, value) => MapEntry(key as String, value as String?)) ??\n          {clinicalIdK: null},\n      planTime: (json[planTimeK] as Map?)?.map(\n              (key, value) => MapEntry(key as String, value as String?)) ??\n          {planTimeK: null},\n      assetName: (json[assetNameK] as Map?)?.map(\n              (key, value) => MapEntry(key as String, value as String?)) ??\n          {assetNameK: ''},\n      page: {\"page\": 0},\n      pageSize: (json[pageSizeK] as Map?)\n              ?.map((key, value) => MapEntry(key as String, value as int)) ??\n          {pageSizeK: 0},\n      status: {\"status\": 0},\n      batch: {\"batch\": 0},\n    );\n  }\n  Map<String, dynamic> toJson() => <String, dynamic>{\n        ruleLevelK: this.ruleLevel,\n        clinicalIdK: this.clinicalId,\n        planTimeK: this.planTime,\n        assetNameK: this.assetName,\n        pageSizeK: this.pageSize,\n        \"status\": {\"status\": 0},\n        \"batch\": {\"batch\": 0},\n        \"page\": {\"page\": 0},\n      };\n  copyWith({\n    Map<String, String?>? ruleLevel,\n    Map<String, String?>? clinicalId,"
  },
  {
    "name": "pages",
    "label": "pages",
    "dir": "lib/pages",
    "file": "lib/pages/notification/index.dart",
    "lang": "dart",
    "lines": 195,
    "code": "import 'package:flutter/material.dart';\nimport 'package:flutter_bloc/flutter_bloc.dart';\nimport 'package:offline_solution/global_respository/common.dart';\nimport 'package:offline_solution/pages/notification/list.dart';\nimport 'package:offline_solution/map_to_blocs/notification_bloc/models/cm_extras/cm_extras.dart';\nimport 'package:offline_solution/map_to_blocs/notification_bloc/bloc/bloc.dart';\nimport 'package:offline_solution/map_to_blocs/offline_bloc/bloc.dart';\nimport 'package:offline_solution/map_to_blocs/map_blocs.dart';\nimport 'package:offline_solution/map_to_blocs/global_bloc/bloc.dart';\nimport 'package:offline_solution/utils/utils.dart';\n\nimport './setModelOfOfflineJs.dart';\n\nclass NotificationContainer extends StatefulWidget {\n  NotificationContainer({Key? key}) : super(key: key);\n\n  @override\n  _NotificationContainerState createState() => _NotificationContainerState();\n}\n\nclass _NotificationContainerState extends State<NotificationContainer>\n    with SingleTickerProviderStateMixin {\n  String cmFilter = '';\n\n  List<CmExtras> filterCmList(List<CmExtras> list) {\n    var filter = cmFilter.isEmpty ? RegExp(r'.*') : cmFilter.toLowerCase();\n    return list\n        .where((element) =>\n            (element.messageTitle ?? 'null').toLowerCase().contains(filter) ||\n            (element.messageContent ?? 'null').toLowerCase().contains(filter))\n        .toList();\n  }\n\n  @override\n  void initState() {\n    super.initState();\n    mapBlocs[\"NotificationBloc\"]?.add(GetUnreadCountEvent());\n  }\n\n  @override\n  void dispose() {\n    super.dispose();\n  }\n\n  @override\n  Widget build(BuildContext context) {\n    MaterialColor textColor =\n        context.read<CommonRespository>().textColor['white']!;\n    MaterialColor basicColor = context.read<CommonRespository>().basicColor;\n    var notificationBloc = context.watch<NotificationBloc>();\n    var notificationState = notificationBloc.state;\n    List<CmExtras> msgList = notificationState.cmMsgList;\n\n    OfflineState offlineState = context.read<OfflineBloc>().state;\n    List<String> activeOfflineModuleName = getActiveOfflineModelNames(offlineState);\n\n    final ButtonStyle buttonStyle = TextButton.styleFrom(\n      foregroundColor: Theme.of(context).colorScheme.onPrimary,\n    );\n"
  },
  {
    "name": "task",
    "label": "任务管理",
    "dir": "lib/task",
    "file": "lib/task/index.dart",
    "lang": "dart",
    "lines": 98,
    "code": "import 'dart:convert';\nimport 'dart:io';\n\nimport 'package:mime/mime.dart';\nimport 'package:offline_solution/config/global.dart';\nimport 'package:offline_solution/task/sync_task.dart';\nimport 'package:offline_solution/utils/cache.dart';\nimport 'package:offline_solution/utils/utils.dart';\nimport 'package:path/path.dart';\n\nimport 'asset_query_task.dart';\nimport 'inventory_task.dart';\nimport 'nurse_site_task.dart';\nimport 'pm_work_order.dart';\nimport 'work_order.dart';\n\nconst objectSingleTaskName = \"objectSingle\"; // 附件离线任务\n\nMap<String, Future<Map<String, dynamic>> Function(HttpRequest)>\n    taskSourceFactory = {\n  objectSingleTaskName: (HttpRequest request) async {\n    SingleFileObject objectfile =\n        SingleFileObject(bytes: [], json: {}, filename: \"\", contentType: \"\");\n    String boundary = request.headers.contentType!.parameters['boundary']!;\n    MimeMultipartTransformer mimeTransformer =\n        MimeMultipartTransformer(boundary);\n    Stream parts = request.cast<List<int>>().transform(mimeTransformer);\n    await for (MimeMultipart part in parts) {\n      List<List<int>> contentList = await part.toList();\n      String disposition = part.headers[\"content-disposition\"] ?? '';\n      String contentType = part.headers[\"content-type\"] ?? \"\";\n      Map<String, String> disConnfig = converToMapFromDispo(disposition);\n      List<int> _bytes =\n          contentList.reduce((value, element) => [...value, ...element]);\n      if (contentType.isNotEmpty) {\n        objectfile = SingleFileObject(\n            bytes: _bytes,\n            filename: disConnfig[\"filename\"]!,\n            contentType: contentType);\n      } else {\n        objectfile = SingleFileObject(\n            bytes: [],\n            json: {disConnfig[\"field\"]!: utf8.decode(_bytes)},\n            filename: disConnfig[\"filename\"]!,\n            contentType: contentType);\n      }\n    }\n    if (objectfile.contentType.isNotEmpty) {\n      String objectId = '${localUrlFlag}${getRandomString(25)}';\n      String filePath = join(getglobalBloc()!.state.appDirFolder!,\n          offlineTaskAttatchmentsDirectory, objectId);\n      File(filePath).writeAsBytesSync(objectfile.bytes);\n      String contentType =\n          lookupMimeType(objectfile.filename) ?? objectfile.contentType;\n      await SyncTask(\n        taskName: \"附件任务\",\n        boxKey: objectId,\n        path: request.uri.path,\n        method: request.method,\n        objectHub: {"
  },
  {
    "name": "widgets",
    "label": "widgets",
    "dir": "lib/widgets",
    "file": "lib/widgets/scan/index.dart",
    "lang": "dart",
    "lines": 192,
    "code": "import 'package:flutter/material.dart';\nimport 'package:flutter/services.dart';\nimport 'package:flutter_bloc/flutter_bloc.dart';\nimport 'package:flutter_screenutil/flutter_screenutil.dart';\nimport 'package:image_picker/image_picker.dart';\nimport 'package:mobile_scanner/mobile_scanner.dart';\nimport 'package:offline_solution/global_respository/common.dart';\nimport 'package:offline_solution/widgets/scan/scan_object/scan_object.dart';\nimport 'package:permission_handler/permission_handler.dart';\n\nimport 'swipe.dart';\n\nbool poped = false;\n\nclass BarcodeScannerWithController extends StatefulWidget {\n  const BarcodeScannerWithController({Key? key}) : super(key: key);\n\n  @override\n  _BarcodeScannerWithControllerState createState() =>\n      _BarcodeScannerWithControllerState();\n}\n\nclass _BarcodeScannerWithControllerState\n    extends State<BarcodeScannerWithController>\n    with SingleTickerProviderStateMixin {\n  Map<String?, ScanObject> resultMap = {};\n  late AnimationController _animationController;\n  MobileScannerController controller = MobileScannerController();\n\n  bool isStarted = true;\n\n  @override\n  void initState() {\n    super.initState();\n    poped = false;\n    _animationController =\n        AnimationController(duration: const Duration(seconds: 2), vsync: this);\n    _animationController.repeat(reverse: true);\n  }\n\n  @override\n  void dispose() {\n    _animationController.dispose();\n    poped = false;\n    controller.dispose();\n    super.dispose();\n  }\n\n  @override\n  Widget build(BuildContext context) {\n    MaterialColor basicColor = context.read<CommonRespository>().basicColor;\n    MaterialColor cardColor = context.read<CommonRespository>().cardColors[3];\n    MaterialColor textWhiteColor =\n        context.read<CommonRespository>().textColor[\"white\"]!;\n    return Scaffold(\n        backgroundColor: Colors.transparent,\n        body: Stack(\n          children: [\n            MobileScanner(\n              controller: controller,"
  },
  {
    "name": "splash",
    "label": "splash",
    "dir": "web/splash",
    "file": "web/splash/splash.js",
    "lang": "js",
    "lines": 8,
    "code": "function removeSplashFromWeb() {\n  const elem = document.getElementById(\"splash\");\n  if (elem) {\n    elem.remove();\n  }\n  document.body.style.background = \"transparent\";\n}\n"
  },
  {
    "name": "android_preprod_to_prod.js",
    "label": "android preprod to prod",
    "dir": "android_preprod_to_prod.js",
    "file": "android_preprod_to_prod.js",
    "lang": "js",
    "lines": 54,
    "code": "const ObsClient = require('esdk-obs-nodejs');\nconst readline = require('readline');\n\nconst accessKeyId = 'GYO3SYOALRVCVQTJYH3I'; // 访问密钥ID\nconst secrectAccessKey = 'lKQuyOeTw5yyJa8F8lKT1MdNzocmKQQz2l9rzDrb'; //访问密钥\nconst server = 'obs.cn-bj1.ctyun.cn'; // OBS服务的endpoint\n\nconst obsClient = new ObsClient({\n  access_key_id: accessKeyId,\n  secret_access_key: secrectAccessKey,\n  server: server,\n});\n\nfunction copyObjToProd (copyKey) {\n  obsClient.copyObject({\n    Bucket: 'sample-acct-android-app-prod',\n    Key: copyKey,\n    CopySource: `sample-acct-android-app-preprod/${copyKey}`\n  }, (err, result) => {\n    if (err) {\n      console.error(` 📍 复制${copyKey}出错 err： \\n ${JSON.stringify(err, null, 2)}`);\n      return;\n    }\n  \n    if (result.CommonMsg.Status === 404) {\n      console.error(` X﹏X 复制出错：${copyKey}不存在`);\n      return;\n    }\n  \n    if (result.CommonMsg.Status >= 300) {\n      console.error(` ${copyKey}复制出错：: \\n ${JSON.stringify(result, null, 2)}`);\n      return;\n    }\n    \n    console.log(`+++ ${copyKey}复制成功！！ +++`);\n  });\n}\n\nconst rl = readline.createInterface({\n  input: process.stdin,\n  output: process.stdout\n});\n\nrl.question('确认把安卓apk最新版本以及manifest.json、release_notes.md从OBS 21v(sample-acct-android-app-preprod)拷贝到生产(sample-acct-android-app-prod)吗？ \\n 输入y或n后按回车键确定是否继续执行:', answer => {\n  if (answer.toLowerCase() === 'y') {\n    copyObjToProd('gehc.sample.app.apk');\n    copyObjToProd('manifest.json');\n    copyObjToProd('release_notes.md');\n  } else {\n    process.exit(0);\n  }\n\n  rl.close();\n});"
  },
  {
    "name": "appid_config.js",
    "label": "配置中心",
    "dir": "appid_config.js",
    "file": "appid_config.js",
    "lang": "js",
    "lines": 91,
    "code": "//dev  badf291f72c709924b16ee77 'https://sample-acct-uat.internal-cloud.cn'\n//prod bddb5b7e3feac292a44e7a75 'https://sample-hkb.internal-cloud.cn'\n//sit  badf291f72c709924b16ee77 'https://sample-acct-sit.internal-cloud.cn'\nvar fs = require(\"fs\");\nvar flavor = process.env.flavor || \"dev\";\nvar version = process.env.version;\nvar jpush_dev = flavor == \"dev\" || flavor == \"sit\";\nvar appid = jpush_dev ? \"com.hc_apm_flutter_mobile\" : \"com.gehc.sample.mobile\";\nvar iosBundle = jpush_dev\n  ? \"com.gehealthcare.offlinesolution\"\n  : \"com.gehc.sample.mobile\";\nvar appkey = jpush_dev\n  ? \"555ce870961deb4113f20c07\"\n  : \"76213418f9149cdb26cc7457\";\n// write agcconnect json file\nif (jpush_dev) {\n  let agconnect_dev = fs.readFileSync(\n    \"./android/app/agconnect-services_dev.json\",\n    \"utf-8\"\n  );\n  fs.writeFileSync(\n    \"./android/app/agconnect-services.json\",\n    agconnect_dev,\n    \"utf8\"\n  );\n} else {\n  let agconnect_prod = fs.readFileSync(\n    \"./android/app/agconnect-services_prod.json\",\n    \"utf-8\"\n  );\n  fs.writeFileSync(\n    \"./android/app/agconnect-services.json\",\n    agconnect_prod,\n    \"utf8\"\n  );\n}\n// indentify baseUrl\nvar baseUrl =\n  flavor == \"prod\"\n    ? \"https://sample.internal-cloud.cn\"\n    : flavor == \"pre\"\n    ? \"https://sample-acct-preprd.gehcedison.cn\"\n    : \"https://sample-acct-stg.internal-cloud.cn\";\n\n// set appkey and appid\nlet gradle_config = fs.readFileSync(\"./android/app/build.gradle\", \"utf8\");\nvar result1 = gradle_config.replace(\n  /(?<=applicationId)(.*)(?=[\\s|\\S]*minSdkVersion)/,\n  ` \"${appid}\"`\n);\nvar result = result1.replace(\n  /(?<=JPUSH_APPKEY :)(.*)(?=[\\s|\\S]*JPUSH_CHANNEL)/,\n  ` \"${appkey}\",`\n);\nfs.writeFileSync(\"./android/app/build.gradle\", result, \"utf8\");\n\n// set IOS BUNDLEID\nlet pbxproj_config = fs.readFileSync(\n  \"./ios/Runner.xcodeproj/project.pbxproj\",\n  \"utf8\""
  },
  {
    "name": "upload_to_obs.js",
    "label": "文件管理",
    "dir": "upload_to_obs.js",
    "file": "upload_to_obs.js",
    "lang": "js",
    "lines": 140,
    "code": "const ObsClient = require('esdk-obs-nodejs');\nconst path = require('path');\nconst fs = require('fs');\nconst { execSync } = require('child_process');\n\nconst accessKeyId = 'GYO3SYOALRVCVQTJYH3I';\nconst secrectAccessKey = 'lKQuyOeTw5yyJa8F8lKT1MdNzocmKQQz2l9rzDrb';\nconst server = 'obs.cn-bj1.ctyun.cn';\nconst bucketNameObj = {\n  dev: 'sample-acct-android-app-stg',\n  pre: 'sample-acct-android-app-preprod',\n  prod: 'sample-acct-android-app-prod'\n};\nconst flavor = process.env.env || 'dev';\nconst bucketName = bucketNameObj[flavor];\nconst vesionFileName = 'manifest.json';\nconst mdFilName = 'release_notes.md';\nconst localFilePath = path.join(__dirname, 'build/app/outputs/flutter-apk/app-release.apk');\n\nconst obsClient = new ObsClient({\n  access_key_id: accessKeyId,\n  secret_access_key: secrectAccessKey,\n  server: server,\n});\n\n// 从pubspec.yaml中获取版本号\nconst pubspecPath = './pubspec.yaml';\nconst pubspecContent = fs.readFileSync(pubspecPath, 'utf8');\nconst pubspecLines = pubspecContent.split('\\n');\nlet version = '';\nlet buildNumber = '';\nlet versionNum = '';\n\nfor (const line of pubspecLines) {\n  if (line.startsWith('version:')) {\n    const versionInfo = line.split(':')[1].trim().split('+');\n    versionNum = versionInfo[0];\n    version = `${versionInfo[0]}.${versionInfo[1]}`;\n    buildNumber = versionInfo[1];\n    break;\n  }\n}\n\nconsole.log(`v${version}+${buildNumber}`);\n\n// 获取git最近一次提交信息\nconst branchName = execSync('git symbolic-ref --short HEAD').toString().trim();\nconst sha = execSync('git log -1 --pretty=format:%H').toString().trim();\n\nconst formatDate = new Date().toLocaleString('zh-CN', {hour12: false});\n\nconst manifestData = {\n  name: 'gehc.sample.app',\n  versionName: version,\n  buildNumber: buildNumber,\n  description: \"资产云管家app\",\n  repositoryName: 'sample/sample-mobile',\n  branchName,\n  commitId: sha,\n  buildDate: formatDate,"
  }
]

export default PROJECT_SOURCES

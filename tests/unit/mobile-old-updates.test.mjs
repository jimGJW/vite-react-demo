/**
 * mobile-old 2026-12 更新移植守卫：
 *   A. 更新清单完整性（20 项 / 字段齐备 / id 唯一 / 分类合法 / 日期有序）
 *   B. 算法内核逐条对照旧项目测试（表格粘连 / 价格 / OCR / 反馈 / 关注 / 轮 id）
 *   C. 两批功能清单 / 版本 / 搜索（v1 8 + v2 20 = 28）
 *
 * 真源：src/lib/mobileOld/updates.js + text.js。新增更新项只改真源，这里的计数随之调整。
 * 遵循项目 harness 约定：default 导出用例数组 [ [名称, fn], ... ]。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ok, eq, length, deepEq } from './harness.mjs'
import {
  repairGluedTables,
  formatClosedPrice,
  parseOcrUsingYear,
  feedbackEligible,
  decideFollowByText,
  resolveTurnId,
} from '@root/src/lib/mobileOld/text.js'
import {
  UPDATE_ITEMS,
  UPDATE_CATEGORIES,
  UPDATE_BASELINE,
  UPDATE_RELEASES,
  V1_ITEMS,
  ALL_FEATURE_ITEMS,
  searchFeatures,
  groupUpdates,
} from '@root/src/lib/mobileOld/updates.js'

const lines = (s) => s.split('\n')

const REQUIRED = ['id', 'commit', 'date', 'category', 'title', 'source', 'detail', 'port', 'landing', 'demo']
const PORTS = new Set(['logic', 'demo', 'note'])

export default [
  ['更新清单：条数 / 基线 / 字段齐备 / id 唯一', () => {
    length(UPDATE_ITEMS, 20, '更新清单应为 20 项（12/08–12/14 主线提交）')
    eq(UPDATE_BASELINE.count, 20, '基线 count 应与清单条数一致')
    eq(UPDATE_BASELINE.from, 'de486bef2', '基线起点提交')
    eq(UPDATE_BASELINE.to, '7f25db418', '基线终点提交')
    UPDATE_ITEMS.forEach((item, i) => {
      REQUIRED.forEach((key) => ok(item[key] != null && item[key] !== '', `第 ${i + 1} 项缺字段 ${key}`))
      eq(String(item.id).trim(), item.id, `第 ${i + 1} 项 id 无首尾空格`)
      ok(UPDATE_CATEGORIES[item.category], `第 ${i + 1} 项分类 ${item.category} 未在 UPDATE_CATEGORIES 登记`)
      ok(PORTS.has(item.port), `第 ${i + 1} 项 port ${item.port} 非法`)
      ok(/^\d{4}-\d{2}-\d{2}$/.test(item.date), `第 ${i + 1} 项日期格式应为 YYYY-MM-DD`)
      ok(/^[0-9a-f]{9,10}$/.test(item.commit), `第 ${i + 1} 项提交号应为短 hash`)
      // 清单按主题分组排列（渲染→AGUI→业务），不是纯时间序；只校验日期落在基线区间内
      ok(item.date >= UPDATE_BASELINE.fromDate && item.date <= UPDATE_BASELINE.toDate,
        `第 ${i + 1} 项日期 ${item.date} 应落在 ${UPDATE_BASELINE.fromDate}~${UPDATE_BASELINE.toDate} 区间`)
    })
    eq(new Set(UPDATE_ITEMS.map((x) => x.id)).size, 20, 'id 必须唯一')
    eq(new Set(UPDATE_ITEMS.map((x) => x.commit)).size, 20, '提交号必须唯一（无重复登记）')
    const grouped = groupUpdates()
    eq(Object.keys(grouped).length, 3, '应恰好三个分类')
    eq(grouped.render.length + grouped.agui.length + grouped.business.length, 20, '分组后总数守恒')
    ok(grouped.agui.length >= 10, 'AGUI 是这批更新的主体，应占多数')
  }],

  ['repairGluedTables：四种粘连形态确定性拆分', () => {
    const src =
      '维修费用确实有一笔大额记录，但金额不是8 万多，而是19.41 万元。| 设备名称 | 设备编号 |所属科室 |\n' +
      '|--- | --- | --- |\n' +
      '| 250324| 999202500021 | 器械设hhh |\n\n口径：本院区。'
    const out = lines(repairGluedTables(src))
    eq(out[0], '维修费用确实有一笔大额记录，但金额不是8 万多，而是19.41 万元。', '表头粘连：正文独立成行')
    eq(out[1], '', '表头粘连：正文后补空行')
    eq(out[2], '| 设备名称 | 设备编号 |所属科室 |', '表头粘连：表头独立')
    eq(out[3], '|--- | --- | --- |', '表头粘连：分隔行独立')
    eq(repairGluedTables(out.join('\n')), out.join('\n'), '表头粘连：修复幂等')
  }],

  ['repairGluedTables：分隔行粘表头 / 粘首行 / 双行粘连', () => {
    const src1 =
      '保养工单按类型分布：\n\n' +
      '| 保养类型 |总量 | 已完成| 未完成 | 已取消 ||--- | --- | --- |--- | --- |\n' +
      '|巡检 | 172| 103 | 69| 99|'
    const out1 = lines(repairGluedTables(src1))
    eq(out1[2], '| 保养类型 |总量 | 已完成| 未完成 | 已取消 |', '分隔行粘表头：表头独立')
    eq(out1[3], '|--- | --- | --- |--- | --- |', '分隔行粘表头：分隔行独立')
    eq(out1[4], '|巡检 | 172| 103 | 69| 99|', '分隔行粘表头：数据行独立')

    const src2 =
      '最近三个月：| 类型| 工单总数| 已完成 | 未完成 |已取消 |\n' +
      '|---|---|---|---|---|| 维修工单 | 215| 6 | 198| 11 |\n' +
      '|保养工单 | 6,174 | 255| 5,919 | — |'
    const out2 = lines(repairGluedTables(src2))
    eq(out2[0], '最近三个月：', '分隔行粘首行：正文独立')
    eq(out2[2], '| 类型| 工单总数| 已完成 | 未完成 |已取消 |', '分隔行粘首行：表头独立')
    eq(out2[3], '|---|---|---|---|---|', '分隔行粘首行：分隔行独立')
    eq(out2[4], '| 维修工单 | 215| 6 | 198| 11 |', '分隔行粘首行：首行数据独立')

    const src3 =
      '| 对象| 内修（院内） | 外修| 外修合计 |\n' +
      '|--- | --- | --- |--- |\n' +
      '| 维修工单 | 215 | MVS 7 单（其他外修单 0单） | 7 || 保养工单 |6,174 |MVS 18单 | 18|'
    const out3 = lines(repairGluedTables(src3))
    eq(out3[2], '| 维修工单 | 215 | MVS 7 单（其他外修单 0单） | 7 |', '双行粘连：拆出第一行')
    eq(out3[3], '| 保养工单 |6,174 |MVS 18单 | 18|', '双行粘连：拆出第二行')
  }],

  ['repairGluedTables：正常表格 / 正文竖线 / 代码块 / 空单元格不误伤', () => {
    const normal = '结论：\n\n| a | b |\n|---|---|\n| 1 | 2 |'
    eq(repairGluedTables(normal), normal, '正常表格不动')
    const prose = '用 a | b 表示二选一，这里没有表格。'
    eq(repairGluedTables(prose), prose, '正文竖线不动')
    const fence = '示例：\n```\nnot | a | table |\n|---|---|\n```'
    eq(repairGluedTables(fence), fence, '代码块不动')
    const emptyCell = '| a | b | c |\n|---|---|---|\n| 1 || 3 |'
    eq(repairGluedTables(emptyCell), emptyCell, '空单元格 || 不当行分隔符拆')
    eq(repairGluedTables(''), '', '空串不动')
    eq(repairGluedTables(null), null, 'null 不动')
  }],

  ['formatClosedPrice：浮点尾数 / 整数补位 / 非数字原样', () => {
    eq(formatClosedPrice(19.410000000000001), '19.41', '浮点尾数截为两位')
    eq(formatClosedPrice(1234), '1234.00', '整数补两位小数')
    eq(formatClosedPrice('6.174'), '6.17', '字符串数字按 toFixed')
    eq(formatClosedPrice(''), '', '空串原样')
    eq(formatClosedPrice(null), null, 'null 原样')
    eq(formatClosedPrice(undefined), undefined, 'undefined 原样')
    eq(formatClosedPrice('abc'), 'abc', '非数字原样')
  }],

  ['parseOcrUsingYear / feedbackEligible / decideFollowByText', () => {
    deepEq(parseOcrUsingYear(null), { usingYear: null, empty: true }, '空 OCR 结果不抛错、标 empty')
    deepEq(parseOcrUsingYear({ using_year: '10年' }), { usingYear: 10, empty: false }, '「10年」取 10')
    deepEq(parseOcrUsingYear({ using_year: '使用 8 年余' }), { usingYear: 8, empty: false }, '中间数字也能取')
    deepEq(parseOcrUsingYear({ using_year: '' }), { usingYear: null, empty: false }, '空 using_year 不误标 empty')

    eq(feedbackEligible({ turnIntent: 'DATA' }), true, 'DATA 给反馈入口')
    eq(feedbackEligible({ turnIntent: 'knowledge' }), true, 'intent 大小写不敏感')
    eq(feedbackEligible({ turnIntent: 'ACTION' }), false, 'ACTION 不给')
    eq(feedbackEligible({ turnIntent: 'CHITCHAT' }), false, '闲聊不给')
    eq(feedbackEligible(null), undefined, '空 route 返回 undefined（保持既有行为）')
    eq(feedbackEligible({}), undefined, '无 intent 返回 undefined')

    eq(decideFollowByText('关注'), 'follow', '「关注」认 follow')
    eq(decideFollowByText('关注这台设备吧！'), 'follow', '带标点与语气词认 follow')
    eq(decideFollowByText('好的'), 'follow', '短肯定词认 follow')
    eq(decideFollowByText('不关注了'), 'declined', '「不关注了」认 declined')
    eq(decideFollowByText('不需要'), 'declined', '表内否定词条认 declined')
    eq(decideFollowByText('不关注了！'), 'declined', '带标点的否定认 declined')
    eq(decideFollowByText('不，需要？'), 'declined', '去标点后命中「不需要」词条')
    eq(decideFollowByText('不用了'), 'declined', '「不用了」认 declined')
    eq(decideFollowByText('这个设备怎么样？'), null, '提问不猜')
    eq(decideFollowByText(''), null, '空串不猜')
    eq(decideFollowByText('好的那帮我关注一下这台设备顺便看看它的维修记录'), null, '长句不猜')
  }],

  ['resolveTurnId：服务端权威 id 优先 / 早收尾轮不落库 / 反查兜底', () => {
    deepEq(
      resolveTurnId({ earlyOnly: false, detailId: 'srv-123' }),
      { id: 'srv-123', source: 'server-turn-finished' },
      '优先服务端权威 detailId',
    )
    deepEq(
      resolveTurnId({ earlyOnly: true, detailId: 'old-999' }),
      { id: null, source: 'early-only-no-persist' },
      '早收尾轮即使带 id 也不认（不落库）',
    )
    deepEq(
      resolveTurnId({ earlyOnly: false, detailId: '' }),
      { id: null, source: 'needs-fallback-lookup' },
      '服务端未给 id 走反查兜底',
    )
  }],

  ['两批清单：v1 8 项 / v2 20 项 / 合计 28 项 / id 唯一', () => {
    length(V1_ITEMS, 8, 'v1 首批应为 8 项')
    length(UPDATE_RELEASES, 2, '版本批次应为 v1 + v2 两批')
    eq(UPDATE_RELEASES[0].version, 'v1', '首批版本号 v1')
    eq(UPDATE_RELEASES[0].date, '2026-12-04', 'v1 更新时间')
    eq(UPDATE_RELEASES[1].version, 'v2', '本批版本号 v2')
    eq(UPDATE_RELEASES[1].date, '2026-12-14', 'v2 更新时间')
    ok(V1_ITEMS.every((x) => x.version === 'v1' && x.date === '2026-12-04'), 'v1 各项版本与更新时间一致')
    eq(new Set(V1_ITEMS.map((x) => x.id)).size, 8, 'v1 id 唯一')
    length(ALL_FEATURE_ITEMS, 28, '两批合计 28 项（v1 8 + v2 20）')
    eq(ALL_FEATURE_ITEMS.filter((x) => x.version === 'v1').length, 8, '清单内 v1 8 项')
    eq(ALL_FEATURE_ITEMS.filter((x) => x.version === 'v2').length, 20, '清单内 v2 20 项')
    eq(new Set(ALL_FEATURE_ITEMS.map((x) => x.id)).size, 28, '两批 id 全项目唯一（表格 rowKey 不撞）')
  }],

  ['searchFeatures：关键词 / 版本过滤 / 大小写 / 空结果', () => {
    length(searchFeatures(''), 28, '空搜索词返回全部')
    length(searchFeatures('', 'v1'), 8, '按 v1 过滤返回 8 项')
    length(searchFeatures('', 'v2'), 20, '按 v2 过滤返回 20 项')
    length(searchFeatures('markdown'), 3, '按标题/说明搜 markdown 命中 v1 映射 + v2 两项')
    length(searchFeatures('表格'), 3, '中文关键词「表格」命中两批含表格说明的三项')
    length(searchFeatures('d4c48486c'), 1, '按提交号精确命中一项')
    length(searchFeatures('formatClosedPrice', 'v2'), 1, '搜索词 + 版本组合过滤')
    length(searchFeatures('绝不存在的关键词xyz'), 0, '无命中返回空数组')
    length(searchFeatures('', 'v3'), 0, '未知版本返回空数组')
    ok(searchFeatures('MARKDOWN').length === searchFeatures('markdown').length, '搜索大小写不敏感')
  }],

  ['页面边界：inputEnhancements 只在 /chatbot 传入，其他复用页面零影响', () => {
    const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
    const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8')
    const demo = read('src/pages/ChatBotDemo/index.jsx')
    ok(/inputEnhancements/.test(demo), 'ChatBotDemo 应开启输入栏增强')
    // ChatBot 以默认 props 渲染增强是 opt-in：组件里默认 false
    const comp = read('src/components/ChatBot/ChatBot.jsx')
    ok(/inputEnhancements\s*=\s*false/.test(comp), 'ChatBot 的增强 prop 默认必须关闭')
    // 四个复用 ChatBot 的页面/组件不得开启增强（源码中不出现该 prop）
    for (const p of [
      'src/pages/AguiCasesDemo/ChatPanel.jsx',
      'src/pages/A2uiCasesDemo/ChatPanel.jsx',
      'src/pages/ChatBotShare/index.jsx',
      'src/pages/AgentLab/index.jsx',
    ]) {
      ok(!/inputEnhancements/.test(read(p)), `${p} 不应开启输入栏增强（只 /chatbot 相关）`)
    }
  }],
]

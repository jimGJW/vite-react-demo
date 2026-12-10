/**
 * UpgradeTab.jsx · 聊天体验升级文档（/ag-ui、/a2ui 文档区与 /chatbot 页面共用）
 * ===============================================================
 * 介绍从移动端 AI 助手项目 hc-apm-mobile-old 移植进本仓库的六项聊天体验能力：
 * 每一项都回答「真实产品里为什么需要它」—— 功能名 + 使用动机 + 本仓库落点。
 *
 * 【为什么做成共用组件】
 * AG-UI / A2UI 两个文档页签与 ChatBot 演示页需要同一份介绍（前三项已接入案例页，
 * 全部六项在 ChatBot / Agent 页生效），各写一遍必然走样。本文件与 MarkdownText 一样是纯渲染。
 * `source` 只切换首段导语里的「本页」指代，正文六项完全一致。
 *
 * 【文案为什么内联中文而不走 i18n】
 * 项目约定（2026-12-04 起）：除非特意要求，新内容不做 i18n。两个案例页的交互
 * 文案本就是内联中文，本文档页签保持同一风格；后续如需多语言再迁入 agentUi.*。
 *
 * 【边界】纯渲染：只吃内联文案，不取数、不认识协议、不发请求。
 */
import { Alert, Space, Tag, Typography } from 'antd'

const { Title, Paragraph } = Typography

/**
 * 六项能力：title = 功能名，why = 真实产品里为什么需要它，where = 本仓库落点。
 * tag 颜色：blue = 两个案例页，cyan = ChatBot 演示页，purple = Agent 控制台。
 */
const FEATURES = [
  {
    title: '推荐问三池轮换 + 换一批',
    why: '首屏推荐问按「查数 / 操作 / 知识」三个池子组织，每批三类各出一条——一批就能看全助手的三类能力，避免某一类整批不露脸。三池独立轮换、按 id 去重，走完一轮才重开，「换一批」永远有新内容而不是原地打转。引导点击是首屏推荐问存在的唯一理由，轮换让这份引导可持续。',
    where: '案例页空状态引导卡（rotate 模式）· ChatBot 欢迎页',
    color: 'blue',
  },
  {
    title: 'Markdown 组件映射稳定引用',
    why: 'react-markdown 把 components 里的函数引用当作元素类型；映射若在渲染期重建，流式打字会让表格 / 图片子树整体卸载重挂——表现为图片闪烁、表格抖动。映射固定在模块级后，正文高频更新只做 props 级更新。这不是锦上添花，而是流式渲染的及格线。',
    where: 'MarkdownText（两个案例共用）· ChatBot AnswerWidget',
    color: 'blue',
  },
  {
    title: '滚动智能吸底 + 高度差值补偿',
    why: '自制吸底只会在新内容到达时跳底；移动端软键盘弹出 / 收起会让容器高度突变，粗暴跳底等于把正在阅读的用户拽走。按高度差值平移 scrollTop，键盘收起瞬间内容锚点保持原位。上翻不拽回、贴底自动跟随、键盘不跳——三条缺一不可。',
    where: '两个案例 ChatPanel · ChatBot 对话区',
    color: 'blue',
  },
  {
    title: '思考步骤 ✓ / ✗ 状态标记',
    why: '等待是聊天产品里最贵的体验成本。把「正在深度思索」显式画出来、完成的步骤行尾落 ✓、失败行标 ✗，用户才能判断「还要等多久、是不是卡住了」。过程透明不是炫技，是把不确定的等待变成可预期的进度。',
    where: 'ChatBot ThinkingStrip · 案例时间轴工具块可映射',
    color: 'cyan',
  },
  {
    title: '点踩原因选项',
    why: '裸点踩只告诉后端「不好」，回答不了「哪里不好」。点踩后展开预设原因（不准确 / 没解决 / 不完整 / 其它）随 comments 一并上报，反馈才能反哺内容质量。选项条只在踩了且未选原因时出现，不打断主流程。',
    where: 'ChatBot 消息工具条（案例页反馈交互的参考实现）',
    color: 'cyan',
  },
  {
    title: 'Agent 跳页标记 + 重挂上下文恢复',
    why: 'Agent 执行跳页动作后用户往往去别处办事，回到 Agent 页看到空白会以为上下文丢了。sessionStorage 落盘执行历史，跳页只记一次、消费即清，回到时提示「上下文已恢复」。注意：案例页已有更强的 localStorage threadId + 服务端 resume，该方案只服务于无后端的纯前端 Agent。',
    where: 'Agent 控制台 /agent（案例页不适用，原因如上）',
    color: 'purple',
  },
]

/* 同一份内容在两处复用：AG-UI / A2UI 文档页与 ChatBot 演示页。只有首段导语需要区分「本页」指代 */
const INTRO = {
  cases: '以下能力来自医院资产管理助手 hc-apm-mobile-old 的近期迭代（YHAAO-30374 / 30262）：前三项已接入本页的案例对话面板，全部六项在 ChatBot 演示页与 Agent 控制台生效。每一项都回答同一个问题——真实产品里为什么需要它。',
  chatbot: '以下能力来自医院资产管理助手 hc-apm-mobile-old 的近期迭代（YHAAO-30374 / 30262）：全部六项都在本页（ChatBot 演示）与 Agent 控制台生效；其中推荐问三池、Markdown 稳定映射、滚动吸底三项还被 AG-UI / A2UI 案例对话面板复用。每一项都回答同一个问题——真实产品里为什么需要它。',
}

/**
 * 聊天体验升级说明（AG-UI / A2UI 文档页签 + ChatBot 演示页共用）。
 * @param {{source?: 'cases'|'chatbot'}} props source 决定首段导语的「本页」指代
 * @returns {JSX.Element} 说明内容
 */
export function UpgradeTab({ source = 'cases' }) {
  return (
    <div>
      <Alert
        type="info"
        showIcon
        message="移植自真实移动端产品"
        description={INTRO[source] || INTRO.cases}
      />

      <Space direction="vertical" size={18} style={{ width: '100%', marginTop: 16 }}>
        {FEATURES.map((item, i) => (
          <div key={item.title}>
            <Title level={5} style={{ marginTop: i === 0 ? 0 : 8, marginBottom: 6 }}>
              {`${i + 1}. ${item.title}`}
            </Title>
            <Paragraph style={{ marginBottom: 6 }}>
              {item.why}
            </Paragraph>
            <Space size={6} wrap>
              <Tag color={item.color}>{item.where}</Tag>
            </Space>
          </div>
        ))}
      </Space>

      <Paragraph type="secondary" style={{ marginTop: 16, marginBottom: 0 }}>
        各项能力的实现与接入指引见 docs/CHATBOT-FEATURES-REUSE.md；本页签在 /ag-ui 与 /a2ui 两个文档页共用同一份内容组件。
      </Paragraph>
    </div>
  )
}

export default UpgradeTab

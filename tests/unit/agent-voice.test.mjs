/**
 * agent-voice.test.mjs · AG-UI / A2UI 语音输入接线守卫
 * ===============================================================
 * 守住三件事：① 两个案例页共用同一输入区，语音一次接入两边生效；
 * ② 中英双语同时作用于在线 Web Speech 与离线 Whisper 两条引擎；
 * ③ 语音只产出文字，走既有的 onSend 链路，不碰协议 / 不自造会话 id。
 */
import fs from 'node:fs'
import path from 'node:path'
import { ok } from './harness.mjs'

const ROOT = path.resolve(import.meta.dirname, '../..')
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8')

export default [
  ['语音接线：两个案例页共用 ChatComposer，转写文本走同一条发送链路', () => {
    for (const name of ['A2uiCasesDemo', 'AguiCasesDemo']) {
      const src = read(`src/pages/${name}/ChatPanel.jsx`)
      ok(/<ChatComposer[\s\S]*?onSend=\{/.test(src), `${name} 未使用 ChatComposer 的发送链路`)
    }
    const composer = read('src/features/agent-ui/frontend/views/chat/ChatComposer.jsx')
    ok(composer.includes("from '@components/VoiceMicButton/index.jsx'"), '输入区没接语音按钮')
    ok(/onTranscript[\s\S]{0,260}onSend\?\.\(text\)/.test(composer), '语音转写没有走既有的发送回调')
    ok(/onChange\?\.\(text\)/.test(composer), '语音转写没有回填输入框')
  }],

  ['双语识别：在线 lang 与离线 language 认同一份中英选择', () => {
    const src = read('src/components/VoiceMicButton/index.jsx')
    ok(src.includes("web: 'zh-CN'") && src.includes("web: 'en-US'"), '在线识别缺少中英语言标签')
    ok(src.includes("whisper: 'chinese'") && src.includes("whisper: 'english'"), '离线识别缺少中英语言参数')
    ok(/rec\.lang = currentLang\.web/.test(src), '在线识别没有使用所选语言')
    ok(/language: currentLang\.whisper/.test(src), '离线识别没有使用所选语言')
    ok(!/language:\s*['"]chinese['"]/.test(src), '语音按钮里不许写死中文语言')
  }],

  ['离线 hook：语言由参数注入，默认 chinese 保持旧调用兼容', () => {
    const src = read('src/hooks/useWhisperRecorder.jsx')
    ok(/language = 'chinese'/.test(src), 'Whisper 语言应默认 chinese，不破坏既有语音助手')
    ok(/languageRef\.current = language/.test(src), '语言变化没有同步给推理')
    ok(/language: languageRef\.current/.test(src), 'Whisper 推理没有使用传入的语言')
    ok(!/language:\s*['"]chinese['"]/.test(src), 'Whisper 推理仍写死中文')
  }],

  ['边界：语音按钮独立成组件，视图层不直接接 hook / 不发请求', () => {
    const composer = read('src/features/agent-ui/frontend/views/chat/ChatComposer.jsx')
    ok(!/frontend\/hooks/.test(composer), '视图层不该直接 import agent-ui 的 hooks')
    ok(!/\bfetch\s*\(/.test(composer), '语音接线不该在视图层发请求')
    const button = read('src/components/VoiceMicButton/index.jsx')
    ok(!/\bfetch\s*\(/.test(button), '语音组件只做转写，不碰后端')
    ok(!/threadId|surfaceId|runId/.test(button), '语音组件不许自造会话 id')
  }],
]

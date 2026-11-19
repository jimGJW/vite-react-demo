/**
 * TraceControl.jsx · 前后端 console 开关（纯视图：只吃 props、只回调 onChange）
 * ===============================================================
 * 边界：本文件不 import shared/、不读写任何模块级状态 —— 开关的真实状态由
 * 页面用 useAgentTrace() 持有，这里只负责「把两个 Switch 画出来 + 把点击回传」。
 * 这是 views/ 目录的统一契约：输入 props，输出界面与回调，其余一概不管。
 * 守卫：agent-boundary.test.mjs「frontend/views 只渲染」。
 *
 * 运行期表现：开关写的是全局状态（shared/trace.js 模块级变量 + localStorage），
 * 所以在任一 demo 页切换，/a2ui 与 /ag-ui 同时生效，刷新后保留。
 */
import { Space, Switch, Typography } from 'antd'

const { Text } = Typography

/**
 * 前后端 console 开关控件。
 *
 * @param {object} props
 * @param {boolean} [props.frontend=true] 前端（F/S 阶段）是否开
 * @param {boolean} [props.backend=false] 后端（B/X 阶段）是否开
 * @param {Function} [props.onChange] 切换回调 (side, on)，side 为 'frontend' | 'backend'
 * @returns {JSX.Element} 控件
 */
export function TraceControl({ frontend = true, backend = false, onChange }) {
  return (
    <Space size={8} className="agent-trace-control" align="center">
      <Text type="secondary" style={{ fontSize: 12 }}>Console</Text>
      <Space size={4} align="center">
        <Text style={{ fontSize: 12 }}>前端</Text>
        <Switch
          size="small"
          checked={frontend}
          onChange={(v) => onChange?.('frontend', v)}
          aria-label="前端 console 开关"
        />
      </Space>
      <Space size={4} align="center">
        <Text style={{ fontSize: 12 }}>后端</Text>
        <Switch
          size="small"
          checked={backend}
          onChange={(v) => onChange?.('backend', v)}
          aria-label="后端 console 开关"
        />
      </Space>
    </Space>
  )
}

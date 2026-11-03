/* =====================================================================
   三才阵组件 —— 天地人
   ---------------------------------------------------------------------
   天居上、地居下、人居侧，三位互参。视觉与交互由通用引擎 FormationBoard
   提供，本组件只负责把三才阵的数据与文案喂进去。
   ===================================================================== */

import FormationBoard from './FormationBoard.jsx'
import {
  SANCAI,
  CENTER,
  EDGES,
  TIERS,
  TITLE,
  INTRO,
  ASSEMBLE,
  ACCENT,
} from './sancai-data.js'

/**
 * 三才阵组件：天地人三位互参。
 * @returns {JSX.Element} 阵盘节点
 */
function SanCaiArray() {
  return (
    <FormationBoard
      title={TITLE}
      intro={INTRO}
      tiers={TIERS}
      items={SANCAI}
      center={CENTER}
      edges={EDGES}
      assemble={ASSEMBLE}
      accent={ACCENT}
    />
  )
}

export default SanCaiArray

/* =====================================================================
   一元阵组件 —— 数术序列之始
   ---------------------------------------------------------------------
   太一／太极独居盘心，一炁未分。视觉与交互由通用引擎 FormationBoard
   提供，本组件只负责把一元阵的数据与文案喂进去。
   ===================================================================== */

import FormationBoard from './FormationBoard.jsx'
import {
  YIYUAN,
  CENTER,
  EDGES,
  TIERS,
  TITLE,
  INTRO,
  ASSEMBLE,
  ACCENT,
} from './yiyuan-data.js'

/**
 * 一元阵组件：太一居中，一元独尊。
 * @returns {JSX.Element} 阵盘节点
 */
function YiYuanArray() {
  return (
    <FormationBoard
      title={TITLE}
      intro={INTRO}
      tiers={TIERS}
      items={YIYUAN}
      center={CENTER}
      edges={EDGES}
      assemble={ASSEMBLE}
      accent={ACCENT}
    />
  )
}

export default YiYuanArray

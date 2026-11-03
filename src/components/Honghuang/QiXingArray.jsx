/* =====================================================================
   七星阵组件 —— 日月五星七曜
   ---------------------------------------------------------------------
   七曜环列，五星依五行相生相接。视觉与交互由通用引擎 FormationBoard
   提供，本组件只负责把七星阵的数据与文案喂进去。
   ===================================================================== */

import FormationBoard from './FormationBoard.jsx'
import {
  QIXING,
  CENTER,
  EDGES,
  TIERS,
  TITLE,
  INTRO,
  ASSEMBLE,
  ACCENT,
} from './qixing-data.js'

/**
 * 七星阵组件：七曜周天，五星相生。
 * @returns {JSX.Element} 阵盘节点
 */
function QiXingArray() {
  return (
    <FormationBoard
      title={TITLE}
      intro={INTRO}
      tiers={TIERS}
      items={QIXING}
      center={CENTER}
      edges={EDGES}
      assemble={ASSEMBLE}
      accent={ACCENT}
    />
  )
}

export default QiXingArray

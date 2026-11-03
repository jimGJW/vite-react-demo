/* =====================================================================
   四象阵组件 —— 青龙朱雀白虎玄武
   ---------------------------------------------------------------------
   后天四正方位环立，四位互为照应。视觉与交互由通用引擎 FormationBoard
   提供，本组件只负责把四象阵的数据与文案喂进去。
   ===================================================================== */

import FormationBoard from './FormationBoard.jsx'
import {
  SIXIANG,
  CENTER,
  EDGES,
  TIERS,
  TITLE,
  INTRO,
  ASSEMBLE,
  ACCENT,
} from './sixiang-data.js'

/**
 * 四象阵组件：四象环立，合围成阵。
 * @returns {JSX.Element} 阵盘节点
 */
function SiXiangArray() {
  return (
    <FormationBoard
      title={TITLE}
      intro={INTRO}
      tiers={TIERS}
      items={SIXIANG}
      center={CENTER}
      edges={EDGES}
      assemble={ASSEMBLE}
      accent={ACCENT}
    />
  )
}

export default SiXiangArray

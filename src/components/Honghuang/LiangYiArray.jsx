/* =====================================================================
   两仪阵组件 —— 阴阳分判
   ---------------------------------------------------------------------
   阳居右、阴居左，太极居中为枢。视觉与交互由通用引擎 FormationBoard
   提供，本组件只负责把两仪阵的数据与文案喂进去。
   ===================================================================== */

import FormationBoard from './FormationBoard.jsx'
import {
  LIANGYI,
  CENTER,
  EDGES,
  TIERS,
  TITLE,
  INTRO,
  ASSEMBLE,
  ACCENT,
} from './liangyi-data.js'

/**
 * 两仪阵组件：阴阳两仪分判，太极居中。
 * @returns {JSX.Element} 阵盘节点
 */
function LiangYiArray() {
  return (
    <FormationBoard
      title={TITLE}
      intro={INTRO}
      tiers={TIERS}
      items={LIANGYI}
      center={CENTER}
      edges={EDGES}
      assemble={ASSEMBLE}
      accent={ACCENT}
    />
  )
}

export default LiangYiArray

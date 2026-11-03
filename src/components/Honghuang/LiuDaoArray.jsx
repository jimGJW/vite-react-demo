/* =====================================================================
   六道阵组件 —— 六道轮回
   ---------------------------------------------------------------------
   六道环列、首尾相衔，中心轮转。视觉与交互由通用引擎 FormationBoard
   提供，本组件只负责把六道阵的数据与文案喂进去。
   ===================================================================== */

import FormationBoard from './FormationBoard.jsx'
import {
  LIUDAO,
  CENTER,
  EDGES,
  TIERS,
  TITLE,
  INTRO,
  ASSEMBLE,
  ACCENT,
} from './liudao-data.js'

/**
 * 六道阵组件：六道轮转，苦相各异。
 * @returns {JSX.Element} 阵盘节点
 */
function LiuDaoArray() {
  return (
    <FormationBoard
      title={TITLE}
      intro={INTRO}
      tiers={TIERS}
      items={LIUDAO}
      center={CENTER}
      edges={EDGES}
      assemble={ASSEMBLE}
      accent={ACCENT}
    />
  )
}

export default LiuDaoArray

/**
 * GalaxyFacts.jsx · 深空看板银河系参数表
 * ===============================================================
 * 展示银河系基本参数（类型/直径/恒星数/太阳位置与公转速度等）。
 * 数据来源：@lib/astro/orbital.js 的 GALAXY 常量 + i18n astro.gf* 键；
 * 星系类型经 @lib/astro/glossary 的 zhGalaxyType 按语种本地化。
 * 改坏影响：深空看板「银河系档案」区块空白或单位显示异常。
 */
import { GALAXY } from "@lib/astro/orbital.js"
import { zhGalaxyType } from "@lib/astro/glossary"
import { useI18n } from '@i18n/index.js'

/* ---------- 银河系数据表 ---------- */

/**
 * 银河系参数表组件：逐行渲染「参数名 - 值」列表与星系类型说明。
 * @returns {JSX.Element} 参数表与描述
 */
export function GalaxyFacts() {
  const { t, lang } = useI18n()
  const gType = zhGalaxyType(GALAXY.type, lang)
  const uLy = t('astro.unitLy')
  const uBillion = t('astro.unitBillionStars')
  const uYr = t('astro.unitYr')
  const rows = [
    [t('astro.gfGalaxyType'), gType.zh],
    [t('astro.gfDiskDiameter'), `${GALAXY.diameter.toLocaleString()} ${uLy}`],
    [t('astro.gfDiskThickness'), `约 ${GALAXY.diskThickness.toLocaleString()} ${uLy}`],
    [t('astro.gfStarTotal'), t('astro.gfStarTotalVal')],
    [t('astro.gfGaiaStars'), `${(GALAXY.gaiaStars / 1e9).toFixed(1)} ${uBillion}`],
    [t('astro.gfMajorArms'), t('astro.gfArms', { n: GALAXY.armCount })],
    [t('astro.gfCenterBody'), GALAXY.center],
    [t('astro.gfSunToCenter'), `${GALAXY.sunDistance.toLocaleString()} ${uLy}`],
    [t('astro.gfSunSpeed'), `${GALAXY.sunOrbitalSpeed} km/s`],
    [t('astro.gfSunPeriod'), `约 ${GALAXY.sunOrbitalPeriod.toLocaleString()} ${uYr}`],
    [t('astro.gfBrightest'), GALAXY.brightest],
  ]
  return (
    <>
      <div className="astro-galaxy-facts">
        {rows.map(([k, v], i) => (
          <div key={i} className="astro-fact">
            <span className="astro-fact__k">{k}</span>
            <span className="astro-fact__v">{v}</span>
          </div>
        ))}
      </div>
      <div className="astro-galaxy-desc">
        <b>{gType.zh}</b>：{gType.desc}
      </div>
    </>
  )
}

export default GalaxyFacts

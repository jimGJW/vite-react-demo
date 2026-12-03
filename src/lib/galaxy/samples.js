/**
 * samples.js · Vite 资源装配层
 * ===============================================================
 * 纯数据（统计 / 元信息 / 链接 / srcdoc）在 catalog.js，本文件只做一件事：
 * 用 ?raw 把 raw/ 下的原始 HTML 读成字符串，挂到对应展品上。
 *
 * raw/ 的 12 个文件是从 uiverse-io/galaxy @ adbd2ad 原样复制的组件，
 * 作者注释与内联 <style> 都保留；展厅用 iframe srcdoc 隔离，不改组件本身。
 * tests/unit/galaxy.test.mjs 直接守卫 catalog.js 与 raw/ 文件，Node 环境无需 ?raw 支持。
 */
import btn3d from './raw/aryansagar2405_cowardly-treefrog-50.html?raw'
import btnJelly from './raw/Shoh2008_hungry-treefrog-88.html?raw'
import cardTerminal from './raw/Kemboi-Dun_spotty-squid-30.html?raw'
import input3d from './raw/anniekoop_nasty-impala-89.html?raw'
import switchGreen from './raw/Nawsome_green-turkey-32.html?raw'
import checkLock from './raw/mobinkakei_strange-frog-14.html?raw'
import radioCards from './raw/coding-masala_polite-monkey-88.html?raw'
import loaderCoin from './raw/MiniJohan_sweet-warthog-36.html?raw'
import tooltipGlass from './raw/original-lotfy_jolly-turkey-16.html?raw'
import noticeLevel from './raw/WittyHydra_nervous-zebra-0.html?raw'
import formModal from './raw/Admin12121_shy-gecko-42.html?raw'
import patternGrid from './raw/jeremyssocial_afraid-sheep-52.html?raw'
import { GALAXY_CATALOG } from './catalog.js'

/** 源码按 catalog 顺序一一对应；数量不一致时尽早暴露，别让展厅漏卡片 */
const SOURCES = [
  btn3d, btnJelly, cardTerminal, input3d, switchGreen, checkLock,
  radioCards, loaderCoin, tooltipGlass, noticeLevel, formModal, patternGrid,
]

export const GALAXY_SAMPLES = GALAXY_CATALOG.map((item, index) => ({
  ...item,
  source: SOURCES[index],
}))

export {
  GALAXY_REPO, GALAXY_CATALOG, CATEGORY_LABEL, uiverseUrl, repoFileUrl, buildSrcDoc,
} from './catalog.js'

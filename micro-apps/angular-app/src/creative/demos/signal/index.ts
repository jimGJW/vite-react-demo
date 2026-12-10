/**
 * ⚠️ 自动生成，请勿手改。
 *
 * 源目录：src/creative/
 * 生成器：scripts/sync-creative-demos.mjs
 *
 * 改 demo 逻辑请改源目录里的文件，然后跑 `npm run sync:demos`。
 */
/* eslint-disable */
/**
 * 信号与波形 —— 时域 / 频域 / 滤波 / 噪声
 *
 * 本组的顺序就是页面左栏的顺序，也是 DEMOS 里的下标顺序。
 * 排在最后一组，所以前 82 个 demo 的下标完全不变（分享链接不受影响）。
 */
import fourierSynth from './fourierSynth'
import spectrumWaterfall from './spectrumWaterfall'
import amFmModulation from './amFmModulation'
import filterResponse from './filterResponse'
import echoConvolution from './echoConvolution'
import noiseColors from './noiseColors'

export const signalDemos = [
  fourierSynth,
  spectrumWaterfall,
  amFmModulation,
  filterResponse,
  echoConvolution,
  noiseColors,
]

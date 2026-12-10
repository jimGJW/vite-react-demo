/**
 * 信号与波形 —— 时域 / 频域 / 滤波 / 噪声
 *
 * 本组的顺序就是页面左栏的顺序，也是 DEMOS 里的下标顺序。
 * 排在最后一组，所以前 82 个 demo 的下标完全不变（分享链接不受影响）。
 */
import fourierSynth from './fourierSynth.js'
import spectrumWaterfall from './spectrumWaterfall.js'
import amFmModulation from './amFmModulation.js'
import filterResponse from './filterResponse.js'
import echoConvolution from './echoConvolution.js'
import noiseColors from './noiseColors.js'

export const signalDemos = [
  fourierSynth,
  spectrumWaterfall,
  amFmModulation,
  filterResponse,
  echoConvolution,
  noiseColors,
]

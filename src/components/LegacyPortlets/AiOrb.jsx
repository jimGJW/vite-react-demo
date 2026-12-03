/**
 * components/LegacyPortlets/AiOrb.jsx · 存量组件移植：AI 光球
 * ===============================================================
 * 来源：hc-apm-mobile-old/src/components/AiOrb.js（228 行，自研 SVG 光球）
 *
 * 为什么移植而不是截图 / iframe：
 *   源组件是纯 SVG + CSS 动画，没有外部依赖，天然可在本站渲染。
 *   原样搬过来才是「具体效果」，而不是一张看不清动效的图。
 *
 * 移植时只改了��处，其余（渐变定义、路径数据、动画节奏）保持与源项目一致：
 *   1. 唯一 id 生成：源文件用模块级计数器 ++seq，多实例/热更新会撞 id；
 *      这里改用 React 的 useId（React 19），天然实例唯一且可 SSR。
 *      useId 的返回值带冒号，在 url(#id) 里不合法，故替换掉。
 *   2. defaultProps 改为默认参数（React 19 已废弃 defaultProps）。
 *
 * ⚠ 配色沿用源设计稿（深蓝紫光球 + 青色高光），未接入本站 --c-* 主题变量——
 *   目的是「还原源项目看到的样子」，不是重画。容器背景另走主题变量。
 *
 * ⚠ 不做 i18n：文案直给。
 */

import { useId } from 'react'
import './AiOrb.scss'

/** 光球独立摆放时的画布：必须把球后光晕整个包进来（见源文件注释） */
export const ORB_VIEWBOX = '-266 -266 532 532'

/**
 * AI 光球（源项目自研 SVG 组件的 React 移植版）
 * @param {{transform?: string, size?: number}} props 摆放位置与画布尺寸
 * @returns {JSX.Element} SVG 元素
 */
export default function AiOrb({ transform = 'translate(0,0)', size = 320 }) {
  // 实例级唯一前缀：defs 里的 22 个 id 都按它派生，
  // 同页出现两个实例时 url(#x) 不会解析到文档里第一个同名节点。
  const uid = `ai-orb-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const D = (name) => `${uid}-${name}`
  const R = (name) => `url(#${uid}-${name})`

  return (
    <svg
      className="ai-orb"
      viewBox={ORB_VIEWBOX}
      width={size}
      height={size}
      role="img"
      aria-label="AI 光球"
    >
      <g className="ai-orb" transform={transform}>
        <defs>
          <clipPath id={D('clipSphere')}><circle cx="0" cy="0" r="88" /></clipPath>
          <filter id={D('fSoft12')} x="-170%" y="-170%" width="440%" height="440%"><feGaussianBlur stdDeviation="12" /></filter>
          <filter id={D('fSoft16')} x="-180%" y="-180%" width="460%" height="460%"><feGaussianBlur stdDeviation="16" /></filter>
          <filter id={D('fSoft2')} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="2" /></filter>
          <filter id={D('fSoft20')} x="-180%" y="-180%" width="460%" height="460%"><feGaussianBlur stdDeviation="20" /></filter>
          <filter id={D('fSoft6')} x="-130%" y="-130%" width="360%" height="360%"><feGaussianBlur stdDeviation="6" /></filter>
          <filter id={D('fSoft8')} x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="8" /></filter>
          <radialGradient id={D('gBloom')} cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity=".95" />
            <stop offset=".5" stopColor="#FFFFFF" stopOpacity=".45" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={D('gHalo')} cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#B9C6F5" stopOpacity=".85" />
            <stop offset=".42" stopColor="#B9C6F5" stopOpacity=".58" />
            <stop offset=".62" stopColor="#C4CFF7" stopOpacity=".26" />
            <stop offset=".8" stopColor="#D8E1FA" stopOpacity=".1" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={D('gLeftRim')} cx="0" cy=".5" r=".26">
            <stop offset="0" stopColor="#8A5AF6" stopOpacity=".72" />
            <stop offset=".5" stopColor="#7A4CF0" stopOpacity=".25" />
            <stop offset="1" stopColor="#6D46EE" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={D('gPuff')} cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#F3B8FF" stopOpacity=".9" />
            <stop offset=".45" stopColor="#D98BFB" stopOpacity=".4" />
            <stop offset="1" stopColor="#B06BF5" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={D('gRim')} x1=".2" y1="0" x2=".62" y2="1">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity=".55" />
            <stop offset=".5" stopColor="#FFFFFF" stopOpacity=".06" />
            <stop offset="1" stopColor="#C0AEFF" stopOpacity=".3" />
          </linearGradient>
          <linearGradient id={D('gRimLight')} x1=".854" y1=".146" x2=".146" y2=".854">
            <stop offset="0" stopColor="#35E2FF" stopOpacity=".92" />
            <stop offset=".1" stopColor="#3FE0FF" stopOpacity=".75" />
            <stop offset=".3" stopColor="#62CFFA" stopOpacity=".3" />
            <stop offset=".5" stopColor="#5AB4F5" stopOpacity=".1" />
            <stop offset=".75" stopColor="#4E8CEE" stopOpacity=".02" />
            <stop offset="1" stopColor="#4460EA" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={D('gRing')} gradientUnits="userSpaceOnUse" x1="122" y1="0" x2="-122" y2="0">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity=".85" />
            <stop offset=".35" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset=".72" stopColor="#F8F0FF" stopOpacity="1" />
            <stop offset="1" stopColor="#EFDDFF" stopOpacity="1" />
          </linearGradient>
          <linearGradient id={D('gRingMag')} gradientUnits="userSpaceOnUse" x1="-103" y1="66" x2="-93" y2="-70">
            <stop offset="0" stopColor="#FFF0FE" stopOpacity=".95" />
            <stop offset=".4" stopColor="#F0B4FF" stopOpacity="1" />
            <stop offset="1" stopColor="#C87BF7" stopOpacity=".92" />
          </linearGradient>
          <linearGradient id={D('gSparkA')} x1=".15" y1="0" x2=".8" y2="1">
            <stop offset="0" stopColor="#A9F4FF" />
            <stop offset=".45" stopColor="#20C8FB" />
            <stop offset="1" stopColor="#04A6F5" />
          </linearGradient>
          <linearGradient id={D('gSparkB')} x1=".1" y1="0" x2=".85" y2="1">
            <stop offset="0" stopColor="#B9A2FF" />
            <stop offset=".5" stopColor="#6D5CFA" />
            <stop offset="1" stopColor="#4B45F3" />
          </linearGradient>
          <radialGradient id={D('gSparkGlowA')} cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#6FE2FF" stopOpacity=".34" />
            <stop offset=".42" stopColor="#4FD8FF" stopOpacity=".13" />
            <stop offset=".75" stopColor="#4FD8FF" stopOpacity=".05" />
            <stop offset="1" stopColor="#4FD8FF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={D('gSparkGlowB')} cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#A794FF" stopOpacity=".32" />
            <stop offset=".45" stopColor="#8B7BFF" stopOpacity=".12" />
            <stop offset="1" stopColor="#8B7BFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={D('gSphere')} x1=".854" y1=".146" x2=".146" y2=".854">
            <stop offset="0" stopColor="#7DEEFF" />
            <stop offset=".1" stopColor="#35D8FD" />
            <stop offset=".18" stopColor="#22A7F6" />
            <stop offset=".26" stopColor="#2E93F0" />
            <stop offset=".34" stopColor="#2C84EE" />
            <stop offset=".42" stopColor="#2D6FEA" />
            <stop offset=".5" stopColor="#3656EB" />
            <stop offset=".58" stopColor="#3D45EA" />
            <stop offset=".66" stopColor="#463FEA" />
            <stop offset=".74" stopColor="#423AEF" />
            <stop offset="1" stopColor="#4636EE" />
          </linearGradient>
          <linearGradient id={D('gSweep')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset=".42" stopColor="#FFFFFF" stopOpacity=".7" />
            <stop offset=".58" stopColor="#FFFFFF" stopOpacity=".7" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={D('gSwoosh')} gradientUnits="userSpaceOnUse" x1="-160" y1="72" x2="114" y2="-66">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset=".1" stopColor="#FFFFFF" stopOpacity=".32" />
            <stop offset=".26" stopColor="#FFFFFF" stopOpacity=".55" />
            <stop offset=".5" stopColor="#FFFFFF" stopOpacity=".62" />
            <stop offset=".62" stopColor="#FFFFFF" stopOpacity=".95" />
            <stop offset=".74" stopColor="#FBFDFF" stopOpacity="1" />
            <stop offset=".86" stopColor="#EFF8FF" stopOpacity=".58" />
            <stop offset="1" stopColor="#E8F5FF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 球后蓝紫光晕（实测：r 约 110 处约 #CDD7FA，r 约 200 处回到底色） */}
        <g className="orb__halo-pulse">
          <ellipse cx="4" cy="2" rx="262" ry="246" fill={R('gHalo')} />
          <ellipse cx="2" cy="0" rx="100" ry="96" fill={R('gBloom')} opacity=".22" />
        </g>

        {/* 光环：圆心偏移 (+3,+5)、半径 122 的正圆 */}
        <g className="ring__tilt">
          <g className="ring" transform="translate(3,5)">
            <circle r="122" fill="none" stroke="#FFFFFF" strokeWidth="11" opacity=".55" filter={R('fSoft6')} />
            <circle r="133" fill="none" stroke="#FFFFFF" strokeWidth="1.6" opacity=".22" filter={R('fSoft6')} />
            <circle r="122" fill="none" stroke={R('gRing')} strokeWidth="5.4" />
            <circle
              className="ring__run"
              r="122"
              fill="none"
              pathLength="1000"
              stroke="#FFFFFF"
              strokeWidth="16"
              strokeLinecap="round"
              filter={R('fSoft8')}
            />
            <path
              className="ring__magGlow"
              d="M -102.7,66 A 122,122 0 0 1 -93.1,-70.2"
              fill="none"
              stroke="#DE9BFF"
              strokeWidth="20"
              strokeLinecap="round"
              opacity=".4"
              filter={R('fSoft20')}
            />
            <path
              className="ring__mag"
              d="M -102.7,66 A 122,122 0 0 1 -93.1,-70.2"
              fill="none"
              stroke={R('gRingMag')}
              strokeWidth="2.6"
              strokeLinecap="round"
              opacity=".45"
              filter={R('fSoft6')}
            />
          </g>
        </g>

        {/* 球体：浮动 + 呼吸 */}
        <g className="orb__float">
          <g className="orb__breathe">
            <g className="orb__body">
              <circle cx="0" cy="0" r="88" fill={R('gSphere')} />
              <g clipPath={R('clipSphere')}>
                <circle
                  cx="0"
                  cy="0"
                  r="71"
                  fill="none"
                  stroke={R('gRimLight')}
                  strokeWidth="44"
                  filter={R('fSoft12')}
                />
                <circle cx="0" cy="0" r="88" fill={R('gLeftRim')} />
                <ellipse cx="32" cy="-50" rx="52" ry="38" fill="#FFFFFF" opacity=".09" filter={R('fSoft20')} />
                <rect
                  className="orb__sweep"
                  x="-150"
                  y="-130"
                  width="115"
                  height="260"
                  fill={R('gSweep')}
                  opacity="0"
                  filter={R('fSoft12')}
                />
              </g>
              <circle cx="0" cy="0" r="87" fill="none" stroke={R('gRim')} strokeWidth="3" />
            </g>
          </g>

          {/* S 形光带 */}
          <g className="swoosh">
            <path
              className="swoosh__glow"
              d="M-160,72 C-122,59 -100,50 -80,43 C-58,35 -40,27 -24,14 C-10,3 2,-8 16,-18 C34,-30 50,-32 66,-36 C88,-43 100,-52 114,-66"
              fill="none"
              stroke={R('gSwoosh')}
              strokeWidth="18"
              strokeLinecap="round"
              opacity=".3"
              filter={R('fSoft12')}
            />
            <ellipse cx="68" cy="-44" rx="26" ry="20" fill="#FFFFFF" opacity=".32" filter={R('fSoft20')} />
            <path
              d="M-160,72 C-122,59 -100,50 -80,43 C-58,35 -40,27 -24,14 C-10,3 2,-8 16,-18 C34,-30 50,-32 66,-36 C88,-43 100,-52 114,-66"
              fill="none"
              stroke={R('gSwoosh')}
              strokeWidth="15.5"
              strokeLinecap="round"
              filter={R('fSoft2')}
            />
            <path
              d="M-80,43 C-58,35 -40,27 -24,14 C-10,3 2,-8 16,-18"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="20"
              strokeLinecap="round"
              opacity=".13"
              filter={R('fSoft6')}
            />
            <path
              className="swoosh__pulse"
              pathLength="1000"
              d="M-160,72 C-122,59 -100,50 -80,43 C-58,35 -40,27 -24,14 C-10,3 2,-8 16,-18 C34,-30 50,-32 66,-36 C88,-43 100,-52 114,-66"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="42"
              strokeLinecap="round"
              opacity="0"
              filter={R('fSoft16')}
            />
          </g>

          {/* 左下洋红气息 */}
          <ellipse
            cx="-78"
            cy="20"
            rx="18"
            ry="32"
            transform="rotate(-18 -78 20)"
            fill={R('gPuff')}
            opacity=".32"
            filter={R('fSoft12')}
          />
          <ellipse
            cx="-126"
            cy="50"
            rx="26"
            ry="15"
            transform="rotate(-22 -126 50)"
            fill={R('gPuff')}
            opacity=".15"
            filter={R('fSoft12')}
          />
        </g>

        {/* 星芒（大星中心局部 (106,-95) R25，小星 (136,-58) R17） */}
        <g className="sparkle sparkle--a" transform="translate(106,-95)">
          <ellipse cx="0" cy="0" rx="52" ry="50" fill={R('gSparkGlowA')} />
          <g className="sparkle__tw">
            <path
              className="sparkle__shape"
              transform="scale(1,1.07)"
              d="M0,-29 Q3.9,-3.9 29,0 Q3.9,3.9 0,29 Q-3.9,3.9 -29,0 Q-3.9,-3.9 0,-29 Z"
              fill={R('gSparkA')}
            />
          </g>
        </g>
        <g className="sparkle sparkle--b" transform="translate(136,-58)">
          <ellipse cx="0" cy="0" rx="26" ry="25" fill={R('gSparkGlowB')} />
          <g className="sparkle__tw">
            <path
              className="sparkle__shape"
              transform="rotate(8) scale(1,1.05)"
              d="M0,-14 Q1.8,-1.8 14,0 Q1.8,1.8 0,14 Q-1.8,1.8 -14,0 Q-1.8,-1.8 0,-14 Z"
              fill={R('gSparkB')}
            />
          </g>
        </g>
      </g>
    </svg>
  )
}

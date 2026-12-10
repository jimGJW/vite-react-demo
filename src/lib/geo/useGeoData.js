/**
 * 地球看板抓取层：与 src/lib/astro/useAstroData.js 同构。
 * 组件只消费 data / error / loading，不感知数据来自哪个源。
 */

import { useCallback } from 'react'
import { useJsonPolling as usePolling } from '@/hooks/useJsonPolling.js'

/** 地震 2 分钟（EMSC feed 本身分钟级）、影像 1 小时、环境 10 分钟、自然事件 1 小时、
 *  温室气体/海冰/温度距平 12 小时（上游月更，拉再勤也没用）、强震统计 30 分钟、
 *  火山警报 30 分钟（HANS 通报按天级）、海啸公告 10 分钟（真有事件时是分钟级） */
const POLL = {
  quakes: 2 * 60_000,
  epic: 3600_000,
  env: 10 * 60_000,
  eonet: 3600_000,
  ghg: 12 * 3600_000,
  seaIce: 12 * 3600_000,
  tempAnomaly: 12 * 3600_000,
  bigQuakes: 30 * 60_000,
  volcanoes: 30 * 60_000,
  tsunami: 10 * 60_000,
  // 新增三源：空气与天气随实况 10 分钟；气候档案是十年年均值，服务端缓存 24h，12 小时拉一次即可
  air: 10 * 60_000,
  weather: 10 * 60_000,
  archive: 12 * 3600_000,
}

/* 单源轮询实现已收敛到 src/hooks/useJsonPolling.js（三看板共用），
   含后台暂停 + 回前台补拉；本文件只保留地球源清单与聚合逻辑。 */

/**
 * 地球看板抓取 Hook：为 13 个数据源各起一个轮询，统一返回各源状态与一键刷新。
 * 组件只消费 data / error / loading，不感知数据来自哪个源。
 * @returns {object} 各源的 { data, error, loading, reload } 集合，外加 anyLoading 与 reloadAll
 */
export function useGeoData() {
  const quakes = usePolling('/api/geo/quakes', POLL.quakes)
  const epic = usePolling('/api/geo/epic', POLL.epic)
  const env = usePolling('/api/geo/env', POLL.env)
  const eonet = usePolling('/api/geo/eonet', POLL.eonet)
  const ghg = usePolling('/api/geo/ghg', POLL.ghg)
  const seaIce = usePolling('/api/geo/sea-ice', POLL.seaIce)
  const tempAnomaly = usePolling('/api/geo/temp-anomaly', POLL.tempAnomaly)
  const bigQuakes = usePolling('/api/geo/big-quakes', POLL.bigQuakes)
  const volcanoes = usePolling('/api/geo/volcanoes', POLL.volcanoes)
  const tsunami = usePolling('/api/geo/tsunami', POLL.tsunami)
  const air = usePolling('/api/geo/air', POLL.air)
  const weather = usePolling('/api/geo/weather', POLL.weather)
  const archive = usePolling('/api/geo/archive', POLL.archive)

  return {
    quakes,
    epic,
    env,
    eonet,
    ghg,
    seaIce,
    tempAnomaly,
    bigQuakes,
    volcanoes,
    tsunami,
    air,
    weather,
    archive,
    anyLoading:
      quakes.loading || epic.loading || env.loading || eonet.loading || ghg.loading ||
      seaIce.loading || tempAnomaly.loading || bigQuakes.loading ||
      volcanoes.loading || tsunami.loading || air.loading || weather.loading || archive.loading,
    reloadAll: useCallback(() => {
      quakes.reload()
      epic.reload()
      env.reload()
      eonet.reload()
      ghg.reload()
      seaIce.reload()
      tempAnomaly.reload()
      bigQuakes.reload()
      volcanoes.reload()
      tsunami.reload()
      air.reload()
      weather.reload()
      archive.reload()
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
      quakes.reload,
      epic.reload,
      env.reload,
      eonet.reload,
      ghg.reload,
      seaIce.reload,
      tempAnomaly.reload,
      bigQuakes.reload,
      volcanoes.reload,
      tsunami.reload,
      air.reload,
      weather.reload,
      archive.reload,
    ]),
  }
}

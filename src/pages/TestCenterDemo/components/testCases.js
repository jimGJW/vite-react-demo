/**
 * 前端测试用例：点击即时执行，验证数据 / 组件 / 路由层逻辑。
 * 用例 run 为 async，支持动态 import，结果实时回显。
 */

/** 动态导入组件并校验有任意导出（具名或 default） */
async function checkImport(path) {
  try {
    const mod = await import(path)
    const keys = Object.keys(mod)
    const ok = keys.length > 0 || mod.default != null
    return {
      pass: ok,
      detail: ok ? `导出 ${keys.length} 项${mod.default ? '（含 default）' : ''}` : '无导出',
    }
  } catch (e) {
    return { pass: false, detail: String(e?.message || e) }
  }
}

export const CASES = [
  // —— 数据完整性 ——
  {
    id: 'd1', groupKey: 'testCenter.cases.groupData', nameKey: 'testCenter.cases.d1',
    run: async () => {
      const { STARS } = await import('@components/StarArray/stars-data.js')
      return { pass: STARS.length === 365, detail: `实际 ${STARS.length} 颗` }
    },
  },
  {
    id: 'd2', groupKey: 'testCenter.cases.groupData', nameKey: 'testCenter.cases.d2',
    run: async () => {
      const { STARS } = await import('@components/StarArray/stars-data.js')
      const dup = STARS.length - new Set(STARS.map((s) => s.name)).size
      return { pass: dup === 0, detail: dup ? `重复 ${dup} 个` : '全部唯一' }
    },
  },
  {
    id: 'd3', groupKey: 'testCenter.cases.groupData', nameKey: 'testCenter.cases.d3',
    run: async () => {
      const { STARS } = await import('@components/StarArray/stars-data.js')
      const miss = STARS.filter(
        (s) => !s.tag || s.mag == null || !s.distance || !s.color || !s.note,
      )
      return { pass: miss.length === 0, detail: miss.length ? `缺失 ${miss.length} 颗` : '字段完整' }
    },
  },
  {
    id: 'd4', groupKey: 'testCenter.cases.groupData', nameKey: 'testCenter.cases.d4',
    run: async () => {
      const { STARS } = await import('@components/StarArray/stars-data.js')
      const sirius = STARS.find((s) => s.name === '天狼星')
      const ok = !!sirius && !!sirius.tag && !sirius.tag.includes('型')
      return { pass: ok, detail: sirius?.tag || '未找到天狼星' }
    },
  },

  // —— 组件可导入 ——
  { id: 'c1', groupKey: 'testCenter.cases.groupImport', nameKey: 'testCenter.cases.c1',
    run: () => checkImport('../../../components/CommandPalette/index.js') },
  { id: 'c2', groupKey: 'testCenter.cases.groupImport', nameKey: 'testCenter.cases.c2',
    run: () => checkImport('../../../components/Charts/index.js') },
  { id: 'c3', groupKey: 'testCenter.cases.groupImport', nameKey: 'testCenter.cases.c3',
    run: () => checkImport('../../../components/ThemeProvider/index.js') },
  { id: 'c4', groupKey: 'testCenter.cases.groupImport', nameKey: 'testCenter.cases.c4',
    run: () => checkImport('../../../components/Notification/index.js') },
  { id: 'c5', groupKey: 'testCenter.cases.groupImport', nameKey: 'testCenter.cases.c5',
    run: () => checkImport('../../../components/DataTable/index.js') },
  { id: 'c6', groupKey: 'testCenter.cases.groupImport', nameKey: 'testCenter.cases.c6',
    run: () => checkImport('../../../components/TestCenter/index.js') },

  // —— 路由配置 ——
  {
    id: 'r1', groupKey: 'testCenter.cases.groupRoute', nameKey: '路由表覆盖当前全部页面路由（动态提取）',
    run: async () => {
      const src = (await import('@/App.jsx?raw')).default
      // 从源码动态提取真实路由，不再写死计数（新增页面无需改用例）
      const paths = [...src.matchAll(/<Route\s+path="([^"]+)"/g)]
        .map((m) => m[1])
        .filter((p) => p !== '*')
      // 关键新体系路由必须注册，避免「数量够了但新页面漏挂」
      const keyRoutes = [
        'honghuang', 'zhen-war', 'trilogy', 'legacy/intro', 'legacy/features',
        'astro', 'geo', 'ocean', 'timeline', 'market', 'reader', 'test-center',
      ]
      const missing = keyRoutes.filter((p) => !paths.includes(p))
      return {
        pass: paths.length >= 90 && missing.length === 0,
        detail: `实际 ${paths.length} 条${missing.length ? `，缺失: ${missing.join(', ')}` : '，关键新页面齐全'}`,
      }
    },
  },
  {
    id: 'r2', groupKey: 'testCenter.cases.groupRoute', nameKey: 'testCenter.cases.r2',
    run: async () => {
      const src = (await import('@/App.jsx?raw')).default
      return {
        pass: src.includes('RequireAuth') && src.includes('<Navigate to="/login"'),
        detail: src.includes('RequireAuth') ? '守卫已配置' : '未发现 RequireAuth',
      }
    },
  },

  // —— 小功能集 Utils（浏览器侧断言，补齐 node 单测覆盖不到的 DOM/计时/存储）——
  {
    id: 'u1', groupKey: 'testCenter.cases.groupUtils', nameKey: 'testCenter.cases.u1',
    run: async () => {
      const mod = await import('@components/Utils/index.js')
      const fns = ['formatDate', 'formatRelativeTime', 'debounce', 'throttle', 'mask', 'exportCsv',
        'copyText', 'groupBy', 'arrayToTree', 'treeToArray', 'deepMerge', 'pick', 'omit',
        'safeJsonParse', 'hexToRgba', 'classNames']
      const hooks = ['useDebounce', 'useThrottle', 'useLocalStorage', 'useCopy', 'useWatermark',
        'useOnline', 'useMediaQuery', 'useClickOutside', 'useHover', 'useSize', 'useKeyPress',
        'useInterval', 'useToggle', 'useCounter']
      const missFns = fns.filter((f) => typeof mod[f] !== 'function')
      const missHooks = hooks.filter((h) => typeof mod[h] !== 'function')
      return {
        pass: !missFns.length && !missHooks.length,
        detail: missFns.length || missHooks.length
          ? `缺失: ${[...missFns, ...missHooks].join(', ')}`
          : `函数 ${fns.length} 个 + Hook ${hooks.length} 个齐全`,
      }
    },
  },
  {
    id: 'u2', groupKey: 'testCenter.cases.groupUtils', nameKey: 'testCenter.cases.u2',
    run: async () => {
      const { classNames, escapeHtml, hexToRgba, camelToKebab, kebabToCamel } =
        await import('@components/Utils/utils.js')
      const ok = classNames('a', { b: true, c: false }, ['d']) === 'a b d'
        && escapeHtml('<b>') === '&lt;b&gt;'
        && hexToRgba('#ff0000', 0.5) === 'rgba(255, 0, 0, 0.5)'
        && camelToKebab('fooBar') === 'foo-bar'
        && kebabToCamel('foo-bar') === 'fooBar'
      return { pass: ok, detail: ok ? '5 项断言全部通过' : '存在断言失败' }
    },
  },
  {
    id: 'u3', groupKey: 'testCenter.cases.groupUtils', nameKey: 'testCenter.cases.u3',
    run: async () => {
      const { setStorage, getStorage, removeStorage } = await import('@components/Utils/utils.js')
      const key = '__utils_test_key__'
      setStorage(key, { a: 1 })
      const okWrite = JSON.stringify(getStorage(key)) === '{"a":1}'
      setStorage(key, 'x', { expire: -1000 }) // 已过期
      const okExpire = getStorage(key, 'fallback') === 'fallback'
      removeStorage(key)
      const okRemove = getStorage(key, 'gone') === 'gone'
      return {
        pass: okWrite && okExpire && okRemove,
        detail: `写入:${okWrite} 过期清理:${okExpire} 删除:${okRemove}`,
      }
    },
  },
  {
    id: 'u4', groupKey: 'testCenter.cases.groupUtils', nameKey: 'testCenter.cases.u4',
    run: async () => {
      const { debounce, throttle } = await import('@components/Utils/utils.js')
      let d = 0
      const dFn = debounce(() => { d += 1 }, 40)
      dFn(); dFn(); dFn()
      const beforeWait = d === 0
      await new Promise((r) => { setTimeout(r, 120) })
      const afterWait = d === 1
      let t = 0
      const tFn = throttle(() => { t += 1 }, 40)
      tFn(); tFn(); tFn()
      const tLeading = t === 1
      return {
        pass: beforeWait && afterWait && tLeading,
        detail: `debounce 等待期不触发:${beforeWait} / 合并为 1 次:${afterWait}；throttle 立即 1 次:${tLeading}`,
      }
    },
  },
  {
    id: 'u5', groupKey: 'testCenter.cases.groupUtils', nameKey: '/utils 与 /templates 路由已注册',
    run: async () => {
      const src = (await import('@/App.jsx?raw')).default
      const hasUtils = src.includes('path="utils"')
      const hasTpl = src.includes('path="templates"')
      return {
        pass: hasUtils && hasTpl,
        detail: `/utils:${hasUtils} /templates:${hasTpl}`,
      }
    },
  },

  // —— 专题模块（真源计数：改数据即失败，防止体系悄悄掉队）——
  {
    id: 'w1', groupKey: '专题模块', nameKey: '洪荒阵法序列 24 座（一元 9 + 小说 2 + 洪荒 13）',
    run: async () => {
      const { ZHEN_SEQUENCE, ZHEN_NOVEL, ZHEN_HONGHUANG } =
        await import('@components/Honghuang/zhenList.js')
      const n = ZHEN_SEQUENCE.length + ZHEN_NOVEL.length + ZHEN_HONGHUANG.length
      return { pass: n === 24, detail: `实际 ${n} 座` }
    },
  },
  {
    id: 'w2', groupKey: '专题模块', nameKey: '洪荒素材库 113 件 / 14 类目组',
    run: async () => {
      const { TREASURE_LIST, MATERIAL_GROUPS } =
        await import('@components/Honghuang/treasureList.js')
      return {
        pass: TREASURE_LIST.length === 113 && MATERIAL_GROUPS.length === 14,
        detail: `素材 ${TREASURE_LIST.length} / 类目 ${MATERIAL_GROUPS.length}`,
      }
    },
  },
  {
    id: 'w3', groupKey: '专题模块', nameKey: '洪荒战场 45 局 / 54 契',
    run: async () => {
      const { WAR_SCENARIOS, TREASURE_SETS } =
        await import('@components/Honghuang/zhenWar-data.js')
      return {
        pass: WAR_SCENARIOS.length === 45 && TREASURE_SETS.length === 54,
        detail: `战役 ${WAR_SCENARIOS.length} / 契 ${TREASURE_SETS.length}`,
      }
    },
  },
  {
    id: 'w4', groupKey: '专题模块', nameKey: '三部曲 30 器物 / 10 纪元 / 3 部',
    run: async () => {
      const { ARTIFACT_LIST } = await import('@components/Trilogy/artifacts.js')
      const { TRILOGY_ERAS, TRILOGY_BOOKS } = await import('@components/Trilogy/eras.js')
      return {
        pass: ARTIFACT_LIST.length === 30 && TRILOGY_ERAS.length === 10 && TRILOGY_BOOKS.length === 3,
        detail: `器物 ${ARTIFACT_LIST.length} / 纪元 ${TRILOGY_ERAS.length} / 部 ${TRILOGY_BOOKS.length}`,
      }
    },
  },
  {
    id: 'w5', groupKey: '专题模块', nameKey: '存量整合 5 工作台入口',
    run: async () => {
      const { LEGACY_HUB_PATHS } = await import('@lib/legacy/hub.js')
      return {
        pass: LEGACY_HUB_PATHS.length === 5,
        detail: `实际 ${LEGACY_HUB_PATHS.length} 个`,
      }
    },
  },
  {
    id: 'w6', groupKey: '专题模块', nameKey: '功能时间轴 20 批次 / 148 条改动',
    run: async () => {
      const { RELEASES, TOTAL_CHANGES } = await import('@components/Changelog/releases.js')
      return {
        pass: RELEASES.length === 20 && TOTAL_CHANGES === 148,
        detail: `批次 ${RELEASES.length} / 改动 ${TOTAL_CHANGES}`,
      }
    },
  },
  {
    id: 'w7', groupKey: '专题模块', nameKey: '星空看板四大主题路由齐全（stars/astro/geo/ocean）',
    run: async () => {
      const src = (await import('@/App.jsx?raw')).default
      const routes = ['stars', 'astro', 'geo', 'ocean', 'timeline']
      const missing = routes.filter((p) => !src.includes(`path="${p}"`))
      return {
        pass: missing.length === 0,
        detail: missing.length ? `缺失: ${missing.join(', ')}` : `覆盖 ${routes.length} 个`,
      }
    },
  },
  {
    id: 'w8', groupKey: '专题模块', nameKey: 'AG-UI / A2UI 流程页 + 案例页四页齐全',
    run: async () => {
      const src = (await import('@/App.jsx?raw')).default
      const routes = ['ag-ui', 'ag-ui-cases', 'a2ui', 'a2ui-cases']
      const missing = routes.filter((p) => !src.includes(`path="${p}"`))
      return {
        pass: missing.length === 0,
        detail: missing.length ? `缺失: ${missing.join(', ')}` : '四页齐全',
      }
    },
  },
]


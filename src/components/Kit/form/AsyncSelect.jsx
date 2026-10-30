import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Select, Spin } from 'antd'
import { useI18n } from '@i18n'

/**
 * AsyncSelect · 异步选择器
 * =====================================================================
 * 移植自 旧移动端项目 `components/select/SelectCustomOption.js`（441 行，
 * 那份实现里最有价值的一个）。原实现的核心能力是「配置驱动 + 防抖 + 依赖
 * 字段变化重新拉取 + labelInValue」，但深度耦合 dva 的 `preload` 与
 * react-weui 的表单壳。
 *
 * 这里重建为纯受控组件，保留：防抖搜索 / 请求竞态保护 / 自定义选项渲染 /
 * 静态与异步两种数据源共用一套 API。
 *
 * 与原实现的一处**有意不同**：改为**惰性加载**（首次展开下拉或输入搜索词
 * 时才请求），而不是挂载即请求。原因是挂载即请求需要在 effect 里同步
 * setLoading → 触发 react-hooks/set-state-in-effect；惰性加载同时也更省请求。
 * 需要挂载即加载时传 `autoLoad`。
 *
 * 用法：
 *   const loadUsers = async (keyword) => api.get('/users', { keyword })
 *   <AsyncSelect
 *     load={loadUsers}
 *     fields={{ value: 'uid', label: 'name' }}
 *     renderOption={(item) => <div>{item.name} <span>{item.dept}</span></div>}
 *     onChange={(v, option) => setUser(v)}
 *   />
 */

/**
 * 异步选择器：防抖搜索 + 请求竞态保护 + 惰性/自动加载，静态与异步数据源共用一套 API。
 * @param {Function} [load] - 异步取数函数 (keyword) => Promise<item[]>；不传则为静态模式
 * @param {*} value - 受控值
 * @param {Function} [onChange] - 值变化回调 (value, option) => void
 * @param {Array} [options] - 静态模式的选项数组
 * @param {{value:string, label:string}} [fields] - 选项对象中取值/取名字段
 * @param {boolean} [multiple=false] - 是否多选
 * @param {boolean} [labelInValue=false] - onChange 是否回传 {value,label} 对象
 * @param {number} [debounce=300] - 搜索防抖毫秒数
 * @param {string} [placeholder] - 占位文案（缺省走 i18n）
 * @param {string} [emptyText] - 空态文案（缺省走 i18n）
 * @param {Function} [renderOption] - 自定义选项渲染 (rawItem) => ReactNode
 * @param {boolean} [allowClear=true] - 是否可清空
 * @param {boolean} [showSearch=true] - 是否可输入搜索
 * @param {boolean} [disabled=false] - 是否禁用
 * @param {boolean} [autoLoad=false] - 挂载后是否立即加载（缺省首次展开下拉才请求）
 * @param {string} [size] - antd 尺寸
 * @param {object} [style] - 内联样式
 * @param {string} [className=''] - 追加到根节点的类名
 * @returns {JSX.Element} 选择器节点
 */
export default function AsyncSelect({
  load,
  value,
  onChange,
  options: staticOptions,
  fields = { value: 'value', label: 'label' },
  multiple = false,
  labelInValue = false,
  debounce = 300,
  placeholder,
  emptyText,
  renderOption,
  allowClear = true,
  showSearch = true,
  disabled = false,
  autoLoad = false,
  size,
  style,
  className = '',
}) {
  const { t } = useI18n()
  const placeholderMsg = placeholder ?? t('kit.async.placeholder')
  const emptyMsg = emptyText ?? t('kit.async.empty')
  const isAsync = typeof load === 'function'
  const [asyncOptions, setAsyncOptions] = useState([])
  const [loading, setLoading] = useState(false)
  const [loaded, setLoaded] = useState(false)

  const seqRef = useRef(0)
  const timerRef = useRef(0)
  const loadedRef = useRef(false)

  const valueField = fields.value
  const labelField = fields.label

  const runLoad = useCallback(
    async (keyword) => {
      if (!isAsync) return
      const seq = seqRef.current + 1
      seqRef.current = seq
      setLoading(true)
      try {
        const result = await load(keyword ?? '')
        if (seq !== seqRef.current) return // 竞态：只认最后一次请求
        setAsyncOptions(Array.isArray(result) ? result : [])
        loadedRef.current = true
        setLoaded(true)
      } finally {
        if (seq === seqRef.current) setLoading(false)
      }
    },
    [isAsync, load],
  )

  useEffect(
    () => () => {
      window.clearTimeout(timerRef.current)
      seqRef.current += 1 // 让在途请求的结果作废
    },
    [],
  )

  // autoLoad：放到定时器里执行，避免在 effect 中同步 setState
  useEffect(() => {
    if (!autoLoad || !isAsync || loaded) return undefined
    const id = window.setTimeout(() => {
      void runLoad('')
    }, 0)
    return () => window.clearTimeout(id)
  }, [autoLoad, isAsync, loaded, runLoad])

  const normalized = useMemo(() => {
    const list = isAsync ? asyncOptions : staticOptions || []
    return list.map((item) => ({
      value: item?.[valueField],
      label: item?.[labelField],
      raw: item,
    }))
  }, [isAsync, asyncOptions, staticOptions, valueField, labelField])

  const selectOptions = useMemo(
    () =>
      normalized.map((item) => ({
        value: item.value,
        label: renderOption ? renderOption(item.raw) : item.label,
        title: String(item.label ?? ''),
      })),
    [normalized, renderOption],
  )

  const handleOpenChange = (open) => {
    if (!open || loadedRef.current) return
    void runLoad('')
  }

  const handleSearch = (keyword) => {
    if (!isAsync) return
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      void runLoad(keyword)
    }, debounce)
  }

  return (
    <Select
      className={`kit-async-select ${className}`}
      mode={multiple ? 'multiple' : undefined}
      labelInValue={labelInValue}
      value={value}
      onChange={onChange}
      options={selectOptions}
      loading={loading}
      disabled={disabled}
      size={size}
      style={style}
      allowClear={allowClear}
      showSearch={showSearch}
      filterOption={false} // 异步模式下由服务端过滤
      placeholder={placeholderMsg}
      onOpenChange={handleOpenChange}
      onSearch={handleSearch}
      notFoundContent={loading ? <Spin size="small" /> : <div className="kit-async-select__empty">{emptyMsg}</div>}
    />
  )
}

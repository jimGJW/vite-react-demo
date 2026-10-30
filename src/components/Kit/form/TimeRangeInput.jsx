import { useMemo } from 'react'
import { Button, TimePicker, Tooltip } from 'antd'
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import { minutesToTime, splitDuration, uid, validateTimeRanges } from '../utils.js'
import { useI18n } from '@i18n'

/**
 * TimeRangeInput · 时段录入（工时/排班/营业时间）
 * =====================================================================
 * 移植自 旧移动端项目 `components/WorkHoursInput.js`（439 行）。原实现一半是
 * react-weui 表单壳、一半是校验逻辑，这里只保留**校验与求和**这部分真正的价值：
 *   - 结束时间必须晚于开始时间
 *   - 单段不得超过 maxHours
 *   - 任意两段时间不得重叠
 *   - 实时合计
 * 并补了两处原实现没做的：
 *   - 起止未填完整时给出明确提示（原实现会静默算出 NaN）
 *   - 校验结果用列表展示，而不是只弹一条 message
 *
 * 原实现直接改 `e.target.value` 的命令式写法，这里改为标准 value/onChange。
 *
 * 用法：
 *   const [ranges, setRanges] = useState([{ id: 'a', start: '09:00', end: '12:00' }])
 *   <TimeRangeInput value={ranges} onChange={setRanges} maxHours={12} />
 */

const FORMAT = 'HH:mm'

/** 'HH:mm' → dayjs（不依赖 dayjs 的 customParseFormat 插件） */
function toDayjs(value) {
  if (!value) return null
  const [hour, minute] = String(value).split(':')
  const parsed = dayjs().hour(Number(hour)).minute(Number(minute)).second(0)
  return parsed.isValid() ? parsed : null
}

/**
 * 时段录入组件：多行起止时间编辑，内置单段时长/重叠校验与实时合计展示。
 * @param {Array<{id?:string, start:string, end:string}>} value - 受控时段数组
 * @param {Function} [onChange] - 时段变化回调 (ranges) => void
 * @param {number} [maxHours=24] - 单段时长上限（小时）
 * @param {boolean} [disabled=false] - 是否禁用
 * @param {boolean} [showSummary=true] - 是否显示合计行
 * @param {string} [addText] - 添加按钮文案（缺省走 i18n）
 * @param {string} [summaryText] - 合计标题文案（缺省走 i18n）
 * @param {string} [className=''] - 追加到根节点的类名
 * @returns {JSX.Element} 时段录入节点
 */
export default function TimeRangeInput({
  value = [],
  onChange,
  maxHours = 24,
  disabled = false,
  showSummary = true,
  addText,
  summaryText,
  className = '',
}) {
  const { t } = useI18n()
  const addMsg = addText ?? t('kit.timeRange.add')
  const summaryMsg = summaryText ?? t('kit.timeRange.summary')
  const removeMsg = t('kit.timeRange.remove')
  const { errors, totalMinutes } = useMemo(
    () => validateTimeRanges(value, { maxHours, t }),
    [value, maxHours, t],
  )

  /**
   * 更新指定行的字段：合并 patch 后回写整个受控数组。
   * @param {number} index 目标行下标
   * @param {object} patch 要覆盖的字段（如 { start: '09:00' }）
   */
  const update = (index, patch) => {
    onChange?.(value.map((item, i) => (i === index ? { ...item, ...patch } : item)))
  }

  // 追加一行空的时段（带唯一 id 供 React key 使用）
  const addRange = () => {
    onChange?.([...value, { id: uid('range'), start: '', end: '' }])
  }

  // 删除指定行的时段
  const removeRange = (index) => {
    onChange?.(value.filter((_, i) => i !== index))
  }

  const { hours, minutes } = splitDuration(totalMinutes * 60000)

  return (
    <div className={`kit-timerange ${className}`}>
      {value.map((range, index) => (
        <div className="kit-timerange__row" key={range.id ?? index}>
          <span className="kit-timerange__index">{index + 1}</span>

          <TimePicker
            value={toDayjs(range.start)}
            format={FORMAT}
            minuteStep={1}
            disabled={disabled}
            placeholder={t('kit.timeRange.start')}
            onChange={(time) => update(index, { start: time ? time.format(FORMAT) : '' })}
          />
          <span className="kit-timerange__dash">~</span>
          <TimePicker
            value={toDayjs(range.end)}
            format={FORMAT}
            minuteStep={1}
            disabled={disabled}
            placeholder={t('kit.timeRange.end')}
            onChange={(time) => update(index, { end: time ? time.format(FORMAT) : '' })}
          />

          <Tooltip title={removeMsg}>
            <Button
              type="text"
              size="small"
              danger
              disabled={disabled}
              icon={<DeleteOutlined />}
              aria-label={removeMsg}
              onClick={() => removeRange(index)}
            />
          </Tooltip>
        </div>
      ))}

      <div>
        <Button
          type="dashed"
          size="small"
          icon={<PlusOutlined />}
          disabled={disabled}
          onClick={addRange}
        >
          {addMsg}
        </Button>
      </div>

      {showSummary && (
        <div className="kit-timerange__summary">
          <span>{summaryMsg}</span>
          <span className="kit-timerange__total">
            {t('kit.timeRange.duration', { hours, minutes })}
            {totalMinutes > 0 && (
              <span className="kit-hint">{t('kit.timeRange.durationHint', { time: minutesToTime(totalMinutes) })}</span>
            )}
          </span>
        </div>
      )}

      {errors.length > 0 && (
        <ul className="kit-timerange__errors">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

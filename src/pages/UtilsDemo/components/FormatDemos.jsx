/**
 * FormatDemos · 格式化与脱敏演示
 * ===============================================================
 * 演示 Utils 格式化族：日期模板、相对时间、天数差、文件体积、千分位、百分比、mask 打码。
 * 相对时间卡用固定 now（2024-01-10 12:00）保证结果不随真实时间漂移；
 * 脱敏卡用受控 Input 实时看 mask 效果（13800138000 → 138****8000 样式）。
 * 依赖/插件：antd（Input/Space/Tag）。
 */
import { useState } from 'react'
import { Input, Space, Tag } from 'antd'
import {
  formatDate, formatRelativeTime, diffDays, formatFileSize, formatThousands, formatPercent, mask,
} from '@components/Utils/index.js'
import DemoCard from './DemoCard.jsx'
import { useI18n } from '@i18n/index.js'

/** 格式化与脱敏：日期 / 相对时间 / 体积 / 千分位 / 百分比 / 打码 */
export default function FormatDemos() {
  const { t } = useI18n()
  const [phone, setPhone] = useState('13800138000')
  const now = new Date(2024, 0, 10, 12, 0, 0).getTime()

  return (
    <>
      <DemoCard
        title={t('utilsdemo.fmtDateTitle')}
        desc={t('utilsdemo.fmtDateDesc')}
        usage="formatDate(date, 'YYYY-MM-DD HH:mm:ss')"
      >
        <div className="utils-demo__out">{formatDate(new Date(2024, 0, 2, 3, 4, 5))}</div>
        <div className="utils-demo__out">{formatDate(new Date(2024, 0, 2), 'YYYY/MM/DD')}</div>
      </DemoCard>

      <DemoCard
        title={t('utilsdemo.fmtRelativeTitle')}
        desc={t('utilsdemo.fmtRelativeDesc')}
        usage="formatRelativeTime(time, now)"
      >
        <div className="utils-demo__out">30 秒前 → {formatRelativeTime(now - 30_000, now)}</div>
        <div className="utils-demo__out">5 分钟前 → {formatRelativeTime(now - 5 * 60_000, now)}</div>
        <div className="utils-demo__out">3 天前 → {formatRelativeTime(now - 3 * 86_400_000, now)}</div>
      </DemoCard>

      <DemoCard
        title={t('utilsdemo.fmtDiffTitle')}
        desc={t('utilsdemo.fmtDiffDesc')}
        usage="diffDays(start, end)"
      >
        <div className="utils-demo__out">
          {formatDate(new Date(2024, 0, 1), 'YYYY-MM-DD')} ~ {formatDate(new Date(2024, 0, 15), 'YYYY-MM-DD')}
          {' → '}{diffDays(new Date(2024, 0, 1), new Date(2024, 0, 15))} 天
        </div>
      </DemoCard>

      <DemoCard
        title={t('utilsdemo.fmtFileTitle')}
        desc={t('utilsdemo.fmtFileDesc')}
        usage="formatFileSize(1536) // '1.50 KB'"
      >
        <Space wrap size={[8, 4]}>
          <Tag>{formatFileSize(1536)}</Tag>
          <Tag>{formatFileSize(5 * 1024 * 1024)}</Tag>
          <Tag>{formatThousands(1234567)}</Tag>
          <Tag>{formatPercent(0.8734)}</Tag>
        </Space>
      </DemoCard>

      <DemoCard
        title={t('utilsdemo.fmtMaskTitle')}
        desc={t('utilsdemo.fmtMaskDesc')}
        usage="mask('13800138000') // '138****8000'"
      >
        <Input value={phone} onChange={(e) => setPhone(e.target.value)} style={{ maxWidth: 220 }} />
        <div className="utils-demo__out">脱敏后：{mask(phone)}</div>
      </DemoCard>
    </>
  )
}

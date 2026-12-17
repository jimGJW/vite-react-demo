/**
 * DocTimeStamp · 文档页顶部「生成 / 最后升级」时间徽标
 * ===============================================================
 * 侧边栏「AI 文档」菜单下各文档页顶部统一展示这一对 Tag，时间取
 * lib/pageDocTimes.js（git 口径，与正文时间块、AiGuide 页面三处同源）。
 *
 * 用法：
 *  - 页面已有 actions={<Space>…</Space>}：直接 <DocTimeStamp route="/xxx" /> 塞进去；
 *  - 页面没有 actions：传 standalone 让组件自己包一层 <Space>。
 *
 * 时间缺失（route 未登记）时返回 null，不留空白占位。
 * 中文直给，不新增 i18n 键（11/17 约定）。
 */
import { Space, Tag } from 'antd'
import { memo } from 'react'
import { getPageDocTime } from '@lib/pageDocTimes.js'

function DocTimeStamp({ route, standalone = false }) {
  const tm = getPageDocTime(route)
  if (!tm || (!tm.createdAt && !tm.updatedAt)) return null

  const tags = (
    <>
      {tm.createdAt ? <Tag color="gold">生成 · {tm.createdAt}</Tag> : null}
      {tm.updatedAt ? <Tag color="red">最后升级 · {tm.updatedAt}</Tag> : null}
    </>
  )
  return standalone ? <Space wrap>{tags}</Space> : tags
}

export default memo(DocTimeStamp)

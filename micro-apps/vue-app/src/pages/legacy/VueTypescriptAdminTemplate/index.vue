<template>
  <div class="lvw-page">
    <!-- ============ 页头 ============ -->
    <header class="page-header-vue lvw-head">
      <div>
        <h1 title="加密代号（真实项目名不展示）"><ColorIcon name="FolderOpen" :size="22" /> {{ titleOf(PROJECT) }}</h1>
        <p class="lvw-head__sub">
          脱敏重实现自存量项目 <b>{{ titleOf(PROJECT) }}</b>（{{ PROJECT.stack.join(' / ') }}）。
          下方按业务域分区，每个域是一张可筛选、可增删改的表。
        </p>
        <p class="lvw-head__meta">
          <el-tag size="small" type="info">来源：{{ PROJECT.sourceLabel }}</el-tag>
          <el-tag size="small">模块 {{ PROJECT.moduleCount }}</el-tag>
          <el-tag size="small">业务域 {{ PROJECT.domainCount }}</el-tag>
          <el-tag size="small">页面 {{ DOMAINS.filter((d) => d.page).length }}</el-tag>
        </p>
      </div>
      <div class="lvw-head__actions">
        <el-button size="small" @click="openSource">查看脱敏原始源码</el-button>
        <el-button type="primary" :icon="Refresh" @click="resetAll">重置演示数据</el-button>
      </div>
    </header>

    <!-- ============ KPI ============ -->
    <section class="lvw-kpi">
      <div v-for="k in kpiList" :key="k.label" class="lvw-kpi__item">
        <span class="lvw-kpi__num">{{ k.value }}</span>
        <span class="lvw-kpi__label">{{ k.label }}</span>
      </div>
    </section>

    <!-- ============ 业务域顶部 tabbar ============ -->
    <legacy-page-nav
      v-model="activeKey"
      label="业务域"
      :options="navOptions"
      sticky
      wheel-scroll
    />

    <div v-if="d" :key="d.key" class="lvw-domain-outer">
      <div class="lvw-domain">
          <p class="lvw-tip">
            形态：<b>{{ d.patternLabel }}</b>
            <template v-if="d.modules.length">
              · 由 {{ d.modules.map((m) => m.label).join('、') }} 合成
            </template>
          </p>

          <!-- ---------- 页面原型（域带真实页面时） ----------
               与 React 侧 LegacyDomainView/PageProto/ 同构：
               按语义原型渲染成首页 / 列表 / 详情 / 购物车 / 订单 …，
               用的是源项目自己的文案与状态模型。 -->
          <legacy-page-proto v-if="d.page" :domain="d" />

          <!-- ---------- 表格域 ---------- -->
          <template v-else-if="d.pattern === 'table-list'">
            <div class="lvw-filter">
              <el-input
                v-model="keyword"
                placeholder="关键字检索"
                clearable
                class="lvw-filter__kw"
              />
              <el-select v-model="statusFilter" placeholder="按状态筛选" clearable class="lvw-filter__sel">
                <el-option v-for="s in statusOptions" :key="s" :label="s" :value="s" />
              </el-select>
              <el-button :icon="Search" @click="applyFilter">查询</el-button>
              <el-button :icon="RefreshLeft" @click="resetFilter">重置</el-button>
              <el-button type="primary" :icon="Plus" @click="openCreate">新增</el-button>
              <span class="lvw-filter__count">
                共 <b>{{ filteredRows.length }}</b> / {{ rows.length }} 条
              </span>
            </div>

            <el-table
              :data="pagedRows"
              border
              stripe
              row-key="__id"
              size="small"
              class="lvw-table"
            >
              <el-table-column type="index" label="#" width="52" align="center" />
              <el-table-column
                v-for="c in d.columns"
                :key="c.key"
                :prop="c.key"
                :label="c.label"
                min-width="120"
                show-overflow-tooltip
              >
                <template #default="{ row }">
                  <el-tag v-if="isStatus(c)" size="small" :type="statusType(row[c.key])">
                    {{ row[c.key] }}
                  </el-tag>
                  <span v-else>{{ row[c.key] }}</span>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="150" fixed="right">
                <template #default="{ row }">
                  <el-button link type="primary" size="small" @click="openEdit(row)">编辑</el-button>
                  <el-button link type="danger" size="small" @click="removeRow(row)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>

            <el-pagination
              v-model:current-page="page"
              v-model:page-size="pageSize"
              :total="filteredRows.length"
              :page-sizes="[10, 20, 50]"
              layout="total, sizes, prev, pager, next"
              class="lvw-pager"
            />
          </template>

          <!-- ---------- 表单域 ---------- -->
          <template v-else-if="d.pattern === 'form-editor'">
            <el-alert
              type="info"
              show-icon
              :closable="false"
              title="脱敏演示表单：校验与提交都是真的，但不会连接任何真实服务。"
              style="margin-bottom: 12px"
            />
            <el-form :model="form" :rules="rules" label-width="110px" style="max-width: 560px">
              <el-form-item
                v-for="f in formFields"
                :key="f.key"
                :label="f.label"
                :prop="f.key"
              >
                <el-input
                  v-if="isLongText(f)"
                  v-model="form[f.key]"
                  type="textarea"
                  :rows="3"
                  :placeholder="'请输入' + f.label"
                />
                <el-input-number
                  v-else-if="isNum(f)"
                  v-model="form[f.key]"
                  style="width: 100%"
                  :placeholder="'请输入' + f.label"
                />
                <el-select
                  v-else-if="isStatus(f) && d.options.length"
                  v-model="form[f.key]"
                  style="width: 100%"
                  :placeholder="'请选择' + f.label"
                >
                  <el-option v-for="o in d.options" :key="o" :label="o" :value="o" />
                </el-select>
                <el-input v-else v-model="form[f.key]" :placeholder="'请输入' + f.label" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="submitForm">提交</el-button>
                <el-button @click="resetForm">重置</el-button>
              </el-form-item>
            </el-form>
            <el-alert
              v-if="submitted"
              type="success"
              show-icon
              :closable="false"
              :title="'已提交（脱敏演示，未连接真实服务）：' + Object.keys(submitted).length + ' 个字段'"
            />
          </template>

          <!-- ---------- 看板域 ---------- -->
          <template v-else-if="d.pattern === 'dashboard'">
            <div class="lvw-dash">
              <div v-for="m in metricList" :key="m.label" class="lvw-dash__item">
                <span class="lvw-dash__num">{{ m.value }}</span>
                <span class="lvw-dash__label">{{ m.label }}</span>
              </div>
            </div>
            <el-table
              v-if="d.columns.length"
              :data="rows.slice(0, 5)"
              border
              stripe
              size="small"
              class="lvw-table"
            >
              <el-table-column
                v-for="c in d.columns"
                :key="c.key"
                :prop="c.key"
                :label="c.label"
                min-width="120"
              />
            </el-table>
          </template>

          <!-- ---------- 图表域 ---------- -->
          <template v-else-if="d.pattern === 'chart'">
            <p class="lvw-tip">
              按「{{ d.columns[0]?.label || '首列' }}」聚合的示例分布，数据来自脱敏内容层。
            </p>
            <div class="lvw-chart">
              <div v-for="s in series" :key="s.label" class="lvw-chart__col">
                <div class="lvw-chart__bar-wrap">
                  <div class="lvw-chart__bar" :style="{ height: barHeight(s.value) }" :title="s.label + '：' + s.value" />
                </div>
                <span class="lvw-chart__value">{{ s.value }}</span>
                <span class="lvw-chart__label">{{ s.label }}</span>
              </div>
            </div>
          </template>

          <!-- ---------- 详情域 ---------- -->
          <template v-else-if="d.pattern === 'detail'">
            <el-descriptions :column="2" border size="small">
              <el-descriptions-item v-for="c in d.columns" :key="c.key" :label="c.label">
                {{ rows[0]?.[c.key] ?? '—' }}
              </el-descriptions-item>
              <el-descriptions-item v-for="f in d.fields.slice(0, 6)" :key="f.key" :label="f.label">
                {{ f.type || 'text' }}
              </el-descriptions-item>
            </el-descriptions>
          </template>

          <!-- ---------- 设置域 ---------- -->
          <template v-else-if="d.pattern === 'settings'">
            <!-- ⚠ 12/01 去重：无源字段时不画「未抽取到配置项」空态（React 同口径） -->
            <div class="lvw-settings">
              <div v-for="f in d.fields.slice(0, 10)" :key="f.key" class="lvw-settings__row">
                <span>{{ f.label }}</span>
                <el-switch v-model="switches[f.key]" />
              </div>
            </div>
          </template>

          <!-- ---------- 卡片列表域 ---------- -->
          <template v-else-if="d.pattern === 'list'">
            <el-row :gutter="12">
              <el-col v-for="row in rows" :key="row.__id" :xs="24" :sm="12" :md="8" :lg="6">
                <el-card size="small" shadow="hover" class="lvw-card">
                  <div v-for="c in d.columns.slice(0, 4)" :key="c.key" class="lvw-card__row">
                    <span class="lvw-muted">{{ c.label }}</span>
                    <span>{{ row[c.key] }}</span>
                  </div>
                </el-card>
              </el-col>
            </el-row>
          </template>

          <!-- ---------- 登录域 ---------- -->
          <template v-else-if="d.pattern === 'login'">
            <el-card size="small" style="max-width: 360px">
              <el-form label-width="72px">
                <el-form-item v-for="f in formFields" :key="f.key" :label="f.label">
                  <el-input
                    v-model="form[f.key]"
                    type="password"
                    :placeholder="'请输入' + f.label"
                  />
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" style="width: 100%" @click="submitForm">登录</el-button>
                </el-form-item>
              </el-form>
              <el-alert
                v-if="submitted"
                type="success"
                show-icon
                :closable="false"
                title="演示登录成功，未提交任何凭据"
              />
            </el-card>
          </template>

          <!-- ---------- 通用域 ---------- -->
          <template v-else>
            <el-table
              v-if="d.columns.length"
              :data="rows"
              border
              stripe
              size="small"
              class="lvw-table"
            >
              <el-table-column
                v-for="c in d.columns"
                :key="c.key"
                :prop="c.key"
                :label="c.label"
                min-width="120"
              />
            </el-table>
            <div v-if="d.actions.length" class="lvw-actions">
              <el-button v-for="a in d.actions" :key="a.label" size="small">
                {{ a.label }}
              </el-button>
              <p class="lvw-tip">
                动作来自源项目源码抽取，为脱敏演示，未连接真实服务。
              </p>
            </div>
            <div v-if="!d.columns.length && !d.actions.length" class="lvw-empty-domain">
              <p v-if="d.archive">
                源码档案：源项目中未构成独立业务页面的目录与文档已合并到这里，
                共 <b>{{ d.modules.length }}</b> 个模块、
                <b>{{ (d.aliases || []).length }}</b> 个来源；均为源码真实抽取。
              </p>
              <p v-else>
                本域由 <b>{{ d.modules.length }}</b> 个模块、
                <b>{{ d.files.length }}</b> 个源码文件构成；
                <template v-if="!d.modules.length && !d.files.length">
                  源项目页面存在，但源码定位不到或文件为空，界面如实标注，不编造内容。
                </template>
              </p>
            </div>
          </template>

      </div>
    </div>

    <!-- ============ 编辑对话框 ============ -->
    <el-dialog v-model="editVisible" title="编辑记录" width="480px">
      <el-form :model="editForm" label-width="110px">
        <el-form-item v-for="c in current?.columns || []" :key="c.key" :label="c.label">
          <el-input-number
            v-if="isNumColumn(c)"
            v-model="editForm[c.key]"
            :min="0"
            size="small"
          />
          <el-select v-else-if="isStatusColumn(c)" v-model="editForm[c.key]" size="small">
            <el-option v-for="o in current.options" :key="o" :label="o" :value="o" />
          </el-select>
          <el-input
            v-else-if="isLongColumn(c)"
            v-model="editForm[c.key]"
            type="textarea"
            :rows="2"
            :placeholder="'请输入' + c.label"
          />
          <el-input v-else v-model="editForm[c.key]" :placeholder="'请输入' + c.label" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editVisible = false">取消</el-button>
        <el-button type="primary" @click="submitEdit">保存</el-button>
      </template>
    </el-dialog>

    <!-- ============ 新增对话框 ============ -->
    <el-dialog v-model="createVisible" title="新增记录" width="480px">
      <el-form :model="createForm" label-width="110px">
        <el-form-item v-for="c in current?.columns || []" :key="c.key" :label="c.label">
          <el-input-number
            v-if="isNumColumn(c)"
            v-model="createForm[c.key]"
            :min="0"
            size="small"
          />
          <el-select v-else-if="isStatusColumn(c)" v-model="createForm[c.key]" size="small">
            <el-option v-for="o in current.options" :key="o" :label="o" :value="o" />
          </el-select>
          <el-input
            v-else-if="isLongColumn(c)"
            v-model="createForm[c.key]"
            type="textarea"
            :rows="2"
            :placeholder="'请输入' + c.label"
          />
          <el-input v-else v-model="createForm[c.key]" :placeholder="'请输入' + c.label" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="createVisible = false">取消</el-button>
        <el-button type="primary" @click="submitCreate">创建</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
/**
 * pages/legacy/VueTypescriptAdminTemplate/index.vue · vue-typescript-admin-template 存量功能工作台
 * ===============================================================
 * 脱敏重实现自存量项目 vue-typescript-admin-template（Vue / Webpack / TypeScript / ECharts / CodeMirror / PDF/Excel）。
 *
 * 体例与 React 主站存量工作台一致：
 *   页头 → KPI → **业务域顶部 tabbar** → 每张表可筛选、可增删改。
 * 差别只在数据来源：域与列由语义规格抽取器从真实源码解析而来。
 *
 * 内容层（src/data/legacy/vue-typescript-admin-template.js）只放数据，
 * 本页只负责渲染与交互——筛选真的收敛、增删改真的改列表。
 *
 * ⚠ 数据全部脱敏（示例中心 / 示例用户 A / 正常 / 待处理…）。
 */
import { computed, reactive, ref, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Refresh, RefreshLeft, Search } from '@element-plus/icons-vue'
import { useRoute } from 'vue-router'
import LegacyPageNav from '../../../components/legacy-page-nav.vue'
import LegacyPageProto from '../../../components/legacy-page-proto.vue'
import ColorIcon from '../../../components/color-icon.vue'
import { titleOf } from '../../../lib/projectCode.js'
import {
  VUETYPESCRIPTADMINTEMPLATE_DOMAINS,
  VUETYPESCRIPTADMINTEMPLATE_PROJECT,
} from '../../../data/legacy/vue-typescript-admin-template.js'

const PROJECT = VUETYPESCRIPTADMINTEMPLATE_PROJECT
const DOMAINS = VUETYPESCRIPTADMINTEMPLATE_DOMAINS

/* ---------------- 选区 ---------------- */
/**
 * 业务域定位：模块总览页会带 ?domain=<业务域> 跳过来，
 * 进来就直接落在那个域的 Tab 上。域 key 形如 <projectId>::<业务域>。
 */
const route = useRoute()
/* 模块总览传源码目录末段；同类归并后的原域名在 aliases 里，两种都要认 */
function findDomainByParam(param) {
  if (!param) return null
  const leaf = (s) => String(s || '').split('/').filter(Boolean).pop() || ''
  return (
    DOMAINS.find(
      (d) =>
        d.key.endsWith('::' + param) ||
        d.label === param ||
        leaf(d.name) === param ||
        leaf(d.page?.dir) === param ||
        (d.aliases || []).some(
          (a) => a.label === param || leaf(a.name) === param || leaf(a.dir) === param,
        ),
    ) || null
  )
}
function pickInitialDomain() {
  const param = route.query.domain
  const hit = findDomainByParam(typeof param === 'string' ? param : '')
  if (hit) return hit.key
  return DOMAINS[0]?.key || null
}
const activeKey = ref(pickInitialDomain())
const current = computed(() => DOMAINS.find((d) => d.key === activeKey.value) || null)
/* 模板里仍用 d 引用当前域：顶部 tabbar 只负责选 key，域内容只渲染选中项，
   与原先 el-tab-pane 的懒加载口径一致，长列表不会一次铺开所有表。 */
const d = computed(() => current.value)

/**
 * tabbar 选项：域名 + 模块数角标。
 * 域最多近百个，滚动 / 吸顶 / 选中滚进视野由 LegacyPageNav 统一负责。
 */
const navOptions = computed(() =>
  DOMAINS.map((item) => ({
    value: item.key,
    label: item.label,
    count: item.modules.length,
  })),
)

/* ---------------- KPI ---------------- */
const kpiList = computed(() => [
  { label: '业务域', value: DOMAINS.length },
  { label: '功能模块', value: DOMAINS.reduce((s, d) => s + d.modules.length, 0) },
  { label: '表格类域', value: DOMAINS.filter((d) => d.pattern === 'table-list').length },
  { label: '表单类域', value: DOMAINS.filter((d) => d.pattern === 'form-editor').length },
])

/* ---------------- 表格态 ---------------- */
const rows = ref([])
const keyword = ref('')
const statusFilter = ref(null)
const page = ref(1)
const pageSize = ref(10)

/* 切换域时重置表格态 */
watch(
  current,
  (d) => {
    rows.value = d ? structuredClone(d.rows) : []
    keyword.value = ''
    statusFilter.value = null
    page.value = 1
  },
  { immediate: true },
)

/** 状态列 */
function statusCol() {
  const cols = current.value?.columns || []
  return cols.find((c) => isStatus(c)) || null
}

const statusOptions = computed(() => {
  const col = statusCol()
  if (!col) return []
  return [...new Set(rows.value.map((r) => String(r[col.key] ?? '')))].filter(Boolean)
})

const filteredRows = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  const col = statusCol()
  return rows.value.filter((r) => {
    if (col && statusFilter.value && String(r[col.key] ?? '') !== statusFilter.value) return false
    if (!kw) return true
    return (current.value?.columns || []).some((c) =>
      String(r[c.key] ?? '').toLowerCase().includes(kw),
    )
  })
})

const pagedRows = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filteredRows.value.slice(start, start + pageSize.value)
})

/* 查询按钮：筛选本身是响应式 computed（输入即生效），这里给明确反馈，
   不再只做「page=1」这个用户看不见的空操作。 */
function applyFilter() {
  page.value = 1
  ElMessage.info('筛选命中 ' + filteredRows.value.length + ' / ' + rows.value.length + ' 条')
}
function resetFilter() {
  keyword.value = ''
  statusFilter.value = null
  page.value = 1
}

function resetAll() {
  rows.value = current.value ? structuredClone(current.value.rows) : []
  resetFilter()
  ElMessage.success('已恢复到初始演示数据')
}

/** 与 React 侧同口径：从工作台直达主站的脱敏原始源码页。 */
function openSource() {
  const slug = PROJECT.slug || PROJECT.name
  window.open('/legacy/source/' + encodeURIComponent(slug), '_blank', 'noopener')
}

/* ---------------- 字段语义 ---------------- */
function isStatus(c) {
  return /status|state|状态|级别|等级/i.test((c.key || '') + ' ' + (c.label || ''))
}
function isNum(c) {
  return /count|num|qty|amount|price|value|score|total|数量|金额|评分|阈值/i.test(
    (c.key || '') + ' ' + (c.label || ''),
  )
}
function isLongText(c) {
  return /remark|note|comment|desc|备注|说明|描述/i.test(c.label || '')
}
function statusType(text) {
  const t = String(text || '')
  if (/正常|启用|在线|成功|完成/.test(t)) return 'success'
  if (/待|等待|处理中|进行/.test(t)) return 'warning'
  if (/异常|失败|离线|错误/.test(t)) return 'danger'
  return 'info'
}

/** 列语义：数值字段用数字输入，避免文本控件接受任意字符。 */
function isNumColumn(c) {
  return /金额|价格|数量|次数|price|count|qty|num/i.test(String(c.label) + ' ' + String(c.key))
}

/** 列语义：状态字段用枚举下拉，候选来自源项目 enum。 */
function isStatusColumn(c) {
  return /状态|阶段|status|state|stage/i.test(String(c.label) + ' ' + String(c.key))
}

/** 列语义：长文本字段用多行输入。 */
function isLongColumn(c) {
  return /描述|说明|备注|地址|详情|desc|remark|address/i.test(String(c.label) + ' ' + String(c.key))
}

/* ---------------- 编辑 / 删除 / 新增 ---------------- */
const editVisible = ref(false)
const editForm = reactive({})
const editTarget = ref(null)

function openEdit(row) {
  editTarget.value = row
  Object.keys(editForm).forEach((k) => delete editForm[k])
  Object.assign(editForm, row)
  editVisible.value = true
}

function submitEdit() {
  const idx = rows.value.findIndex((r) => r.__id === editTarget.value?.__id)
  if (idx >= 0) {
    rows.value[idx] = { ...rows.value[idx], ...editForm }
  }
  editVisible.value = false
  ElMessage.success('记录已保存')
}

function removeRow(row) {
  ElMessageBox.confirm('确认删除该记录？该操作在演示中不可撤销。', '删除确认', {
    type: 'warning',
    confirmButtonText: '确认删除',
    cancelButtonText: '取消',
  })
    .then(() => {
      rows.value = rows.value.filter((r) => r.__id !== row.__id)
      ElMessage.success('记录已删除')
    })
    .catch(() => {})
}

const createVisible = ref(false)
const createForm = reactive({})

function openCreate() {
  Object.keys(createForm).forEach((k) => delete createForm[k])
  createVisible.value = true
}

function submitCreate() {
  const row = { __id: current.value?.key + '#new-' + (rows.value.length + 1) }
  for (const c of current.value?.columns || []) row[c.key] = createForm[c.key]
  rows.value.unshift(row)
  createVisible.value = false
  page.value = 1
  ElMessage.success('已新增一条记录')
}

/* ---------------- 表单态 ---------------- */
const formFields = computed(() => {
  const d = current.value
  if (!d) return []
  return d.fields.length ? d.fields : d.filters
})

const form = reactive({})
const submitted = ref(null)
const switches = reactive({})

watch(
  formFields,
  (fs) => {
    Object.keys(form).forEach((k) => delete form[k])
    for (const f of fs) form[f.key] = ''
    submitted.value = null
  },
  { immediate: true },
)

const rules = computed(() => {
  const out = {}
  for (const f of formFields.value) {
    out[f.key] = [{ required: true, message: '请填写' + f.label, trigger: 'blur' }]
  }
  return out
})

function submitForm() {
  const payload = {}
  for (const f of formFields.value) payload[f.key] = form[f.key]
  submitted.value = payload
  ElMessage.success('已提交（脱敏演示，未连接真实服务）')
}

function resetForm() {
  for (const f of formFields.value) form[f.key] = ''
  submitted.value = null
}

/* ---------------- 看板 / 图表 ---------------- */
const metricList = computed(() => {
  const d = current.value
  if (!d) return []
  if (d.metrics.length) {
    return d.metrics.map((m, i) => ({ label: m.label, value: 10 + ((i * 37) % 90) }))
  }
  /* ⚠ 12/01 去重：删掉兜底 KPI 里的「可执行动作」（React 同口径） */
  return [
    { label: '记录总数', value: d.rows.length },
    { label: '字段数', value: d.columns.length },
    { label: '源码文件', value: d.files.length },
  ]
})

const series = computed(() => {
  const d = current.value
  if (!d || !d.columns.length) return []
  const col = d.columns[0]
  const buckets = new Map()
  for (const row of d.rows) {
    const key = String(row[col.key] ?? '')
    buckets.set(key, (buckets.get(key) || 0) + 1)
  }
  const out = [...buckets.entries()].map(([label, value]) => ({ label, value }))
  let i = 0
  while (out.length < 6 && d.rows.length) {
    out.push({ label: '序列 ' + (i + 1), value: 1 + ((i * 29) % 70) })
    i += 1
  }
  return out.slice(0, 10)
})

const seriesMax = computed(() => Math.max(...series.value.map((s) => s.value), 1))

function barHeight(v) {
  return Math.round((v / seriesMax.value) * 100) + '%'
}
</script>

<style lang="scss" src="./index.scss" scoped></style>

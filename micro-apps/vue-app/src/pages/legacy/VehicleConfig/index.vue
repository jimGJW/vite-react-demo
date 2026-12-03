<template>
  <div class="vc-page">
    <!-- ============ 页头 ============ -->
    <header class="page-header-vue vc-head">
      <div>
        <h1><ColorIcon name="Tool" :size="22" /> 车型配置中心</h1>
        <p class="vc-head__sub">
          脱敏重实现自存量项目 <b>cdp-admin-portal</b>（Vue 2 + element-ui，vue-admin-template 骨架）。
          源项目的「车系 / 品牌 / 渠道 / 颜色 / 选装 / 参数 / 车型」七个业务域，
          在此合并为一个可交互的配置工作台：左侧树选车系，右侧分区维护。
        </p>
      </div>
      <div class="vc-head__actions">
        <el-button type="primary" :icon="Plus" @click="openCreate">新增车型</el-button>
        <el-button :icon="Refresh" @click="resetAll">重置演示数据</el-button>
      </div>
    </header>

    <!-- ============ KPI ============ -->
    <section class="vc-kpi">
      <div v-for="k in kpiList" :key="k.label" class="vc-kpi__item">
        <span class="vc-kpi__num">{{ k.value }}</span>
        <span class="vc-kpi__label">{{ k.label }}</span>
      </div>
    </section>

    <div class="vc-body">
      <!-- ============ 左：品牌 / 车系树 ============ -->
      <aside class="vc-side">
        <div class="vc-side__head">
          <span>品牌与车系</span>
          <el-input
            v-model="treeKeyword"
            size="small"
            placeholder="按名称过滤"
            clearable
          />
        </div>
        <el-tree
          ref="treeRef"
          :data="treeData"
          node-key="id"
          :props="{ label: 'label', children: 'children' }"
          :filter-node-method="filterNode"
          :default-expanded-keys="defaultExpanded"
          highlight-current
          @node-click="onTreeClick"
        >
          <template #default="{ data }">
            <span class="vc-tree-node">
              <span class="vc-tree-node__label">{{ data.label }}</span>
              <span v-if="data.badge" class="vc-tree-node__badge">{{ data.badge }}</span>
            </span>
          </template>
        </el-tree>
        <p v-if="!treeData.length" class="vc-side__empty">没有匹配「{{ treeKeyword }}」的车系</p>
      </aside>

      <!-- ============ 右：分区工作区 ============ -->
      <section class="vc-main">
        <el-tabs v-model="activeTab" class="vc-tabs">
          <!-- ---------- 车型 ---------- -->
          <el-tab-pane label="车型" name="models">
            <div class="vc-filter">
              <el-input
                v-model="filters.keyword"
                placeholder="车型编码 / 名称"
                clearable
                class="vc-filter__kw"
              />
              <el-select v-model="filters.year" placeholder="年款" clearable class="vc-filter__sel">
                <el-option v-for="y in modelYears" :key="y" :label="`${y} 年款`" :value="y" />
              </el-select>
              <el-select v-model="filters.channel" placeholder="渠道" clearable class="vc-filter__sel">
                <el-option v-for="c in channels" :key="c.id" :label="c.name" :value="c.id" />
              </el-select>
              <el-select v-model="filters.status" placeholder="状态" clearable class="vc-filter__sel">
                <el-option v-for="s in modelStatus" :key="s.value" :label="s.label" :value="s.value" />
              </el-select>
              <el-button :icon="Search" @click="page = 1">查询</el-button>
              <el-button :icon="RefreshLeft" @click="resetFilters">重置</el-button>
              <span class="vc-filter__count">
                共 <b>{{ filteredModels.length }}</b> 个车型
              </span>
            </div>

            <el-table
              :data="pagedModels"
              border
              stripe
              row-key="modelId"
              size="small"
              class="vc-table"
            >
              <el-table-column type="index" label="#" width="52" align="center" />
              <el-table-column prop="modelCode" label="车型编码" width="106" sortable />
              <el-table-column prop="modelYear" label="年款" width="76" align="center" sortable />
              <el-table-column prop="seriesNameCn" label="所属车系" width="120" show-overflow-tooltip />
              <el-table-column prop="modelLineName" label="车型线" width="118" show-overflow-tooltip />
              <el-table-column prop="modelDescCn" label="车型名称" width="102" />
              <el-table-column prop="modelDescEn" label="英文名" width="106" show-overflow-tooltip />
              <el-table-column label="渠道" width="130">
                <template #default="{ row }">
                  <el-tag
                    v-for="cid in row.channelIds"
                    :key="cid"
                    size="small"
                    effect="plain"
                    class="vc-tag"
                  >
                    {{ channelName(cid) }}
                  </el-tag>
                  <span v-if="!row.channelIds.length" class="vc-muted">未绑定</span>
                </template>
              </el-table-column>
              <el-table-column label="来源" width="86" align="center">
                <template #default="{ row }">
                  <el-tag
                    size="small"
                    :type="row.isMySelf === '1' ? 'success' : 'info'"
                    effect="plain"
                  >
                    {{ row.isMySelf === '1' ? '本渠道' : '总部' }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column label="状态" width="86" align="center">
                <template #default="{ row }">
                  <el-tag size="small" :type="statusType(row.modelStatus)">
                    {{ statusLabel(row.modelStatus) }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="createTime" label="创建时间" width="106" />
              <el-table-column label="操作" width="176" fixed="right">
                <template #default="{ row }">
                  <el-button link type="primary" size="small" @click="openEdit(row)">编辑</el-button>
                  <el-button link type="primary" size="small" @click="openChannel(row)">
                    {{ row.channelIds.length ? '改渠道' : '绑渠道' }}
                  </el-button>
                  <el-button link type="danger" size="small" @click="removeModel(row)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>

            <el-pagination
              v-model:current-page="page"
              v-model:page-size="pageSize"
              :total="filteredModels.length"
              :page-sizes="[10, 20, 50]"
              layout="total, sizes, prev, pager, next, jumper"
              class="vc-pager"
            />
          </el-tab-pane>

          <!-- ---------- 颜色 ---------- -->
          <el-tab-pane name="colors">
            <template #label>
              <span>颜色 <em class="vc-tabnum">{{ scopedColors.length }}</em></span>
            </template>
            <p class="vc-tip">
              源项目 <b>color</b> 域：颜色挂在车系下，含中英文名、漆面类型与启用状态。
              点击色块可切换启用。
            </p>
            <div class="vc-swatches">
              <div
                v-for="c in scopedColors"
                :key="c.id"
                class="vc-swatch"
                :class="{ 'is-off': c.colorStatus !== 'onSale' }"
                @click="toggleColor(c)"
              >
                <span class="vc-swatch__chip" :style="{ background: c.colorHex }" />
                <span class="vc-swatch__cn">{{ c.colorNameCn }}</span>
                <span class="vc-swatch__en">{{ c.colorNameEn }}</span>
                <span class="vc-swatch__paint">{{ c.colorPainting }}</span>
                <span class="vc-swatch__code">{{ c.colorId }}</span>
              </div>
              <p v-if="!scopedColors.length" class="vc-muted vc-muted--block">
                当前车系下还没有配置颜色
              </p>
            </div>
          </el-tab-pane>

          <!-- ---------- 选装 ---------- -->
          <el-tab-pane name="options">
            <template #label>
              <span>选装 <em class="vc-tabnum">{{ scopedOptions.length }}</em></span>
            </template>
            <p class="vc-tip">
              源项目 <b>option</b> 域：选装项按「分组 + 价格 + 状态」维护，挂在车系下。
            </p>
            <div v-for="g in optionGroups" :key="g.name" class="vc-opgroup">
              <div class="vc-opgroup__head">
                <span class="vc-opgroup__name">{{ g.name }}</span>
                <span class="vc-opgroup__count">{{ g.items.length }} 项</span>
              </div>
              <div class="vc-opgroup__items">
                <div v-for="o in g.items" :key="o.id" class="vc-opitem">
                  <span class="vc-opitem__name">{{ o.optionNameCn }}</span>
                  <span class="vc-opitem__code">{{ o.optionId }}</span>
                  <span class="vc-opitem__price">￥{{ o.optionPrice.toLocaleString('zh-CN') }}</span>
                  <el-tag
                    size="small"
                    :type="o.optionStatus === 'onSale' ? 'success' : 'info'"
                    effect="plain"
                  >
                    {{ o.optionStatus === 'onSale' ? '在售' : '停用' }}
                  </el-tag>
                </div>
              </div>
            </div>
          </el-tab-pane>

          <!-- ---------- 参数 ---------- -->
          <el-tab-pane name="params">
            <template #label>
              <span>技术参数 <em class="vc-tabnum">{{ parameterKeyword ? paramFiltered.length : parameters.length }}</em></span>
            </template>
            <div class="vc-filter">
              <el-input
                v-model="parameterKeyword"
                placeholder="参数编码 / 名称"
                clearable
                class="vc-filter__kw"
              />
            </div>
            <el-table :data="paramFiltered" border stripe size="small" class="vc-table">
              <el-table-column prop="parameterCode" label="参数编码" width="110" />
              <el-table-column prop="parameterName" label="参数名称" min-width="180" />
              <el-table-column prop="parameterUnit" label="单位" width="110" />
              <el-table-column prop="createUser" label="创建人" width="130" />
              <el-table-column prop="createTime" label="创建时间" width="120" />
            </el-table>
          </el-tab-pane>
        </el-tabs>
      </section>
    </div>

    <!-- ============ 编辑抽屉 ============ -->
    <el-drawer v-model="drawerVisible" title="编辑车型" size="440px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="92px">
        <el-form-item label="车型编码" prop="modelCode">
          <el-input v-model="form.modelCode" placeholder="如 S012601" />
        </el-form-item>
        <el-form-item label="年款" prop="modelYear">
          <el-select v-model="form.modelYear" class="vc-full">
            <el-option v-for="y in modelYears" :key="y" :label="`${y} 年款`" :value="y" />
          </el-select>
        </el-form-item>
        <el-form-item label="所属车系" prop="seriesId">
          <el-select v-model="form.seriesId" class="vc-full">
            <el-option
              v-for="s in seriesList"
              :key="s.id"
              :label="`${s.seriesNameCn}（${s.seriesCode}）`"
              :value="s.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="车型线" prop="modelLineName">
          <el-input v-model="form.modelLineName" />
        </el-form-item>
        <el-form-item label="中文名称" prop="modelDescCn">
          <el-input v-model="form.modelDescCn" />
        </el-form-item>
        <el-form-item label="英文名称" prop="modelDescEn">
          <el-input v-model="form.modelDescEn" />
        </el-form-item>
        <el-form-item label="状态" prop="modelStatus">
          <el-select v-model="form.modelStatus" class="vc-full">
            <el-option v-for="s in modelStatus" :key="s.value" :label="s.label" :value="s.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="渠道">
          <el-select v-model="form.channelIds" multiple class="vc-full" placeholder="可多选">
            <el-option v-for="c in channels" :key="c.id" :label="c.name" :value="c.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="选填" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="drawerVisible = false">取消</el-button>
        <el-button type="primary" @click="submitEdit">保存</el-button>
      </template>
    </el-drawer>

    <!-- ============ 新增车型对话框 ============ -->
    <el-dialog v-model="createVisible" title="新增车型" width="480px">
      <el-form ref="createRef" :model="createForm" :rules="rules" label-width="92px">
        <el-form-item label="车型编码" prop="modelCode">
          <el-input v-model="createForm.modelCode" placeholder="如 S08NEW01" />
        </el-form-item>
        <el-form-item label="年款" prop="modelYear">
          <el-select v-model="createForm.modelYear" class="vc-full">
            <el-option v-for="y in modelYears" :key="y" :label="`${y} 年款`" :value="y" />
          </el-select>
        </el-form-item>
        <el-form-item label="所属车系" prop="seriesId">
          <el-select v-model="createForm.seriesId" class="vc-full">
            <el-option
              v-for="s in seriesList"
              :key="s.id"
              :label="`${s.seriesNameCn}（${s.seriesCode}）`"
              :value="s.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="中文名称" prop="modelDescCn">
          <el-input v-model="createForm.modelDescCn" />
        </el-form-item>
        <el-form-item label="英文名称" prop="modelDescEn">
          <el-input v-model="createForm.modelDescEn" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="createVisible = false">取消</el-button>
        <el-button type="primary" @click="submitCreate">创建</el-button>
      </template>
    </el-dialog>

    <!-- ============ 渠道绑定对话框 ============ -->
    <el-dialog v-model="channelVisible" title="调整绑定渠道" width="420px">
      <p class="vc-tip">
        源项目里「车型 ↔ 渠道」是多对多关系（渠道可拓展车型池），
        这里保留同样的勾选语义。
      </p>
      <el-checkbox-group v-model="channelPick" class="vc-channel-list">
        <el-checkbox v-for="c in channels" :key="c.id" :value="c.id" :label="c.id">
          {{ c.name }} <em class="vc-muted">{{ c.desc }}</em>
        </el-checkbox>
      </el-checkbox-group>
      <template #footer>
        <el-button @click="channelVisible = false">取消</el-button>
        <el-button type="primary" @click="submitChannel">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
/**
 * pages/legacy/VehicleConfig/index.vue · 车型配置中心
 * ===============================================================
 * 脱敏重实现自存量项目 cdp-admin-portal（Vue 2 + element-ui）。
 * 移植时**不是复制代码**，而是把源项目的业务域与交互关系在
 * Vue 3 + element-plus 下重新实现一遍，数据来自内容层
 * src/data/legacy/cdp.js（唯一真源，对齐 React 侧 src/lib 的体例）。
 *
 * 实现了哪些真功能：
 *   1. 品牌 → 车系两级树，带车型/颜色/选装角标，支持名称过滤与联动选中；
 *   2. 车型列表：关键字 + 年款 + 渠道 + 状态 四维筛选、排序、分页；
 *   3. 行内操作：编辑（抽屉 + 表单校验）、调整绑定渠道、删除（二次确认）；
 *   4. 新增车型：表单校验（编码唯一/格式、年款必选）后写入列表；
 *   5. 颜色区：色板渲染 + 点击切换启用状态；
 *   6. 选装区：按分组聚合展示，含价格与在售状态；
 *   7. 参数区：关键字检索的技术参数表。
 */
import ColorIcon from '../../../components/color-icon.vue'
import { computed, reactive, ref, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Refresh, RefreshLeft, Search } from '@element-plus/icons-vue'
import {
  BRANDS,
  CHANNELS,
  COLORS,
  MODEL_STATUS,
  MODEL_YEARS,
  MODELS,
  OPTIONS,
  PARAMETERS,
  SERIES,
  seriesStats,
} from '../../../data/legacy/cdp.js'

/* ---------------- 静态字典 ---------------- */
const brands = BRANDS
const channels = CHANNELS
const modelStatus = MODEL_STATUS
const modelYears = MODEL_YEARS
const seriesList = SERIES
const parameters = PARAMETERS
const stats = seriesStats()

/* ---------------- 本地可写状态（演示数据，允许交互改动） ---------------- */
/** 深拷贝一份，改动只影响本页，不污染内容层 */
const models = ref(structuredClone(MODELS))
const colors = ref(structuredClone(COLORS))
const options = ref(structuredClone(OPTIONS))

/* ---------------- 选区 ---------------- */
const activeTab = ref('models')
/** 当前选中的车系 id；null 表示「全部」 */
const selectedSeriesId = ref(null)
const treeKeyword = ref('')
const treeRef = ref(null)

/* ---------------- 车型筛选 ---------------- */
const filters = reactive({ keyword: '', year: null, channel: null, status: null })
const page = ref(1)
const pageSize = ref(10)

/* ---------------- 树 ---------------- */
const treeData = computed(() => {
  const kw = treeKeyword.value.trim().toLowerCase()
  const out = []
  for (const b of brands) {
    const children = seriesList
      .filter((s) => s.brandCode === b.brandCode)
      .filter((s) => {
        if (!kw) return true
        return (
          s.seriesNameCn.toLowerCase().includes(kw) ||
          s.seriesNameEn.toLowerCase().includes(kw) ||
          s.seriesCode.toLowerCase().includes(kw)
        )
      })
      .map((s) => {
        const st = stats.find((x) => x.seriesId === s.id)
        return {
          id: s.id,
          label: s.seriesNameCn,
          badge: st ? st.modelCount : 0,
          raw: s,
        }
      })
    if (!children.length && kw) continue
    out.push({
      id: `B-${b.brandCode}`,
      label: b.brandName,
      children: children.length ? children : [{ id: `EMPTY-${b.brandCode}`, label: '（暂无车系）', disabled: true }],
    })
  }
  return out
})

/** 默认展开所有品牌节点 */
const defaultExpanded = computed(() => treeData.value.map((n) => n.id))

/** 树节点过滤（el-tree filter-node-method） */
function filterNode(value, data) {
  if (!value) return true
  const kw = value.trim().toLowerCase()
  return String(data.label).toLowerCase().includes(kw)
}

watch(treeKeyword, (v) => treeRef.value?.filter(v))

/** 点击树节点 → 联动筛选 */
function onTreeClick(data) {
  if (data.disabled) return
  const isBrand = String(data.id).startsWith('B-')
  selectedSeriesId.value = isBrand ? null : data.id
  page.value = 1
}

/* ---------------- 车型列表派生 ---------------- */

/** 命中当前车系 + 四维筛选 */
const filteredModels = computed(() => {
  const kw = filters.keyword.trim().toLowerCase()
  return models.value.filter((m) => {
    if (selectedSeriesId.value && m.seriesId !== selectedSeriesId.value) return false
    if (filters.year && m.modelYear !== filters.year) return false
    if (filters.status && m.modelStatus !== filters.status) return false
    if (filters.channel && !m.channelIds.includes(filters.channel)) return false
    if (kw) {
      const hit =
        m.modelCode.toLowerCase().includes(kw) ||
        m.modelDescCn.toLowerCase().includes(kw) ||
        m.modelDescEn.toLowerCase().includes(kw)
      if (!hit) return false
    }
    return true
  })
})

/** 分页切片 */
const pagedModels = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filteredModels.value.slice(start, start + pageSize.value)
})

watch([() => filters.keyword, () => filters.year, () => filters.channel, () => filters.status], () => {
  page.value = 1
})

function resetFilters() {
  filters.keyword = ''
  filters.year = null
  filters.channel = null
  filters.status = null
  page.value = 1
}

/** 全量重置：回到内容层的初始快照 */
function resetAll() {
  models.value = structuredClone(MODELS)
  colors.value = structuredClone(COLORS)
  options.value = structuredClone(OPTIONS)
  resetFilters()
  selectedSeriesId.value = null
  ElMessage.success('已恢复到初始演示数据')
}

/* ---------------- 字典查表 ---------------- */
function channelName(id) {
  return channels.find((c) => c.id === id)?.name || id
}
function statusLabel(v) {
  return modelStatus.find((s) => s.value === v)?.label || v
}
function statusType(v) {
  const tone = modelStatus.find((s) => s.value === v)?.tone
  return tone === 'default' ? 'info' : tone
}

/* ---------------- KPI ---------------- */
const kpiList = computed(() => {
  const scoped = filteredModels.value
  return [
    { label: '品牌', value: brands.length },
    { label: '车系', value: seriesList.length },
    { label: '车型（当前筛选）', value: scoped.length },
    { label: '在售车型', value: scoped.filter((m) => m.modelStatus === 'onSale').length },
    { label: '颜色', value: scopedColors.value.length },
    { label: '选装项', value: scopedOptions.value.length },
  ]
})

/* ---------------- 颜色区 ---------------- */
const scopedColors = computed(() => {
  if (!selectedSeriesId.value) return colors.value
  return colors.value.filter((c) => c.seriesId === selectedSeriesId.value)
})

function toggleColor(c) {
  c.colorStatus = c.colorStatus === 'onSale' ? 'stopSale' : 'onSale'
  ElMessage.success(`${c.colorNameCn} 已${c.colorStatus === 'onSale' ? '启用' : '停用'}`)
}

/* ---------------- 选装区 ---------------- */
const scopedOptions = computed(() => {
  if (!selectedSeriesId.value) return options.value
  return options.value.filter((o) => o.seriesId === selectedSeriesId.value)
})

const optionGroups = computed(() => {
  const map = new Map()
  for (const o of scopedOptions.value) {
    if (!map.has(o.optionGroup)) map.set(o.optionGroup, [])
    map.get(o.optionGroup).push(o)
  }
  return [...map.entries()].map(([name, items]) => ({ name, items }))
})

/* ---------------- 参数区 ---------------- */
const parameterKeyword = ref('')
const paramFiltered = computed(() => {
  const kw = parameterKeyword.value.trim().toLowerCase()
  if (!kw) return parameters
  return parameters.filter(
    (p) =>
      p.parameterCode.toLowerCase().includes(kw) || p.parameterName.toLowerCase().includes(kw),
  )
})

/* ---------------- 表单校验规则 ---------------- */
const rules = {
  modelCode: [
    { required: true, message: '请输入车型编码', trigger: 'blur' },
    {
      validator: (_r, value, cb) => {
        if (!value) return cb()
        const dup = models.value.some((m) => m.modelCode === value)
        cb(dup ? new Error('该车型编码已存在') : null)
      },
      trigger: 'blur',
    },
  ],
  modelYear: [{ required: true, message: '请选择年款', trigger: 'change' }],
  seriesId: [{ required: true, message: '请选择所属车系', trigger: 'change' }],
  modelDescCn: [{ required: true, message: '请输入中文名称', trigger: 'blur' }],
  modelDescEn: [{ required: true, message: '请输入英文名称', trigger: 'blur' }],
}

/* ---------------- 编辑抽屉 ---------------- */
const drawerVisible = ref(false)
const formRef = ref(null)
const form = reactive(emptyModel())

function emptyModel() {
  return {
    modelId: '',
    modelCode: '',
    modelYear: modelYears[0],
    seriesId: '',
    modelLineName: '',
    modelDescCn: '',
    modelDescEn: '',
    modelStatus: 'onSale',
    channelIds: [],
    remark: '',
  }
}

function openEdit(row) {
  Object.assign(form, JSON.parse(JSON.stringify(row)), { remark: '' })
  drawerVisible.value = true
  formRef.value?.clearValidate()
}

function submitEdit() {
  formRef.value.validate((ok) => {
    if (!ok) return
    const idx = models.value.findIndex((m) => m.modelId === form.modelId)
    if (idx >= 0) {
      const target = models.value[idx]
      const oldSeries = target.seriesId
      target.modelCode = form.modelCode
      target.modelYear = form.modelYear
      target.seriesId = form.seriesId
      const s = seriesList.find((x) => x.id === form.seriesId)
      target.seriesNameCn = s?.seriesNameCn || target.seriesNameCn
      target.modelLineName = form.modelLineName
      target.modelDescCn = form.modelDescCn
      target.modelDescEn = form.modelDescEn
      target.modelStatus = form.modelStatus
      target.channelIds = [...form.channelIds]
      if (oldSeries !== form.seriesId) {
        ElMessage.info('车系已变更，关联的颜色与选装仍保留在原车系下')
      }
    }
    drawerVisible.value = false
    ElMessage.success('车型已保存')
  })
}

/* ---------------- 新增车型 ---------------- */
const createVisible = ref(false)
const createRef = ref(null)
const createForm = reactive({
  modelCode: '',
  modelYear: modelYears[modelYears.length - 1],
  seriesId: selectedSeriesId.value || seriesList[0]?.id || '',
  modelDescCn: '',
  modelDescEn: '',
})

function openCreate() {
  Object.assign(createForm, {
    modelCode: '',
    modelYear: modelYears[modelYears.length - 1],
    seriesId: selectedSeriesId.value || seriesList[0]?.id || '',
    modelDescCn: '',
    modelDescEn: '',
  })
  createVisible.value = true
  createRef.value?.clearValidate()
}

function submitCreate() {
  createRef.value.validate((ok) => {
    if (!ok) return
    const s = seriesList.find((x) => x.id === createForm.seriesId)
    models.value.unshift({
      modelId: `MD-N${String(models.value.length + 1).padStart(4, '0')}`,
      modelCode: createForm.modelCode,
      modelYear: createForm.modelYear,
      seriesId: createForm.seriesId,
      seriesNameCn: s?.seriesNameCn || '',
      seriesCode: s?.seriesCode || '',
      modelLineId: s?.seriesLine || '',
      modelLineName: s?.seriesLine || '',
      modelDescCn: createForm.modelDescCn,
      modelDescEn: createForm.modelDescEn,
      engineId: 'EN-1',
      isMySelf: '1',
      channelIds: [],
      modelStatus: 'preSale',
      createTime: '2026-07-31',
    })
    createVisible.value = false
    page.value = 1
    ElMessage.success(`已新增车型「${createForm.modelDescCn}」`)
  })
}

/* ---------------- 渠道绑定 ---------------- */
const channelVisible = ref(false)
const channelPick = ref([])
let channelTargetId = ''

function openChannel(row) {
  channelTargetId = row.modelId
  channelPick.value = [...row.channelIds]
  channelVisible.value = true
}

function submitChannel() {
  const row = models.value.find((m) => m.modelId === channelTargetId)
  if (row) {
    row.channelIds = [...channelPick.value]
    ElMessage.success(`「${row.modelDescCn}」已绑定 ${row.channelIds.length} 个渠道`)
  }
  channelVisible.value = false
}

/* ---------------- 删除 ---------------- */
function removeModel(row) {
  ElMessageBox.confirm(
    `确认删除车型「${row.modelDescCn}（${row.modelCode}）」？该操作在演示中不可撤销。`,
    '删除确认',
    { type: 'warning', confirmButtonText: '确认删除', cancelButtonText: '取消' },
  ).then(() => {
    models.value = models.value.filter((m) => m.modelId !== row.modelId)
    ElMessage.success('车型已删除')
  }).catch(() => {})
}
</script>

<style lang="scss" src="./index.scss" scoped></style>

<template>
  <div class="dw-page">
    <!-- ============ 页头 ============ -->
    <header class="page-header-vue dw-head">
      <div>
        <h1><ColorIcon name="BarChart" :size="22" /> 经销商订单工作台</h1>
        <p class="dw-head__sub">
          脱敏重实现自存量项目 <b>dcop-admin-portal / saic-backend</b>（Vue 2 + element-ui + iview + mint-ui，DealerApp 骨架）。
          源项目里 1563 行的订单页、客流漏斗报表、订单分析报表与线索规则构造器，
          在此合并为一个可操作的工作台。
        </p>
      </div>
      <div class="dw-head__actions">
        <el-button :icon="Upload" @click="uploadVisible = true">导入线索</el-button>
        <el-button type="primary" :icon="Download" @click="exportOrders">导出订单表</el-button>
      </div>
    </header>

    <!-- ============ KPI + 趋势图 ============ -->
    <section class="dw-top">
      <div class="dw-kpi">
        <div v-for="k in kpiList" :key="k.label" class="dw-kpi__item">
          <span class="dw-kpi__num">{{ k.value }}</span>
          <span class="dw-kpi__label">{{ k.label }}</span>
        </div>
      </div>
      <div class="dw-trend">
        <div class="dw-trend__head">
          <span>近 12 个月有效订单趋势</span>
          <em class="dw-trend__delta">
            较期初 {{ analysisDelta >= 0 ? '+' : '' }}{{ analysisDelta }}
          </em>
        </div>
        <MChart type="area" :data="trendSeries" :height="128" color="#409eff" />
      </div>
    </section>

    <el-tabs v-model="activeTab" class="dw-tabs">
      <!-- ---------- 订单 ---------- -->
      <el-tab-pane label="订单列表" name="orders">
        <div class="dw-filter">
          <el-input
            v-model="filters.keyword"
            placeholder="订单号 / 客户 / 车型"
            clearable
            class="dw-filter__kw"
          />
          <el-select v-model="filters.status" placeholder="订单状态" clearable class="dw-filter__sel">
            <el-option
              v-for="s in orderStatus"
              :key="s.value"
              :label="s.label"
              :value="s.value"
            />
          </el-select>
          <el-select v-model="filters.invoice" placeholder="发票状态" clearable class="dw-filter__sel">
            <el-option
              v-for="s in invoiceStatus"
              :key="s.value"
              :label="s.label"
              :value="s.value"
            />
          </el-select>
          <el-select v-model="filters.consultant" placeholder="销售顾问" clearable class="dw-filter__sel">
            <el-option v-for="c in consultants" :key="c.userId" :label="c.name" :value="c.name" />
          </el-select>
          <el-button :icon="Search" @click="page = 1">查询</el-button>
          <el-button :icon="RefreshLeft" @click="resetFilters">重置</el-button>
          <span class="dw-filter__count">
            共 <b>{{ filteredOrders.length }}</b> 条订单
          </span>
        </div>

        <el-table :data="pagedOrders" border stripe size="small" class="dw-table">
          <el-table-column prop="orderId" label="订单号" width="126" sortable />
          <el-table-column label="客户" min-width="150">
            <template #default="{ row }">
              <div class="dw-cust">
                <span class="dw-cust__name">{{ row.custName }}</span>
                <span class="dw-cust__code">{{ row.customerCode }} · {{ row.oppCustMobile }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="车型" min-width="180">
            <template #default="{ row }">
              <div class="dw-model">
                <span>{{ row.modelDescCn }}</span>
                <em>{{ row.seriesNameCn }}</em>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="金额" width="128" align="right">
            <template #default="{ row }">
              <div class="dw-money">
                <span class="dw-money__total">￥{{ row.paymentMoney.toLocaleString('zh-CN') }}</span>
                <em>已收 ￥{{ row.currentMoney.toLocaleString('zh-CN') }}</em>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="订单状态" width="94" align="center">
            <template #default="{ row }">
              <el-tag size="small" :type="statusTone(row.orderStatus)">
                {{ statusLabel(row.orderStatus) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="发票" width="86" align="center">
            <template #default="{ row }">
              <el-tag size="small" effect="plain" :type="invoiceTone(row.invoiceStatus)">
                {{ invoiceLabel(row.invoiceStatus) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="salesConsultantName" label="顾问" width="86" />
          <el-table-column prop="createTime" label="下单日期" width="106" sortable />
          <el-table-column label="操作" width="164" fixed="right">
            <template #default="{ row }">
              <el-button link type="primary" size="small" @click="openDetail(row)">详情</el-button>
              <el-button
                v-if="nextStatus(row)"
                link
                type="success"
                size="small"
                @click="advanceOrder(row)"
              >
                {{ statusLabel(nextStatus(row)) }}
              </el-button>
              <el-button
                v-if="row.orderStatus !== 'cancelled'"
                link
                type="danger"
                size="small"
                @click="cancelOrder(row)"
              >
                取消
              </el-button>
            </template>
          </el-table-column>
        </el-table>

        <el-pagination
          v-model:current-page="page"
          v-model:page-size="pageSize"
          :total="filteredOrders.length"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next, jumper"
          class="dw-pager"
        />
      </el-tab-pane>

      <!-- ---------- 客流漏斗 ---------- -->
      <el-tab-pane label="客流漏斗" name="flow">
        <p class="dw-tip">
          源项目 <b>report/shopflow.vue</b>：统计各门店的到店客流、首问线索（首黄牌）、
          首问非线索与无车需求，并给出首问线索占比。
        </p>
        <div class="dw-flow">
          <div class="dw-flow__chart">
            <MChart
              type="donut"
              :data="flowSegments"
              :height="200"
              legend
              :centerText="flowRateText"
              centerSub="加权首问线索率"
            />
          </div>
          <div class="dw-flow__table">
            <el-table :data="shopFlow" border size="small">
              <el-table-column prop="shopName" label="门店" width="120" />
              <el-table-column prop="walkinLeadsTotal" label="到店客流" width="90" align="right" />
              <el-table-column prop="walkinLeadsFirstYellowCnt" label="首问线索" width="90" align="right" />
              <el-table-column label="首问线索率" width="100" align="right">
                <template #default="{ row }">
                  <span class="dw-rate">{{ row.walkinLeadsFirstYellowRate }}%</span>
                </template>
              </el-table-column>
              <el-table-column prop="walkinLeadsFirstNotyellowCnt" label="首问非线索" width="100" align="right" />
              <el-table-column prop="walkinLeadsNoCarCnt" label="无车需求" width="90" align="right" />
            </el-table>
          </div>
        </div>
      </el-tab-pane>

      <!-- ---------- 订单分析 ---------- -->
      <el-tab-pane label="订单分析" name="analysis">
        <p class="dw-tip">
          源项目 <b>report/orderanaly.vue</b>：按月统计期初订单、有效订单、新增订单、
          首单客户与转化订单。下方柱状图对比期初与有效订单。
        </p>
        <el-table :data="orderAnalysis" border stripe size="small" class="dw-table dw-table--analysis">
          <el-table-column prop="month" label="月份" width="100" fixed />
          <el-table-column prop="beginOrderCnt" label="期初订单" width="96" align="right" />
          <el-table-column prop="effectiveOrderCnt" label="有效订单" width="96" align="right" />
          <el-table-column label="新增订单" width="96" align="right">
            <template #default="{ row }">
              <span :class="row.increaseOrderCnt >= 0 ? 'dw-up' : 'dw-down'">
                {{ row.increaseOrderCnt >= 0 ? '+' : '' }}{{ row.increaseOrderCnt }}
              </span>
            </template>
          </el-table-column>
          <el-table-column prop="firstOrderCnt" label="首单客户" width="96" align="right" />
          <el-table-column prop="transferOrderCnt" label="转化订单" width="96" align="right" />
          <el-table-column label="有效率" min-width="140">
            <template #default="{ row }">
              <div class="dw-bar">
                <span class="dw-bar__fill" :style="{ width: `${rate(row.effectiveOrderCnt, row.beginOrderCnt)}%` }" />
                <em>{{ rate(row.effectiveOrderCnt, row.beginOrderCnt) }}%</em>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>

      <!-- ---------- 线索规则 ---------- -->
      <el-tab-pane label="线索规则" name="rules">
        <p class="dw-tip">
          源项目 <b>rulecreation/creatrule.vue</b>：三段式条件构造器
          （左值字段 + 运算符 + 右值），并用权重（salience）决定派单优先级。
        </p>
        <div class="dw-rules">
          <div class="dw-rules__list">
            <div v-for="r in rules" :key="r.id" class="dw-rule" :class="{ 'is-off': !r.enabled }">
              <div class="dw-rule__top">
                <span class="dw-rule__name">{{ r.ruleName }}</span>
                <el-switch
                  v-model="r.enabled"
                  size="small"
                  active-text="启用"
                  inactive-text="停用"
                />
              </div>
              <div class="dw-rule__cond">
                <span class="dw-rule__key">{{ keyLabel(r.lhsKeyName) }}</span>
                <span class="dw-rule__op">{{ opLabel(r.boundsymbolName) }}</span>
                <span class="dw-rule__val">{{ r.lhsValueName }}</span>
              </div>
              <div class="dw-rule__foot">
                <span class="dw-rule__weight">
                  权重
                  <span class="dw-rule__weightbar">
                    <i :style="{ width: `${r.salience}%` }" />
                  </span>
                  <b>{{ r.salience }}</b>
                </span>
                <span class="dw-rule__author">{{ r.userName }}</span>
              </div>
            </div>
          </div>

          <div class="dw-rules__form">
            <h3>新增规则</h3>
            <el-form ref="ruleRef" :model="ruleForm" :rules="ruleRules" label-width="76px">
              <el-form-item label="规则名" prop="ruleName">
                <el-input v-model="ruleForm.ruleName" placeholder="如 高预算优先派单" />
              </el-form-item>
              <el-form-item label="左值字段" prop="lhsKeyName">
                <el-select v-model="ruleForm.lhsKeyName" class="dw-full">
                  <el-option v-for="k in ruleKeys" :key="k.value" :label="k.label" :value="k.value" />
                </el-select>
              </el-form-item>
              <el-form-item label="运算符" prop="boundsymbolName">
                <el-select v-model="ruleForm.boundsymbolName" class="dw-full">
                  <el-option v-for="o in ruleOperators" :key="o.value" :label="o.label" :value="o.value" />
                </el-select>
              </el-form-item>
              <el-form-item label="右值" prop="lhsValueName">
                <el-input v-model="ruleForm.lhsValueName" placeholder="如 30 万以上" />
              </el-form-item>
              <el-form-item label="权重">
                <el-slider v-model="ruleForm.salience" :min="1" :max="100" show-input />
              </el-form-item>
              <el-button type="primary" @click="submitRule">添加规则</el-button>
            </el-form>
          </div>
        </div>
      </el-tab-pane>
    </el-tabs>

    <!-- ============ 订单详情抽屉 ============ -->
    <el-drawer v-model="detailVisible" title="订单详情" size="460px">
      <template v-if="current">
        <div class="dw-detail__head">
          <span class="dw-detail__id">{{ current.orderId }}</span>
          <el-tag size="small" :type="statusTone(current.orderStatus)">
            {{ statusLabel(current.orderStatus) }}
          </el-tag>
        </div>
        <el-descriptions :column="1" border size="small" class="dw-detail__desc">
          <el-descriptions-item label="客户">{{ current.custName }}</el-descriptions-item>
          <el-descriptions-item label="商机客户">{{ current.oppCustName }}</el-descriptions-item>
          <el-descriptions-item label="客户编码">{{ current.customerCode }}</el-descriptions-item>
          <el-descriptions-item label="联系电话">{{ current.oppCustMobile }}</el-descriptions-item>
          <el-descriptions-item label="车型">{{ current.modelDescCn }}</el-descriptions-item>
          <el-descriptions-item label="车系">{{ current.seriesNameCn }}</el-descriptions-item>
          <el-descriptions-item label="订单金额">￥{{ current.paymentMoney.toLocaleString('zh-CN') }}</el-descriptions-item>
          <el-descriptions-item label="已收金额">￥{{ current.currentMoney.toLocaleString('zh-CN') }}</el-descriptions-item>
          <el-descriptions-item label="发票状态">{{ invoiceLabel(current.invoiceStatus) }}</el-descriptions-item>
          <el-descriptions-item label="申请开票日">{{ current.invoiceReqDate || '—' }}</el-descriptions-item>
          <el-descriptions-item label="交付日期">{{ current.deliveryDate || '—' }}</el-descriptions-item>
          <el-descriptions-item label="实际交付日">{{ current.realDeliveryDate || '—' }}</el-descriptions-item>
          <el-descriptions-item label="销售顾问">{{ current.salesConsultantName }}</el-descriptions-item>
          <el-descriptions-item label="工号">{{ current.workNo }}</el-descriptions-item>
          <el-descriptions-item label="结算单号">{{ current.settlementNo || '—' }}</el-descriptions-item>
          <el-descriptions-item label="下单日期">{{ current.createTime }}</el-descriptions-item>
        </el-descriptions>

        <h4 class="dw-detail__title">状态流转</h4>
        <div class="dw-flowsteps">
          <div
            v-for="s in orderStatus.filter((x) => x.value !== 'cancelled')"
            :key="s.value"
            class="dw-flowstep"
            :class="{ 'is-done': stepDone(s.value), 'is-current': current.orderStatus === s.value }"
          >
            <span class="dw-flowstep__dot" />
            <span class="dw-flowstep__label">{{ s.label }}</span>
          </div>
        </div>
      </template>
    </el-drawer>

    <!-- ============ 上传对话框 ============ -->
    <el-dialog v-model="uploadVisible" title="导入线索文件" width="520px">
      <p class="dw-tip">
        选择一个 CSV 文件：会真实读取文件、统计行数并预览前若干行（不发送到任何服务器）。
      </p>
      <el-upload
        class="dw-file"
        accept=".csv,text/csv"
        :auto-upload="false"
        :show-file-list="false"
        :on-change="onFileChange"
      >
        <el-button type="primary" plain>选择 CSV 文件</el-button>
        <template #tip>
          <div class="el-upload__tip">仅本地读取解析，不会上传到服务器</div>
        </template>
      </el-upload>
      <div v-if="uploadResult" class="dw-upload">
        <div class="dw-upload__stat">
          <span>文件：<b>{{ uploadResult.name }}</b></span>
          <span>大小：<b>{{ uploadResult.size }}</b></span>
          <span>数据行：<b>{{ uploadResult.rows }}</b></span>
        </div>
        <el-table :data="uploadResult.preview" border size="small" max-height="220">
          <el-table-column type="index" label="#" width="50" align="center" />
          <el-table-column
            v-for="(col, ci) in uploadResult.header"
            :key="ci"
            :prop="col"
            :label="col"
            min-width="110"
            show-overflow-tooltip
          />
        </el-table>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
/**
 * pages/legacy/DealerWorkbench/index.vue · 经销商订单工作台
 * ===============================================================
 * 脱敏重实现自存量项目 dcop-admin-portal / saic-backend（Vue 2 + element-ui + iview）。
 * 移植时**不是复制代码**，而是把源项目的业务域与交互关系在
 * Vue 3 + element-plus 下重新实现一遍，内容来自
 * src/data/legacy/dcop.js（唯一真源，对齐 React 侧 src/lib 的体例）。
 *
 * 实现了哪些真功能：
 *   1. 订单列表：关键字 + 订单状态 + 发票状态 + 顾问 四维筛选、排序、分页；
 *   2. 订单状态机：待确认 → 已确认 → 已交付 → 已结算 逐级推进（与源项目
 *      orderStatus 语义一致），取消为终态；详情抽屉展示全字段与流转进度；
 *   3. 客流漏斗：按门店统计到店/首问线索/首问非线索/无车需求，环形图 + 明细表；
 *   4. 订单分析报表：近 12 月期初/有效/新增/首单/转化订单 + 有效率条；
 *   5. 线索规则：三段式条件构造器（左值 + 运算符 + 右值）+ 权重条 + 启停开关，
 *      可新增规则并即时参与排序；
 *   6. 导出订单表：真生成 CSV 并触发浏览器下载（不依赖任何导出库）；
 *   7. 导入线索：真读本地文件，统计行数并预览表头与前若干行。
 */
import { computed, reactive, ref, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Download, RefreshLeft, Search, Upload } from '@element-plus/icons-vue'
import ColorIcon from '../../../components/color-icon.vue'
import MChart from '../../../components/MChart.vue'
import {
  CONSULTANTS,
  INVOICE_MAP,
  INVOICE_STATUS,
  LEAD_STAGES,
  ORDER_ANALYSIS,
  ORDERS,
  OPERATOR_MAP,
  ORDER_STATUS,
  RULE_KEYS,
  RULE_KEY_MAP,
  RULE_OPERATORS,
  RULES,
  SHOP_FLOW,
} from '../../../data/legacy/dcop.js'

/* ---------------- 静态字典 ---------------- */
const consultants = CONSULTANTS
const orderStatus = ORDER_STATUS
const invoiceStatus = INVOICE_STATUS
const ruleKeys = RULE_KEYS
const ruleOperators = RULE_OPERATORS
const orderAnalysis = ORDER_ANALYSIS
const shopFlow = SHOP_FLOW

/* ---------------- 本地可写状态 ---------------- */
const orders = ref(structuredClone(ORDERS))
const rules = ref(structuredClone(RULES))

/* ---------------- 分区 ---------------- */
const activeTab = ref('orders')

/** 当前查看详情的订单（stepDone 也要读它，故提前声明避免 TDZ） */
const current = ref(null)

/* ---------------- 订单筛选 ---------------- */
const filters = reactive({ keyword: '', status: null, invoice: null, consultant: null })
const page = ref(1)
const pageSize = ref(10)

const filteredOrders = computed(() => {
  const kw = filters.keyword.trim().toLowerCase()
  return orders.value.filter((o) => {
    if (filters.status && o.orderStatus !== filters.status) return false
    if (filters.invoice && o.invoiceStatus !== filters.invoice) return false
    if (filters.consultant && o.salesConsultantName !== filters.consultant) return false
    if (kw) {
      const hit =
        o.orderId.toLowerCase().includes(kw) ||
        o.custName.toLowerCase().includes(kw) ||
        o.modelDescCn.toLowerCase().includes(kw) ||
        o.seriesNameCn.toLowerCase().includes(kw)
      if (!hit) return false
    }
    return true
  })
})

const pagedOrders = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filteredOrders.value.slice(start, start + pageSize.value)
})

watch(
  [() => filters.keyword, () => filters.status, () => filters.invoice, () => filters.consultant],
  () => {
    page.value = 1
  },
)

function resetFilters() {
  filters.keyword = ''
  filters.status = null
  filters.invoice = null
  filters.consultant = null
  page.value = 1
}

/* ---------------- 字典查表 ---------------- */
function statusLabel(v) {
  return ORDER_STATUS.find((s) => s.value === v)?.label || v
}
function statusTone(v) {
  const tone = ORDER_STATUS.find((s) => s.value === v)?.tone
  return tone === 'default' ? 'info' : tone
}
function invoiceLabel(v) {
  return INVOICE_MAP.get(v)?.label || v
}
function invoiceTone(v) {
  const tone = INVOICE_MAP.get(v)?.tone
  return tone === 'default' ? 'info' : tone
}
function keyLabel(v) {
  return RULE_KEY_MAP.get(v)?.label || v
}
function opLabel(v) {
  return OPERATOR_MAP.get(v)?.label || v
}
/** 下一个状态（状态机推进） */
function nextStatus(row) {
  return ORDER_STATUS.find((s) => s.value === row.orderStatus)?.next || null
}
function stepDone(v) {
  const order = ['pending', 'confirmed', 'delivered', 'settled']
  const cur = order.indexOf(current.value?.orderStatus)
  return order.indexOf(v) <= cur
}
function rate(a, b) {
  if (!b) return 0
  return Math.round((a / b) * 1000) / 10
}

/* ---------------- KPI ---------------- */
const kpiList = computed(() => {
  const scoped = filteredOrders.value
  const valid = scoped.filter((o) => o.orderStatus !== 'cancelled')
  const paid = valid.reduce((s, o) => s + o.currentMoney, 0)
  return [
    { label: '订单总数', value: scoped.length },
    { label: '有效订单', value: valid.length },
    { label: '待确认', value: scoped.filter((o) => o.orderStatus === 'pending').length },
    { label: '已交付/结算', value: scoped.filter((o) => o.orderStatus === 'delivered' || o.orderStatus === 'settled').length },
    { label: '已收金额（万）', value: Math.round((paid / 10000) * 100) / 100 },
    { label: '平均单价（万）', value: Math.round((paid / Math.max(valid.length, 1) / 10000) * 100) / 100 },
  ]
})

/* ---------------- 趋势图 ---------------- */
const trendSeries = computed(() =>
  ORDER_ANALYSIS.map((m) => ({ label: m.month, value: m.effectiveOrderCnt })),
)
const analysisDelta = computed(() => {
  const first = ORDER_ANALYSIS[0]
  const last = ORDER_ANALYSIS[ORDER_ANALYSIS.length - 1]
  return last.effectiveOrderCnt - first.beginOrderCnt
})

/* ---------------- 客流漏斗 ---------------- */
/** 各门店汇总后的三段漏斗（对应源项目 shopflow 的四个口径字段） */
const flowSegments = computed(() => {
  const total = shopFlow.reduce((s, x) => s + x.walkinLeadsTotal, 0)
  const yellow = shopFlow.reduce((s, x) => s + x.walkinLeadsFirstYellowCnt, 0)
  const notYellow = shopFlow.reduce((s, x) => s + x.walkinLeadsFirstNotyellowCnt, 0)
  const noCar = shopFlow.reduce((s, x) => s + x.walkinLeadsNoCarCnt, 0)
  return [
    { label: LEAD_STAGES[1].label, value: yellow, color: '#409eff' },
    { label: LEAD_STAGES[2].label, value: notYellow, color: '#f0a13a' },
    { label: LEAD_STAGES[3].label, value: noCar, color: '#8a99ad' },
  ]
})

/** 加权首问线索率（环形图中心文案） */
const flowRateText = computed(() => {
  const total = shopFlow.reduce((s, x) => s + x.walkinLeadsTotal, 0)
  const yellow = shopFlow.reduce((s, x) => s + x.walkinLeadsFirstYellowCnt, 0)
  return `${Math.round((yellow / total) * 1000) / 10}%`
})

/* ---------------- 订单状态流转 ---------------- */
const detailVisible = ref(false)

function openDetail(row) {
  current.value = row
  detailVisible.value = true
}

function advanceOrder(row) {
  const next = nextStatus(row)
  if (!next) return
  const from = statusLabel(row.orderStatus)
  row.orderStatus = next
  if (next === 'settled') {
    /* 结算单号由订单号确定性派生 —— 不用随机数，保证可复现 */
    row.settlementNo = `ST${row.orderId.replace(/\D/g, '').slice(-4)}`
  }
  ElMessage.success(`订单 ${row.orderId} 已从「${from}」推进到「${statusLabel(next)}」`)
}

function cancelOrder(row) {
  ElMessageBox.confirm(
    `确认取消订单「${row.orderId}」？取消后不可恢复。`,
    '取消订单',
    { type: 'warning', confirmButtonText: '确认取消', cancelButtonText: '再想想' },
  ).then(() => {
    row.orderStatus = 'cancelled'
    ElMessage.success('订单已取消')
  }).catch(() => {})
}

/* ---------------- 导出 CSV ---------------- */
function exportOrders() {
  const rows = filteredOrders.value
  if (!rows.length) {
    ElMessage.warning('当前筛选下没有可导出的订单')
    return
  }
  const header = [
    '订单号', '客户编码', '客户名称', '商机客户', '联系电话', '车系', '车型',
    '订单金额', '已收金额', '订单状态', '发票状态', '销售顾问', '工号',
    '结算单号', '下单日期', '申请开票日', '交付日期', '实际交付日',
  ]
  const body = rows.map((o) => [
    o.orderId, o.customerCode, o.custName, o.oppCustName, o.oppCustMobile,
    o.seriesNameCn, o.modelDescCn, o.paymentMoney, o.currentMoney,
    statusLabel(o.orderStatus), invoiceLabel(o.invoiceStatus), o.salesConsultantName,
    o.workNo, o.settlementNo, o.createTime, o.invoiceReqDate, o.deliveryDate,
    o.realDeliveryDate,
  ])
  const csv = [header, ...body]
    .map((cols) => cols.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
    .join('\r\n')
  /* 加 BOM，避免 Excel 打开中文乱码 */
  const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `订单明细_${filteredOrders.value.length}条.csv`
  a.click()
  URL.revokeObjectURL(url)
  ElMessage.success(`已导出 ${rows.length} 条订单（CSV，UTF-8 BOM）`)
}

/* ---------------- 线索规则 ---------------- */
const ruleRef = ref(null)
const ruleForm = reactive({
  ruleName: '',
  lhsKeyName: 'budget',
  boundsymbolName: 'gte',
  lhsValueName: '',
  salience: 80,
})

const ruleRules = {
  ruleName: [{ required: true, message: '请输入规则名', trigger: 'blur' }],
  lhsValueName: [{ required: true, message: '请输入右值', trigger: 'blur' }],
}

function submitRule() {
  ruleRef.value.validate((ok) => {
    if (!ok) return
    rules.value.unshift({
      id: `RL-N${rules.value.length + 1}`,
      ruleName: ruleForm.ruleName,
      salience: ruleForm.salience,
      lhsKeyName: ruleForm.lhsKeyName,
      boundsymbolName: ruleForm.boundsymbolName,
      lhsValueName: ruleForm.lhsValueName,
      userName: '当前操作人',
      enabled: true,
      createTime: '2026-07-31',
    })
    ruleRef.value.resetFields()
    ElMessage.success('规则已添加')
  })
}

/* ---------------- 文件导入 ---------------- */
const uploadVisible = ref(false)
const uploadResult = ref(null)

function onFileChange(uploadFile) {
  const file = uploadFile?.raw
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    const text = String(reader.result || '')
    const lines = text.split(/\r?\n/).filter((l) => l.trim())
    const header = (lines[0] || '').split(',').map((s) => s.trim().replace(/^"|"$/g, ''))
    const preview = lines.slice(1, 6).map((line) => {
      const cells = line.split(',').map((s) => s.trim().replace(/^"|"$/g, ''))
      const row = {}
      header.forEach((h, i) => { row[h || `列${i + 1}`] = cells[i] ?? '' })
      return row
    })
    uploadResult.value = {
      name: file.name,
      size: `${(file.size / 1024).toFixed(1)} KB`,
      rows: Math.max(lines.length - 1, 0),
      header,
      preview,
    }
    ElMessage.success(`已解析 ${uploadResult.value.rows} 行数据`)
  }
    reader.readAsText(file, 'utf-8')
}
</script>

<style lang="scss" src="./index.scss" scoped></style>

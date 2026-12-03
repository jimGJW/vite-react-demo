/**
 * components/legacy-page-proto.vue · 页面原型（Vue 侧）
 * ===============================================================
 * 与 React 侧 `LegacyDomainView/PageProto/` **同构**：
 * 同一套 kind 语义原型、同一套数据推导规则、同一套真实语义内容来源。
 *
 * 用户诉求：
 *   「具体项目的话，需要实现具体功能……你要仿造她的实现首页、详情以及其他各个页面」
 *
 * 两端必须一致的地方：
 *   - 页面语义原型（home / list / detail / form / cart / order /
 *     account / dashboard / config / doc / other）完全对齐；
 *   - 界面上出现的文案来自源项目自己的 messages.js / reducer.js；
 *   - 交互是真的（筛选收敛、加入购物车、提交校验、页签切换）。
 *
 * ⚠ 数据全部脱敏；12/01 去重后抽不到源文案即留白，不再用中性占位补足。
 * ⚠ 不做 i18n（用户 11/17 约定）：本页文案一律中文直给。
 */
<template>
  <div class="lvp">
    <!-- ============ 页头 ============ -->
    <header class="lvp-head">
      <div class="lvp-head__main">
        <h3 class="lvp-head__title">{{ pageTitle }}</h3>
        <div class="lvp-head__tags">
          <el-tag v-if="domain.page && domain.page.path" size="small" type="primary">
            路由 {{ domain.page.path }}
          </el-tag>
          <el-tag size="small">{{ kindLabel }}</el-tag>
          <el-tag v-if="domain.page && domain.page.from === 'route'" size="small" type="success">
            路由表解析
          </el-tag>
          <el-tag v-else-if="domain.page && domain.page.from === 'dir'" size="small" type="warning">
            目录推导
          </el-tag>
          <el-tag v-if="labels.length" size="small" type="success">
            源项目文案 {{ labels.length }} 条
          </el-tag>
          <el-tag v-if="stateKeys.length" size="small" type="info">
            状态字段 {{ stateKeys.length }} 个
          </el-tag>
        </div>
      </div>
      <div class="lvp-head__extra">
        <el-badge :value="cart.length" :hidden="!cart.length">
          <el-button :icon="ShoppingCart" size="small" @click="cartVisible = true">购物车</el-button>
        </el-badge>
      </div>
    </header>

    <!-- ============ 首页 ============ -->
    <template v-if="kind === 'home'">
      <section class="lvp-banner">
        <div class="lvp-banner__text">
          <div class="lvp-banner__kicker">{{ sections[0] ? sections[0].title : '示例品牌' }}</div>
          <div class="lvp-banner__title">欢迎来到 {{ pageTitle }}</div>
          <div class="lvp-banner__desc">
            横幅、轮播、导航入口——首页的结构在源项目里就是这一屏。
          </div>
          <el-button type="primary" size="small" @click="activeSection = sections[0] ? sections[0].title : ''">
            {{ sections[0] ? sections[0].title : '立即进入' }}
          </el-button>
        </div>
        <div class="lvp-banner__figure">
          {{ items.length ? items[0].title.slice(0, 2) : '示例' }}
        </div>
      </section>

      <div class="lvp-tiles">
        <div
          v-for="s in sections"
          :key="s.title"
          class="lvp-tile"
          :class="{ 'lvp-tile--active': activeSection === s.title }"
          role="button"
          tabindex="0"
          @click="activeSection = s.title"
          @keydown.enter="activeSection = s.title"
        >
          <div class="lvp-tile__icon">{{ s.title.slice(0, 2) }}</div>
          <div class="lvp-tile__title">{{ s.title }}</div>
          <div class="lvp-tile__desc">{{ s.desc }}</div>
        </div>
      </div>

      <el-alert
        v-if="currentSection"
        class="lvp-section-note"
        type="info"
        show-icon
        :closable="false"
        :title="'当前板块：' + currentSection.title"
        :description="currentSection.desc + (currentSection.real ? '（文案来自源项目）' : '（中性示例板块）')"
      />

      <el-card shadow="never" class="lvp-block">
        <template #header>热销推荐</template>
        <el-row :gutter="12">
          <el-col v-for="it in items" :key="it.id" :xs="12" :sm="8" :md="6">
            <div class="lvp-item">
              <div class="lvp-item__thumb">
                {{ it.title.slice(0, 2) }}
                <span v-if="it.real" class="lvp-item__badge">源项目</span>
              </div>
              <div class="lvp-item__body">
                <div class="lvp-item__title">{{ it.title }}</div>
                <div class="lvp-item__price">{{ it.price }}</div>
                <el-tag size="small" :type="statusType(it.status.v)">{{ it.status.v }}</el-tag>
              </div>
              <div class="lvp-item__ops">
                <el-button link type="primary" size="small" @click="openDetail(it)">详情</el-button>
                <el-button type="primary" size="small" @click="addToCart(it)">加入购物车</el-button>
              </div>
            </div>
          </el-col>
        </el-row>
      </el-card>
    </template>

    <!-- ============ 列表页 ============ -->
    <template v-else-if="kind === 'list'">
      <div class="lvp-toolbar">
        <el-input
          v-model="keyword"
          placeholder="按名称 / 价格检索"
          clearable
          class="lvp-toolbar__kw"
          @input="page = 1"
        />
        <el-select
          v-model="statusFilter"
          placeholder="按状态筛选"
          clearable
          class="lvp-toolbar__sel"
          @change="page = 1"
        >
          <el-option v-for="s in statusOptions" :key="s" :label="s" :value="s" />
        </el-select>
        <el-select v-model="sort" class="lvp-toolbar__sort" @change="page = 1">
          <el-option label="默认排序" value="default" />
          <el-option label="价格从低到高" value="price-asc" />
          <el-option label="价格从高到低" value="price-desc" />
        </el-select>
        <el-button size="small" @click="resetFilter">重置</el-button>
        <span class="lvp-toolbar__count">
          共 <b>{{ filteredItems.length }}</b> / {{ items.length }} 条
        </span>
      </div>

      <el-row v-if="filteredItems.length" :gutter="12">
        <el-col v-for="it in pagedItems" :key="it.id" :xs="12" :sm="8" :md="6" :lg="4">
          <div class="lvp-item">
            <div class="lvp-item__thumb">
              {{ it.title.slice(0, 2) }}
              <span v-if="it.real" class="lvp-item__badge">源项目</span>
            </div>
            <div class="lvp-item__body">
              <div class="lvp-item__title">{{ it.title }}</div>
              <div class="lvp-item__price">{{ it.price }}</div>
              <el-tag size="small" :type="statusType(it.status.v)">{{ it.status.v }}</el-tag>
            </div>
            <div class="lvp-item__ops">
              <el-button link type="primary" size="small" @click="openDetail(it)">详情</el-button>
              <el-button type="primary" size="small" @click="addToCart(it)">加入购物车</el-button>
            </div>
          </div>
        </el-col>
      </el-row>
      <el-empty v-else description="没有匹配的条目" />

      <div v-if="filteredItems.length > 6" class="lvp-pager">
        <el-pagination
          v-model:current-page="page"
          :page-size="6"
          :total="filteredItems.length"
          layout="prev, pager, next"
          small
        />
      </div>
    </template>

    <!-- ============ 详情页 ============ -->
    <template v-else-if="kind === 'detail'">
      <el-row :gutter="16">
        <el-col :xs="24" :md="9">
          <div class="lvp-figure-lg">{{ items.length ? items[0].title.slice(0, 2) : '示例' }}</div>
          <div class="lvp-gallery">
            <el-button
              v-for="it in items"
              :key="it.id"
              size="small"
              :type="it.id === activeItemId ? 'primary' : 'default'"
              @click="activeItemId = it.id"
            >
              {{ it.title.slice(0, 4) }}
            </el-button>
          </div>
        </el-col>
        <el-col :xs="24" :md="15">
          <h4 class="lvp-detail__title">{{ activeItem ? activeItem.title : '' }}</h4>
          <div class="lvp-detail__tags">
            <el-tag size="small" type="success">{{ activeItem ? activeItem.desc : '' }}</el-tag>
            <el-tag v-if="activeItem" size="small" :type="statusType(activeItem.status.v)">
              {{ activeItem.status.v }}
            </el-tag>
            <el-tag v-if="activeItem && activeItem.real" size="small" type="info">源项目文案</el-tag>
          </div>
          <div class="lvp-detail__price">
            {{ activeItem ? activeItem.priceValue : 0 }} 元起
          </div>
          <el-space>
            <el-button type="primary" size="small" @click="addToCart(activeItem)">加入购物车</el-button>
            <el-button size="small" @click="placeOrder(activeItem)">立即下单</el-button>
            <el-button size="small" :type="favorited ? 'warning' : 'default'" @click="favorited = !favorited">
              {{ favorited ? '已收藏' : '收藏' }}
            </el-button>
          </el-space>
          <div class="lvp-actions">
            <span class="lvp-actions__label">页面操作：</span>
            <el-button v-for="a in actions" :key="a.label" size="small" @click="runAction(a.label)">
              {{ a.label }}
            </el-button>
          </div>
          <el-alert
            v-if="actionFeedback"
            class="lvp-section-note"
            type="success"
            show-icon
            :closable="false"
            :title="actionFeedback"
          />
        </el-col>
      </el-row>

      <!-- ⚠ 12/01 去重：没有真实状态字段就不再画空的「规格参数」表（React 同口径） -->
      <el-descriptions
        v-if="attributes.length"
        :column="2"
        border
        size="small"
        class="lvp-block"
        title="规格参数"
      >
        <el-descriptions-item v-for="a in attributes" :key="a.key" :label="a.label">
          {{ a.value }}
        </el-descriptions-item>
      </el-descriptions>
    </template>

    <!-- ============ 表单页 ============ -->
    <template v-else-if="kind === 'form'">
      <el-card shadow="never" class="lvp-block">
        <template #header>{{ pageTitle }}</template>
        <el-form :model="form" label-width="96px" style="max-width: 560px" @submit.prevent>
          <el-form-item
            v-for="f in formFields"
            :key="f.key"
            :label="f.label"
            :required="f.required"
            :error="formErrors[f.key]"
          >
            <el-select v-if="f.type === 'select'" v-model="form[f.key]" placeholder="请选择" clearable>
              <el-option v-for="o in fieldOptions(f)" :key="o" :label="o" :value="o" />
            </el-select>
            <el-input v-else v-model="form[f.key]" :placeholder="'请输入' + f.label" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" size="small" @click="submitForm">提交</el-button>
            <el-button size="small" @click="resetForm">重置</el-button>
          </el-form-item>
        </el-form>
        <el-alert
          v-if="submitted"
          type="success"
          show-icon
          :closable="false"
          title="表单已提交"
        >
          <pre class="lvp-pre">{{ JSON.stringify(submitted, null, 2) }}</pre>
        </el-alert>
      </el-card>
    </template>

    <!-- ============ 购物车 ============ -->
    <template v-else-if="kind === 'cart'">
      <el-row :gutter="16">
        <el-col :xs="24" :md="16">
          <el-card shadow="never" class="lvp-block">
            <template #header>购物车</template>
            <el-table
              v-if="cartItems.length"
              :data="cartItems"
              size="small"
              border
              @selection-change="onSelectionChange"
            >
              <el-table-column type="selection" width="46" />
              <el-table-column label="商品" min-width="180">
                <template #default="{ row }">
                  <div class="lvp-cell">
                    <div class="lvp-cell__thumb">{{ row.title.slice(0, 2) }}</div>
                    <div>
                      <div>{{ row.title }}</div>
                      <small>{{ row.desc }}</small>
                    </div>
                  </div>
                </template>
              </el-table-column>
              <el-table-column label="单价" prop="price" width="110" />
              <el-table-column label="数量" width="140">
                <template #default="{ row }">
                  <el-input-number
                    :model-value="row.qty"
                    :min="1"
                    size="small"
                    @change="(v) => changeQty(row.id, v)"
                  />
                </template>
              </el-table-column>
              <el-table-column label="小计" width="110">
                <template #default="{ row }">
                  <b>{{ row.priceValue * row.qty }} 元</b>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="80">
                <template #default="{ row }">
                  <el-button link type="danger" size="small" @click="removeFromCart(row.id)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
            <el-empty v-else description="购物车是空的" />
          </el-card>
        </el-col>
        <el-col :xs="24" :md="8">
          <el-card shadow="never" class="lvp-block">
            <template #header>结算</template>
            <p>已选商品：<b>{{ selectedCount }}</b> 件</p>
            <p>已选金额：<b>{{ selectedTotal }}</b> 元</p>
            <p>全部商品合计：<b>{{ cartTotal }}</b> 元</p>
            <el-button
              type="primary"
              style="width: 100%"
              :disabled="!selectedCount"
              @click="checkout"
            >
              去结算（{{ selectedCount }}）
            </el-button>
          </el-card>
        </el-col>
      </el-row>
    </template>

    <!-- ============ 订单页 ============ -->
    <template v-else-if="kind === 'order'">
      <el-card shadow="never" class="lvp-block">
        <el-tabs v-model="activeTab">
          <el-tab-pane
            v-for="t in tabs"
            :key="t.key"
            :label="t.label"
            :name="t.key"
          >
            <el-timeline v-if="shownRows.length">
              <el-timeline-item
                v-for="r in shownRows"
                :key="r.id"
                :timestamp="r.orderNo"
                placement="top"
              >
                <div class="lvp-order">
                  <span>{{ r.title }}</span>
                  <el-tag size="small" :type="statusType(r.status.v)">{{ r.status.v }}</el-tag>
                  <small>数量 {{ r.qty }} · 金额 {{ r.priceValue * r.qty }} 元</small>
                  <el-button link type="primary" size="small" @click="openDetail(r)">订单详情</el-button>
                  <el-button link type="warning" size="small" @click="step = r.stage">物流进度</el-button>
                </div>
              </el-timeline-item>
            </el-timeline>
            <el-empty v-else description="该状态下暂无订单" />
          </el-tab-pane>
        </el-tabs>
      </el-card>
      <el-card shadow="never" class="lvp-block">
        <template #header>订单流程</template>
        <el-steps :active="step" simple>
          <el-step
            v-for="(label, i) in stepLabels"
            :key="label"
            :title="label"
            class="lvp-step-click"
            @click="step = i + 1"
          />
        </el-steps>
      </el-card>
    </template>

    <!-- ============ 账户中心 ============ -->
    <template v-else-if="kind === 'account'">
      <!-- 指标只画源项目 reducer 抽到的真实状态字段，抽不到就留白 -->
      <el-row v-if="metrics.length" :gutter="12">
        <el-col v-for="m in metrics" :key="m.key" :xs="12" :sm="8" :md="4">
          <el-card shadow="never" class="lvp-metric">
            <div class="lvp-metric__label">{{ m.label }}</div>
            <div class="lvp-metric__value">{{ m.value }}</div>
            <small v-if="m.real">源自 {{ m.key }}</small>
          </el-card>
        </el-col>
      </el-row>
      <!-- ⚠ 12/01 去重：删掉写死的「我的菜单」侧栏与假菜单标题（与 React 同口径）。
           用户名/等级留空表示源项目未抽到，不编造。 -->
      <el-card shadow="never" class="lvp-block" :class="{ 'lvp-block--flush': !metrics.length }">
        <template #header>账户资料</template>
        <el-descriptions :column="2" border size="small">
          <el-descriptions-item label="用户名">{{ profile.name || '未抽取' }}</el-descriptions-item>
          <el-descriptions-item label="手机号">{{ profile.phone || '未抽取' }}</el-descriptions-item>
          <el-descriptions-item label="会员等级">{{ profile.level || '未抽取' }}</el-descriptions-item>
          <el-descriptions-item label="最近登录">未抽取</el-descriptions-item>
        </el-descriptions>
        <el-space class="lvp-block">
          <el-button size="small" @click="profile.name = profile.name ? '' : '示例用户 B'">
            切换示例用户
          </el-button>
          <el-button size="small" @click="profile.phone = '138****0000'">绑定手机号</el-button>
        </el-space>
      </el-card>
    </template>

    <!-- ============ 仪表盘 ============ -->
    <template v-else-if="kind === 'dashboard'">
      <el-row :gutter="12">
        <el-col v-for="m in metrics" :key="m.key" :xs="12" :md="6">
          <el-card shadow="never" class="lvp-metric">
            <div class="lvp-metric__label">{{ m.label }}</div>
            <div class="lvp-metric__value">{{ m.value }}</div>
          </el-card>
        </el-col>
      </el-row>
      <el-card shadow="never" class="lvp-block">
        <template #header>近 7 日趋势</template>
        <div class="lvp-bars">
          <div v-for="t in trend" :key="t.day" class="lvp-bar-col">
            <div class="lvp-bar-value">{{ t.value }}</div>
            <div class="lvp-bar" :style="{ height: t.value + '%' }" />
            <div class="lvp-bar-label">{{ t.day }}</div>
          </div>
        </div>
      </el-card>
      <el-card shadow="never" class="lvp-block">
        <template #header>分类分布</template>
        <div v-for="it in items.slice(0, 5)" :key="it.id" class="lvp-progress-row">
          <span class="lvp-progress-label">{{ it.title }}</span>
          <el-progress :percentage="it.priceValue % 100" :stroke-width="8" />
        </div>
      </el-card>
    </template>

    <!-- ============ 配置页 ============ -->
    <template v-else-if="kind === 'config'">
      <!-- ⚠ 12/01 去重：无真实配置项时整块不画，不留每页一样的空卡片 -->
      <el-card v-if="settings.length" shadow="never" class="lvp-block">
        <template #header>页面配置项</template>
        <div v-for="s in settings" :key="s.key" class="lvp-switch-row">
          <span>{{ s.label }}</span>
          <el-switch v-model="s.on" />
        </div>
        <el-divider />
        <el-button type="primary" size="small" @click="saveSettings">保存配置</el-button>
        <el-button size="small" @click="resetSettings">放弃修改</el-button>
        <el-tag v-if="saved" size="small" type="success">已保存</el-tag>
      </el-card>
    </template>

    <!-- ============ 文档页 ============ -->
    <template v-else-if="kind === 'doc'">
      <el-row :gutter="16">
        <el-col :xs="24" :md="6">
          <el-card shadow="never">
            <template #header>目录</template>
            <div
              v-for="(s, i) in docSections"
              :key="s"
              class="lvp-menu"
              :class="{ 'lvp-menu--active': docIndex === i }"
              @click="docIndex = i"
            >
              {{ s }}
            </div>
          </el-card>
        </el-col>
        <el-col :xs="24" :md="18">
          <el-card shadow="never">
            <template #header>{{ docSections[docIndex] || '概述' }}</template>
            <p>
              这一段对应源项目里 <code>{{ domain.page ? domain.page.dir : '页面目录' }}</code>
              的文档内容。切换目录会换成这一节自己的条目。
            </p>
            <ul class="lvp-doc-blocks">
              <li v-for="b in docBlocks" :key="b.key">{{ b.text }}</li>
            </ul>
            <el-timeline class="lvp-block">
              <el-timeline-item v-for="it in items" :key="it.id" :timestamp="it.org" placement="top">
                <el-space>
                  <span>{{ it.title }}</span>
                  <el-tag size="small" :type="statusType(it.status.v)">{{ it.status.v }}</el-tag>
                </el-space>
              </el-timeline-item>
            </el-timeline>
          </el-card>
        </el-col>
      </el-row>
    </template>

    <!-- ============ 其它页面 ============ -->
    <template v-else>
      <!-- ⚠ 12/01 去重：不再恒渲染「可执行动作」卡片 + 未抽到空态（React 同口径）。
           只画源项目真实指标；真实动作已在「功能反向索引」页按功能聚合呈现。 -->
      <el-row v-if="metrics.length" :gutter="12">
        <el-col v-for="m in metrics" :key="m.key" :xs="12" :md="6">
          <el-card shadow="never" class="lvp-metric">
            <div class="lvp-metric__label">{{ m.label }}</div>
            <div class="lvp-metric__value">{{ m.value }}</div>
          </el-card>
        </el-col>
      </el-row>
    </template>

    <!-- ============ 详情弹窗 ============ -->
    <el-dialog v-model="detailVisible" :title="detailItem ? detailItem.title : ''" width="620px">
      <el-descriptions v-if="detailItem" :column="2" border size="small">
        <el-descriptions-item label="价格">{{ detailItem.price }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ detailItem.status.v }}</el-descriptions-item>
        <el-descriptions-item label="机构">{{ detailItem.org }}</el-descriptions-item>
        <el-descriptions-item label="负责人">{{ detailItem.owner }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>

    <!-- ============ 购物车抽屉（三个原型共用） ============ -->
    <el-drawer v-model="cartVisible" title="我的购物车" size="420px">
      <div v-if="cart.length" class="lvp-cart-list">
        <div v-for="it in cart" :key="it.id + '-' + it.qty" class="lvp-cart-row">
          <div class="lvp-cart-row__main">
            <div class="lvp-cart-row__title">{{ it.title }}</div>
            <small>{{ it.price }} × {{ it.qty || 1 }} = {{ it.priceValue * (it.qty || 1) }} 元</small>
          </div>
          <el-button link type="danger" size="small" @click="removeFromCart(it.id)">移除</el-button>
        </div>
      </div>
      <el-empty v-else description="购物车是空的" />
      <el-divider />
      <div class="lvp-cart-total">合计金额：<b>{{ cartTotal }} 元</b></div>
      <el-button type="primary" style="width: 100%; margin-top: 12px" :disabled="!cart.length" @click="checkout">
        去结算（{{ cart.length }}）
      </el-button>
    </el-drawer>
  </div>
</template>

<script>
import { computed, reactive, ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { ShoppingCart } from '@element-plus/icons-vue'
import {
  deriveActions,
  deriveAttributes,
  deriveDocBlocks,
  deriveFormFields,
  deriveItems,
  deriveMetrics,
  deriveOptions,
  deriveSections,
  deriveTabs,
  KIND_TAG as KIND_LABEL,
} from '../lib/legacy-page-proto-data.js'

/**
 * 推导规则直接复用 React 侧 PageProto/data.js 的同一份源码
 * （由生成器同步到 vue-app/src/lib/legacy-page-proto-data.js），
 * 不再在组件里手写第二份——此前 fieldOptions / docBlocks / actions
 * 两端口径漂移，正是「Vue 适配不完整」的真实来源之一。
 */

export default {
  name: 'LegacyPageProto',
  props: {
    domain: { type: Object, required: true },
  },
  setup(props) {
    const domain = props.domain
    const content = (domain.page && domain.page.content) || {}
    const labels = content.labels || []
    const stateKeys = content.stateKeys || []
    const kind = (domain.page && domain.page.kind) || 'other'

    const keyword = ref('')
    const statusFilter = ref('')
    const sort = ref('default')
    const page = ref(1)
    const cart = ref([])
    const cartVisible = ref(false)
    const activeSection = ref(labels.length ? labels[0] : '')
    const actionFeedback = ref('')
    const detailVisible = ref(false)
    const detailItem = ref(null)
    const activeTab = ref('')
    const activeItemId = ref('')
    const step = ref(1)
    const stepLabels = ['提交订单', '库存确认', '出库配送', '签收完成']
    const docIndex = ref(0)
    const saved = ref(false)
    const submitted = ref(null)
    const favorited = ref(false)
    const form = reactive({})
    const formErrors = reactive({})
    const profile = reactive({ name: '', phone: '', level: '' })

    /* ---- 推导 ---- */

    /* 数量与 React 同口径：首页 4 个板块。 */
    const sections = computed(() => deriveSections(domain, 4))

    const metrics = computed(() => deriveMetrics(domain, 6))

    /* 各页型条目数与 React 一致，避免首页比 React 多一倍卡片。 */
    const ITEM_COUNT = {
      home: 4, list: 12, detail: 4, cart: 6, order: 8,
      account: 4, dashboard: 6, doc: 6, other: 6,
    }
    const items = computed(() => deriveItems(domain, ITEM_COUNT[kind] || 6))

    const attributes = computed(() => deriveAttributes(domain, kind === 'detail' ? 10 : 8))

    const tabs = computed(() => deriveTabs(domain, 5))

    const actions = computed(() => deriveActions(domain, 5))

    const formFields = computed(() => deriveFormFields(domain, 6))

    const settings = ref(
      attributes.value.map((a, i) => ({ key: a.key, label: a.label, on: i % 3 !== 2 })),
    )
    /* 放弃修改要真的回滚，不是只把「已保存」标签摘掉 */
    const settingsSnapshot = ref(settings.value.map((s) => ({ ...s })))

    const trend = computed(() =>
      Array.from({ length: 7 }, (_, i) => ({
        day: 'D' + (i + 1),
        value: 20 + ((String(domain.key).length * (i + 3)) % 70),
      })),
    )

    const docSections = computed(() =>
      labels.length ? labels.slice(0, 8) : ['概述', '快速开始', '配置', '接口', '部署'],
    )

    const statusOptions = computed(() =>
      [...new Set(items.value.map((i) => i.status.v))].map((v) => ({ label: v, value: v })),
    )

    const filteredItems = computed(() => {
      const kw = keyword.value.trim().toLowerCase()
      let list = items.value.filter((it) => {
        if (statusFilter.value && it.status.v !== statusFilter.value) return false
        if (!kw) return true
        return (it.title + ' ' + it.price + ' ' + it.desc).toLowerCase().includes(kw)
      })
      if (sort.value === 'price-asc') list = [...list].sort((a, b) => a.priceValue - b.priceValue)
      if (sort.value === 'price-desc') list = [...list].sort((a, b) => b.priceValue - a.priceValue)
      return list
    })

    /* 分页真的切片：早前只画了分页器，列表始终全量，属于假交互。 */
    const pagedItems = computed(() => filteredItems.value.slice((page.value - 1) * 6, page.value * 6))

    const currentSection = computed(
      () => sections.value.find((s) => s.title === activeSection.value) || sections.value[0],
    )

    /* 文档目录切换时，正文块也跟着换。 */
    const docBlocks = computed(() => deriveDocBlocks(domain, docIndex.value))

    const orderRows = computed(() =>
      items.value.map((it, i) => ({
        ...it,
        orderNo: 'NO-' + String(1000 + ((i * 37) % 8999)),
        qty: 1 + (i % 3),
        tabKey: tabs.value.length ? tabs.value[i % tabs.value.length].key : '',
        stage: (i % 4) + 1,
      })),
    )

    const shownRows = computed(() =>
      orderRows.value.filter((r) => r.tabKey === activeTab.value),
    )

    const activeItem = computed(
      () => items.value.find((i) => i.id === activeItemId.value) || items.value[0],
    )

    const cartItems = computed(() => cart.value)
    /* 购物车页按勾选结算；抽屉展示全量合计，两者口径不能混用。 */
    const selectedRows = ref([])
    watch(cart, (list) => { selectedRows.value = [...list] }, { immediate: true })
    const onSelectionChange = (rows) => { selectedRows.value = rows || [] }
    const selectedCount = computed(() =>
      selectedRows.value.reduce((s, it) => s + (it.qty || 1), 0),
    )
    const selectedTotal = computed(() =>
      selectedRows.value.reduce((s, it) => s + it.priceValue * (it.qty || 1), 0),
    )
    const cartTotal = computed(() =>
      cart.value.reduce((s, it) => s + it.priceValue * (it.qty || 1), 0),
    )

    /* ---- 交互 ---- */

    const statusType = (text) => {
      const t = String(text || '')
      if (/正常|启用|在线|成功|完成|已结算|已交付|已确认|在售/.test(t)) return 'success'
      if (/待|等待|处理中|进行|预警|预售/.test(t)) return 'warning'
      if (/异常|失败|离线|错误|超时|停产/.test(t)) return 'danger'
      return 'info'
    }

    const addToCart = (item) => {
      if (!item) return
      cart.value = [...cart.value, { ...item, qty: item.qty || 1 }]
      ElMessage.success('已加入购物车：' + item.title)
    }

    const changeQty = (id, v) => {
      cart.value = cart.value.map((it) =>
        it.id === id ? { ...it, qty: Math.max(1, Number(v) || 1) } : it,
      )
    }

    const removeFromCart = (id) => {
      cart.value = cart.value.filter((it) => it.id !== id)
    }

    const checkout = () => {
      const ids = new Set(selectedRows.value.map((it) => it.id))
      cart.value = cart.value.filter((it) => !ids.has(it.id))
      cartVisible.value = false
      ElMessage.success('已生成示例订单')
    }

    /* 表单候选项与 React 共用 deriveOptions（含 ^This is 过滤与确定性轮转）。 */
    const fieldOptions = (field) => deriveOptions(domain, field, 4)

    const runAction = (label) => {
      actionFeedback.value = '已执行：' + label
      ElMessage.success('已执行：' + label)
    }

    const placeOrder = (item) => {
      if (!item) return
      addToCart(item)
      actionFeedback.value = '已生成示例订单：' + item.title
    }

    const saveSettings = () => {
      settingsSnapshot.value = settings.value.map((s) => ({ ...s }))
      saved.value = true
      ElMessage.success('配置已保存')
    }

    const resetSettings = () => {
      settings.value = settingsSnapshot.value.map((s) => ({ ...s }))
      saved.value = false
    }

    const openDetail = (item) => {
      detailItem.value = item
      detailVisible.value = true
    }

    const resetFilter = () => {
      keyword.value = ''
      statusFilter.value = ''
      sort.value = 'default'
      page.value = 1
    }

    const submitForm = () => {
      const errors = {}
      for (const f of formFields.value) {
        if (f.required && !form[f.key]) errors[f.key] = '请填写' + f.label
      }
      Object.keys(formErrors).forEach((k) => delete formErrors[k])
      Object.assign(formErrors, errors)
      if (Object.keys(errors).length) {
        ElMessage.warning('请填写必填项')
        return
      }
      submitted.value = { ...form }
      ElMessage.success('提交成功')
    }

    const resetForm = () => {
      Object.keys(form).forEach((k) => delete form[k])
      Object.keys(formErrors).forEach((k) => delete formErrors[k])
      submitted.value = null
    }

    /* 首次进入时选中第一个页签 / 第一个条目 */
    watch(
      tabs,
      (list) => {
        if (!activeTab.value && list.length) activeTab.value = list[0].key
      },
      { immediate: true },
    )
    watch(
      items,
      (list) => {
        if (!activeItemId.value && list.length) activeItemId.value = list[0].id
      },
      { immediate: true },
    )

    return {
      kind,
      kindLabel: KIND_LABEL[kind] || '页面',
      pageTitle: (domain.page && domain.page.name) || domain.label || domain.name,
      labels,
      stateKeys,
      sections,
      metrics,
      items,
      attributes,
      tabs,
      actions,
      formFields,
      settings,
      trend,
      docSections,
      docIndex,
      statusOptions,
      filteredItems,
      shownRows,
      activeItem,
      activeItemId,
      cart,
      cartVisible,
      cartItems,
      activeSection,
      currentSection,
      actionFeedback,
      pagedItems,
      docBlocks,
      fieldOptions,
      runAction,
      placeOrder,
      saveSettings,
      resetSettings,
      selectedRows,
      onSelectionChange,
      selectedCount,
      selectedTotal,
      cartTotal,
      keyword,
      statusFilter,
      sort,
      page,
      detailVisible,
      detailItem,
      activeTab,
      step,
      stepLabels,
      saved,
      submitted,
      favorited,
      form,
      formErrors,
      profile,
      statusType,
      addToCart,
      changeQty,
      removeFromCart,
      checkout,
      openDetail,
      resetFilter,
      submitForm,
      resetForm,
      ShoppingCart,
    }
  },
}
</script>

<style scoped>
.lvp {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.lvp-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 8px;
  background: var(--c-card, #fff);
  border: 1px solid var(--c-border-soft, #f0f0f0);
}

.lvp-head__main {
  min-width: 0;
  flex: 1 1 auto;
}

.lvp-head__title {
  margin: 0 0 6px;
  font-size: 16px;
}

.lvp-head__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.lvp-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 22px 24px;
  border-radius: 10px;
  color: #fff;
  background: linear-gradient(120deg, #1f4fd8 0%, #2f7ef0 48%, #4aa8ff 100%);
  min-width: 0;
}

.lvp-banner__kicker {
  font-size: 12px;
  opacity: 0.85;
}

.lvp-banner__title {
  font-size: 20px;
  font-weight: 600;
  margin: 6px 0;
}

.lvp-banner__desc {
  font-size: 13px;
  opacity: 0.9;
  margin-bottom: 12px;
}

.lvp-banner__figure {
  width: 88px;
  height: 88px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.18);
  border: 1px solid rgba(255, 255, 255, 0.3);
  flex: 0 0 auto;
}

.lvp-tiles {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 10px;
}

.lvp-tile {
  padding: 14px;
  border-radius: 8px;
  background: var(--c-card, #fff);
  border: 1px solid var(--c-border-soft, #f0f0f0);
  cursor: pointer;
  outline: none;

  &:hover,
  &:focus-visible {
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
  }

  &.lvp-tile--active {
    border-color: var(--c-primary, #409eff);
    background: var(--c-primary-soft, #e6f4ff);
  }
}

.lvp-tile__icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  color: #fff;
  background: var(--c-primary, #409eff);
  margin-bottom: 10px;
}

.lvp-tile__title {
  font-size: 14px;
  font-weight: 600;
}

.lvp-tile__desc {
  font-size: 12px;
  color: var(--c-text-3, #00000073);
}

.lvp-block {
  margin-top: 12px;
}

.lvp-section-note {
  margin: 12px 0;
}

.lvp-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 12px;
}

.lvp-actions__label {
  font-size: 12px;
  color: var(--c-text-3, #00000073);
}

.lvp-doc-blocks {
  margin: 0 0 12px;
  padding-left: 20px;
  line-height: 1.8;
}

.lvp-cart-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.lvp-cart-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 0;
  border-bottom: 1px solid var(--c-border-soft, #f0f0f0);
  min-width: 0;
}

.lvp-cart-row__main {
  min-width: 0;
}

.lvp-cart-row__title {
  font-weight: 600;
}

.lvp-cart-total {
  font-size: 14px;
}

.lvp-item {
  display: flex;
  flex-direction: column;
  height: 100%;
  border: 1px solid var(--c-border-soft, #f0f0f0);
  border-radius: 8px;
  overflow: hidden;
  background: var(--c-card, #fff);
}

.lvp-item__thumb {
  position: relative;
  aspect-ratio: 4 / 3;
  background: var(--c-primary-softer, rgba(22, 119, 255, 0.03));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  color: var(--c-primary, #409eff);
}

.lvp-item__badge {
  position: absolute;
  top: 6px;
  left: 6px;
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 8px;
  background: var(--c-primary, #409eff);
  color: #fff;
}

.lvp-item__body {
  padding: 10px 12px 4px;
  min-width: 0;
  flex: 1 1 auto;
}

.lvp-item__title {
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.lvp-item__price {
  margin: 4px 0 6px;
  font-size: 15px;
  font-weight: 700;
  color: var(--c-danger, #ff4d4f);
}

.lvp-item__ops {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 8px 12px 12px;
}

.lvp-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--c-card, #fff);
  border: 1px solid var(--c-border-soft, #f0f0f0);
  min-width: 0;
}

.lvp-toolbar__kw {
  width: 220px;
}

.lvp-toolbar__sel {
  width: 150px;
}

/* 仪表盘分类分布：标签定宽、进度条自适应；flex 子项必须 min-width:0 */
.lvp-progress-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
  min-width: 0;
}

.lvp-progress-label {
  flex: 0 0 120px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
}

.lvp-toolbar__sort {
  width: 160px;
}

.lvp-toolbar__count {
  font-size: 13px;
  color: var(--c-text-2, #000000a6);
}

.lvp-pager {
  display: flex;
  justify-content: center;
  padding: 12px 0 4px;
}

.lvp-figure-lg {
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 10px;
  background: var(--c-primary-softer, rgba(22, 119, 255, 0.03));
  color: var(--c-primary, #409eff);
  font-size: 32px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lvp-gallery {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}

.lvp-detail__title {
  margin: 0 0 8px;
}

.lvp-detail__tags {
  display: flex;
  gap: 6px;
  margin-bottom: 10px;
}

.lvp-detail__price {
  font-size: 22px;
  font-weight: 700;
  color: var(--c-danger, #ff4d4f);
  margin-bottom: 12px;
}

.lvp-cell {
  display: flex;
  align-items: center;
  gap: 8px;
}

.lvp-cell__thumb {
  width: 38px;
  height: 38px;
  border-radius: 8px;
  background: var(--c-primary-soft, rgba(22, 119, 255, 0.06));
  color: var(--c-primary, #409eff);
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
}

.lvp-order {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.lvp-metric {
  text-align: center;
}

.lvp-metric__label {
  font-size: 12px;
  color: var(--c-text-3, #00000073);
}

.lvp-metric__value {
  font-size: 22px;
  font-weight: 700;
  margin: 4px 0;
}

.lvp-menu {
  padding: 7px 8px;
  border-radius: 6px;
  cursor: pointer;
}

.lvp-menu--active {
  background: var(--c-primary-soft, rgba(22, 119, 255, 0.06));
  color: var(--c-primary, #409eff);
}

.lvp-switch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid var(--c-border-soft, #f0f0f0);
}

.lvp-bars {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  height: 160px;
  padding-top: 8px;
}

.lvp-bar-col {
  flex: 1 1 0;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
}

.lvp-bar-value {
  font-size: 11px;
  color: var(--c-text-3, #00000073);
}

.lvp-bar {
  width: 100%;
  max-width: 30px;
  border-radius: 4px 4px 0 0;
  background: linear-gradient(180deg, #4aa8ff 0%, #409eff 100%);
  min-height: 4px;
}

.lvp-bar-label {
  font-size: 11px;
  color: var(--c-text-3, #00000073);
}

.lvp-pre {
  margin: 0;
  padding: 8px 10px;
  border-radius: 6px;
  background: var(--c-bg-soft, #fafafa);
  font-size: 12px;
  max-height: 200px;
  overflow: auto;
}
</style>

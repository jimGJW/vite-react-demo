<!-- ============================================================
     Vue 3 · 全局状态共享（reactive + provide/inject，简易购物车）
     ============================================================ -->
<template>
  <div class="state-demo">
    <CartHeader />
    <CartBody />
  </div>
</template>

<script setup>
import { provide, reactive, computed } from 'vue'
import CartHeader from './CartHeaderChild.vue'
import CartBody from './CartBodyChild.vue'

const cart = reactive({
  items: [
    { id: 1, name: 'Vue 3 实战', price: 68, qty: 1 },
    { id: 2, name: 'React 设计模式', price: 89, qty: 2 },
  ],
  user: { name: 'Alice', wallet: 500 },
})

// 总件数（计算属性）
const totalQty = computed(() => cart.items.reduce((s, i) => s + i.qty, 0))
// 总金额（计算属性）
const totalAmt = computed(() => cart.items.reduce((s, i) => s + i.qty * i.price, 0))

// 某件商品数量 +1
const inc = (id) => {
  const it = cart.items.find(i => i.id === id)
  it && it.qty++
}
// 某件商品数量 -1；减到 0 时直接从购物车移除
const dec = (id) => {
  const idx = cart.items.findIndex(i => i.id === id)
  if (idx < 0) return
  if (cart.items[idx].qty > 1) cart.items[idx].qty--
  else cart.items.splice(idx, 1)
}
// 加入商品：同名商品数量累加，否则新增一条
const addItem = (name, price) => {
  const exist = cart.items.find(i => i.name === name)
  if (exist) exist.qty++
  else cart.items.push({ id: Date.now(), name, price, qty: 1 })
}
// 结账：金额为 0 或超出余额时直接返回，否则扣款并清空购物车
const checkout = () => {
  const amt = totalAmt.value
  if (amt === 0 || amt > cart.user.wallet) return
  cart.user.wallet = Math.max(0, cart.user.wallet - amt)
  cart.items.splice(0, cart.items.length)
}

const CART_KEY = Symbol.for('cart')
// 向后代组件提供共享的购物车状态与操作方法（配合 Symbol 键避免命名冲突）
provide(CART_KEY, { cart, totalQty, totalAmt, inc, dec, addItem, checkout })
</script>

<style scoped>
.state-demo { display: flex; flex-direction: column; gap: 10px; width: 100%; }
</style>

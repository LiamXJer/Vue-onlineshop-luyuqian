<template>
  <div class="checkout">
    <h2 class="page-title">订单结算</h2>
    <div v-if="cartStore.isEmpty" class="empty-tip">
      <p>购物车暂无商品，无法结算</p>
      <router-link to="/">去选购商品</router-link>
    </div>
    <div v-else class="checkout-wrap">
      <div class="checkout-items">
        <h3>商品清单</h3>
        <div v-for="item in cartStore.items" :key="item.id" class="checkout-item">
          <img :src="item.image" :alt="item.name" class="item-img" />
          <div class="item-info">
            <div>{{ item.name }}</div>
            <div>单价：¥{{ item.price.toFixed(2) }} × {{ item.quantity }}</div>
          </div>
          <div class="item-sub">¥{{ (item.price * item.quantity).toFixed(2) }}</div>
        </div>
      </div>
      <div class="checkout-summary">
        <h3>结算汇总</h3>
        <div class="summary-row">
          <span>商品总价</span>
          <span>¥{{ cartStore.cartTotal.toFixed(2) }}</span>
        </div>
        <div v-if="cartStore.usedCoupon" class="summary-row discount">
          <span>优惠券抵扣（{{ cartStore.usedCoupon.code }}）</span>
          <span>-¥{{ cartStore.usedCoupon.discount.toFixed(2) }}</span>
        </div>
        <div class="summary-row total">
          <span>实付金额</span>
          <span>¥{{ cartStore.finalTotal.toFixed(2) }}</span>
        </div>
        <button class="submit-btn" @click="submitOrder">提交订单</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'

const router = useRouter()
const cartStore = useCartStore()

const submitOrder = () => {
  alert('订单提交成功！')
  cartStore.clearCart()
  router.push('/')
}
</script>

<style scoped>
.checkout {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}
.page-title {
  font-size: 28px;
  margin-bottom: 20px;
}
.empty-tip {
  text-align: center;
  padding: 40px;
}
.checkout-wrap {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 24px;
}
.checkout-items {
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px #00000010;
}
.checkout-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid #eee;
}
.item-img {
  width: 70px;
  height: 70px;
  object-fit: cover;
  border-radius: 4px;
}
.item-info {
  flex: 1;
}
.item-sub {
  font-weight: 600;
  color: #ff6b6b;
}
.checkout-summary {
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px #00000010;
  align-self: start;
}
.summary-row {
  display: flex;
  justify-content: space-between;
  margin: 10px 0;
}
.discount {
  color: #4caf50;
}
.total {
  font-size: 18px;
  font-weight: bold;
  color: #ff6b6b;
  margin-top:12px;
  padding-top:12px;
  border-top:1px solid #eee;
}
.submit-btn {
  width: 100%;
  margin-top:16px;
  padding:12px;
  background: #4caf50;
  color:white;
  border:none;
  border-radius:4px;
  font-size:16px;
  cursor:pointer;
}
</style>

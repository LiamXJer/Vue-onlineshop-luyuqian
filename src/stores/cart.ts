import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Product } from './products'

export interface CartItem extends Product {
  quantity: number
}

// 优惠券接口
export interface Coupon {
  code: string
  discount: number // 折扣金额，这里做成固定金额抵扣，适合作业
  used: boolean
}

export const useCartStore = defineStore('cart', () => {
  // State：购物车数组 + 优惠券
  const items = ref<CartItem[]>([])
  const couponList = ref<Coupon[]>([
    { code: 'SAVE10', discount: 10, used: false },
    { code: 'SAVE20', discount: 20, used: false }
  ])
  const usedCoupon = ref<Coupon | null>(null)

  // ========== Getter ==========
  const cartCount = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  const cartTotal = computed(() => {
    return items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  })

  // 优惠后金额，不能小于 0
  const finalTotal = computed(() => {
    const origin = cartTotal.value
    if (!usedCoupon.value) return origin
    return Math.max(0, origin - usedCoupon.value.discount)
  })

  const isEmpty = computed(() => {
    return items.value.length === 0
  })

  // ========== Actions ==========
  const addToCart = (product: Product, quantity: number = 1) => {
    const existingItem = items.value.find(item => item.id === product.id)
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      items.value.push({
        ...product,
        quantity
      })
    }
  }

  const removeFromCart = (productId: number) => {
    const index = items.value.findIndex(item => item.id === productId)
    if (index > -1) {
      items.value.splice(index, 1)
    }
  }

  const updateQuantity = (productId: number, quantity: number) => {
    const item = items.value.find(i => i.id === productId)
    if (item && quantity > 0) {
      item.quantity = quantity
    }
  }

  const increaseQuantity = (productId: number) => {
    const item = items.value.find(i => i.id === productId)
    if (item) {
      item.quantity++
    }
  }

  const decreaseQuantity = (productId: number) => {
    const item = items.value.find(i => i.id === productId)
    if (item && item.quantity > 1) {
      item.quantity--
    }
  }

  const clearCart = () => {
    items.value = []
    usedCoupon.value = null // 清空购物车同时取消优惠券
  }

  // 校验、使用优惠券
  const applyCoupon = (code: string): boolean => {
    const findCoupon = couponList.value.find(c => c.code === code && !c.used)
    if (!findCoupon) return false
    usedCoupon.value = findCoupon
    return true
  }

  // 取消优惠券
  const cancelCoupon = () => {
    usedCoupon.value = null
  }

  return {
    items,
    couponList,
    usedCoupon,
    cartCount,
    cartTotal,
    finalTotal,
    isEmpty,
    addToCart,
    removeFromCart,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    applyCoupon,
    cancelCoupon
  }
})

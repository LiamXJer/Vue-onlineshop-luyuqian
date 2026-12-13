<template>
  <div class="product-card">
    <!-- 图片区域：点击跳转到详情页 -->
    <router-link :to="{ name: 'ProductDetail', params: { id: product.id } }" class="image-link">
      <div class="product-image-container">
        <img :src="product.image" :alt="product.name" class="product-image" />
        <div v-if="product.isNew" class="new-badge">新品</div>
      </div>
    </router-link>
    <div class="product-info">
      <router-link :to="{ name: 'ProductDetail', params: { id: product.id } }" class="name-link">
        <h3 class="product-name">{{ product.name }}</h3>
      </router-link>
      <div class="product-rating">
        <span v-for="i in 5" :key="i" class="star" :class="{ 'star-filled': i <= product.rating }"></span>
        <span class="rating-text">({{ product.reviews }}条评价)</span>
      </div>
      <p class="product-price">{{ formatPrice(product.price) }}</p>
      <p class="product-description">{{ product.description }}</p>
      <div class="product-meta">
        <p :class="['product-stock', product.isAvailable ? 'stock-available' : 'stock-unavailable']">
          {{ product.isAvailable ? `库存: ${product.stock}` : '缺货' }}
        </p>
        <p class="product-sales">销量: {{ product.sales }}</p>
      </div>
      <div class="product-actions">
        <button
          class="add-to-cart"
          :disabled="!product.isAvailable"
          @click="addToCart"
        >
          <span class="cart-icon">🛒</span>
          {{ product.isAvailable ? '添加到购物车' : '暂不可购买' }}
        </button>
        <button class="favorite-button" @click="toggleFavorite">
          <span class="favorite-icon" :class="{ 'favorited': isFavorite }">❤</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// 定义组件属性
const props = defineProps<{
  product: {
    id: number
    name: string
    price: number
    description: string
    image: string
    stock: number
    isAvailable: boolean
    isNew?: boolean
    rating: number
    reviews: number
    sales: number
  }
  // 新增：由父组件传入是否收藏状态
  isFavorite: boolean
}>()

// 定义组件事件
const emit = defineEmits<{
  (e: 'add-to-cart', product: typeof props.product): void
  // 新增收藏切换事件，抛出商品对象给父组件
  (e: 'toggle-favorite', product: typeof props.product): void
}>()

// 价格格式化函数
const formatPrice = (price: number): string => {
  return `¥${price.toFixed(2)}`
}

// 处理添加到购物车
const addToCart = () => {
  if (props.product.isAvailable) {
    emit('add-to-cart', props.product)
  }
}

// 切换收藏：向外emit事件，子组件不操作store
const toggleFavorite = () => {
  emit('toggle-favorite', props.product)
}
</script>

<style scoped>
.image-link,
.name-link {
  display: block;
  text-decoration: none;
  color: inherit;
}
</style>

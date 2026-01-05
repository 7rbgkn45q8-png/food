<template>
  <div class="cart-container">
    <h2>购物车</h2>
    
    <div v-if="cartStore.isEmpty" class="empty-cart">
      <p>购物车是空的</p>
      <router-link to="/" class="go-shopping-btn">去逛逛</router-link>
    </div>
    
    <div v-else>
      <div class="cart-items">
        <div class="cart-item" v-for="item in cartStore.items" :key="item.id">
          <div class="item-info">
            <h3>{{ item.name }}</h3>
            <p class="item-price">¥{{ item.price }}</p>
          </div>
          <div class="item-quantity">
            <button class="quantity-btn" @click="updateQuantity(item.id, item.quantity - 1)">-</button>
            <span class="quantity">{{ item.quantity }}</span>
            <button class="quantity-btn" @click="updateQuantity(item.id, item.quantity + 1)">+</button>
          </div>
          <div class="item-subtotal">
            ¥{{ (item.price * item.quantity).toFixed(2) }}
          </div>
          <button class="remove-item-btn" @click="removeItem(item.id)">
            删除
          </button>
        </div>
      </div>

      <div class="cart-actions">
        <button class="clear-cart-btn" @click="clearCart">清空购物车</button>
      </div>

      <div class="cart-total">
        <div class="total-item">
          <span>商品总计</span>
          <span>¥{{ cartStore.totalPrice.toFixed(2) }}</span>
        </div>
        <div class="total-item">
          <span>配送费</span>
          <span>¥5.00</span>
        </div>
        <div class="total-item total">
          <span>应付金额</span>
          <span>¥{{ (cartStore.totalPrice + 5).toFixed(2) }}</span>
        </div>
      </div>

      <button class="checkout-btn" @click="checkout">去结算</button>
    </div>
  </div>
</template>

<script>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'

export default {
  name: 'CartView',
  setup() {
    const router = useRouter()
    const cartStore = useCartStore()

    onMounted(() => {
      cartStore.loadFromLocalStorage()
    })

    const updateQuantity = (itemId, quantity) => {
      cartStore.updateQuantity(itemId, quantity)
    }

    const removeItem = (itemId) => {
      cartStore.removeItem(itemId)
    }

    const clearCart = () => {
      if (confirm('确定要清空购物车吗？')) {
        cartStore.clear()
      }
    }

    const checkout = () => {
      router.push('/checkout')
    }

    return {
      cartStore,
      updateQuantity,
      removeItem,
      clearCart,
      checkout
    }
  }
}
</script>

<style scoped>
.cart-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.cart-container h2 {
  color: #333;
  margin-bottom: 20px;
}

.empty-cart {
  text-align: center;
  padding: 50px 0;
}

.empty-cart p {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 20px;
}

.go-shopping-btn {
  display: inline-block;
  padding: 10px 20px;
  background-color: #ffb606;
  color: white;
  text-decoration: none;
  border-radius: 4px;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 20px;
}

.cart-item {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto;
  align-items: center;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
  gap: 15px;
}

.item-info h3 {
  margin: 0 0 5px 0;
  color: #333;
}

.item-price {
  margin: 0;
  color: #ffb606;
  font-weight: bold;
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: 10px;
}

.quantity-btn {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #ddd;
  background-color: white;
  border-radius: 4px;
  cursor: pointer;
}

.quantity {
  font-weight: bold;
  min-width: 30px;
  text-align: center;
}

.item-subtotal {
  font-weight: bold;
  color: #333;
  text-align: right;
}

.remove-item-btn {
  padding: 8px 12px;
  background-color: #f44336;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.cart-actions {
  margin-bottom: 20px;
}

.clear-cart-btn {
  padding: 10px 20px;
  background-color: #9e9e9e;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.cart-total {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}

.total-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  color: #666;
}

.total-item.total {
  font-size: 1.2rem;
  font-weight: bold;
  color: #333;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid #ddd;
}

.checkout-btn {
  width: 100%;
  padding: 15px;
  font-size: 1.1rem;
  background-color: #ffb606;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>
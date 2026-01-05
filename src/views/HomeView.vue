<template>
  <div class="home">
    <header class="home-header">
      <h1>美食外卖</h1>
      <div class="student-info">24210816004 陈人郦</div>
      <div class="search-bar">
        <input type="text" placeholder="搜索商家或美食" v-model="searchQuery" />
        <button @click="search">搜索</button>
      </div>
    </header>
    
    <!-- 数据绑定与事件处理演示组件 -->
    <div class="interactive-demo-container">
      <InteractiveDemo />
    </div>
    
    <main class="restaurants-container">
      <div class="restaurant-card" v-for="restaurant in filteredRestaurants" :key="restaurant.id" @click="navigateToRestaurant(restaurant.id)">
        <img :src="restaurant.image" :alt="restaurant.name" class="restaurant-image" loading="lazy" />
        <div class="restaurant-info">
          <h3>{{ restaurant.name }}</h3>
          <div class="restaurant-meta">
            <span class="rating">⭐ {{ restaurant.rating }}</span>
            <span class="distance">{{ restaurant.distance }}km</span>
            <span class="delivery-time">{{ restaurant.deliveryTime }}分钟</span>
          </div>
          <div class="restaurant-tags">
            <span v-for="tag in restaurant.tags" :key="tag" class="tag">{{ tag }}</span>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
// 24210816004 陈人郦
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useRestaurantsStore } from '../stores/restaurants'
import InteractiveDemo from '../components/InteractiveDemo.vue'

export default {
  name: 'HomeView',
  setup() {
    const router = useRouter()
    const searchQuery = ref('')
    const restaurantsStore = useRestaurantsStore()

    const filteredRestaurants = computed(() => {
      const query = searchQuery.value.toLocaleLowerCase().trim()
      if (!query) return restaurantsStore.getAllRestaurants
      
      return restaurantsStore.getAllRestaurants.filter(restaurant => {
        const lowerName = restaurant.name.toLocaleLowerCase()
        return lowerName.includes(query) ||
               restaurant.tags.some(tag => tag.toLocaleLowerCase().includes(query))
      })
    })

    const search = () => {
      // 可以添加搜索时的额外功能，比如滚动到餐厅列表
      console.log('搜索:', searchQuery.value)
    }

    const navigateToRestaurant = (id) => {
      router.push(`/restaurant/${id}`)
    }

    return {
      searchQuery,
      filteredRestaurants,
      search,
      navigateToRestaurant
    }
  }
}
</script>

<style scoped>
/* 全局样式重置和基础设置 */
.home {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* 头部样式 */
.home-header {
  background: linear-gradient(135deg, #ffb606 0%, #ff9500 100%);
  padding: 30px 20px;
  border-radius: 12px;
  margin-bottom: 30px;
  box-shadow: 0 4px 15px rgba(255, 182, 6, 0.3);
}

.home-header h1 {
  font-size: 3rem;
  color: white;
  margin-bottom: 10px;
  font-weight: 700;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
  text-align: center;
}

.student-info {
  color: white;
  font-size: 1.2rem;
  text-align: center;
  margin-bottom: 20px;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
}

/* 搜索栏样式 */
.search-bar {
  display: flex;
  max-width: 600px;
  margin: 0 auto;
  gap: 0;
  border-radius: 50px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.search-bar input {
  flex: 1;
  padding: 16px 24px;
  font-size: 1.1rem;
  border: none;
  outline: none;
  background-color: white;
}

.search-bar button {
  padding: 16px 32px;
  font-size: 1.1rem;
  background-color: #228b22;
  color: white;
  border: none;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.3s ease;
}

.search-bar button:hover {
  background-color: #2e8b57;
}

/* 餐厅容器布局 */
.restaurants-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 30px;
  padding: 10px 0;
}

/* 餐厅卡片样式 */
.restaurant-card {
  background-color: white;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
  border: none;
}

.restaurant-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
}

/* 餐厅图片 */
.restaurant-image {
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-bottom: 4px solid #ffb606;
}

/* 餐厅信息 */
.restaurant-info {
  padding: 20px;
}

.restaurant-info h3 {
  margin: 0 0 15px 0;
  color: #333;
  font-size: 1.4rem;
  font-weight: 700;
  line-height: 1.3;
}

/* 餐厅元信息 */
.restaurant-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  font-size: 0.95rem;
  color: #666;
}

.restaurant-meta span {
  display: flex;
  align-items: center;
  gap: 4px;
}

.rating {
  color: #ffd700;
  font-weight: 600;
}

.distance, .delivery-time {
  background-color: #f8f9fa;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.9rem;
}

/* 标签样式 */
.restaurant-tags {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.tag {
  background-color: #ffe4b5;
  color: #8b4513;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.tag:hover {
  background-color: #ffb606;
  color: white;
}

/* 演示组件样式 */
.demo-section {
  padding: 30px;
  margin-top: 40px;
  margin-bottom: 40px;
}

/* 交互式演示容器 */
.interactive-demo-container {
  width: 100%;
  padding: 20px;
  background-color: white;
  border: 3px solid blue;
  margin: 20px 0;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .home {
    padding: 15px;
  }
  
  .home-header {
    padding: 20px 15px;
  }
  
  .home-header h1 {
    font-size: 2.2rem;
  }
  
  .search-bar {
    max-width: 100%;
    padding: 0 10px;
  }
  
  .search-bar input, .search-bar button {
    padding: 14px 20px;
    font-size: 1rem;
  }
  
  .restaurants-container {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 20px;
  }
  
  .restaurant-info {
    padding: 15px;
  }
  
  .restaurant-info h3 {
    font-size: 1.2rem;
  }
}
</style>
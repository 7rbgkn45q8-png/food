import { defineStore } from 'pinia'

export const useRestaurantsStore = defineStore('restaurants', {
  state: () => ({
    restaurants: [
      { id: 1,
        name: '江西小炒',
        image: 'https://via.placeholder.com/300x200?text=JiangXi',
        banner: 'https://via.placeholder.com/800x300?text=JiangXi',
        rating: 4.5,
        distance: 1.2,
        deliveryTime: 30,
        deliveryFee: 5,
        description: '正宗江西特色小炒，香辣入味，地道赣菜风味。',
        tags: ['赣菜', '炒菜', '江西特色']
      },
      {
        id: 2,
        name: '沙县小吃',
        image: 'https://via.placeholder.com/300x200?text=ShaXian',
        banner: 'https://via.placeholder.com/800x300?text=ShaXian',
        rating: 4.3,
        distance: 2.1,
        deliveryTime: 25,
        deliveryFee: 4,
        description: '福建沙县特色小吃，品种丰富，经济实惠。',
        tags: ['小吃', '福建菜', '经济实惠']
      },
      {
        id: 3,
        name: '兰州拉面',
        image: 'https://via.placeholder.com/300x200?text=Lanzhou',
        banner: 'https://via.placeholder.com/800x300?text=Lanzhou',
        rating: 4.6,
        distance: 1.8,
        deliveryTime: 40,
        deliveryFee: 6,
        description: '正宗兰州牛肉拉面，汤鲜面劲道，传统西北风味。',
        tags: ['面食', '西北菜', '牛肉拉面']
      },
      {
        id: 4,
        name: '川菜馆',
        image: 'https://via.placeholder.com/300x200?text=ChuanCai',
        banner: 'https://via.placeholder.com/800x300?text=ChuanCai',
        rating: 4.8,
        distance: 3.2,
        deliveryTime: 50,
        deliveryFee: 8,
        description: '正宗川菜，麻辣鲜香，经典川味菜肴。',
        tags: ['川菜', '麻辣', '特色菜']
      }
    ],
    menuItems: [
      // 江西小炒菜单
      { id: 1, name: '麻辣香锅', description: '麻辣香锅精选食材，香辣入味', price: 38, restaurantId: 1, isAvailable: true, stock: 50, salesVolume: 120, tags: '辣,推荐' },
      { id: 2, name: '辣椒炒肉', description: '江西经典家常菜，辣椒与肉片完美结合', price: 28, restaurantId: 1, isAvailable: true, stock: 100, salesVolume: 150, tags: '赣菜,辣,经典' },
      { id: 3, name: '赣南小炒鱼', description: '鲜嫩鱼肉搭配独特调料，酸甜可口', price: 42, restaurantId: 1, isAvailable: true, stock: 60, salesVolume: 80, tags: '赣菜,鱼,推荐' },
      { id: 4, name: '青菜豆腐汤', description: '清爽蔬菜汤，营养健康', price: 12, restaurantId: 1, isAvailable: true, stock: 80, salesVolume: 60, tags: '汤类,清淡,健康' },
      { id: 5, name: '江西炒粉', description: '江西特色炒粉，Q弹爽口', price: 18, restaurantId: 1, isAvailable: true, stock: 120, salesVolume: 100, tags: '主食,炒粉,特色' },
      
      // 沙县小吃菜单
      { id: 6, name: '牛肉盖饭', description: '日式牛肉盖饭，肉嫩多汁', price: 29, restaurantId: 2, isAvailable: true, stock: 30, salesVolume: 80, tags: '新品,饭类' },
      { id: 7, name: '蒸饺', description: '沙县特色蒸饺，皮薄馅大', price: 12, restaurantId: 2, isAvailable: true, stock: 200, salesVolume: 200, tags: '小吃,蒸饺,经典' },
      { id: 8, name: '拌面', description: '花生酱拌面，香气浓郁', price: 10, restaurantId: 2, isAvailable: true, stock: 150, salesVolume: 180, tags: '面食,拌面,特色' },
      { id: 9, name: '瓦罐汤', description: '营养瓦罐汤，慢火熬制', price: 15, restaurantId: 2, isAvailable: true, stock: 100, salesVolume: 120, tags: '汤类,营养,特色' },
      { id: 10, name: '炒面', description: '经典炒面，味道十足', price: 14, restaurantId: 2, isAvailable: true, stock: 180, salesVolume: 150, tags: '主食,炒面,经典' },
      
      // 兰州拉面菜单
      { id: 11, name: '牛肉拉面', description: '正宗兰州牛肉拉面，汤鲜面劲道', price: 18, restaurantId: 3, isAvailable: true, stock: 150, salesVolume: 200, tags: '面食,牛肉,推荐' },
      { id: 12, name: '刀削面', description: '手工刀削面，口感独特', price: 16, restaurantId: 3, isAvailable: true, stock: 120, salesVolume: 100, tags: '面食,手工,特色' },
      { id: 13, name: '牛肉泡馍', description: '传统西北美食，馍香肉烂', price: 25, restaurantId: 3, isAvailable: true, stock: 80, salesVolume: 60, tags: '西北菜,馍类,经典' },
      { id: 14, name: '凉拌牛肉', description: '清爽凉拌牛肉，下酒好菜', price: 32, restaurantId: 3, isAvailable: true, stock: 60, salesVolume: 40, tags: '凉菜,牛肉,下酒' },
      { id: 15, name: '羊肉串', description: '正宗羊肉串，外焦里嫩', price: 3, restaurantId: 3, isAvailable: true, stock: 200, salesVolume: 180, tags: '烧烤,羊肉,特色' },
      
      // 川菜馆菜单
      { id: 16, name: '麻婆豆腐', description: '经典川菜，麻辣鲜香', price: 22, restaurantId: 4, isAvailable: true, stock: 100, salesVolume: 150, tags: '川菜,豆腐,辣' },
      { id: 17, name: '水煮鱼', description: '鲜嫩鱼肉，麻辣过瘾', price: 68, restaurantId: 4, isAvailable: true, stock: 50, salesVolume: 100, tags: '川菜,鱼,辣,推荐' },
      { id: 18, name: '回锅肉', description: '四川传统名菜，肥而不腻', price: 32, restaurantId: 4, isAvailable: true, stock: 80, salesVolume: 120, tags: '川菜,猪肉,经典' },
      { id: 19, name: '宫保鸡丁', description: '酸甜微辣，口感丰富', price: 28, restaurantId: 4, isAvailable: true, stock: 100, salesVolume: 110, tags: '川菜,鸡肉,经典' },
      { id: 20, name: '水果捞', description: '清爽水果搭配酸奶，健康低脂', price: 25, restaurantId: 4, isAvailable: true, stock: 40, salesVolume: 60, tags: '甜品,健康' },
      { id: 21, name: '担担面', description: '四川传统面食，麻辣鲜香', price: 16, restaurantId: 4, isAvailable: true, stock: 120, salesVolume: 90, tags: '面食,川菜,特色' }
    ]
  }),
  getters: {
    getAllRestaurants: (state) => state.restaurants,
    getRestaurantById: (state) => (id) => {
      return state.restaurants.find(restaurant => restaurant.id === parseInt(id))
    },
    getMenuItemsByRestaurantId: (state) => (restaurantId) => {
      return state.menuItems.filter(item => item.restaurantId === parseInt(restaurantId))
    },
    getMenuCategoriesByRestaurantId: (state) => (restaurantId) => {
      const items = state.menuItems.filter(item => item.restaurantId === parseInt(restaurantId))
      const categories = new Set()
      items.forEach(item => {
        if (item.tags) {
          item.tags.split(',').forEach(tag => categories.add(tag.trim()))
        }
      })
      return ['全部', ...categories]
    }
  },
  actions: {
    // 可以添加更多操作，如搜索、筛选等
    searchRestaurants(query) {
      const lowerQuery = query.toLowerCase()
      return this.restaurants.filter(restaurant => 
        restaurant.name.toLowerCase().includes(lowerQuery) ||
        restaurant.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
      )
    }
  }
})
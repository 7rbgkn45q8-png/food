<template>
  <div class="simple-demo">
    <h2 class="demo-title">数据绑定与事件处理演示</h2>
    
    <!-- 简单的显示/隐藏功能 -->
    <div class="demo-section">
      <h3>功能1：显示/隐藏内容</h3>
      <button @click="showContent = !showContent" class="toggle-btn">
        {{ showContent ? '隐藏内容' : '显示内容' }}
      </button>
      <div v-if="showContent" class="content-box">
        <p>这是显示的内容！</p>
      </div>
    </div>
    
    <!-- 简单的待办事项功能 -->
    <div class="demo-section">
      <h3>功能2：待办事项</h3>
      <div class="todo-input-group">
        <input v-model="newTodo" placeholder="输入待办事项" class="todo-input" />
        <button @click="addTodo" class="add-btn">添加</button>
      </div>
      <ul class="todo-list">
        <li v-for="(todo, index) in todos" :key="index" class="todo-item">
          {{ todo }}
          <button @click="removeTodo(index)" class="delete-btn">删除</button>
        </li>
      </ul>
    </div>
    
    <!-- 简单的数据绑定 -->
    <div class="demo-section">
      <h3>功能3：实时数据绑定</h3>
      <input v-model="inputText" placeholder="输入内容" class="data-input" />
      <p class="data-output">你输入的内容是：{{ inputText }}</p>
    </div>
  </div>
</template>

<script>
// 24210816004 陈人郦
import { ref } from 'vue'

export default {
  name: 'InteractiveDemo',
  setup() {
    // 功能1：显示/隐藏
    const showContent = ref(false)
    
    // 功能2：待办事项
    const newTodo = ref('')
    const todos = ref(['学习Vue', '完成作业'])
    
    const addTodo = () => {
      if (newTodo.value.trim()) {
        todos.value.push(newTodo.value.trim())
        newTodo.value = ''
      }
    }
    
    const removeTodo = (index) => {
      todos.value.splice(index, 1)
    }
    
    // 功能3：数据绑定
    const inputText = ref('')
    
    return {
      showContent,
      newTodo,
      todos,
      addTodo,
      removeTodo,
      inputText
    }
  }
}
</script>

<style scoped>
/* 基础样式 */
.simple-demo {
  background: white;
  border: 3px solid red;
  padding: 20px;
  color: black;
  font-size: 16px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.demo-title {
  color: blue;
  text-align: center;
  margin-bottom: 25px;
  font-size: 1.5rem;
}

.demo-section {
  margin: 20px 0;
  padding: 15px;
  border-radius: 8px;
  background-color: #fafafa;
}

.demo-section h3 {
  margin-bottom: 15px;
  color: #333;
}

/* 功能1：显示/隐藏 */
.toggle-btn {
  background: #ffb606;
  color: white;
  padding: 10px 20px;
  border: none;
  cursor: pointer;
  border-radius: 4px;
  font-size: 1rem;
  transition: background-color 0.3s ease;
}

.toggle-btn:hover {
  background-color: #ff9800;
}

.content-box {
  margin-top: 10px;
  padding: 15px;
  background: #f0f0f0;
  border-radius: 4px;
}

/* 功能2：待办事项 */
.todo-input-group {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.todo-input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.add-btn {
  background: green;
  color: white;
  padding: 10px 20px;
  border: none;
  cursor: pointer;
  border-radius: 4px;
  font-size: 1rem;
  transition: background-color 0.3s ease;
}

.add-btn:hover {
  background-color: #2e7d32;
}

.todo-list {
  margin-top: 10px;
  list-style: none;
  padding: 0;
}

.todo-item {
  padding: 10px;
  border-bottom: 1px solid #ddd;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: white;
  border-radius: 4px;
  margin-bottom: 5px;
}

.delete-btn {
  background: red;
  color: white;
  padding: 5px 10px;
  border: none;
  cursor: pointer;
  border-radius: 4px;
  font-size: 0.85rem;
  transition: background-color 0.3s ease;
}

.delete-btn:hover {
  background-color: #d32f2f;
}

/* 功能3：数据绑定 */
.data-input {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  width: 100%;
  margin-bottom: 10px;
}

.data-output {
  margin-top: 10px;
  padding: 10px;
  background-color: #e3f2fd;
  border-radius: 4px;
  color: #1565c0;
}
</style>
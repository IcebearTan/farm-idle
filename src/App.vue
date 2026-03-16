<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useGameStore } from './stores/game'
import Header from './components/Header.vue'
import Field from './components/Field.vue'
import CropSelector from './components/CropSelector.vue'
import Inventory from './components/Inventory.vue'
import OfflineModal from './components/OfflineModal.vue'

const store = useGameStore()

const showOfflineModal = ref(false)
const offlineData = ref(null)
let gameLoop = null

// 游戏循环
function startGameLoop() {
  gameLoop = setInterval(() => {
    store.updateProgress()
  }, 1000)
}

// 处理田地点击
function handleFieldClick(index) {
  const field = store.fields[index]

  if (field.status === 'empty') {
    // 种植
    store.plant(index)
  } else if (field.status === 'ready') {
    // 收获
    store.harvest(index)
  }
}

// 处理扩张田地
function expandField() {
  store.expandField()
}

// 关闭离线弹窗
function closeOfflineModal() {
  showOfflineModal.value = false
  offlineData.value = null
}

onMounted(() => {
  // 加载游戏
  const loaded = store.loadGame()

  // 如果有离线收益，显示弹窗
  if (loaded) {
    const result = store.calculateOfflineEarnings()
    if (result) {
      offlineData.value = result
      showOfflineModal.value = true
    }
  }

  // 启动游戏循环
  startGameLoop()

  // 自动保存
  setInterval(() => {
    store.saveGame()
  }, 10000)
})

onUnmounted(() => {
  if (gameLoop) {
    clearInterval(gameLoop)
  }
  store.saveGame()
})
</script>

<template>
  <div class="app">
    <Header />

    <div class="main-content">
      <!-- 田地网格 -->
      <div class="fields-section">
        <div class="section-header">
          <h3>田地</h3>
          <button
            class="expand-btn"
            :disabled="!store.canExpandField || store.gold < store.expandFieldPrice"
            @click="expandField"
          >
            扩张 💰{{ store.expandFieldPrice || 'MAX' }}
          </button>
        </div>
        <div class="fields-grid">
          <Field
            v-for="(field, index) in store.fields"
            :key="index"
            :field="field"
            :index="index"
            @click="handleFieldClick"
          />
        </div>
      </div>

      <!-- 作物选择 -->
      <CropSelector />

      <!-- 仓库 -->
      <Inventory />
    </div>

    <!-- 离线收益弹窗 -->
    <OfflineModal
      :show="showOfflineModal"
      :offlineData="offlineData"
      @close="closeOfflineModal"
    />
  </div>
</template>

<style scoped>
.app {
  max-width: 480px;
  margin: 0 auto;
  padding: 16px;
}

.main-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.fields-section {
  background: #EFEBE9;
  border-radius: 12px;
  padding: 16px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.section-header h3 {
  margin: 0;
  font-size: 16px;
  color: #5D4037;
}

.expand-btn {
  padding: 6px 12px;
  font-size: 12px;
  background: #8D6E63;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.expand-btn:hover:not(:disabled) {
  background: #6D4C41;
}

.expand-btn:disabled {
  background: #CCC;
  cursor: not-allowed;
}

.fields-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
  gap: 12px;
  justify-content: center;
}
</style>

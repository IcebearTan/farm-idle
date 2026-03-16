import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

// 作物配置
const CROPS = {
  wheat: {
    name: '小麦',
    emoji: '🌾',
    seedPrice: 10,
    growTime: 30, // 秒
    yield: 3,
    price: 5
  },
  corn: {
    name: '玉米',
    emoji: '🌽',
    seedPrice: 50,
    growTime: 60,
    yield: 2,
    price: 40
  },
  carrot: {
    name: '胡萝卜',
    emoji: '🥕',
    seedPrice: 100,
    growTime: 120,
    yield: 4,
    price: 50
  },
  strawberry: {
    name: '草莓',
    emoji: '🍓',
    seedPrice: 500,
    growTime: 300,
    yield: 6,
    price: 150
  }
}

// 田地扩张价格
const FIELD_PRICES = [0, 100, 200, 400, 800, 1500, 3000, 6000, 12000, 25000]

export const useGameStore = defineStore('game', () => {
  // 游戏状态
  const gold = ref(1000)
  const inventory = ref({
    wheat: 0,
    corn: 0,
    carrot: 0,
    strawberry: 0
  })
  const fields = ref([
    { crop: null, status: 'empty', progress: 0, plantedAt: null }
  ])
  const maxFields = ref(3)
  const lastSaveTime = ref(Date.now())
  const selectedSeed = ref('wheat')

  // 计算属性
  const totalFields = computed(() => fields.value.length)
  const canExpandField = computed(() => totalFields.value < maxFields.value)
  const expandFieldPrice = computed(() => {
    if (!canExpandField.value) return null
    return FIELD_PRICES[totalFields.value] || 25000
  })

  // 方法：选择种子
  function selectSeed(cropType) {
    if (CROPS[cropType]) {
      selectedSeed.value = cropType
    }
  }

  // 方法：种植
  function plant(fieldIndex) {
    const field = fields.value[fieldIndex]
    const cropConfig = CROPS[selectedSeed.value]

    if (field.status !== 'empty') return false
    if (gold.value < cropConfig.seedPrice) return false

    gold.value -= cropConfig.seedPrice
    field.crop = selectedSeed.value
    field.status = 'growing'
    field.progress = 0
    field.plantedAt = Date.now()

    saveGame()
    return true
  }

  // 方法：收获
  function harvest(fieldIndex) {
    const field = fields.value[fieldIndex]
    if (field.status !== 'ready') return false

    const cropConfig = CROPS[field.crop]
    inventory.value[field.crop] += cropConfig.yield

    field.crop = null
    field.status = 'empty'
    field.progress = 0
    field.plantedAt = null

    saveGame()
    return true
  }

  // 方法：出售
  function sell(cropType, amount) {
    const cropConfig = CROPS[cropType]
    if (!cropConfig) return false
    if (inventory.value[cropType] < amount) return false

    inventory.value[cropType] -= amount
    gold.value += cropConfig.price * amount

    saveGame()
    return true
  }

  // 方法：出售全部
  function sellAll(cropType) {
    return sell(cropType, inventory.value[cropType])
  }

  // 方法：扩张田地
  function expandField() {
    const price = expandFieldPrice.value
    if (!price || gold.value < price) return false

    gold.value -= price
    fields.value.push({ crop: null, status: 'empty', progress: 0, plantedAt: null })

    saveGame()
    return true
  }

  // 方法：更新作物进度
  function updateProgress() {
    const now = Date.now()

    fields.value.forEach(field => {
      if (field.status === 'growing' && field.plantedAt) {
        const cropConfig = CROPS[field.crop]
        const elapsed = (now - field.plantedAt) / 1000 // 秒
        field.progress = Math.min(elapsed / cropConfig.growTime, 1)

        if (field.progress >= 1) {
          field.status = 'ready'
        }
      }
    })
  }

  // 保存游戏
  function saveGame() {
    const saveData = {
      gold: gold.value,
      inventory: inventory.value,
      fields: fields.value,
      maxFields: maxFields.value,
      lastSaveTime: Date.now()
    }
    localStorage.setItem('farmIdle_save', JSON.stringify(saveData))
  }

  // 加载游戏
  function loadGame() {
    const saveData = localStorage.getItem('farmIdle_save')
    if (saveData) {
      try {
        const data = JSON.parse(saveData)
        gold.value = data.gold || 1000
        inventory.value = data.inventory || { wheat: 0, corn: 0, carrot: 0, strawberry: 0 }
        fields.value = data.fields || [{ crop: null, status: 'empty', progress: 0, plantedAt: null }]
        maxFields.value = data.maxFields || 3
        lastSaveTime.value = data.lastSaveTime || Date.now()

        // 计算离线收益
        calculateOfflineEarnings()
        return true
      } catch (e) {
        console.error('Failed to load save:', e)
      }
    }
    return false
  }

  // 计算离线收益
  function calculateOfflineEarnings() {
    const now = Date.now()
    const offlineTime = (now - lastSaveTime.value) / 1000 // 秒

    if (offlineTime < 10) return // 小于10秒不计算

    let totalEarnings = 0
    let harvestedCrops = { wheat: 0, corn: 0, carrot: 0, strawberry: 0 }

    fields.value.forEach(field => {
      if (field.crop && field.plantedAt) {
        const cropConfig = CROPS[field.crop]
        const elapsed = (now - field.plantedAt) / 1000

        if (elapsed >= cropConfig.growTime) {
          // 作物已经成熟并可收获
          harvestedCrops[field.crop] += cropConfig.yield
          totalEarnings += cropConfig.yield * cropConfig.price

          // 重置田地
          field.crop = null
          field.status = 'empty'
          field.progress = 0
          field.plantedAt = null
        }
      }
    })

    if (totalEarnings > 0) {
      // 添加到仓库和金币
      Object.keys(harvestedCrops).forEach(crop => {
        inventory.value[crop] += harvestedCrops[crop]
      })
      gold.value += totalEarnings

      // 显示离线收益
      return {
        crops: harvestedCrops,
        earnings: totalEarnings,
        offlineTime
      }
    }

    return null
  }

  return {
    // 状态
    gold,
    inventory,
    fields,
    maxFields,
    selectedSeed,
    CROPS,
    FIELD_PRICES,

    // 计算属性
    totalFields,
    canExpandField,
    expandFieldPrice,

    // 方法
    selectSeed,
    plant,
    harvest,
    sell,
    sellAll,
    expandField,
    updateProgress,
    saveGame,
    loadGame,
    calculateOfflineEarnings
  }
})

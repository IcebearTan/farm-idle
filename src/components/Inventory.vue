<template>
  <div class="inventory">
    <h3>仓库</h3>
    <div class="items">
      <div v-for="(count, crop) in store.inventory" :key="crop" class="inventory-item">
        <span class="item-emoji">{{ store.CROPS[crop].emoji }}</span>
        <span class="item-name">{{ store.CROPS[crop].name }}</span>
        <span class="item-count">x{{ count }}</span>
        <button
          class="sell-btn"
          :disabled="count === 0"
          @click="sellCrop(crop)"
        >
          出售 💰{{ store.CROPS[crop].price }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useGameStore } from '../stores/game'

const store = useGameStore()

function sellCrop(crop) {
  store.sellAll(crop)
}
</script>

<style scoped>
.inventory {
  padding: 12px;
  background: #E8F5E9;
  border-radius: 8px;
}

.inventory h3 {
  margin: 0 0 10px 0;
  font-size: 14px;
  color: #2E7D32;
}

.items {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.inventory-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background: white;
  border-radius: 6px;
}

.item-emoji {
  font-size: 20px;
}

.item-name {
  font-size: 12px;
  color: #333;
  flex: 1;
}

.item-count {
  font-size: 12px;
  color: #666;
  font-weight: bold;
}

.sell-btn {
  padding: 4px 8px;
  font-size: 10px;
  background: #FFB300;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  color: #5D4037;
}

.sell-btn:hover:not(:disabled) {
  background: #FF8F00;
}

.sell-btn:disabled {
  background: #DDD;
  color: #999;
  cursor: not-allowed;
}
</style>

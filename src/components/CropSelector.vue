<template>
  <div class="crop-selector">
    <h3>选择种子</h3>
    <div class="crops">
      <div
        v-for="(crop, key) in store.CROPS"
        :key="key"
        class="crop-item"
        :class="{ selected: store.selectedSeed === key }"
        @click="store.selectSeed(key)"
      >
        <span class="crop-emoji">{{ crop.emoji }}</span>
        <span class="crop-name">{{ crop.name }}</span>
        <span class="crop-price">💰{{ crop.seedPrice }}</span>
        <span class="crop-time">{{ crop.growTime }}秒</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useGameStore } from '../stores/game'

const store = useGameStore()
</script>

<style scoped>
.crop-selector {
  padding: 12px;
  background: #FFF8E1;
  border-radius: 8px;
}

.crop-selector h3 {
  margin: 0 0 10px 0;
  font-size: 14px;
  color: #5D4037;
}

.crops {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.crop-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 12px;
  background: white;
  border: 2px solid #DDD;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  min-width: 60px;
}

.crop-item:hover {
  border-color: #FFB300;
}

.crop-item.selected {
  border-color: #FF6F00;
  background: #FFF3E0;
}

.crop-emoji {
  font-size: 24px;
}

.crop-name {
  font-size: 11px;
  color: #333;
  margin-top: 2px;
}

.crop-price {
  font-size: 10px;
  color: #FF8F00;
}

.crop-time {
  font-size: 9px;
  color: #999;
}
</style>

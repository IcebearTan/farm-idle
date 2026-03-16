<template>
  <div class="header">
    <h1>🌾 田野笔记</h1>
    <div class="stats">
      <div class="gold">
        <span class="icon">💰</span>
        <span class="value">{{ store.gold }}</span>
      </div>
      <div class="fields">
        <span class="icon">🏞️</span>
        <span class="value">{{ store.totalFields }} / {{ store.maxFields }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useGameStore } from '../stores/game'

const store = useGameStore()
</script>

<style scoped>
.header {
  text-align: center;
  padding: 16px;
  background: linear-gradient(135deg, #8D6E63 0%, #6D4C41 100%);
  color: white;
  border-radius: 12px;
  margin-bottom: 16px;
}

.header h1 {
  margin: 0 0 12px 0;
  font-size: 24px;
}

.stats {
  display: flex;
  justify-content: center;
  gap: 24px;
}

.gold, .fields {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 18px;
  font-weight: bold;
}

.icon {
  font-size: 20px;
}
</style>

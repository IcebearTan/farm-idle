<template>
  <div v-if="show" class="modal-overlay" @click="close">
    <div class="modal" @click.stop>
      <h2>🎉 欢迎回来！</h2>
      <p>离线 {{ formatTime(offlineData.offlineTime) }}，收获了：</p>
      <div class="rewards">
        <div v-for="(count, crop) in offlineData.crops" :key="crop" v-show="count > 0" class="reward-item">
          <span class="emoji">{{ store.CROPS[crop].emoji }}</span>
          <span class="name">{{ store.CROPS[crop].name }}</span>
          <span class="count">x{{ count }}</span>
        </div>
      </div>
      <p class="total">总计获得：💰{{ offlineData.earnings }} 金币</p>
      <button class="close-btn" @click="close">收下</button>
    </div>
  </div>
</template>

<script setup>
import { useGameStore } from '../stores/game'

const store = useGameStore()

const props = defineProps({
  show: Boolean,
  offlineData: Object
})

const emit = defineEmits(['close'])

function close() {
  emit('close')
}

function formatTime(seconds) {
  if (seconds < 60) return Math.floor(seconds) + '秒'
  if (seconds < 3600) return Math.floor(seconds / 60) + '分钟'
  return Math.floor(seconds / 3600) + '小时'
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.modal {
  background: white;
  padding: 24px;
  border-radius: 16px;
  text-align: center;
  max-width: 320px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.modal h2 {
  margin: 0 0 16px 0;
  color: #5D4037;
}

.modal p {
  margin: 0 0 12px 0;
  color: #666;
}

.rewards {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 16px 0;
}

.reward-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px;
  background: #FFF8E1;
  border-radius: 8px;
}

.emoji {
  font-size: 24px;
}

.name {
  flex: 1;
  text-align: left;
}

.count {
  font-weight: bold;
  color: #FF8F00;
}

.total {
  font-size: 18px;
  font-weight: bold;
  color: #FF6F00;
}

.close-btn {
  margin-top: 16px;
  padding: 12px 32px;
  font-size: 16px;
  background: #4CAF50;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.close-btn:hover {
  background: #388E3C;
}
</style>

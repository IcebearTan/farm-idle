<template>
  <div class="field" :class="fieldClass" @click="handleClick">
    <div class="field-emoji">{{ fieldEmoji }}</div>
    <div class="field-status">{{ statusText }}</div>
    <div class="field-progress" v-if="field.status === 'growing'">
      <div class="progress-bar" :style="{ width: (field.progress * 100) + '%' }"></div>
    </div>
    <div class="field-timer" v-if="field.status === 'growing'">{{ timeText }}</div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useGameStore } from '../stores/game'

const props = defineProps({
  field: {
    type: Object,
    required: true
  },
  index: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(['click'])

const store = useGameStore()

const fieldClass = computed(() => {
  return {
    'empty': props.field.status === 'empty',
    'growing': props.field.status === 'growing',
    'ready': props.field.status === 'ready'
  }
})

const fieldEmoji = computed(() => {
  if (props.field.status === 'empty') return '🟫'
  if (props.field.crop) {
    return store.CROPS[props.field.crop].emoji
  }
  return '🟫'
})

const statusText = computed(() => {
  if (props.field.status === 'empty') return '空地'
  if (props.field.status === 'growing') return '生长中'
  if (props.field.status === 'ready') return '可收获'
  return ''
})

const timeText = computed(() => {
  if (props.field.status !== 'growing' || !props.field.plantedAt) return ''
  const cropConfig = store.CROPS[props.field.crop]
  const elapsed = (Date.now() - props.field.plantedAt) / 1000
  const remaining = Math.max(cropConfig.growTime - elapsed, 0)
  return Math.ceil(remaining) + '秒'
})

function handleClick() {
  emit('click', props.index)
}
</script>

<style scoped>
.field {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.1s, box-shadow 0.1s;
  position: relative;
  overflow: hidden;
  font-size: 12px;
}

.field:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.field.empty {
  background: #8B7355;
  color: #D4C4A8;
}

.field.growing {
  background: #7CB342;
  color: white;
}

.field.ready {
  background: #FFB300;
  color: #5D4037;
  animation: pulse 1s infinite;
}

@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(255, 179, 0, 0.4); }
  50% { box-shadow: 0 0 0 8px rgba(255, 179, 0, 0); }
}

.field-emoji {
  font-size: 28px;
}

.field-status {
  font-size: 11px;
  margin-top: 2px;
}

.field-progress {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: rgba(0, 0, 0, 0.3);
}

.progress-bar {
  height: 100%;
  background: #4CAF50;
  transition: width 0.3s;
}

.field-timer {
  font-size: 10px;
  margin-top: 2px;
  opacity: 0.9;
}
</style>

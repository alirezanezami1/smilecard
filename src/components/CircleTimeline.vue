<template>
  <div class="circle-container" :style="{ width: size + 'px', height: size + 'px' }">
    <svg :width="size" :height="size" viewBox="0 0 100 100" class="timeline-svg">
      <circle cx="50" cy="50" r="45" :stroke="lineColor" fill="none" :stroke-width="lineWidth" />
      <template v-for="(milestone, index) in milestones" :key="milestone.id">
        <circle :cx="getX(index)" :cy="getY(index)" r="2" :fill="milestone.color || '#2196f3'" class="milestone-dot"
          @click="$emit('milestone-click', milestone)" @mouseenter="$emit('milestone-hover', milestone)" />
      </template>

    </svg>

    <div v-for="(milestone, index) in milestones" :key="'label-' + milestone.id" class="milestone-label"
      :style="getLabelStyle(index)" @click="$emit('milestone-click', milestone)"
      @mouseenter="$emit('milestone-hover', milestone)">
      <slot name="milestone-content" :milestone="milestone">
        <div class="label-default">
          {{ milestone.title }}
        </div>
      </slot>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  milestones: { type: Array, required: true },
  size: { type: Number, default: 500 },
  activeMilestone: { type: [String, Number], default: null },
  lineWidth: { type: Number, default: 3 },
  lineColor: { type: String, default: '#ddd' }
})

const radius = 45
const center = 50
const getAngle = (index) => (360 / props.milestones.length) * index
const toRadians = (deg) => (deg * Math.PI) / 180

const getX = (index) => {
  const angle = toRadians(getAngle(index) - 90)
  return center + radius * Math.cos(angle)
}
const getY = (index) => {
  const angle = toRadians(getAngle(index) - 90)
  return center + radius * Math.sin(angle)
}
const getLabelStyle = (index) => {
  const x = getX(index)
  const y = getY(index)
  return {
    position: 'absolute',
    top: `calc(${(y / 100) * props.size}px - 10px)`,
    left: `calc(${(x / 100) * props.size}px - 30px)`,
    width: '60px',
    textAlign: 'center',
    fontSize: '12px',
    cursor: 'pointer'
  }
}
</script>

<style scoped>
.circle-container {
  position: relative;
  margin: 0 auto;
}
.timeline-svg {
  transform: rotate(0deg);
}
.milestone-dot {
  transition: transform 0.3s;
  cursor: pointer;
}
.milestone-dot:hover {
  transform: scale(1.4);
}
.label-default {
  background: white;
  padding: 2px 4px;
  border-radius: 4px;
}
</style>
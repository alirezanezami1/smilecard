<template>
  <div class="timeline-card">
    <div
      v-for="(step, index) in steps"
      :key="index"
      class="timeline-step"
    >
      <div class="timeline-line" :class="{ last: index === steps.length - 1 }"></div>
      <div class="timeline-dot" :class="step.type">
        <span v-if="step.icon">{{ step.icon }}</span>
      </div>
      <div class="timeline-content">
        <div class="step-title" :class="step.type">{{ step.title }}</div>
        <div v-if="step.date" class="step-date">{{ step.date }}</div>
        <div v-if="step.months" class="step-months">{{ step.months }} ماه</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useTimelineStore } from '../store/timelineStore'
import { computed } from 'vue'
const timelineStore = useTimelineStore()
const steps = computed(() => timelineStore.allSteps)
defineProps({
  steps: Array
})
</script>

<style scoped>
.timeline-card {
  background: #f9f9f9;
  border: 1px solid #c2d6f9;
  border-radius: 16px;
  padding: 24px;
  position: relative;
  max-width: 500px;
  margin: 0 auto;
  box-shadow: inset 0 4px 8px rgba(74, 144, 226, 0.05);
}

.timeline-step {
  position: relative;
  padding-right: 32px;
  margin-bottom: 32px;
}

.timeline-line {
  position: absolute;
  right: 16px;
  top: 20px;
  width: 2px;
  height: calc(100% - 20px);
  background: #ccc;
}
.timeline-line.last {
  height: 20px;
}

.timeline-dot {
  position: absolute;
  right: 8px;
  top: 0;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #bbb;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: white;
}
.timeline-dot.done {
  background: #007aff;
}
.timeline-dot.alert {
  background: #f44336;
}
.timeline-dot.future {
  background: #ccc;
}
.timeline-dot.orange {
  background: #ff9800;
}

.timeline-content {
  margin-right: 40px;
  text-align: right;
}
.step-title {
  font-weight: 600;
  font-size: 14px;
  color: #2c3e50;
}
.step-title.alert {
  color: #d84315;
}
.step-date {
  font-size: 12px;
  color: #4a90e2;
  margin-top: 4px;
}
.step-months {
  font-size: 12px;
  color: #888;
  margin-top: 4px;
}
</style>
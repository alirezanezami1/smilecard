<template>
  <div class="timeline-vertical">
    <div class="timeline-line-background"></div>
    <div v-for="(event, index) in sortedEvents" :key="index" class="timeline-item">
      <div class="timeline-date">{{ event.date }}</div>
      <div class="timeline-line">
        <div class="dot"></div>
      </div>
      <div class="timeline-content">
        <div class="title">{{ event.title }}</div>
        <div class="description" v-if="event.description">{{ event.description }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const events = [
  { title: 'جراحی فیکسچر', date: '1403/05/24', description: 'عمل جراحی کاشت ایمپلنت انجام شد.' },
  { title: 'فعال‌سازی گارانتی', date: '1403/05/27', description: 'کارت گارانتی فعال شد.' },
  { title: 'نصب تاج دندان', date: '1403/11/27', description: 'تاج نهایی روی ایمپلنت قرار گرفت.' },
  { title: 'ویزیت پیگیری', date: '1404/01/15', description: 'بررسی سلامت لثه و تاج انجام شد.' }
]

const sortedEvents = computed(() => {
  return events.slice().sort((a, b) => a.date.localeCompare(b.date))
})
</script>

<style scoped>
.timeline-vertical {
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 20px;
  position: relative;
  direction: rtl;
  font-family: 'Vazirmatn', sans-serif;
  margin-bottom: 50px;
}

.timeline-line-background {
  position: absolute;
  right: 125px;
  top: 0;
  bottom: 0;
  width: 2px;
  background-color: #ccc;
  z-index: 0;
}

.timeline-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  position: relative;
  z-index: 1;
}

.timeline-date {
  width: 80px;
  font-size: 13px;
  color: #888;
  text-align: right;
  flex-shrink: 0;
}

.timeline-line {
  width: 20px;
  display: flex;
  justify-content: center;
  position: relative;
  flex-shrink: 0;
}

.dot {
  width: 12px;
  height: 12px;
  background-color: #16649F;
  border-radius: 50%;
  position: relative;
  z-index: 2;
}

.timeline-content {
  flex: 1;
}

.title {
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 4px;
}

.description {
  font-size: 13px;
  color: #444;
}
</style>
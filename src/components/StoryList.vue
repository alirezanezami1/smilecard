<template>
  <div class="story-list">
    <!-- thumbnails -->
    <div
      class="story-thumb"
      v-for="(story, index) in stories"
      :key="story.id"
      :class="{ active: index === activeIndex, seen: index < activeIndex }"
      @click="openStory(index)"
    >
      <img :src="story.cover" :alt="'story-' + index" />
    </div>

    <!-- overlay -->
    <transition name="fade">
      <div
        v-if="activeIndex !== null && currentStory"
        class="story-overlay"
        @mousedown="pause"
        @mouseup="resume"
      >
        <!-- progress bar -->
        <div class="story-bar">
          <div
            v-for="(story, index) in stories"
            :key="story.id"
            class="bar"
            :class="{ active: index === activeIndex, seen: index < activeIndex }"
          >
            <div class="progress" :style="progressStyle(index)"></div>
          </div>
        </div>

        <!-- main story -->
        <img :src="currentStory.image" class="story-full" />

        <button class="close" @click="closeStory">×</button>

        <div class="controls">
          <div @click="prevStory" class="nav right" />
          <div @click="nextStory" class="nav left" />
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from "vue"
import { useStoryStore } from "../store/storyStore"

const storyStore = useStoryStore()
const stories = computed(() => storyStore.getStories)

const activeIndex = ref(null)
const timer = ref(null)
const isPaused = ref(false)
const progress = ref(0)

const currentStory = computed(() =>
  activeIndex.value !== null ? stories.value[activeIndex.value] : null
)

// کنترل‌ها
function openStory(index) {
  activeIndex.value = index
  startTimer()
}
function closeStory() {
  clearInterval(timer.value)
  activeIndex.value = null
  progress.value = 0
}
function nextStory() {
  if (activeIndex.value < stories.value.length - 1) {
    activeIndex.value++
    resetProgress()
  } else {
    closeStory()
  }
}
function prevStory() {
  if (activeIndex.value > 0) {
    activeIndex.value--
    resetProgress()
  }
}

// تایمر
function startTimer() {
  clearInterval(timer.value)
  progress.value = 0
  timer.value = setInterval(() => {
    if (!isPaused.value) {
      progress.value += 1
      if (progress.value >= 100) {
        nextStory()
      }
    }
  }, 100)
}
function resetProgress() {
  progress.value = 0
  startTimer()
}
function pause() {
  isPaused.value = true
}
function resume() {
  isPaused.value = false
}
function progressStyle(index) {
  if (index < activeIndex.value) return { width: "100%" }
  if (index > activeIndex.value) return { width: "0%" }
  return { width: progress.value + "%" }
}

onBeforeUnmount(() => clearInterval(timer.value))
</script>


<style scoped>
.story-list {
  display: flex;
  gap: 10px;
  overflow-x: auto; /* کنار هم افقی */
  padding: 8px 0;
}

.story-thumb {
  width: 123px;      /* عرض کم */
  height: 155px;    /* ارتفاع بیشتر برای مستطیل عمودی */
  border-radius: 12px; /* گوشه‌های کمی گرد */
  padding: 0;
  position: relative;
  flex-shrink: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease;
  background: conic-gradient(
    from 0deg,
    #f09433,
    #e6683c,
    #dc2743,
    #cc2366,
    #bc1888,
    #f09433
  );
  animation: rotate-gradient 3s linear infinite;
}

.story-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px; /* همگام با والد */
  border: 2px solid white;
}

.story-thumb.seen {
  background: #ccc;
  animation: none;
}

.story-thumb:hover {
  transform: scale(1.05);
}

.story-thumb.active {
  animation: rotate-gradient 1.5s linear infinite;
}
.story-overlay {
  position: fixed;
  inset: 0;
  background: black;
  z-index: 999;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}
.story-full {
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
}
.close {
  position: absolute;
  top: 16px;
  right: 16px;
  font-size: 28px;
  background: transparent;
  color: #6c0000;
  border: none;
  cursor: pointer;
  z-index: 1000;
}
.story-bar {
  position: absolute;
  top: 10px;
  left: 10px;
  right: 10px;
  display: flex;
  gap: 4px;
}

.bar {
  flex: 1;
  height: 3px;
  background: conic-gradient(
    from 0deg,
    #f09433,
    #e6683c,
    #dc2743,
    #cc2366,
    #bc1888,
    #f09433
  ); 
  border-radius: 4px;
  overflow: hidden;
  filter: brightness(0.4); 
}

.bar .progress {
  height: 100%;
  background: white; 
  width: 0%;
  transition: width 0.2s linear;
}

.controls .nav {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 50%;
}
.controls .left {
  left: 0;
}
.controls .right {
  right: 0;
}
/* fade transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

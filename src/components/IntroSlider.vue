<template>
  <div v-if="showSlider" class="intro-slider-overlay" @click="closeSlider">
    <div class="slider-container" @click.stop>
      <!-- Header with close button -->
      <div class="slider-header">
        <button class="close-btn" @click="closeSlider">×</button>
      </div>

      <!-- Image slider -->
      <div class="slider-content">
        <div class="image-container">
          <img 
            :src="currentImage" 
            :alt="`راهنمای ${currentIndex + 1}`"
            class="slider-image"
          />
        </div>

        <!-- Navigation dots -->
        <div class="dots-container">
          <span 
            v-for="(image, index) in images" 
            :key="index"
            :class="['dot', { active: index === currentIndex }]"
            @click="goToSlide(index)"
          ></span>
        </div>

        <!-- Navigation buttons -->
        <div class="nav-buttons">
          <button 
            v-if="currentIndex > 0"
            class="nav-btn prev-btn" 
            @click="previousSlide"
          >
            ‹
          </button>
          <button 
            v-if="currentIndex < images.length - 1"
            class="nav-btn next-btn" 
            @click="nextSlide"
          >
            ›
          </button>
        </div>
      </div>

      <!-- Bottom section with skip/continue buttons -->
      <div class="slider-footer">
        <button 
          v-if="currentIndex < images.length - 1"
          class="skip-btn" 
          @click="closeSlider"
        >
          رد کردن
        </button>
        <button 
          v-else
          class="finish-btn" 
          @click="closeSlider"
        >
          شروع
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'

// Props
const props = defineProps({
  show: {
    type: Boolean,
    default: false
  }
})

// Emits
const emit = defineEmits(['close'])

// State
const showSlider = ref(props.show)
const currentIndex = ref(0)

// Images array - using public folder images
const images = [
  '/images/intro/S1.png',
  '/images/intro/S2.png',
  '/images/intro/S3.png',
  '/images/intro/S4.png',
  '/images/intro/S5.png',
  '/images/intro/S6.png',
  '/images/intro/S7.png',
  '/images/intro/S8.png'
]

// Computed
const currentImage = computed(() => images[currentIndex.value])

// Methods
const nextSlide = () => {
  if (currentIndex.value < images.length - 1) {
    currentIndex.value++
  }
}

const previousSlide = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  }
}

const goToSlide = (index) => {
  currentIndex.value = index
}

const closeSlider = () => {
  showSlider.value = false
  emit('close')
  // Restore body scroll
  document.body.style.overflow = 'auto'
}

// Auto-play functionality (optional)
let autoPlayInterval = null

const startAutoPlay = () => {
  autoPlayInterval = setInterval(() => {
    if (currentIndex.value < images.length - 1) {
      nextSlide()
    } else {
      clearInterval(autoPlayInterval)
    }
  }, 3000) // Change slide every 3 seconds
}

const stopAutoPlay = () => {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval)
    autoPlayInterval = null
  }
}

// Watch for show prop changes
watch(() => props.show, (newValue) => {
  showSlider.value = newValue
  if (newValue) {
    currentIndex.value = 0
    // Prevent body scroll when slider is open
    document.body.style.overflow = 'hidden'
    // Uncomment the line below if you want auto-play
    // startAutoPlay()
  } else {
    stopAutoPlay()
  }
})

// Lifecycle
onMounted(() => {
  if (props.show) {
    document.body.style.overflow = 'hidden'
  }
})

onUnmounted(() => {
  stopAutoPlay()
  document.body.style.overflow = 'auto'
})
</script>

<style scoped>
.intro-slider-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 3000;
  animation: fadeIn 0.3s ease;
  padding: 20px;
}

.slider-container {
  background: white;
  border-radius: 20px;
  width: 100%;
  max-width: 400px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.slider-header {
  display: flex;
  justify-content: flex-end;
  padding: 15px 20px 0;
}

.close-btn {
  background: #ff4444;
  border: none;
  color: white;
  font-size: 24px;
  width: 35px;
  height: 35px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  font-weight: bold;
}

.close-btn:hover {
  background: #ff6666;
  transform: scale(1.1);
}

.slider-content {
  flex: 1;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
}

.image-container {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin-bottom: 20px;
}

.slider-image {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  animation: slideIn 0.3s ease;
}

.dots-container {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 20px;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: #ddd;
  cursor: pointer;
  transition: all 0.3s ease;
}

.dot.active {
  background-color: #0a6ebd;
  transform: scale(1.2);
}

.dot:hover {
  background-color: #0a6ebd;
  opacity: 0.7;
}

.nav-buttons {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  padding: 0 10px;
  pointer-events: none;
}

.nav-btn {
  background: rgba(10, 110, 189, 0.8);
  border: none;
  color: white;
  font-size: 24px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  pointer-events: all;
  font-weight: bold;
}

.nav-btn:hover {
  background: rgba(10, 110, 189, 1);
  transform: scale(1.1);
}

.slider-footer {
  padding: 20px;
  display: flex;
  justify-content: center;
  border-top: 1px solid #eee;
}

.skip-btn, .finish-btn {
  background: #0a6ebd;
  color: white;
  border: none;
  padding: 12px 30px;
  border-radius: 25px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Vazirmatn', sans-serif;
}

.finish-btn {
  background: #28a745;
}

.skip-btn:hover, .finish-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

/* Animations */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Mobile responsive */
@media (max-width: 768px) {
  .intro-slider-overlay {
    padding: 10px;
  }
  
  .slider-container {
    max-width: 100%;
    max-height: 95vh;
  }
  
  .slider-content {
    padding: 15px;
  }
  
  .nav-btn {
    width: 35px;
    height: 35px;
    font-size: 20px;
  }
  
  .close-btn {
    width: 30px;
    height: 30px;
    font-size: 20px;
  }
  
  .skip-btn, .finish-btn {
    padding: 10px 25px;
    font-size: 14px;
  }
}

/* Touch gestures for mobile */
@media (max-width: 768px) {
  .image-container {
    touch-action: pan-x;
  }
}
</style>

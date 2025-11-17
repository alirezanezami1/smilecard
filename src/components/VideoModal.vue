<template>
  <div v-if="isVisible" class="video-modal-overlay" @click="closeModal">
    <div class="video-modal-content" @click.stop>
      <div class="video-header">
        <h3>فیلم راهنما</h3>
        <button class="close-btn" @click="closeModal">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
      
      <div class="video-container">
        <video 
          ref="videoPlayer"
          :src="videoSrc" 
          controls 
          preload="metadata"
          @ended="onVideoEnded"
          @play="onVideoPlay"
        >
          مرورگر شما از پخش ویدیو پشتیبانی نمی‌کند.
        </video>
      </div>
      
      <div class="video-footer">
        <p>برای بستن این پنجره، روی دکمه X کلیک کنید یا خارج از ویدیو کلیک کنید.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  isVisible: {
    type: Boolean,
    default: false
  },
  videoSrc: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['close', 'video-ended', 'video-played'])

const videoPlayer = ref(null)

const closeModal = () => {
  if (videoPlayer.value) {
    videoPlayer.value.pause()
  }
  emit('close')
}

const onVideoEnded = () => {
  emit('video-ended')
}

const onVideoPlay = () => {
  emit('video-played')
}

// وقتی مودال باز می‌شود، ویدیو را پلی کند
watch(() => props.isVisible, (newValue) => {
  if (newValue && videoPlayer.value) {
    // کمی تاخیر برای اطمینان از لود شدن ویدیو
    setTimeout(() => {
      videoPlayer.value?.play()
    }, 300)
  }
})
</script>

<style scoped>
.video-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
}

.video-modal-content {
  background: white;
  border-radius: 16px;
  max-width: 90vw;
  max-height: 90vh;
  width: 100%;
  max-width: 500px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.video-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
}

.video-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #183291;
  font-family: 'Vazirmatn', sans-serif;
}

.close-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
  color: #6c757d;
  transition: all 0.2s ease;
}

.close-btn:hover {
  background-color: #e9ecef;
  color: #495057;
}

.video-container {
  position: relative;
  width: 100%;
  background: #000;
}

.video-container video {
  width: 100%;
  height: auto;
  max-height: 60vh;
  display: block;
}

.video-footer {
  padding: 12px 20px;
  background: #f8f9fa;
  border-top: 1px solid #e9ecef;
}

.video-footer p {
  margin: 0;
  font-size: 12px;
  color: #6c757d;
  text-align: center;
  font-family: 'Vazirmatn', sans-serif;
}

/* انیمیشن ورود */
.video-modal-overlay {
  animation: fadeIn 0.3s ease-out;
}

.video-modal-content {
  animation: slideIn 0.3s ease-out;
}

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
    transform: scale(0.9) translateY(-20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

/* ریسپانسیو */
@media (max-width: 480px) {
  .video-modal-overlay {
    padding: 10px;
  }
  
  .video-modal-content {
    max-width: 95vw;
  }
  
  .video-header {
    padding: 12px 16px;
  }
  
  .video-header h3 {
    font-size: 16px;
  }
  
  .video-footer {
    padding: 8px 16px;
  }
  
  .video-footer p {
    font-size: 11px;
  }
}
</style>

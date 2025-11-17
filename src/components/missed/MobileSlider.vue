<template>
  <div class="mobile-slider">
    <!-- Loading -->
    <div v-if="loading" class="loading">در حال بارگذاری...</div>

    <!-- Swiper -->
    <swiper
      v-else-if="slides.length"
      :modules="[Autoplay, Pagination]"
      :slides-per-view="1.2"
      :centered-slides="true"
      :space-between="16"
      :loop="slides.length > 1"
      :autoplay="{ delay: 3000 }"
      :pagination="{ el: '.custom-pagination', clickable: true }"
      :direction="rtl"
      class="custom-swiper"
    >
      <swiper-slide
        v-for="slide in slides"
        :key="slide.id"
        class="slide-wrapper"
      >
        <div 
          class="slide-image-wrapper"
          @click="handleSlideClick(slide)"
        >
          <img
            :src="slide.media[0]?.url"
            alt="slide"
            class="slide-image"
          />
          <!-- <div class="slide-caption" v-if="slide.title">
            <h4>{{ slide.title }}</h4>
          </div> -->
        </div>
      </swiper-slide>
    </swiper>

    <!-- Pagination -->
    <div v-if="slides.length" class="custom-pagination"></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/pagination'
import { Autoplay, Pagination } from 'swiper/modules'

const loading = ref(true)
const slides = ref([])

const handleSlideClick = (slide) => {
  if (slide.url) {
    window.open(slide.url, '_blank')
  }
}

onMounted(async () => {
  try {
    const res = await fetch('https://smilecard.ir/api/patient/sliders')
    const data = await res.json()
    slides.value = data.sliders || []    
  } catch (err) {
    console.error('Error fetching sliders:', err)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.mobile-slider {
  padding: 16px;
  background: #f4f4f4;
}

.loading {
  text-align: center;
  padding: 40px 0;
  font-size: 14px;
  color: #555;
  font-family: 'Vazir';
}

.custom-swiper {
  width: 100%;
  height: auto;
}

.slide-wrapper {
  justify-content: center;
  width: 90%;
  margin: 0 auto;
}

.slide-image-wrapper {
  width: 100%;
  /* max-width: 360px; */
  /* height: 408px; */
  aspect-ratio: 9 / 5;
  border-radius: 16px;
  overflow: hidden;
  position: relative;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.2s ease;
}

.slide-image-wrapper:hover {
  transform: scale(1.02);
}

.slide-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.slide-caption {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 10px 16px;
  background: rgba(0, 0, 0, 0.4);
  color: white;
  text-align: center;
}

.slide-caption h4 {
  margin: 0;
  font-size: 16px;
  font-weight: bold;
}

.custom-pagination {
  margin-top: 12px;
  display: flex;
  justify-content: center;
  gap: 6px;
}

.custom-pagination .swiper-pagination-bullet {
  width: 8px;
  height: 8px;
  background-color: #ccc;
  opacity: 1;
  border-radius: 50%;
  transition: background-color 0.3s ease;
}

.custom-pagination .swiper-pagination-bullet-active {
  background-color: #007bff;
}
</style>

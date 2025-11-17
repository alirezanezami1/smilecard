<template>
  <div class="implant-home">
        <header class="top-header">
      <img src="../../assets/images/logo-white.svg" alt="لوگو" class="header-logo" />
    </header>
    <!-- اسلایدر -->
    <div class="slider">
    <MobileSlider/>
    </div>
    <div class="carebox">
      <ImplantTreatment/>
    </div>
    <div class="infobox">
      <InfoCardsSlider/>
    </div>

    <!-- آیکون شناور برای نمایش فیلم -->
    <div class="floating-video-btn" @click="showVideoModal">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
      </svg>
    </div>

    <!-- مودال فیلم -->
    <VideoModal 
      :is-visible="isVideoModalVisible" 
      :video-src="videoSrc"
      @close="hideVideoModal"
      @video-ended="onVideoEnded"
      @video-played="onVideoPlayed"
    />

    <!-- ناوبری پایین -->
    <nav class="bottom-nav">
      <img :src="homeIcon" />
      <img :src="gridIcon" />
      <img :src="cardIcon" />
      <img :src="userIcon" />
    </nav>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/swiper-bundle.css'
import MobileSlider from '../missed/MobileSlider.vue'
import InfoCardsSlider from '../missed/InfoCardsSlider.vue'
import VideoModal from '../VideoModal.vue'

import homeIcon from '../../assets/images/menu/home.png'
import gridIcon from '../../assets/images/menu/grid.png'
import cardIcon from '../../assets/images/menu/card.png'
import userIcon from '../../assets/images/menu/user.png'
import ImplantTreatment from '../missed/ImplantTreatment.vue'

// متغیرهای مربوط به مودال فیلم
const isVideoModalVisible = ref(false)
const videoSrc = ref('/IMG_2826.MP4')

// توابع مربوط به مودال فیلم
const showVideoModal = () => {
  isVideoModalVisible.value = true
}

const hideVideoModal = () => {
  isVideoModalVisible.value = false
}

const onVideoEnded = () => {
  console.log('ویدیو تمام شد')
  // می‌توانید اینجا منطق خاصی اضافه کنید
}

const onVideoPlayed = () => {
  console.log('ویدیو شروع به پخش کرد')
  // می‌توانید اینجا منطق خاصی اضافه کنید
}


const slides = ref([
  { id: 1, img: new URL('@/assets/images/slider1.jpg', import.meta.url).href },
  { id: 2, img: new URL('@/assets/images/slider2.jpg', import.meta.url).href },
])


const quickAccess = [
  {
    label: 'چرا ایمپلنت؟',
    color: 'blue',
    icon: '<svg>...</svg>'
  },
  {
    label: 'بهترین زمان<br>برای ایمپلنت',
    color: 'yellow',
    icon: '<svg>...</svg>'
  }
  // ادامه موارد مشابه
]
</script>

<style scoped>
.implant-home {
  /* padding-bottom: 400px; */
  background: #F1F5F6;
  font-family: 'Vazirmatn';
}

.slider {
  margin-top: 12px;
  /* display: flex;
  justify-content: center; */
}

.slide-img {
  border-radius: 16px;
  width: 95%;
  height: 140px;
  object-fit: cover;
}

.section-title {
  font-weight: bold;
  font-size: 15px;
  margin: 20px 16px 6px;
  color: #183291;
}
.sub {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}

.doctor-list {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding: 0 12px;
}

.doctor-card {
  background: white;
  padding: 10px;
  border-radius: 16px;
  min-width: 120px;
  text-align: center;
  box-shadow: 0 2px 6px rgba(0,0,0,0.08);
}

.doctor-img {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 6px;
}

.quick-access {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  padding: 0 12px;
  gap: 12px;
  margin-top: 12px;
}

.qa-box {
  flex: 0 0 45%;
  border-radius: 14px;
  padding: 10px;
  display: flex;
  align-items: center;
  color: white;
  font-size: 13px;
  font-weight: 500;
  gap: 8px;
  line-height: 1.4;
  direction: rtl;
}

.blue { background: #2362b6; }
.yellow { background: #ffb938; }
.orange { background: #ff6d3d; }
.purple { background: #7e6ae6; }
.green { background: #20bf6b; }
.red { background: #e84141; }

.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-around;
  background: #fff;
  padding: 8px 0;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.07);
}

.bottom-nav img {
  width: 24px;
  height: 24px;
}

.infobox {
  overflow:hidden;
}

.carebox {
  width: 100%;
}

.top-header {
  background-color: #06205c; /* آبی */
  padding: 12px;
  display: flex;
  justify-content: center; /* وسط‌چین افقی لوگو */
  align-items: center; /* وسط‌چین عمودی لوگو */
  border-bottom-left-radius: 15px;
  border-bottom-right-radius: 15px;
}

.header-logo {
  height: 80px; /* ارتفاع لوگو */
  object-fit: contain;
}

/* استایل آیکون شناور */
.floating-video-btn {
  position: fixed;
  bottom: 100px;
  right: 20px;
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, #183291, #2362b6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(24, 50, 145, 0.3);
  z-index: 1000;
  transition: all 0.3s ease;
  color: white;
}

.floating-video-btn:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 20px rgba(24, 50, 145, 0.4);
}

.floating-video-btn:active {
  transform: scale(0.95);
}

/* انیمیشن پالس */
.floating-video-btn::before {
  content: '';
  position: absolute;
  top: -4px;
  left: -4px;
  right: -4px;
  bottom: -4px;
  background: linear-gradient(135deg, #183291, #2362b6);
  border-radius: 50%;
  opacity: 0.3;
  animation: pulse 2s infinite;
  z-index: -1;
}

@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 0.3;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.1;
  }
  100% {
    transform: scale(1);
    opacity: 0.3;
  }
}

/* ریسپانسیو */
@media (max-width: 480px) {
  .floating-video-btn {
    bottom: 90px;
    right: 16px;
    width: 48px;
    height: 48px;
  }
  
  .floating-video-btn svg {
    width: 20px;
    height: 20px;
  }
}

</style>

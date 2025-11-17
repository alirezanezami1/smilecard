<template>
  <div class="user-panel">
    <div class="top-section">
      <img class="qr-image clickable" src="../assets/images/qr-icon.png" alt="QR" @click="goToImplantForm" />
      <p class="qr-label">اسکن کد QR جدید</p>


      <!-- <p>اسکن کد QR جدید</p> -->
      <div class="arrow">
        <img class="arrowdown" src="../assets/images/home/down.png" alt="">
      </div>
      <!-- <WelcomeUser /> -->
      <!-- کارت طلایی داخل top-section باشه که overlap کنه -->

    </div>

    <!-- باکس سفید روی آبی overlap داشته باشه -->
    <div class="white-card">
      <div class="lottery-card">
        <img src="../assets/images/lottery-icon.png" alt="Lottery" />
        <p>قرعه‌کشی بزرگ دایو رو از دست نده !!</p>
      </div>
      <TransitionGroup name="slide-up" tag="div" class="menu-grid">
        <div class="menu-item" v-for="item in menuItems" :key="item.label" @click="navigate(item)">
          <img :src="item.icon" />
          <p>{{ item.label }}</p>
        </div>
      </TransitionGroup>


    </div>

    <!-- اسلایدر راهنما -->
    <IntroSlider 
      :show="showIntroSlider" 
      @close="closeIntroSlider" 
    />
  </div>
</template>


  
  <script setup>
import iconImplant from '../assets/images/icon-implent.png'
import iconDoctor from '../assets/images/icon-doctor.png'
import iconCycle from '../assets/images/time.png'
import iconFaq from '../assets/images/icon-faq.png'
import { watchEffect, ref, onMounted } from 'vue'


import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth.js'
import WelcomeUser from './user-info/WelcomeUser.vue'
import IntroSlider from './IntroSlider.vue'
import axios from '../plugins/axios'

  const menuItems = [
    { label: 'ایمپلنت‌های من', icon: iconImplant, route: '/implant-list'  },
    { label: 'دندانپزشکان من', icon: iconDoctor, route: '/doctor-list' },
    { label: 'چرخه درمان من', icon: iconCycle, route: '/treatment' },
    { label: 'سوالات متداول', icon: iconFaq, route: '/faq' }
  ]




function navigate(item) {
  if (item.route) {
    router.push(item.route)
  }
}


function goToImplantForm() {
  router.push('/camera-scan')
}


const router = useRouter()
const auth = useAuthStore()
const showIntroSlider = ref(false)

const logout = () => {
  auth.clearAuth()
  router.push({ name: 'LoginFlow' })  // هدایت به صفحه لاگین
}

const closeIntroSlider = () => {
  showIntroSlider.value = false
  // Mark that user has seen the intro
  localStorage.setItem('introSeen', 'true')
}

// Check if this is user's first visit to the panel
onMounted(() => {
  const introSeen = localStorage.getItem('introSeen')
  if (!introSeen) {
    // Show intro slider after a short delay
    setTimeout(() => {
      showIntroSlider.value = true
    }, 1000)
  }
})

watchEffect(async (onInvalidate) => {
  const t = auth.token || localStorage.getItem('token')
  if (!t) {
    // اگر توکن نداریم
    router.push('/login-forms')
    return
  }

  let aborted = false
  onInvalidate(() => { aborted = true })

})


  </script>
  
  <style scoped>
.user-panel {
  direction: rtl;
  /* background-color: #0a6ebd; */
  min-height: 100vh;
  position: relative;
  background: radial-gradient(
    71.57% 71.57% at 49.9% 47.77%,
    #061F5B 0.18%,
    #061F5B 57.76%,
    #061F5B 80.4%
  );
}

/* بخش آبی بالا */
.top-section {
  text-align: center;
  color: white;
  padding: 32px 16px 140px; /* فضای کافی برای قرارگیری کارت طلایی */
  position: relative;
  background-image: url('../assets/images/home/bg.png');
  background-size: 300px 300px;
  background-repeat: no-repeat;
  background-position: top center;
}

.qr-image {
  width: 100px;
  margin: 40px;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  animation: pulse 2s infinite;
}

.qr-image:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.qr-label {
  font-size: 14px;
  color: #fff;
  margin-top: 4px;
}

/* افکت پالس آهسته برای جلب توجه */
@keyframes pulse {
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.85; }
  100% { transform: scale(1); opacity: 1; }
}


.arrow {
  font-size: 24px;
  margin-top: 8px;
  animation: bounce 1.2s infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(6px); }
}

/* کارت طلایی */
.lottery-card {
  background: linear-gradient(252.34deg, #FFAC00 14.48%, #FFDE99 45.14%, #FFAC00 80.47%);
  border-radius: 20px;
  padding: 16px;
    box-shadow: 0px 8px 3px rgba(0, 0, 0, 0.15);
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 85%;
  position: absolute;
  /* bottom: 40px; */
  top:10px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  color: black;
  margin-bottom: 30px;
}

.lottery-card img {
  width: 60px;
}

.lottery-card p {
  flex: 1;
  text-align: right;
  margin-right: 16px;
  font-size: 16px;
  font-weight: bold;
}

/* باکس سفید پایین که overlap می‌کنه */
.white-card {
  background-color: white;
  border-top-left-radius: 24px;
  border-top-right-radius: 24px;
  padding: 71px 10px 137px;
  margin-top: -20px; /* overlap با top-section */
  position: relative;
  z-index: 1;
  margin: 20px;
  bottom: 120px;
  border-radius: 15px;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
      margin-top: 75px;
}

.menu-item {
  background-color: #061F5B;
  color: white;
  border-radius: 16px;
  padding: 10px 0;
  text-align: center;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  cursor: pointer;
  transition: transform 0.2s;
  box-shadow: 0px 8px 3px rgba(0, 0, 0, 0.15);
}

.menu-item img {
  width: 60px;
  margin-top: 20px;
}

.slide-up-enter-active {
  transition: all 0.4s ease;
}
.slide-up-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.slide-up-enter-to {
  opacity: 1;
  transform: translateY(0);
}

.logout-button {
  padding: 8px 16px;
  background-color: #f44336;
  color: white;
  border: none;
  cursor: pointer;
  border-radius: 4px;
  font-family: 'Vazirmatn';
}

.arrowdown {
  height: 20px;
}

  </style>
  
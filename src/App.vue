<template>
  <div class="mobile-wrapper">
<router-view v-slot="{ Component }" :key="$route.fullPath">

  <transition name="fade" mode="out-in">
    <component :is="Component" />
  </transition>
</router-view>

    <!-- لودینگ ساده -->
    <div v-if="loading" class="page-loader">
      <div class="spinner"></div>
    </div>
    
    <!-- <BottomNav v-if="!hideNavPages.includes($route.path)" :items="navItems" /> -->
    <BottomNav v-if="!hideNavPages.includes(route.path)" :items="[
      { name: 'خانه', icon: 'home', path: '/home' },
      { name: 'شبکه', icon: 'grid', path: '/user-panel' },
      { name: 'کارت‌ها', icon: 'card', path: '/implant-list' },
      { name: 'پروفایل', icon: 'user', path: '/profile' }
    ]" />

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import BottomNav from './components/‌‌‌‌‌‌‌‌‌‌BottomNav.vue'
import { useAuthStore } from './store/auth.js'
import { useRoute } from 'vue-router'

const route = useRoute()

const auth = useAuthStore()
auth.initAuthFromStorage()


// const navItems = [
//   { name: 'خانه', icon: ['fas', 'home'], path: '/user-panel' },
//   { name: 'ایمپلنت‌های من', icon: ['fas', 'th-large'], path: '/implant-list' },
//   { name: 'لیست پزشکان', icon: ['fas', 'credit-card'], path: '/doctor-list' },
//   { name: 'سوالات متداول', icon: ['fas', 'user'], path: '/faq' }
// ]

const hideNavPages = ref([
  '/login',
  '/otp',
  '/dashboard',
  '/user-info',
  '/implant-info',
  '/implant-form',
  '/',
  '/splash',
  '/splash-welcome',
  '/login-forms',
  '/user-info-preview',
  '/implant-info-confirm',
  '/user-info-1',
  '/user-info-2',
  '/user-info-confirm',
  '/implant-info-one',
  '/terms',
  '/register',
  '/product-list',
  '/order-list',
  '/sale-report'

])

const loading = ref(false)

const startLoading = () => {
  loading.value = true
}

const stopLoading = () => {
  loading.value = false
}

onMounted(() => {
  console.log("App Mounted")
})

</script>
<style>
.mobile-wrapper {
  max-width: 414px; /* اندازه معمول موبایل */
  width: 100%;
  margin: 0 auto;
  height: 100vh;
  /* overflow: hidden; */
  position: relative;
  background: white;
}

@media (min-width: 415px) {
  .mobile-wrapper {
    box-shadow: 0 0 20px rgba(0,0,0,0.2);
    height: 90vh;
    /* margin: 5vh auto; */
    height: auto;
    border-radius: 20px;
  }
  
  body {
    background: #b4c0cb;
  }
}

/* انیمیشن fade */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

/* لودینگ */
.page-loader {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.5); /* نیمه شفاف */
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  pointer-events: none;
}

.spinner {
  width: 32px;
  height: 32px;
  border: 4px solid #0a6ebd;
  border-top: 4px solid transparent;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* ایمپورت فونت از CDN یا به صورت محلی */
/* @import url('https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css'); */

* {
  font-family: 'IRANSans', sans-serif !important;
}
</style>
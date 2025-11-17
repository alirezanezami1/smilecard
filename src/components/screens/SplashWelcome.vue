// SplashScreen.vue
<template>
  <div class="splash-wrapper">
    <component :is="currentStepComponent" class="step-page" :class="{ hidden: isAnimating }" />
    <div v-if="isAnimating" class="circle-overlay" @animationend="onAnimationEnd"></div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import LogoScreen from './LogoScreen.vue'
import WelcomeScreen from './WelcomeScreen.vue'

const step = ref(0)
const isAnimating = ref(false)
const steps = [LogoScreen, WelcomeScreen]

const currentStepComponent = computed(() => steps[step.value])

function nextStep() {
  if (!isAnimating.value && step.value < steps.length - 1) {
    isAnimating.value = true
  }
}

function onAnimationEnd() {
  setTimeout(() => {
    step.value++
    isAnimating.value = false
  }, 150) // یه تاخیر کوتاه برای smooth بودن
}

// Auto step to next screen after 2.5s
setTimeout(() => nextStep(), 2500)
</script>

<style scoped>
.splash-wrapper {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

/* برای موبایل (مثلاً عرض کمتر از 768px) */
@media (max-width: 767px) {
  .splash-wrapper {
    position: absolute;
  }
}

/* برای دسکتاپ (اختیاری، اگر نیاز به استایل خاصی داری) */
@media (min-width: 768px) {
  .splash-wrapper {
    position: static; /* یا هر پوزیشن دیگه‌ای که برای دسکتاپ می‌خوای */
  }
}



.step-page {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  transition: opacity 0.3s ease;
  opacity: 1;
}

.step-page.hidden {
  opacity: 0.2;
  transition: opacity 0.3s ease-out;
}


.circle-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 60px;
  height: 60px;
  background: radial-gradient(circle, #06205c 0%, #084d84 100%);
  box-shadow: 0 0 60px rgba(0, 0, 0, 0.1);
  border-radius: 50%;
  transform: translate(-50%, -50%) scale(0);
  z-index: 999;
  animation: circle-reveal 0.8s ease-out forwards;
}

@keyframes circle-reveal {
  to {
    transform: translate(-50%, -50%) scale(25);
  }
}
</style>

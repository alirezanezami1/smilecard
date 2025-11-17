<template>
  <div class="step-screen">
    <div class="logofont">
      <img src="../assets/images/logo-blue.svg" alt="DIO'Pars Logo" class="logo" />
      <p class="welcome-text">
        به سامانه کارت گارانتی<br>
        دایوپارس
        خوش آمدید.
      </p>
    </div>

    <p class="subtitle">برای ارائه بهترین خدمات به اطلاعات بیشتری از شما نیاز داریم</p>

    <div class="button-group">
  <button class="main-button" @click="handleStart">
    شروع
  </button>
</div>

  </div>
</template>

<script setup>
import router from '../router'

const handleStart = () => {
  router.push({ name: 'UserInfoOne' })
}

const handleProfile = () => {
  router.push({ name: 'UserPanel' })
}
</script>

<style scoped>
.step-screen {
  min-height: 93vh;
  background-color: #f7f9fa;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 1rem;
  text-align: center;
  direction: rtl;
  font-family: Vazir, sans-serif;
  border-radius: 12px;
}

.logofont {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 1.5rem;
}

.logo {
  height: 150px;
    margin-bottom: 1rem;
    margin-top: 2.5rem;
}

.welcome-text {
  font-size: 1.2rem;
    font-weight: 700;
    line-height: 1.6;
    color: #06205c;
    margin-top: 7rem;
}

.subtitle {
  color: #6b7280;
  font-size: 0.95rem;
  margin-bottom: 2rem;
}

.button-group {
  width: 70%;
  display: flex;
  justify-content: center;
}


.main-button,
.secondary-button {
  font-family: 'Vazir', sans-serif;
  font-size: 1rem;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  min-width: 160px;
}

.main-button {
  background: #06205c;
  color: #fff;
  margin-top: 3rem;
  width: 100%;       /* به‌جای 90%، تمام عرض والد */
  max-width: 360px;  /* محدودیت پهنا در دستگاه‌های بزرگ‌تر */
}


.secondary-button {
  background: #fff;
  color: #06205c;
  border: 2px solid #06205c;
}

.main-button:hover,
.secondary-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
}

.main-button:active,
.secondary-button:active {
  transform: none;
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.16);
}

@media (max-width: 360px) {
  .button-group {
    flex-direction: column;
    gap: 0.75rem;
  }

  .main-button,
  .secondary-button {
    width: 100%;
  }
}
</style>

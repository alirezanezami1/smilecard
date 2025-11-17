<template>
    <div class="welcome-screen">
      <div class="logo-container">
        <img src="../assets/images/logo-circle.png" alt="DIO Pars Logo" class="logo" />
      </div>
      <h2 class="title">به خانواده بزرگ دایو پارس<br /><span class="highlight">خوش آمدید!</span></h2>
      <p class="description">
        شما از طریق اسکن کد تصویری دکتر حسینی، وارد شده‌اید. لطفاً برای ثبت نام یا ورود به سامانه، شروع را بزنید.
      </p>
      <div class="wave-bg"></div>
      <button class="start-button" @click="handleStart">شروع</button>
    </div>
  </template>
  
  <script setup>
  const handleStart = () => {
    // مسیری که بعد از زدن دکمه "شروع" هدایت می‌شه
    // مثلا: router.push('/login')
    console.log("شروع کلیک شد")
  }
  </script>
  
  <style scoped>
.welcome-screen {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  /* min-height: 100vh; */
  background-color: #ffffff;
  position: relative;
  min-height: 100vh;
}

.wave-bg {
  background: url('@/assets/wave.png') no-repeat center bottom;
  background-size: cover;
  width: 100%;
  padding: 3rem 0 5rem;
  display: flex;
  justify-content: center;
}
  
  .logo-container {
    margin-bottom: 1.5rem;
  }
  
  .logo {
    width: 120px;
  }
  
  .title {
    font-size: 1.5rem;
    font-weight: 500;
    margin-bottom: 1rem;
    color: #333;
    line-height: 2.2rem;
  }
  
  .highlight {
    color: #1976d2;
    font-weight: bold;
  }
  
  .description {
    color: #666;
    font-size: 0.95rem;
    max-width: 300px;
    margin: 0 auto 2rem;
    line-height: 1.6rem;
  }
  
  .start-button {
    background-color: #fff;
    color: #1976d2;
    font-weight: bold;
    padding: 0.75rem 2rem;
    border-radius: 12px;
    border: none;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    cursor: pointer;
    transition: all 0.2s ease-in-out;
  }
  
  .start-button:hover {
    transform: translateY(-2px);
    background-color: #f4f4f4;
  }
  </style>
  
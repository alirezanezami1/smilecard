<template>
    <div class="step-screen">
      <img src="../../assets/images/logo-blue.png" class="logo" alt="logo" />
      <p class="welcome-text">به خانواده بزرگ دایو پارس<br /><strong>خوش آمدید!</strong></p>
  
      <button class="main-button" @click="$emit('next')">
        ساخت حساب جدید
      </button>
  
      <button class="secondary-button" @click="$emit('next')">
        حساب کاربری دارم
      </button>
    </div>
  </template>
  
  <script>
  export default {
    name: 'Step2Options'
  }
  </script>
  
  <style scoped>
.step-screen {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%; /* اصلاح‌شده */
  padding: 24px;
  background-color: #f9f9f9;
  text-align: center;
  max-width: 100%;
}

  
  .logo {
    width: 100px;
    margin-bottom: 24px;
  }
  
  .welcome-text {
    font-size: 16px;
    color: #0f4473;
    margin-bottom: 40px;
    line-height: 1.8;
  }
  
  strong {
    color: #06205c;
    font-weight: bold;
  }
  
  .main-button,
  .secondary-button {
    width: 90%;
    max-width: 300px;
    padding: 14px;
    font-size: 15px;
    border-radius: 8px;
    margin-bottom: 16px;
    cursor: pointer;
    font-family: 'Vazir';
  }
  
  .main-button {
    background-color: #06205c;
    color: white;
    border: none;
    
  }
  
  .secondary-button {
    background-color: white;
    color: #06205c;
    border: 1px solid #06205c;
  }
  </style>
  
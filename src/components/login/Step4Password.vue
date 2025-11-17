<template>
    <div class="step-screen">
      <h2 class="title">ورود با رمز عبور</h2>
      <p class="subtitle">رمز عبور حساب کاربری خود را وارد کنید</p>
  
      <input
        type="password"
        class="input"
        placeholder="رمز عبور"
      />
  
      <button class="main-button" @click="$emit('next')">
        ورود
      </button>
  
      <button class="link-button" @click="$emit('next')">
        فراموشی رمز عبور
      </button>
    </div>
  </template>
  
  <script>
  export default {
    name: 'Step4Password'
  }
  </script>
  
  <style scoped>
  .step-screen {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100vh;
    background: #f9f9f9;
    padding: 24px;
    text-align: center;
  }
  
  .title {
    font-size: 20px;
    color: #06205c;
    margin-bottom: 12px;
  }
  
  .subtitle {
    font-size: 14px;
    color: #555;
    margin-bottom: 24px;
  }
  
  .input {
    width: 90%;
    max-width: 300px;
    padding: 12px;
    font-size: 16px;
    border: 1px solid #ccc;
    border-radius: 8px;
    margin-bottom: 24px;
    font-family: 'Vazir';
  }
  
  .main-button {
    background-color: #06205c;
    color: white;
    border: none;
    padding: 14px;
    font-size: 15px;
    border-radius: 8px;
    width: 90%;
    max-width: 300px;
    cursor: pointer;
    margin-bottom: 12px;
    font-family: 'Vazir';
  }
  
  .link-button {
    background: none;
    border: none;
    color: #06205c;
    font-size: 14px;
    text-decoration: underline;
    cursor: pointer;
    font-family: 'Vazir';
  }
  </style>
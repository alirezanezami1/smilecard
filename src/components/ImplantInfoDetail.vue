<template>
    <div class="implant-detail-form">
      <!-- Header -->
      <header class="header">
        <span class="back">&lt;</span>
        <h1>فرم اطلاعات ایمپلنت</h1>
        <span class="icon">💙</span>
      </header>
  
      <!-- اطلاعات ایمپلنت -->
      <div class="info-section">
        <div class="info-row"><strong>محل کاشت:</strong><span>فک پایین، سمت چپ</span></div>
        <div class="info-row"><strong>شماره دندان:</strong><span>۷</span></div>
        <div class="info-row"><strong>نوع جراحی:</strong><span>یک مرحله‌ای</span></div>
        <div class="info-row"><strong>پیوند استخوان:</strong><span>دارد</span></div>
        <div class="info-row"><strong>کد سری ساخت ایمپلنت:</strong><span>120365gh6</span></div>
        <div class="info-row"><strong>پلاک موقت:</strong><span>سایر</span></div>
      </div>
  
      <!-- تصویر فک -->
      <div class="jaw-image">
        <img src="../assets/images/teeth.png" alt="jaw" />
        <div class="labels">
          <span class="top-label">فک بالا</span>
          <span class="bottom-label">فک پایین</span>
        </div>
      </div>
  
      <!-- دکمه‌ها -->
      <div class="actions">
        <button class="primary-button">تایید و ادامه</button>
      </div>
    </div>
  </template>
  
  <script setup>
  // در صورت نیاز می‌توان توابع تعامل را اینجا نوشت
  </script>
  
  <style scoped>
  .implant-detail-form {
    max-width: 414px;
    margin: 0 auto;
    padding: 16px;
    font-family: 'Vazir', sans-serif;
    background-color: #f9f9f9;
    min-height: 100vh;
    box-sizing: border-box;
  }
  
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14px;
    padding: 8px 0;
    border-bottom: 1px solid #ddd;
    background-color: white;
  }
  
  .header h1 {
    font-size: 16px;
    margin: 0;
    color: #0f4473;
  }
  
  .header .icon {
    font-size: 18px;
  }
  
  .back {
    cursor: pointer;
    font-size: 18px;
    color: #555;
  }
  
  .info-section {
    margin-top: 20px;
    background: white;
    border-radius: 12px;
    padding: 16px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.05);
  }
  
  .info-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
    font-size: 14px;
    color: #333;
  }
  
  .info-row strong {
    color: #444;
  }
  
  .jaw-image {
    margin: 24px 0;
    text-align: center;
    position: relative;
  }
  
  .jaw-image img {
    max-width: 100%;
    height: auto;
  }
  
  .labels {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    color: #0f4473;
    margin-top: 8px;
    padding: 0 24px;
  }
  
  .actions {
    text-align: center;
    margin-top: 24px;
  }
  
  .primary-button {
    background-color: #06205c;
    color: white;
    font-size: 15px;
    padding: 14px 24px;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    width: 100%;
    max-width: 300px;
  }
  </style>
  
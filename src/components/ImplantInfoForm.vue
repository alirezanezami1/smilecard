<template>
    <div class="form-wrapper">
      <h2 class="form-title">
        <span>🦷</span> فرم اطلاعات ایمپلنت
      </h2>
  
      <div class="form-box">
        <select v-model="surgeryType">
          <option disabled value="">نوع جراحی</option>
          <option>جراحی یک مرحله‌ای</option>
          <option>جراحی دو مرحله‌ای</option>
        </select>
  
        <select v-model="treatmentHistory">
          <option disabled value="">سابقه درمان</option>
          <option>ندارد</option>
          <option>ایمپلنت قبلی</option>
        </select>
  
        <input
          type="text"
          v-model="productCode"
          placeholder="کد محصول یا شماره سریال"
        />
  
        <select v-model="diseaseHistory">
          <option disabled value="">سابقه بیماری</option>
          <option>ندارد</option>
          <option>دارد</option>
        </select>
  
        <input
          type="text"
          v-model="diseaseName"
          placeholder="نام بیماری"
          :disabled="diseaseHistory !== 'دارد'"
        />
      </div>
  
      <button class="submit-btn" @click="submitForm">ارسال</button>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue'
import router from '../router'
  
  
  const surgeryType = ref('')
  const treatmentHistory = ref('')
  const productCode = ref('')
  const diseaseHistory = ref('')
  const diseaseName = ref('')
  
  function submitForm() {
    console.log({
      surgeryType: surgeryType.value,
      treatmentHistory: treatmentHistory.value,
      productCode: productCode.value,
      diseaseHistory: diseaseHistory.value,
      diseaseName: diseaseName.value,
    })
    router.push({ name: 'UserPanel' });
  }
  </script>
  
  <style scoped>
  .form-wrapper {
    direction: rtl;
    max-width: 400px;
    margin: 0 auto;
    padding: 16px;
    /* font-family: sans-serif; */
  }
  
  .form-title {
    text-align: center;
    font-size: 18px;
    font-weight: bold;
    color: #0a6ebd;
    margin-bottom: 24px;
  }
  
  .form-box {
    background-color: #f9f9f9;
    padding: 16px;
    border-radius: 16px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  
  input,
  select {
    padding: 10px;
    border-radius: 8px;
    border: 1px solid #ccc;
    font-size: 14px;
    font-family: 'Vazir';
  }
  
  .submit-btn {
    background-color: #1e5fa3;
    color: white;
    border: none;
    padding: 12px;
    border-radius: 8px;
    width: 100%;
    font-size: 16px;
    margin-top: 24px;
    cursor: pointer;
    font-family: 'Vazir';
  }
  
  .submit-btn:hover {
    background-color: #144d84;
  }
  </style>
  
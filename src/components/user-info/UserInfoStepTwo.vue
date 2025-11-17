<!-- src/views/Step2.vue -->
<template>
    <div class="form-container">
      <header class="form-header">
        <span class="header-icon">🩺</span> اطلاعات پزشکی
      </header>
  
      <form @submit.prevent="handleSubmit" class="medical-form">
        <!-- نوع جراحی -->
        <div class="form-group">
          <label for="surgeryType">نوع جراحی</label>
          <select id="surgeryType" v-model="medicalInfo.surgeryType" required>
            <option disabled value="">انتخاب…</option>
            <option value="digital">دیجیتال</option>
            <option value="conventional">سنتی</option>
          </select>
        </div>
  
        <!-- کد محصول / سریال -->
        <div class="form-group">
          <label for="productCode">کد محصول / سریال</label>
          <input
            id="productCode"
            type="text"
            v-model="medicalInfo.productCode"
            required
          />
        </div>
  
        <!-- اسکن لیبل (آپلود فایل) -->
        <!-- <div class="form-group">
          <label for="labelScan">اسکن لیبل</label>
          <input
            id="labelScan"
            type="file"
            accept="image/*,application/pdf"
            @change="onFileChange"
            required
          />
          <small class="help-text">عکس یا PDF لیبل محصول</small>
        </div> -->
  
        <!-- سابقه بیماری‌های خاص (چندگزینه‌ای) -->
        <div class="form-group">
          <label>سابقه بیماری‌های خاص</label>
          <div class="checkbox-group">
            <label>
              <input
                type="checkbox"
                value="diabetes"
                v-model="medicalInfo.specialDiseases"
              />
              دیابت
            </label>
            <label>
              <input
                type="checkbox"
                value="osteoporosis"
                v-model="medicalInfo.specialDiseases"
              />
              پوکی استخوان
            </label>
            <label>
              <input
                type="checkbox"
                value="other"
                v-model="medicalInfo.specialDiseases"
              />
              سایر
            </label>
          </div>
        </div>
  
        <!-- اگر 'other' تیک خورده، فیلد وارد کردن نام بیماری دیگر -->
        <div
          class="form-group"
          v-if="medicalInfo.specialDiseases.includes('other')"
        >
          <label for="otherDiseaseName">نام بیماری خاص</label>
          <input
            id="otherDiseaseName"
            type="text"
            v-model="medicalInfo.otherDiseaseName"
            placeholder="بنویسید…"
            required
          />
        </div>
  
        <!-- سابقه درمان‌های قبلی (چندگزینه‌ای) -->
        <div class="form-group">
          <label>سابقه درمان‌های قبلی</label>
          <div class="checkbox-group">
            <label>
              <input
                type="checkbox"
                value="boneGraft"
                v-model="medicalInfo.previousTreatments"
              />
              پیوند استخوان
            </label>
            <label>
              <input
                type="checkbox"
                value="gumTherapy"
                v-model="medicalInfo.previousTreatments"
              />
              درمان لثه
            </label>
            <!-- اگر گزینهٔ دیگری دارید، اضافه کنید -->
          </div>
        </div>
  
        <div class="form-actions">
        <button type="submit" class="submit-button">
            پیش‌نمایش و تأیید
          </button>
          <button type="button" class="back-button" @click="onBack">
            مرحلهٔ قبل
          </button>

        </div>
      </form>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue'
  import { useRouter } from 'vue-router'
  import { useUserInfoStore } from '../../store/userInfo'
  
  const router = useRouter()
  const store = useUserInfoStore()
  
  // مقلوبِ سالم از store.medicalInfo
  const medicalInfo = ref({ ...store.medicalInfo })
  
  onMounted(() => {
    medicalInfo.value = { ...store.medicalInfo }
  })
  
  /**
   * وقتی فایل لیبل انتخاب شد، آن را در medicalInfo ذخیره می‌کنیم.
   * برای ساده‌سازی، فایل را مستقیماً به state می‌دهیم. 
   * در متد نهایی اگر نیاز باشد Base64 یا FormData درست کنید.
   */
  function onFileChange(event) {
    const file = event.target.files[0] || null
    medicalInfo.value.labelScan = file
  }
  
  function onBack() {
    // بازگشت به مرحلهٔ اول
    router.push({ name: 'UserInfoOne' })
  }
  
  async function handleSubmit() {
    // ۱) ذخیرهٔ داده‌ها در store
    store.setMedicalInfo({ ...medicalInfo.value })
  
    // ۲) هدایت به صفحهٔ پیش‌نمایش
    router.push({ name: 'UserInfoConfirm' })
  }
  </script>
  
  <style scoped>
  /* تقریباً شبیه استایل مرحلهٔ اول؛ تنها تفاوت رنگ و آیکون */
  .form-container {
    max-width: 500px;
    margin: 0 auto;
    background-color: #ffffff;
    direction: rtl;
    font-family: 'Vazir', 'Arial', sans-serif;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    border-radius: 8px;
    overflow: hidden;
  }
  
  .form-header {
    background-color: #009688; /* رنگ متفاوت برای مرحلهٔ دوم */
    color: white;
    padding: 15px 20px;
    font-size: 1.2em;
    font-weight: bold;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .header-icon {
    margin-left: 10px;
    font-size: 1.4em;
  }
  
  .medical-form {
    padding: 0px 30px 30px 30px;
  }
  
  .form-group {
    margin-bottom: 24px;
  }
  
  label {
    display: block;
    margin-bottom: 6px;
    font-size: 14px;
    color: #344563;
    font-weight: 600;
    font-family: 'Vazir', 'Arial', sans-serif;
  }
  
  input[type="text"],
  input[type="tel"],
  input[type="email"],
  input[type="file"],
  select,
  textarea {
    width: 100%;
    padding: 10px 14px;
    border: 1px solid #dfe1e6;
    border-radius: 8px;
    background-color: #f4f5f7;
    font-size: 15px;
    color: #172b4d;
    font-family: 'Vazir', 'Arial', sans-serif;
    transition: border-color 0.25s ease, box-shadow 0.25s ease;
    box-sizing: border-box;
  }
  
  input:focus,
  select:focus,
  textarea:focus {
    border-color: #009688;
    box-shadow: 0 0 0 3px rgba(0, 150, 136, 0.2);
    outline: none;
    background-color: #ffffff;
  }
  
  input:disabled,
  select:disabled,
  textarea:disabled {
    background-color: #ebecf0;
    color: #7a869a;
    cursor: not-allowed;
  }
  
  .checkbox-group {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  
  .checkbox-group label {
    font-size: 14px;
    color: #344563;
    display: flex;
    align-items: center;
  }
  
  .checkbox-group input {
    margin-left: 6px;
    transform: scale(1.1);
  }
  
  .form-actions {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    margin-top: 20px;
  }
  
  .back-button,
  .submit-button {
    flex: 1;
    padding: 12px 0;
    font-size: 1.05em;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: bold;
    font-family: 'Vazir', 'Arial', sans-serif;
  }
  
  .back-button {
    background-color: #f4f5f7;
    color: #333;
  }
  
  .back-button:hover {
    background-color: #e0e0e0;
  }
  
  .submit-button {
    background-color: #009688;
    color: white;
  }
  
  .submit-button:hover {
    background-color: #00796b;
  }
  </style>
  
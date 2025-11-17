<template>
    <div class="form-container">
      <header class="form-header">اطلاعات پزشکی</header>
      <form @submit.prevent="handleSubmit" class="user-form">
  
        <!-- نوع جراحی -->
        <div class="form-group">
          <label>نوع جراحی:</label>
          <div class="radio-group">
            <label><input type="radio" value="digital" v-model="medical.surgeryType" /> دیجیتال</label>
            <label><input type="radio" value="conventional" v-model="medical.surgeryType" /> کانونشنال</label>
          </div>
        </div>
  
        <!-- کد محصول -->
        <div class="form-group">
          <label for="productCode">کد محصول / شماره سریال</label>
          <input id="productCode" type="text"
                 v-model="medical.productCode"
                 required />
        </div>
  
        <!-- اسکن لیبل -->
        <div class="form-group">
          <label for="labelScan">اسکن عکس لیبل</label>
          <input id="labelScan" type="file"
                 @change="onFileChange"
                 accept="image/*,application/pdf"
          />
        </div>
  
        <!-- سابقه بیماری‌های خاص -->
        <div class="form-group">
          <label>سابقه بیماری‌های خاص:</label>
          <div class="checkbox-group">
            <label><input type="checkbox" value="diabetes"     v-model="medical.specialDiseases" /> دیابت</label>
            <label><input type="checkbox" value="osteoporosis"  v-model="medical.specialDiseases" /> پوکی استخوان</label>
            <label><input type="checkbox" value="heartDisease"  v-model="medical.specialDiseases" /> بیماری‌های قلبی</label>
            <label>
              <input type="checkbox" value="other" v-model="medical.specialDiseases" />
              سایر
              <input v-if="medical.specialDiseases.includes('other')"
                     type="text"
                     v-model="medical.otherDiseaseName"
                     placeholder="نام بیماری…" />
            </label>
          </div>
        </div>
  
        <!-- سابقه درمان‌های قبلی -->
        <div class="form-group">
          <label>سابقه درمان‌های قبلی:</label>
          <div class="checkbox-group">
            <label><input type="checkbox" value="boneGraft"   v-model="medical.previousTreatments" /> پیوند استخوان</label>
            <label><input type="checkbox" value="gumTherapy"   v-model="medical.previousTreatments" /> درمان لثه</label>
          </div>
        </div>
  
        <button type="submit" class="submit-button">ادامه</button>
      </form>
    </div>
  </template>
  
  <script setup>
  import { reactive } from 'vue'
  import { useRouter }    from 'vue-router'
  import { useUserInfoStore } from '../store/userInfo'
  
  // router + store
  const router = useRouter()
  const store  = useUserInfoStore()
  
  // reactive local copy
  const medical = reactive({ ...store.medicalInfo })
  
  function onFileChange(e) {
    const file = e.target.files[0]
    medical.labelScan = file || null
  }
  
  async function handleSubmit() {
    // ذخیره در Store
    store.setMedicalInfo(medical)
  
    try {
      // ارسال به سرور و دریافت پاسخ
      const res = await store.completeProfile()
      console.log('Profile completed:', res)
      // هدایت به صفحهٔ پیش‌نمایش یا داشبورد
      router.push({ name: 'UserInfoPreview' })
    } catch (err) {
      console.error('Error completing profile:', err)
      alert('خطا در ثبت اطلاعات: ' + err.message)
    }
  }
  </script>
  
  <style scoped>
  .form-container {
    max-width: 500px; margin: 0 auto; background: #fff;
    direction: rtl; font-family: 'Vazir'; box-shadow:0 2px 10px rgba(0,0,0,.1);
    border-radius:8px; overflow:hidden;
  }
  .form-header {
    background:#0052cc; color:#fff; padding:15px; text-align:center;
    font-size:1.2em; font-weight:bold;
  }
  .user-form { padding:20px; }
  .form-group { margin-bottom:20px; }
  .radio-group label,
  .checkbox-group label {
    display:inline-flex; align-items:center; margin-right:12px;
  }
  input[type="text"],
  input[type="file"],
  .radio-group input,
  .checkbox-group input {
    margin-left:6px;
  }
  .checkbox-group input[type="text"] {
    margin:0 6px; padding:4px 8px; width:120px;
  }
  .submit-button {
    background:#0052cc; color:#fff; border:none;
    padding:12px; width:100%; border-radius:6px;
    font-size:1em; cursor:pointer; transition:background .2s;
  }
  .submit-button:hover { background:#003e9b }
  </style>
  
<template>
  <div class="form-container">
    <header class="form-header">
      <span class="header-icon">👤</span> فرم اطلاعات کاربر
    </header>

    <div class="profile-pic-container">
      <div class="profile-pic-placeholder">
        <span class="plus-icon">+</span>
      </div>
    </div>

    <form @submit.prevent="handleSubmit" class="user-form">
      <!-- نام و فیلدها -->
      <div class="form-group">
        <label for="name">نام</label>
        <input id="name" type="text" v-model="formData.name" required />
      </div>

      <div class="form-group">
        <label for="lastName">نام خانوادگی</label>
        <input id="lastName" type="text" v-model="formData.lastName" required />
      </div>

      <div class="form-group">
        <label for="gender">جنسیت</label>
        <select id="gender" v-model="formData.gender" required>
          <option disabled value="">انتخاب…</option>
          <option value="male">مرد</option>
          <option value="female">زن</option>
          <option value="other">سایر</option>
        </select>
      </div>

      <div class="form-group">
        <label for="birthDate">تاریخ تولد</label>
        <date-picker
          id="birthDate"
          v-model="formData.birthDate"
          type="date"
          format="YYYY-MM-DD"
          display-format="jYYYY/jMM/jDD"
          :locale="'fa'"
          :display-persian-digit="true"
          auto-submit
          required
        />
      </div>

      <div class="form-group">
        <label for="province">استان</label>
        <select id="province" v-model="formData.province" required>
          <option disabled value="">انتخاب…</option>
          <option value="تهران">تهران</option>
          <option value="اصفهان">اصفهان</option>
        </select>
      </div>

      <div class="form-group">
        <label for="city">شهر</label>
        <select id="city" v-model="formData.city" required>
          <option disabled value="">انتخاب…</option>
          <option value="تهران">تهران</option>
          <option value="اصفهان">اصفهان</option>
        </select>
      </div>

      <div class="form-group">
        <label for="telNumber">تلفن ثابت</label>
        <input
          id="telNumber"
          type="tel"
          v-model="formData.telNumber"
          inputmode="tel"
          pattern="[0-9]*"
          required
        />
      </div>

      <button type="submit" class="submit-button">
        ارسال
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import DatePicker from 'vue3-persian-datetime-picker'
import { useUserInfoStore } from '../store/userInfo'

const router = useRouter()
const store  = useUserInfoStore()

// فرم را از Store کپی می‌کنیم
const formData = ref({ ...store.formData })

onMounted(() => {
  // اگر Store پیش‌تر مقداری داشت، بارگذاری‌اش کن
  formData.value = { ...store.formData }
})

async function handleSubmit() {
  // ۱) ابتدا فرم را در Store بگذار
  store.setFormData(formData.value)

  try {
    // ۲) فراخوانی API
    const result = await store.completeProfile()
    console.log('Completed:', result)

    // ۳) موفقیت: مسیر بعدی
    router.push({ name: 'UserInfoPreview' })
  } catch (err) {
    console.error('Complete-profile error:', err.response || err)
    alert('خطا: ' + err.message)
    
  }
}
</script>
  
  <style scoped>
  .form-container {
    max-width: 500px; /* حداکثر عرض فرم */
    margin: 0 auto;   /* وسط چین کردن */
    background-color: #ffffff;
    direction: rtl;
    font-family: 'Vazir', 'Arial', sans-serif;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1); /* سایه ملایم */
    border-radius: 8px; /* گرد کردن گوشه‌ها */
    overflow: hidden; /* برای اینکه header درست نمایش داده شود */
  }
  
  .form-header {
    background-color: #06205C; /* آبی مشابه تصویر */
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
    margin-left: 10px; /* فاصله آیکون از متن */
    font-size: 1.4em; /* اندازه آیکون */
  }
  
  .profile-pic-container {
    display: flex;
    justify-content: center;
    padding: 30px 0;
  }
  
  .profile-pic-placeholder {
    width: 100px;
    height: 100px;
    border-radius: 50%; /* دایره کامل */
    background-color: #dfe1e6; /* خاکستری روشن */
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid #c1c7d0; /* بوردر کمی تیره‌تر */
  }
  
  .plus-icon {
    font-size: 2.5em;
    color: #0052cc; /* رنگ آیکون */
    font-weight: bold;
  }
  
  .user-form {
    padding: 0px 30px 30px 30px; /* پدینگ داخلی فرم */
  }
  
  .form-group {
  margin-bottom: 24px;
}

label {
  display: block;
  margin-bottom: 6px;
  font-size: 14px;
  color: #344563; /* تیره‌تر برای کنتراست بهتر */
  font-weight: 600;
  font-family: 'Vazir', 'Arial', sans-serif;
}

/* همه فیلدهای فرم شامل text, tel, select و ... */
input[type="text"],
input[type="tel"],
input[type="email"],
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

/* حالت فوکوس */
input:focus,
select:focus,
textarea:focus {
  border-color: #0a6ebd;
  box-shadow: 0 0 0 3px rgba(10, 110, 189, 0.2);
  outline: none;
  background-color: #ffffff;
}

/* حالت غیرفعال */
input:disabled,
select:disabled,
textarea:disabled {
  background-color: #ebecf0;
  color: #7a869a;
  cursor: not-allowed;
}

  .submit-button {
    background-color: #0052cc;
    color: white;
    border: none;
    padding: 12px 20px;
    border-radius: 6px;
    font-size: 1.1em;
    cursor: pointer;
    width: 100%;
    margin-top: 10px; /* فاصله دکمه از آخرین فیلد */
    transition: background-color 0.2s ease;
    font-weight: bold;
    font-family: 'Vazir', 'Arial', sans-serif;
    margin-bottom: 50px;
  }
  
  .submit-button:hover {
    background-color: #003e9b;
  }
  </style>
<template>
  <div class="preview-container">
    <header class="preview-header">
      <span class="header-icon">✅</span> بررسی اطلاعات وارد شده
    </header>

    <div class="preview-content">
      <div
        class="preview-item"
        v-for="(conf, key) in displayFields"
        :key="key"
      >
        <span class="label">{{ conf.label }}:</span>
        <span class="value">{{ getValue(key) }}</span>
      </div>
    </div>

    <div class="preview-actions">
      <button class="edit-button" @click="onEdit">ویرایش</button>
      <button class="confirm-button" @click="onConfirm">تأیید نهایی</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useUserInfoStore } from '../store/userInfo'

// ۱. فراخوانی Store
const store = useUserInfoStore()
// داده‌های فرم مرحلهٔ اول
const formData = store.formData
// داده‌های فرم پزشکی (مرحلهٔ دوم) اگر دارید:
const medical = store.medicalInfo

const router = useRouter()

// میدانیم که displayFields کلیدهای formData هستند:
const displayFields = {
  name:      { label: 'نام' },
  lastName:  { label: 'نام خانوادگی' },
  gender:    { label: 'جنسیت' },
  birthDate: { label: 'تاریخ تولد' },
  province:  { label: 'استان' },
  city:      { label: 'شهر' },
  telNumber: { label: 'تلفن ثابت' },
  // اگر می‌خواهید فیلدهای مرحلهٔ دوم را هم نمایش دهید:
  surgeryType:      { label: 'نوع جراحی' },
  productCode:      { label: 'کد محصول / سریال' },
  specialDiseases:  { label: 'سابقه بیماری‌های خاص' },
  previousTreatments: { label: 'سابقه درمان‌های قبلی' }
}

// بر اساس کلید، مقدار مناسب را Format می‌کنیم
function getValue(key) {
  const v = formData[key] ?? medical[key]
  if (Array.isArray(v)) {
    // یک آرایه را با کاما نمایش بده
    return v.join('، ') || '—'
  }
  return v || '—'
}

function onEdit() {
  // به صفحهٔ قبل (مرحلهٔ دوم پزشکی) برگرد
  router.back()
}

function onConfirm() {
  // اینجا قطعا درخواست نهایی رو زدید (completeProfile توی مرحلهٔ دوم)
  // اکنون به صفحهٔ ایمپلنت هدایت کن
  router.push({ name: 'implant' })
}
</script>

<style scoped>
.preview-container {
  max-width: 500px;
  margin: 0 auto;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  font-family: 'Vazir', sans-serif;
  direction: rtl;
}
.preview-header {
  background-color: #0a6ebd;
  color: white;
  padding: 16px;
  font-size: 1.2em;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
}
.header-icon { font-size: 1.5em; margin-left: 10px; }
.preview-content { padding: 24px; }
.preview-item {
  margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  font-size: 15px;
}
.label   { font-weight: 600; color: #344563; }
.value   { color: #172b4d; }
.preview-actions {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 16px 24px 24px;
}
.confirm-button,
.edit-button {
  flex: 1;
  padding: 10px;
  font-size: 1em;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  font-family: 'Vazir';
}
.confirm-button {
  background-color: #0a6ebd;
  color: white;
}
.confirm-button:hover { background-color: #0755a1; }
.edit-button {
  background-color: #f4f5f7;
  color: #333;
}
.edit-button:hover { background-color: #e0e0e0; }
</style>

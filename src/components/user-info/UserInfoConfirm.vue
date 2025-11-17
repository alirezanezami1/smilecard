<template>
  <div class="screen">
    <header class="top-header">
      <span class="header-icon">
        <img class="header-icon" src="../../assets/images/iconamoon_profile-fill.svg" alt="">
      </span>
      <span class="header-title">پروفایل</span>
      <span class="back-button" @click="onEdit">←</span>
    </header>

    <div class="card-box">
      <div class="profile-avatar">
        <img src="../../assets/images/logo-blue.png" alt="User Avatar" />
      </div>

      <div class="preview-content">
        <div class="preview-item" v-for="(conf, key) in displayFields" :key="key">
          <div class="row">
            <span class="label">{{ conf.label }}:</span>
            <span class="value">{{ getValue(key) }}</span>
          </div>
        </div>
      </div>

      <div class="preview-actions">
        <button class="confirm-button" @click="onConfirm">تأیید و ادامه</button>
        <button class="edit-button" @click="onEdit">ویرایش</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserInfoStore } from '../../store/userInfo'
import axios from 'axios'
import { storeToRefs } from 'pinia'
import moment from "moment-jalaali";


const router = useRouter()

const store = useUserInfoStore()

const { formData } = storeToRefs(store) 


const fullNameLabel = computed(() => {
  const name = formData.value?.name || ''
  const last = formData.value?.lastName || ''
  return `${name} ${last}`.trim()
})

const fullName = fullNameLabel.value

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹'
const EN_DIGITS = '0123456789'
const toEnglishDigits = s =>
  String(s ?? '').replace(/[۰-۹]/g, d => {
    const idx = FA_DIGITS.indexOf(d)
    return idx > -1 ? EN_DIGITS[idx] : d
  })

const normalizeDate = s => {
  const normalized = toEnglishDigits(s).replace(/[^\d-]/g, '')
  return normalized.slice(0, 10)
}

const normalizePhone = s => {
  const digits = toEnglishDigits(s).replace(/\D/g, '')
  return digits
}

const displayFields = {
  name:         { label: 'نام', type: 'text' },
  lastName:     { label: 'نام خانوادگی', type: 'text'},
  gender:        { label: 'جنسیت', type: 'text' },
  birthDate:     { label: 'تاریخ تولد', type: 'text' },
  provinceName:  { label: 'استان', type: 'text' },
  cityName:      { label: 'شهر', type: 'text' },
  telNumber:     { label: 'تلفن ثابت', type: 'text' },
  diabetes:      { label: 'دیابت', type: 'bool' },
  osteoporosis:  { label: 'پوکی استخوان', type: 'bool' },
  heart_disease: { label: 'بیماری قلبی', type: 'bool' },
  bone_graft:    { label: 'پیوند استخوان', type: 'bool' },
  gum_treatment: { label: 'درمان لثه', type: 'bool' },
  other_disease: { label: 'سایر بیماری ها', type: 'text'}
}

function getValue(key) {
  const conf = displayFields[key]
  if (!conf) return ''  // گارد

  const v = formData.value?.[key]

  // بولین ها، بله یا خیر
  if (conf.type === 'bool') {
    return v ? 'بله' : 'خیر'
  }

  // نمایش فارسی برای جنسیت
  if (key === 'gender') {
    const gmap = { male: 'مرد', female: 'زن', other: 'سایر' }
    return gmap[v] || 'نامشخص'
  }

    if (key === 'birthDate') {
    if (!v) return 'نامشخص'
    const normalized = normalizeDate(v)
    if (!normalized) return 'نامشخص'
    return moment(normalized, "YYYY-MM-DD").format("jYYYY/jMM/jDD")
  }

  // آرایه ها
  if (Array.isArray(v)) {
    return v.length ? v.join(', ') : 'نامشخص'
  }

  // مقدارهای متنی معمولی
  return v || 'نامشخص'
}


function onEdit() {
    store.formData = { ...formData.value }
      const fd = { ...formData.value }
      if (fd.birthDate) {
    fd.birthDate = moment(fd.birthDate, "YYYY-MM-DD").format("YYYY-MM-DD")
  }
    store.formData = fd
  router.push({ name: 'UserInfoOne' })
}


async function onConfirm() {
  // مپ های کمکی
  const genderMap = { male: 'male', female: 'female', other: 'other' }

  // ساخت payload از داده های فرم
  const payload = {
    first_name: (formData.value.name || '').trim(),
    last_name: (formData.value.lastName || '').trim(),
    gender: genderMap[formData.value.gender] || 'other',
    birth_date: normalizeDate(formData.value.birthDate),
    province: formData.value.provinceId || '',
    city: formData.value.cityId || '',
    phone: normalizePhone(formData.value.telNumber),
    secondary_mobile: normalizePhone(formData.value.secondaryMobile || ''), // اگر فیلد داری
    agreed_to_terms: true,
    clinic_info_id: 1,
    diabetes: formData.value.diabetes ? 1 : 0,
    osteoporosis: formData.value.osteoporosis ? 1 : 0,
    heart_disease: formData.value.heart_disease ? 1 : 0,
    bone_graft: formData.value.bone_graft ? 1 : 0,
    gum_treatment: formData.value.gum_treatment ? 1 : 0,
    other_disease: formData.value.other_disease || ''
  }

  // اعتبارسنجی خیلی مختصر
  if (!payload.first_name || !payload.last_name) {
    alert('نام و نام خانوادگی را کامل وارد کنید')
    return
  }
  if (!payload.phone) {
    alert('تلفن ثابت را وارد کنید')
    return
  }

  const fd = new FormData()
  Object.entries(payload).forEach(([k, v]) => {
    // null یا undefined را خالی بفرست
    if (v === null || v === undefined) v = ''
    fd.append(k, v)
  })

  try {
    const { data } = await axios.post(
      'https://smilecard.ir/api/patient/complete-profile',
      fd,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    )

    // اگر API پیام موفقیت برمیگرداند میتونی چک کنی
    // console.log('ok', data)

    router.push({ name: 'implant' })
  } catch (error) {
    console.error('خطا در ثبت اطلاعات پروفایل:', error)
    const msg = error.response?.data?.message || 'ثبت اطلاعات پروفایل با خطا مواجه شد'
    alert(msg)
  }
}


</script>

<style scoped>
.screen {
  font-family: 'Vazir', sans-serif;
  background-color: #f9f9f9;
  direction: rtl;
  min-height: 100vh;
}

.top-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.25rem;
  font-weight: bold;
  font-size: 1.2rem;
  color: #06205c;
}

.back-button {
  font-size: 1.5rem;
  color: #06205c;
  cursor: pointer;
}

.header-title {
  flex: 1;
  margin-left: -1.5rem;
  margin: 20px;
}

.header-icon {
  font-size: 1.5rem;
  color: #06205c;
  width: 36px;
  height: 36px;
}

.card-box {
  background: #fff;
  border-radius: 20px;
  margin: 1rem;
  padding: 1rem 1.5rem;
  box-shadow: none;
  border: 1px solid #e0e0e0;
}

.profile-avatar {
  display: flex;
  justify-content: center;
  margin: 1.25rem 0;
}

.profile-avatar img {
  /* width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #ddd;
  background-color: #f0f0f0;
  margin:20px; */
}

.preview-content {
  font-size: 15px;
  color: #333;
  padding-bottom: 0.5rem;
}

.preview-item .row {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid #eee;
}

.label {
  color: #6c757d;
  font-size: 15px;
}

.value {
  font-weight: 500;
  font-size: 15px;
}

.preview-actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1rem;
}

.confirm-button {
  background-color: #06205c;
  color: white;
  padding: 0.9rem;
  font-weight: bold;
  border-radius: 14px;
  border: none;
  font-size: 1.05rem;
  font-family: 'Vazir';
}

.edit-button {
  background-color: white;
  color: #06205c;
  border: 1.5px solid #06205c;
  padding: 0.9rem;
  font-weight: bold;
  border-radius: 14px;
  font-size: 1.05rem;
  font-family: 'Vazir';
}
</style>

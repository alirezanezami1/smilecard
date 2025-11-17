<template>
  <div class="profile-page">
    <div class="header"></div>

    <div class="card avatar-wrapper">
<div class="row photo-row">
  <div class="avatar-box">
    <img
      v-if="profile.picture"
      :src="profile.picture"
      alt="تصویر پروفایل"
      class="avatar-circle"
    >
    <div v-else class="avatar-circle"></div>
  </div>
</div>




      <div class="user-icon">
        <img src="../assets/images/icons/userprofile.png" alt="">
      </div>


      <div class="row">
        <div class="label">نام و نام خانوادگی:</div>
        <div class="value">{{ profile.name }}</div>
      </div>
      <div class="row">
        <div class="label">کد ملی:</div>
        <div class="value">{{ profile.nationalCode }}</div>
      </div>
      <div class="row">
        <div class="label">شماره همراه:</div>
        <div class="value">{{ profile.mobile }}</div>
      </div>
      <div class="row">
        <div class="label">جنسیت:</div>
        <div class="value">{{ profile.gender }}</div>
      </div>
      <div class="row">
        <div class="label">تاریخ تولد:</div>
        <div class="value">
          {{ profile.birthDate ? moment(profile.birthDate, 'YYYY-MM-DD').format('jYYYY/jMM/jDD') : '' }}
        </div>
      </div>

      <div class="row">
        <div class="label">استان:</div>
        <div class="value">{{ profile.province }}</div>
      </div>
      <div class="row">
        <div class="label">شهر:</div>
        <div class="value">{{ profile.city }}</div>
      </div>
    </div>

    <div class="card">
      <div class="health-icon">
        <img src="../assets/images/icons/healthicon.png" alt="">
      </div>
      <div class="row">
        <div class="label">دیابت:</div>
        <div class="value">{{ profile.diabetes }}</div>
      </div>
      <div class="row">
        <div class="label">فشار خون:</div>
        <div class="value">{{ profile.bloodPressure }}</div>
      </div>
      <div class="row">
        <div class="label">بیماری قلبی:</div>
        <div class="value">{{ profile.heartDisease }}</div>
      </div>
      <div class="row">
        <div class="label">مصرف سیگار:</div>
        <div class="value">{{ profile.smoking }}</div>
      </div>
            <div class="row">
        <div class="label">سایر بیماری ها : </div>
        <div class="value">{{ profile.other }}</div>
      </div>
    </div>

    <div class="edit-section">
      <button @click="editProfile">ویرایش اطلاعات</button>
    </div>

    <div class="logout-section">
      <button @click="logout">خروج از حساب کاربری</button>
    </div>
  </div>
</template>

<script setup>
import { reactive, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'
import { storeToRefs } from 'pinia'
import moment from 'moment-jalaali'


moment.loadPersian({ usePersianDigits: true }) // اگر میخوای اعداد فارسی باشه

const router = useRouter()
const authStore = useAuthStore()
const { token } = storeToRefs(authStore) // واکنشی، اگر بعدا توکن ست شود هم می بینیم

const profile = reactive({
  name: '',
  nationalCode: '',
  mobile: '',
  gender: '',
  birthDate: '',
  province: '',
  city: '',
  diabetes: '',
  bloodPressure: '',
  heartDisease: '',
  smoking: '',
  picture: '' 
})

async function loadProfile(authToken) {
  const url = 'https://smilecard.ir/api/patient/profile'
  const res = await fetch(url, {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
      'Authorization': `Bearer ${authToken}`
    }
  })

  // بادی را یک بار به صورت متن می‌خوانیم، تا در صورت خطا پیام را داشته باشیم
  const raw = await res.text()

  if (!res.ok) {
    let parsed
    try { parsed = JSON.parse(raw) } catch {}
    const serverMsg =
      parsed && (parsed.message || parsed.error) ? (parsed.message || parsed.error) : raw
    console.error(`پاسخ ناموفق، status ${res.status}`, serverMsg)
    throw new Error(`HTTP ${res.status}`)
  }

  let json
  try {
    json = JSON.parse(raw)
  } catch (e) {
    console.error('پاسخ JSON معتبر نیست', raw)
    throw e
  }

  if (!(json.success && json.data)) {
    console.warn('ساختار پاسخ نامنتظر', json)
    return
  }

  const data = json.data
  profile.name = `${data.first_name || ''} ${data.last_name || ''}`.trim()
  profile.nationalCode = data.national_code || ''
  profile.mobile = data.mobile || ''
  profile.gender = data.gender === 'female' ? 'زن' : data.gender === 'male' ? 'مرد' : 'نامشخص'
  profile.birthDate = data.birth_date || ''
  profile.province = data.province?.name || data.province || ''
  profile.city = data.city?.name || data.city || ''
  profile.picture = data.file_url
    ? `https://smilecard.ir${data.file_url}`
    : ''

// -------------------------------
// پردازش بیماری‌ها
// -------------------------------
if (data.diseases && typeof data.diseases === 'object') {
  profile.diabetes      = data.diseases.diabetes ? 'دارد' : 'ندارد'
  profile.heartDisease  = data.diseases.heart_disease ? 'دارد' : 'ندارد'
  profile.bloodPressure = data.diseases.blood_pressure ? 'دارد' : 'ندارد'
  profile.smoking       = data.diseases.smoking ? 'دارد' : 'ندارد'
} else {
  // اگر ساختار آرایه‌ای قدیمی بود
  const diseaseMap = {
    'diabetes': 'دیابت',
    'blood_pressure': 'فشار خون',
    'heart_disease': 'بیماری قلبی',
    'smoking': 'مصرف سیگار',
    'test': 'دیابت',
    'test2': 'فشار خون'
  }
  const diseaseNames = Array.isArray(data.diseases)
    ? data.diseases.map(d => d?.name?.toLowerCase() || '')
    : []

  function hasDisease(labelFa) {
    return diseaseNames.some(n => {
      if (n.includes(labelFa)) return true
      return diseaseMap[n] === labelFa
    })
  }

  profile.diabetes      = hasDisease('دیابت') ? 'دارد' : 'ندارد'
  profile.bloodPressure = hasDisease('فشار خون') ? 'دارد' : 'ندارد'
  profile.heartDisease  = hasDisease('بیماری قلبی') ? 'دارد' : 'ندارد'
  profile.smoking       = hasDisease('مصرف سیگار') ? 'دارد' : 'ندارد'
  profile.other         = hasDisease('سایر بیماری ها')
}
 }





// وقتی توکن آماده شد، پروفایل را بگیر
watchEffect(async onInvalidate => {
  let t = token.value || localStorage.getItem('token') || ''
  if (!t) {
    // اگر توکن نداریم، به صفحه ورود برو
    router.push('/login-forms')
    return
  }

  let aborted = false
  onInvalidate(() => { aborted = true })

  try {
    await loadProfile(t)
  } catch (e) {
    if (!aborted) {
      console.error('خطا در دریافت پروفایل', e)
      // اگر توکن باطل شده باشد، به لاگین هدایت کن
      if (String(e).includes('401')) router.push('/login-forms')
    }
  }
})

function editProfile() {
  router.push({ name: 'EditProfile' })
}


function logout() {
  authStore.logout && authStore.logout()
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  sessionStorage.clear()
  router.push('/login-forms')
}
</script>




<style scoped>
.profile-page {
  background-color: #06205c;
  min-height: 100vh;
  padding: 16px;
  box-sizing: border-box;
  color: #000;
  direction: rtl;
  font-family: 'Vazirmatn', sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.header {
  height: 60px;
}

.avatar-wrapper {
  position: relative;
  margin-top: 48px;
  padding-top: 48px;
}

.avatar-box {
  position: absolute;
  top: -50%;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.avatar-circle {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  background-color: #ccc;
  border: 4px solid #fff;
}

.card {
  background: white;
  border-radius: 20px;
  padding: 20px;
  width: 90%;
  margin-bottom: 16px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  position: relative;
}

.row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 14px;
}

.label {
  color: #888;
}

.value {
  font-weight: 500;
}

.edit-section {
  margin-top: 8px;
}

.edit-section button {
  background: #fff;
  color: #0b5a91;
  border: 2px solid #0b5a91;
  padding: 10px 24px;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
  font-family: 'Vazirmatn';
}

.user-icon {
  display: flex;
  justify-content: center; 
  align-items: center;     
  height: 80px;          
  width: 100%;            
  margin-top: 30px;
}

.user-icon img {
    height: 30px;
}

.health-icon {
  display: flex;
  justify-content: center; 
  align-items: center;     
  /* height: 60px;           */
  width: 100%;            
  /* margin-top: 30px; */
}

.health-icon img {
    height: 30px;
}

.logout-section {
  margin-top: 12px;
  margin-bottom: 60px;
}

.logout-section button {
  background: #ff4d4d;
  color: #fff;
  border: none;
  padding: 10px 24px;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
  font-family: 'Vazirmatn';
}


.photo-row {
  display: flex;
  flex-direction: column; /* زیر هم */
  align-items: center;    /* وسط‌چین افقی */
  text-align: center;
}

.photo-row .label {
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.profile-img {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 50%;
  border: 2px solid #ccc;
}



</style>

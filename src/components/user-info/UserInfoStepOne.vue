<template>
  <div class="form-container">
    <header class="form-header">

      <span class="header-icon">

      </span>
      <img class="header-icon" src="../../assets/images/iconamoon_profile-fill.svg" alt="">
      فرم اطلاعات کاربر
      <button class="back-button" @click="goBack">←</button>
    </header>

    <div class="userform">
      <div class="profile-pic-container">
        <div class="profile-pic-placeholder" @click="openPicker" title="برای انتخاب عکس کلیک کنید">
          <img class="profile-pic" :src="preview || defaultAvatar" alt="avatar" />
          <!-- <div class="add-icon">+</div> -->
        </div>
        <input ref="fileInput" type="file" accept="image/*" style="display:none" @change="onPick" />
        <div v-if="uploading" class="hint">در حال آپلود، لطفا صبر کنید</div>
        <div v-if="err" class="error">{{ err }}</div>
      </div>

      <form @submit.prevent="handleSubmit" class="user-form">
        <div class="form-card">
          <!-- نام و نام خانوادگی -->
          <div class="form-group">
            <input v-model="formData.name" type="text" placeholder="نام" data-field="name" @input="validateInputName" required />
            <small v-if="validationErrors.name" class="field-error">{{ validationErrors.name }}</small>
          </div>
          <div class="form-group">
            <input v-model="formData.lastName" type="text" placeholder="نام خانوادگی" data-field="lastName" @input="validateInputName" required />
            <small v-if="validationErrors.lastName" class="field-error">{{ validationErrors.lastName }}</small>
          </div>

          <!-- جنسیت -->
          <div class="form-group">
            <select v-model="formData.gender" required>
              <option disabled value="">جنسیت</option>
              <option value="male">مرد</option>
              <option value="female">زن</option>
            </select>
          </div>

          <!-- تاریخ تولد -->
          <div class="form-group">
            <date-picker simple v-model="formData.birthDate" placeholder="تاریخ تولد" format="YYYY-MM-DD"
              display-format="jYYYY/jMM/jDD" type="date" initial-value="1992-01-01" :locale="'fa'"
              :display-persian-digit="true" auto-submit required />
          </div>

          <!-- استان -->
          <div class="form-group">
            <select v-model="formData.provinceId" @change="updateProvince" required>
              <option disabled value="">استان</option>
              <option v-for="p in provinces" :key="p.id" :value="p.id">{{ p.name }}</option>
            </select>
          </div>

          <!-- شهر -->
          <div class="form-group">
            <select v-model="formData.cityId" @change="updateCity" :disabled="!cities.length" required>
              <option disabled value="">{{ cities.length ? 'شهر' : 'ابتدا استان را انتخاب کنید' }}</option>
              <option v-for="c in cities" :key="c.id" :value="c.id">{{ c.name }}</option>
            </select>
          </div>

          <!-- تلفن ثابت -->
          <div class="form-group">
            <input type="tel" placeholder="تلفن ثابت" v-model="formData.telNumber" inputmode="tel" pattern="[0-9]*"
              required @input="onTelInput" />

          </div>

          <h3 style="margin-bottom: 10px; margin-top: 3px;">سابقه بیماری های خاص</h3>
          <div class="form-group"><label><input type="checkbox" v-model="formData.diabetes" /> دیابت</label></div>
          <div class="form-group"><label><input type="checkbox" v-model="formData.osteoporosis" /> پوکی استخوان</label>
          </div>
          <div class="form-group"><label><input type="checkbox" v-model="formData.heart_disease" /> بیماری قلبی</label>
          </div>
          <div style="margin-bottom: 20px;">
            <label>سایر, لطفا نام ببرید
              <input style="margin-top: 10px;" type="text" v-model="formData.other_disease">
            </label>
          </div>

          <h3 style="margin-bottom: 10px;">سابقه درمان های قبلی</h3>
          <div class="form-group"><label><input type="checkbox" v-model="formData.bone_graft" /> پیوند استخوان</label>
          </div>
          <div class="form-group"><label><input type="checkbox" v-model="formData.gum_treatment" /> درمان لثه</label>
          </div>

          <button type="submit" class="submit-button" :disabled="!canSubmit">ارسال</button>
        </div>
      </form>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted, watch, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import DatePicker from 'vue3-persian-datetime-picker'
import moment from 'moment-jalaali'
import { useUserInfoStore } from '../../store/userInfo'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '../../store/auth'
import defaultAvatarpng from '../../assets/images/Group 36728.svg';

moment.loadPersian({ usePersianDigits: true })

const router = useRouter()

// استورهای پروژه
const userInfoStore = useUserInfoStore()
const authStore = useAuthStore()

// مقادیر واکنشی از استورها
const { user } = storeToRefs(authStore)
const { formData } = storeToRefs(userInfoStore)

const provinces = ref([])
const cities = ref([])


// state مربوط به آپلود تصویر
const fileInput = ref(null)
const pickedFile = ref(null)
const preview = ref('')
const defaultAvatar = defaultAvatarpng
const uploading = ref(false)
const err = ref('')
const validationErrors = reactive({ name: '', lastName: '' })
const lastValidValues = reactive({
  name: formData.value.name || '',
  lastName: formData.value.lastName || ''
})
const nameRegex = /^[\u0600-\u06FF\s\u200c]+$/u
const canSubmit = computed(() => {
  return (
    !!formData.value.name?.trim() &&
    !!formData.value.lastName?.trim() &&
    !validationErrors.name &&
    !validationErrors.lastName &&
    !uploading.value
  )
})

function openPicker() {
  err.value = ''
  fileInput.value?.click()
}

function onTelInput(e) {
  // جایگزین کردن تمام کاراکترهایی غیر از 0-9
  formData.value.telNumber = e.target.value.replace(/[^0-9]/g, '')
}

function onPick(e) {
  err.value = ''
  const file = e.target.files?.[0]
  if (!file) return
  // محدودیت ساده, مثلا حداکثر 5 مگ
  const maxSize = 5 * 1024 * 1024
  if (!file.type.startsWith('image/')) {
    err.value = 'فقط تصویر مجاز است'
    return
  }
  if (file.size > maxSize) {
    err.value = 'حجم فایل بیشتر از 5 مگابایت است'
    return
  }
  pickedFile.value = file
  // پیش نمایش
  preview.value = URL.createObjectURL(file)
}



const BASE = 'https://smilecard.ir'

onMounted(async () => {
  await fetchProvinces()

 
  if (formData.value.provinceId) {
    await fetchCities(formData.value.provinceId)
  }
})


watch(() => formData.value.provinceId, async newId => {
  formData.value.cityId = ''
  cities.value = []
  if (newId) {
    await fetchCities(newId)
  }
})

async function fetchProvinces() {
  try {
    const res = await fetch(`${BASE}/api/patient/provinces`, {
      headers: { Accept: 'application/json' }
    })
    const data = await res.json()
    provinces.value = normalizeList(data)
  } catch (e) {
    console.error('خطا در دریافت استان ها', e)
    provinces.value = []
  }
}

async function fetchCities(provinceId) {
  try {
    const res = await fetch(`${BASE}/api/patient/provinces/${provinceId}/cities`, {
      headers: { Accept: 'application/json' }
    })
    const data = await res.json()
    cities.value = normalizeList(data)
  } catch (e) {
    console.error('خطا در دریافت شهرها', e)
    cities.value = []
  }
}


function normalizeList(payload) {
  if (Array.isArray(payload)) return payload
  if (payload && Array.isArray(payload.data)) return payload.data
  return []
}


const handleSubmit = async () => {
  err.value = ''
  if (!formData.value.name?.trim() || !formData.value.lastName?.trim()) {
    err.value = 'نام و نام خانوادگی باید با حروف فارسی تکمیل شوند'
    return
  }
  if (validationErrors.name || validationErrors.lastName) {
    err.value = 'لطفاً خطاهای فرم را برطرف کنید'
    return
  }
  try {
    uploading.value = true


    const fd = new FormData()


    if (pickedFile.value) {
      fd.append('file', pickedFile.value) 
    } else {

    }

    const payload = {
      first_name: formData.value.name,
      last_name: formData.value.lastName,
      gender: formData.value.gender,             
      birth_date: formData.value.birthDate,      
      province: formData.value.provinceId,     
      city: formData.value.cityId,             
      province_name: formData.value.provinceName, 
      city_name: formData.value.cityName,        
      tel_number: formData.value.telNumber,
      diabetes: formData.value.diabetes ? 1 : 0,
      osteoporosis: formData.value.osteoporosis ? 1 : 0,
      heart_disease: formData.value.heart_disease ? 1 : 0,
      other_disease: formData.value.other_disease || '',
      bone_graft: formData.value.bone_graft ? 1 : 0,
      gum_treatment: formData.value.gum_treatment ? 1 : 0,
    }



    Object.entries(payload).forEach(([k, v]) => fd.append(k, v ?? ''))

    // توکن
    const token = authStore.token || localStorage.getItem('access_token')

    const res = await fetch(`${BASE}/api/patient/complete-profile`, {
      method: 'POST',
      headers: {
        // Content-Type را تنظیم نکن, مرورگر خودش boundary می‌گذارد
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        Accept: 'application/json',
      },
      body: fd,
    })


    const data = await res.json().catch(() => ({}))

    if (!res.ok) {
      
      if (res.status === 422 && data && typeof data === 'object') {
        const messages = []
        if (data.errors && typeof data.errors === 'object') {
          for (const key in data.errors) {
            const arr = data.errors[key]
            if (Array.isArray(arr)) messages.push(arr.join('، '))
          }
        } else if (data.message) {
          messages.push(data.message)
        } else {
          messages.push('خطا در اعتبارسنجی داده‌ها')
        }
        err.value = messages.join(' ، ')
      } else {
        err.value = data?.message || 'خطا در ارسال اطلاعات'
      }
      uploading.value = false
      return
    }

    // موفق
    userInfoStore.setFormData(formData.value)
    uploading.value = false
    router.push({ name: 'UserInfoConfirm' })
  } catch (e) {
    console.error('submit error', e)
    err.value = 'خطای غیرمنتظره. دوباره تلاش کنید'
    uploading.value = false
  }
}


function goBack() {
  router.back()
}

const updateProvince = () => {
  const p = provinces.value.find(item => item.id === formData.value.provinceId)
  formData.value.provinceName = p ? p.name : ""
  formData.value.cityId = ""
  formData.value.cityName = ""
}

const updateCity = () => {
  const c = cities.value.find(item => item.id === formData.value.cityId)
  formData.value.cityName = c ? c.name : ""
}

/// فارسی سازی

const validateInputName = (e) => {
  const field = e.target?.dataset?.field
  if (!field) return
  const raw = e.target.value

  if (!raw) {
    formData.value[field] = ''
    lastValidValues[field] = ''
    validationErrors[field] = 'پر کردن این فیلد الزامی است'
    return
  }

  if (nameRegex.test(raw)) {
    formData.value[field] = raw
    lastValidValues[field] = raw
    validationErrors[field] = ''
  } else {
    e.target.value = lastValidValues[field]
    formData.value[field] = lastValidValues[field]
    validationErrors[field] = 'لطفاً فقط با حروف فارسی تایپ کنید'
  }
}

</script>


<style scoped>
.form-container {
  max-width: 480px;
  margin: auto;
  background-color: #f8f9fb;
  direction: rtl;
  font-family: 'Vazir', 'Arial', sans-serif;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);

}

.form-header {
  background-color: #f8f9fb;
  color: #06205C;
  font-weight: bold;
  font-size: 1.1rem;
  text-align: right;
  padding: 1rem;
  border-bottom: 1px solid #dee2e6;
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.header-icon {
  margin-left: 8px;
  font-size: 1.2rem;
}

.profile-pic-container {
  display: flex;
  justify-content: center;
  margin-top: 1.5rem;
  margin-bottom: 1rem;
}

.profile-pic-placeholder {
  width: 110px;
  height: 110px;
  background-color: #eaf0f6;
  border-radius: 50%;
  border: 2px solid #bdd3ea;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.add-icon {
  position: absolute;
  bottom: 4px;
  right: 0px;
  width: 22px;
  height: 22px;
  background-color: #ffffff;
  border: 1px solid #06205c;
  color: #06205c;
  border-radius: 50%;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.form-card {
  padding: 1rem 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.form-group {
  width: 100%;
  margin-bottom: 1rem;
}

input,
select {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #dcdfe3;
  border-radius: 12px;
  background-color: #f8f9fb;
  font-family: inherit;
  font-size: 1rem;
  text-align: right;
  color: #333;
  box-sizing: border-box;
  height: 51px;
}

input:focus,
select:focus {
  border-color: #3b82f6;
  outline: none;
  background-color: #fff;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
}

.submit-button {
  width: 100%;
  padding: 0.75rem;
  background-color: #06205c;
  color: #fff;
  font-weight: bold;
  font-size: 1rem;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  margin-top: 1rem;
  margin-bottom: 1rem;
  font-family: 'Vazir';
}

.submit-button:hover {
  background-color: #0f4d84;
}

.back-button {
  background: none;
  border: none;
  font-size: 1.2rem;
  color: #004085;
  cursor: pointer;
  margin-right: auto;
}

.userform {
  max-width: 500px;
  margin: 2rem auto;
  background-color: #ffffff;
  border: 1px solid #d1d5db; /* رنگ خاکستری ملایم */
  border-radius: 16px;
  padding: 2rem 1.5rem;
  font-family: 'Vazir', 'Arial', sans-serif;
  direction: rtl;
}

/* استایل کلی فیلد date-picker */
::v-deep(.vpd-input-group input) {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #dcdfe3;
  /* border-radius: 12px; */
  background-color: #f8f9fb;
  font-family: 'Vazir', 'Arial', sans-serif;
  font-size: 1rem;
  text-align: right;
  color: #333;
  box-sizing: border-box;
  height: 48px;
}

::v-deep(.vpd-input-group input:focus) {
  border-color: #3b82f6;
  outline: none;
  background-color: #ffffff;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
}

/* غیرفعال‌سازی دکمه تقویم سمت چپ (اختیاری) */
::v-deep(.vpd-input-group__append) {
  display: none;
}

/* استایل کلی پنجره تقویم */
::v-deep(.vpd-overlay-container) {
  font-family: 'Vazir', sans-serif;
  direction: rtl;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  border: 1px solid #dcdfe3;
}

/* هدر آبی بالای تقویم */
::v-deep(.vpd-header) {
  background-color: #06205c;
  color: white;
  padding: 1rem;
  font-weight: bold;
  font-size: 1.2rem;
}

/* نوشته روز و تاریخ در بالای تقویم */
::v-deep(.vpd-header .vpd-title) {
  font-size: 1.4rem;
}

/* تقویم اصلی */
::v-deep(.vpd-calendar) {
  padding: 1rem;
}

/* اعداد داخل جدول */
::v-deep(.vpd-calendar .cell) {
  font-size: 1rem;
  padding: 0.75rem;
  border-radius: 8px;
  transition: background-color 0.2s;
}

/* عدد انتخاب‌شده */
::v-deep(.vpd-calendar .cell.selected) {
  background-color: #06205c;
  color: white;
  font-weight: bold;
}

/* سلول Hover شده */
::v-deep(.vpd-calendar .cell:hover) {
  background-color: #e0ecf7;
  cursor: pointer;
}

/* ناوبری ماه و سال */
::v-deep(.vpd-month-year-selector) {
  font-size: 1rem;
  font-weight: 600;
  padding: 0.5rem 1rem;
}


/* برچسب متن کنار چک‌باکس */
.form-group label {
  display: flex;
  align-items: center;
  font-size: 1rem;
  color: #333;
  cursor: pointer;
  width: 100%;
  justify-content: flex-start; /* راست‌چین */
}

/* خود چک‌باکس */
.form-group input[type="checkbox"] {
  margin-left: 10px;
  accent-color: #06205c; /* رنگ چک‌باکس مدرن */
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.profile-pic {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  background-repeat: no-repeat;
  border-radius: 50%;
}
.hint { margin-top: .5rem; font-size: .9rem; color: #555; }
.error { margin-top: .5rem; font-size: .9rem; color: #b91c1c; }
.field-error {
  color: #b91c1c;
  display: block;
  margin-top: 4px;
  font-size: 0.85rem;
  text-align: right;
}


</style>

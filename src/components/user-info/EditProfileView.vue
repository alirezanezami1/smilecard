<template>
  <div class="userform">
    <!-- هدر -->
    <div class="form-header">
      <button type="button" class="back-button" @click="goBack">⬅</button>
      <span>ویرایش پروفایل</span>
    </div>

    <!-- تصویر پروفایل -->
    <div class="profile-pic-container">
      <div class="profile-pic-placeholder">
        <img
          :src="preview || formData.picture || defaultAvatar"
          alt="تصویر پروفایل"
          class="profile-pic"
        />
        <div class="add-icon" @click="openPicker">+</div>
        <input
          type="file"
          ref="fileInput"
          accept="image/*"
          style="display: none"
          @change="onPick"
        />
      </div>
    </div>

    <!-- فرم -->
    <form @submit.prevent="handleSubmit" class="form-card">

      <div class="form-group">
        <input v-model="formData.name" type="text" data-field="name" @input="validateInput" placeholder="نام" required minlength="3" />
        <small v-if="validationErrors.name" class="field-error">{{ validationErrors.name }}</small>
      </div>

      <div class="form-group">
        <input v-model="formData.lastName" data-field="lastName" @input="validateInput" type="text" placeholder="نام خانوادگی" required minlength="3" />
        <small v-if="validationErrors.lastName" class="field-error">{{ validationErrors.lastName }}</small>
      </div>

      <div class="form-group">
        <select v-model="formData.gender">
          <option disabled value="">انتخاب جنسیت</option>
          <option value="male">مرد</option>
          <option value="female">زن</option>
        </select>
      </div>

      <div class="form-group">
        <date-picker
          v-if="!loading"
          simple
          v-model="formData.birthDate"
          type="date"
          format="YYYY-MM-DD"
          display-format="jYYYY/jMM/jDD"
          :locale="'fa'"
          :display-persian-digit="true"
          placeholder="تاریخ تولد"
          auto-submit
        />
      </div>

      <div class="form-group">
        <select v-model="formData.provinceId" @change="updateProvince">
          <option disabled value="">انتخاب استان</option>
          <option v-for="p in provinces" :key="p.id" :value="p.id">
            {{ p.name }}
          </option>
        </select>
      </div>

      <div class="form-group">
        <select v-model="formData.cityId" @change="updateCity">
          <option disabled value="">انتخاب شهر</option>
          <option v-for="c in cities" :key="c.id" :value="c.id">
            {{ c.name }}
          </option>
        </select>
      </div>

      <!-- بخش بیماری‌ها -->
      <div class="diseases-section">
        <h3 class="section-title">وضعیت سلامتی</h3>
        
        <div class="checkbox-container">
          <label class="custom-checkbox">
            <input type="checkbox" v-model="formData.diabetes" />
            <span class="checkmark"></span>
            <span class="checkbox-label">دیابت</span>
          </label>
        </div>

        <div class="checkbox-container">
          <label class="custom-checkbox">
            <input type="checkbox" v-model="formData.heart_disease" />
            <span class="checkmark"></span>
            <span class="checkbox-label">بیماری قلبی</span>
          </label>
        </div>

        <div class="checkbox-container">
          <label class="custom-checkbox">
            <input type="checkbox" v-model="formData.bloodPressure" />
            <span class="checkmark"></span>
            <span class="checkbox-label">فشار خون</span>
          </label>
        </div>
      </div>

      <div class="form-group">
        <input v-model="formData.other_disease" type="text" placeholder="سایر بیماری‌ها" />
      </div>

      <div v-if="err" class="error">{{ err }}</div>

      <button type="submit" class="submit-button" :disabled="!canSubmit">
        {{ uploading ? "در حال ذخیره..." : "ذخیره تغییرات" }}
      </button>
    </form>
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
import defaultAvatarpng from '../../assets/images/person.svg';

// فعالسازی تقویم فارسی
moment.loadPersian({ usePersianDigits: true })

const router = useRouter()
const userInfoStore = useUserInfoStore()
const authStore = useAuthStore()

// استورها
const { formData } = storeToRefs(userInfoStore)

// متغیرها
const provinces = ref([])
const cities = ref([])
const fileInput = ref(null)
const pickedFile = ref(null)
const preview = ref('')
const defaultAvatar = defaultAvatarpng
const uploading = ref(false)
const loading = ref(true)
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
const BASE = 'https://smilecard.ir'



// گرفتن پروفایل و پر کردن فرم
async function loadProfile() {
  const token = authStore.token || localStorage.getItem('access_token')
  if (!token) {
    router.push('/login-forms')
    return
  }

  try {
    const res = await fetch(`${BASE}/api/patient/profile`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
    })
    const data = await res.json()

    if (res.ok && data.success && data.data) {
      const d = data.data
      formData.value.name = d.first_name || ''
      formData.value.lastName = d.last_name || ''
      formData.value.gender = d.gender
      formData.value.birthDate = d.birth_date
      formData.value.provinceId = d.province?.id || ''
      formData.value.provinceName = d.province?.name || ''
      formData.value.cityId = d.city?.id || ''
      formData.value.cityName = d.city?.name || ''
      formData.value.telNumber = d.tel_number || ''
      formData.value.diabetes = !!d.diseases?.diabetes
      formData.value.heart_disease = !!d.diseases?.heart_disease
      formData.value.bloodPressure = !!d.diseases?.blood_pressure
      formData.value.other_disease = d.other_disease || ''
      formData.value.picture = d.file_url ? `${BASE}${d.file_url}` : ''
      lastValidValues.name = formData.value.name || ''
      lastValidValues.lastName = formData.value.lastName || ''
      validationErrors.name = ''
      validationErrors.lastName = ''
    } else {
      console.warn('ساختار پاسخ نامعتبر', data)
    }
  } catch (e) {
    console.error('خطا در دریافت پروفایل:', e)
  } finally {
    loading.value = false
  }
}

// اجرا در mount
onMounted(async () => {
  await loadProfile()
})

// انتخاب تصویر
function openPicker() {
  err.value = ''
  fileInput.value?.click()
}
function onPick(e) {
  err.value = ''
  const file = e.target.files?.[0]
  if (!file) return
  if (!file.type.startsWith('image/')) {
    err.value = 'فقط تصویر مجاز است'
    return
  }
  if (file.size > 5 * 1024 * 1024) {
    err.value = 'حجم فایل بیشتر از 5 مگابایت است'
    return
  }
  pickedFile.value = file
  preview.value = URL.createObjectURL(file)
}

// بارگذاری استان و شهر
onMounted(async () => {
  await fetchProvinces()
  if (formData.value.provinceId) {
    await fetchCities(formData.value.provinceId)
    const city = cities.value.find(city => city.id === formData.value.cityId)
    if (city) {
      formData.value.cityName = city.name
    } else {
      formData.value.cityId = ''
      formData.value.cityName = ''
    }
  }
})
watch(() => formData.value.provinceId, async newId => {
  if (!newId) {
    formData.value.cityId = ''
    formData.value.cityName = ''
    cities.value = []
    return
  }

  await fetchCities(newId)
  if (formData.value.cityId) {
    const city = cities.value.find(item => item.id === formData.value.cityId)
    if (city) {
      formData.value.cityName = city.name
      return
    }
  }
  formData.value.cityId = ''
  formData.value.cityName = ''
})

async function fetchProvinces() {
  try {
    const res = await fetch(`${BASE}/api/patient/provinces`)
    const data = await res.json()
    provinces.value = normalizeList(data)
  } catch (e) {
    provinces.value = []
  }
}
async function fetchCities(provinceId) {
  try {
    const res = await fetch(`${BASE}/api/patient/provinces/${provinceId}/cities`)
    const data = await res.json()
    cities.value = normalizeList(data)
  } catch (e) {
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

  if (validationErrors.name || validationErrors.lastName) {
    err.value = 'لطفاً خطاهای فرم را برطرف کنید'
    return
  }

  const trimmedName = formData.value.name.trim()
  const trimmedLastName = formData.value.lastName.trim()

  if (!trimmedName) {
    err.value = 'نام باید به زبان فارسی و غیر خالی وارد شود'
    return
  }

  if (trimmedName.length < 3) {
    err.value = 'نام باید حداقل سه کاراکتر فارسی باشد'
    return
  }

  if (!trimmedLastName) {
    err.value = 'نام خانوادگی باید به زبان فارسی و غیر خالی وارد شود'
    return
  }

  if (trimmedLastName.length < 3) {
    err.value = 'نام خانوادگی باید حداقل سه کاراکتر فارسی باشد'
    return
  }

  formData.value.name = trimmedName
  formData.value.lastName = trimmedLastName

  try {
    uploading.value = true
    const fd = new FormData()

    if (pickedFile.value) {
      fd.append('file', pickedFile.value)
    }

    // نرمال‌سازی تاریخ تولد
    const normalizeDate = (dateStr) => {
      if (!dateStr) return ''
      // اگر تاریخ جلالی است، آن را به میلادی تبدیل کن
      if (typeof dateStr === 'string' && dateStr.includes('/')) {
        // فرمت جلالی: YYYY/MM/DD
        const parts = dateStr.split('/')
        if (parts.length === 3) {
          try {
            const jYear = parseInt(parts[0])
            const jMonth = parseInt(parts[1])
            const jDay = parseInt(parts[2])
            // تبدیل از جلالی به میلادی
            const gregorian = moment(`${jYear}/${jMonth}/${jDay}`, 'jYYYY/jMM/jDD').format('YYYY-MM-DD')
            return gregorian
          } catch (e) {
            console.error('خطا در تبدیل تاریخ:', e)
            return ''
          }
        }
      }
      // اگر قبلاً میلادی است، فقط 10 کاراکتر اول را برگردان
      return String(dateStr ?? '').slice(0, 10)
    }

    const payload = {
      first_name: formData.value.name,
      last_name: formData.value.lastName,
      gender: formData.value.gender,
      birth_date: normalizeDate(formData.value.birthDate),
      province: formData.value.provinceId,
      city: formData.value.cityId,
      province_name: formData.value.provinceName,
      city_name: formData.value.cityName,
      tel_number: formData.value.telNumber,
      diabetes: formData.value.diabetes ? 1 : 0,
      osteoporosis: formData.value.osteoporosis ? 1 : 0,
      heart_disease: formData.value.heart_disease ? 1 : 0,
      blood_pressure: formData.value.bloodPressure ? 1 : 0,
      bone_graft: formData.value.bone_graft ? 1 : 0,
      gum_treatment: formData.value.gum_treatment ? 1 : 0,
      other_disease: formData.value.other_disease || '',
    }

    Object.entries(payload).forEach(([k, v]) => fd.append(k, v ?? ''))

    const token = authStore.token || localStorage.getItem('access_token')
    const res = await fetch(`${BASE}/api/patient/complete-profile`, {
      method: 'POST',
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        Accept: 'application/json',
      },
      body: fd,
    })

    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      // نمایش خطای دقیق برای 422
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
        err.value = data?.message || 'خطا در ذخیره اطلاعات'
      }
      uploading.value = false
      return
    }

    // موفق
    userInfoStore.setFormData(formData.value)
    uploading.value = false
    router.push('/profile') // برگشت به پروفایل
  } catch (e) {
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

const validateInput = (e) => {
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

  <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            font-family: Vazir, 'Arial', sans-serif;
        }
        
        body {
            background-color: #f5f7f9;
            color: #333;
            direction: rtl;
            line-height: 1.6;
            padding: 0;
            margin: 0;
        }
        
        .userform {
            max-width: 500px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 16px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
            overflow: hidden;
            margin-top: 1rem;
            margin-bottom: 2rem;
        }
        
        /* هدر فرم */
        .form-header {
            /* background: linear-gradient(135deg, #06205c 0%, #0f4d84 100%); */
            color: white;
            padding: 1.2rem 1.5rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            position: relative;
        }
        
        .form-header span {
            font-weight: bold;
            font-size: 1.2rem;
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
        }
        
        .header-buttons {
            display: flex;
            gap: 10px;
        }
        
        .back-button, .cancel-button {
            background: rgba(255, 255, 255, 0.2);
            color: white;
            border: none;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s ease;
            font-size: 1.2rem;
        }
        
        .back-button:hover, .cancel-button:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: translateY(-2px);
        }
        
        /* بخش تصویر پروفایل */
        .profile-pic-container {
            display: flex;
            justify-content: center;
            margin: 2rem 0;
        }
        
        .profile-pic-placeholder {
            width: 130px;
            height: 130px;
            background: linear-gradient(135deg, #eaf0f6 0%, #d8e3f0 100%);
            border-radius: 50%;
            border: 3px solid #bdd3ea;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            overflow: hidden;
            box-shadow: 0 4px 12px rgba(23, 99, 159, 0.15);
        }
        
        .profile-pic {
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: 50%;
        }
        
        .add-icon {
            position: absolute;
            bottom: 6px;
            right: 6px;
            width: 32px;
            height: 32px;
            background: linear-gradient(135deg, #06205c 0%, #0f4d84 100%);
            color: white;
            border-radius: 50%;
            font-size: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
            transition: all 0.3s ease;
        }
        
        .add-icon:hover {
            transform: scale(1.1);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
        }
        
        /* فرم */
        .form-card {
            padding: 0 1.5rem 2rem;
        }
        
        .form-group {
            margin-bottom: 1.2rem;
        }
        
        .form-group input, .form-group select {
            width: 100%;
            padding: 0.9rem 1.2rem;
            border: 1.5px solid #e1e5eb;
            border-radius: 12px;
            background-color: #f8f9fb;
            font-size: 1rem;
            color: #333;
            transition: all 0.3s ease;
        }
        
        .form-group input:focus, .form-group select:focus {
            border-color: #3b82f6;
            background-color: #fff;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
            outline: none;
        }
        
        /* بخش بیماری‌ها */
        .diseases-section {
            margin: 2rem 0;
            padding: 1.5rem;
            background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
            border-radius: 16px;
            border: 1px solid #e2e8f0;
        }
        
        .section-title {
            font-size: 1.1rem;
            font-weight: 600;
            color: #1e293b;
            margin-bottom: 1.5rem;
            text-align: center;
            position: relative;
        }
        
        .section-title::after {
            content: '';
            position: absolute;
            bottom: -8px;
            left: 50%;
            transform: translateX(-50%);
            width: 40px;
            height: 2px;
            background: linear-gradient(135deg, #06205c 0%, #0f4d84 100%);
            border-radius: 1px;
        }
        
        /* کانتینر چک‌باکس */
        .checkbox-container {
            margin-bottom: 1rem;
        }
        
        /* چک‌باکس سفارشی */
        .custom-checkbox {
            display: flex;
            align-items: center;
            cursor: pointer;
            padding: 0.75rem 1rem;
            border-radius: 12px;
            background: #ffffff;
            border: 1.5px solid #e2e8f0;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
            overflow: hidden;
        }
        
        .custom-checkbox::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(135deg, #06205c 0%, #0f4d84 100%);
            opacity: 0;
            transition: opacity 0.3s ease;
            z-index: 0;
        }
        
        .custom-checkbox:hover {
            border-color: #3b82f6;
            box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
            transform: translateY(-1px);
        }
        
        .custom-checkbox:hover::before {
            opacity: 0.05;
        }
        
        /* مخفی کردن چک‌باکس اصلی */
        .custom-checkbox input[type="checkbox"] {
            position: absolute;
            opacity: 0;
            cursor: pointer;
            height: 0;
            width: 0;
        }
        
        /* چک‌مارک سفارشی */
        .checkmark {
            position: relative;
            height: 22px;
            width: 22px;
            background: #ffffff;
            border: 2px solid #cbd5e1;
            border-radius: 6px;
            margin-left: 12px;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            flex-shrink: 0;
            z-index: 1;
        }
        
        .checkmark::after {
            content: '';
            position: absolute;
            display: none;
            left: 6px;
            top: 2px;
            width: 6px;
            height: 10px;
            border: solid white;
            border-width: 0 2px 2px 0;
            transform: rotate(45deg);
        }
        
        /* استایل چک‌باکس انتخاب شده */
        .custom-checkbox input:checked ~ .checkmark {
            background: linear-gradient(135deg, #06205c 0%, #0f4d84 100%);
            border-color: #06205c;
            box-shadow: 0 2px 8px rgba(6, 32, 92, 0.3);
        }
        
        .custom-checkbox input:checked ~ .checkmark::after {
            display: block;
        }
        
        .custom-checkbox input:checked ~ .checkbox-label {
            color: #1e293b;
            font-weight: 500;
        }
        
        /* برچسب چک‌باکس */
        .checkbox-label {
            font-size: 1rem;
            color: #475569;
            transition: all 0.3s ease;
            z-index: 1;
            position: relative;
        }
        
        /* انیمیشن برای حالت انتخاب شده */
        .custom-checkbox input:checked ~ .checkmark {
            animation: checkmarkBounce 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
        
        @keyframes checkmarkBounce {
            0% {
                transform: scale(0.8);
            }
            50% {
                transform: scale(1.1);
            }
            100% {
                transform: scale(1);
            }
        }
        
        /* افکت فوکوس برای دسترسی */
        .custom-checkbox input:focus ~ .checkmark {
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
        }
        
        /* دکمه ارسال */
        .submit-button {
            width: 100%;
            padding: 1rem;
            background: linear-gradient(135deg, #06205c 0%, #0f4d84 100%);
            color: white;
            font-weight: bold;
            font-size: 1.1rem;
            border: none;
            border-radius: 12px;
            cursor: pointer;
            transition: all 0.3s ease;
            margin-top: 1.5rem;
            box-shadow: 0 4px 12px rgba(23, 99, 159, 0.3);
        }
        
        .submit-button:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(23, 99, 159, 0.4);
        }
        
        .submit-button:disabled {
            background: #a0aec0;
            cursor: not-allowed;
            transform: none;
            box-shadow: none;
        }
        
        /* پیام خطا */
        .error {
            margin-top: 1rem;
            padding: 0.8rem;
            background-color: #fee2e2;
            color: #b91c1c;
            border-radius: 8px;
            text-align: center;
            font-size: 0.9rem;
            border-right: 4px solid #b91c1c;
        }

        .field-error {
            color: #b91c1c;
            display: block;
            margin-top: 0.35rem;
            font-size: 0.85rem;
            text-align: right;
        }
        
        /* استایل برای تاریخ‌پیکر */
        ::v-deep(.vpd-input-group) {
            width: 100%;
        }
        
        ::v-deep(.vpd-input-group input) {
            width: 100%;
            padding: 0.9rem 1.2rem;
            border: 1.5px solid #e1e5eb;
            border-radius: 12px;
            background-color: #f8f9fb;
            font-size: 1rem;
            color: #333;
        }
        
        ::v-deep(.vpd-header) {
            background: linear-gradient(135deg, #06205c 0%, #0f4d84 100%);
            color: white;
        }
        
        ::v-deep(.vpd-calendar .cell.selected) {
            background: linear-gradient(135deg, #06205c 0%, #0f4d84 100%);
            color: white;
        }
        
        /* رسپانسیو */
        @media (max-width: 576px) {
            .userform {
                margin: 0;
                border-radius: 0;
                box-shadow: none;
            }
            
            .form-card {
                padding: 0 1rem 1.5rem;
            }
            
            .form-header {
                border-radius: 0;
            }
            
            /* استایل‌های موبایل برای بخش بیماری‌ها */
            .diseases-section {
                margin: 1.5rem 0;
                padding: 1rem;
                border-radius: 12px;
            }
            
            .section-title {
                font-size: 1rem;
                margin-bottom: 1rem;
            }
            
            .custom-checkbox {
                padding: 0.6rem 0.8rem;
                border-radius: 10px;
            }
            
            .checkmark {
                height: 20px;
                width: 20px;
                margin-left: 10px;
            }
            
            .checkbox-label {
                font-size: 0.95rem;
            }
        }
        
        /* استایل‌های تبلت */
        @media (min-width: 577px) and (max-width: 768px) {
            .diseases-section {
                padding: 1.25rem;
            }
            
            .custom-checkbox {
                padding: 0.7rem 0.9rem;
            }
        }
    </style>

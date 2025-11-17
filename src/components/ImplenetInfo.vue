<!-- ImplantInfo.vue -->
<template>
  <div class="implant-form">
    <header class="top-header">
      <span><img class="header-icon" src="../assets/images/iconamoon_profile.svg" alt=""></span>
      <span class="header-title">فرم اطلاعات ایمپلنت</span>
      <span class="back-button" @click="$router.back()">←</span>
    </header>

    <div class="form-box">
      <input type="text" v-model="clinicCode" placeholder="کد مرکز درمانی" maxlength="7" @input="onClinicCodeInput" />
      <p v-if="errorMessage" class="text-red-500">{{ errorMessage }}</p>

      <!-- نام مرکز درمانی -->
      <div>
        <template v-if="clinicStore?.clinicName">
          <input type="text" :value="displayClinicName" placeholder="نام مرکز درمانی" readonly />
        </template>
        <template v-else>
          <input type="text" v-model="manualClinicName" placeholder="نام مرکز درمانی" @input="onClinicNameInput" />
        </template>
      </div>

      <!-- لیست پزشکان -->
      <div v-if="hasValidClinicCode">
        <div v-if="doctors.length > 0" class="doctor-list">
          <label>انتخاب دندانپزشک:</label>
          <select v-model="selectedDoctorId" class="doctor-select">
            <option disabled value="">یک دندانپزشک انتخاب کنید</option>
            <option v-for="doc in doctors" :key="doc.id" :value="doc.id">{{ doc.name }}</option>
          </select>
        </div>

        <div v-else>
          <input
            type="text"
            v-model="manualDoctorName"
            placeholder="نام دندانپزشک"
            @input="onDoctorNameInput"
          />
        </div>

        <p v-if="loading">در حال دریافت لیست پزشکان...</p>
      </div>
      <div v-else class="doctor-hint">برای نمایش دندانپزشکان ابتدا کد مرکز درمانی را وارد کنید</div>

      <!-- تاریخ‌ها -->
      <div class="form-group">
        <date-picker v-model="surgeryDate" type="date" format="YYYY-MM-DD" display-format="jYYYY/jMM/jDD"
          placeholder="تاریخ جراحی" auto-submit required />
      </div>
      <div class="form-group">
        <date-picker v-model="nextVisit" type="date" format="YYYY-MM-DD" display-format="jYYYY/jMM/jDD"
          placeholder="تاریخ مراجعه بعدی" auto-submit required />
      </div>

      <!-- نوع جراحی -->
      <select v-model="surgeryType" required>
        <option disabled value="">نوع جراحی</option>
        <option value="digital">ایمپلنت دیجیتال</option>
        <option value="conventional">ایمپلنت کانونشنال</option>
      </select>
      <!-- سیگار -->
      <div class="form-group">
        <label class="form-label">آیا سیگار مصرف می‌کنید؟</label>
        <div class="radio-group">
          <label class="radio-item">
            <input type="radio" name="smoking" v-model="smokingStatus" :value="true" /> بله
          </label>
          <label class="radio-item">
            <input type="radio" name="smoking" v-model="smokingStatus" :value="false" /> خیر
          </label>
        </div>
      </div>

      <!-- راهنمای LOT -->
      <!-- <p class="instruction">
        <span>لطفاً شماره </span><span class="lot-box">LOT</span><span> را از لیبل کارت گارانتی وارد کنید.</span>
      </p> -->

      <!-- کد محصول پیش‌فرض (اختیاری؛ اگر per-tooth ندهی از این استفاده می‌شود) -->
      <!-- <input type="text" v-model="defaultProductCode" placeholder="کد محصول پیش‌فرض (اختیاری)" /> -->

      <!-- نقشه‌ی کامل دندان‌ها -->
      <div class="map-wrapper">
        <h4 class="map-title">🦷 نقشه دندان‌ها (برای انتخاب کلیک کنید)</h4>
        <div class="image-wrapper">
          <img src="../assets/images/teeth.png" alt="Teeth Map" class="teeth-image" />
          <button
            v-for="t in teeth"
            :key="t.id"
            :style="{ top: t.top + '%', left: t.left + '%' }"
            :class="['tooth-btn', { active: selectedTeeth.includes(t.id) }]"
            @click="toggleTooth(t.id)"
            :title="titleForTooth(t.id, t.label)"
          >
            {{ t.label }}
          </button>
        </div>

        <!-- چیپ‌های دندان‌های انتخاب‌شده -->
        <div class="chips" v-if="selectedTeethData.length">
          <span v-for="t in selectedTeethData" :key="'chip-'+t.id" class="chip">
            دندان {{ t.label }} — {{ faLocation(t.locEnum) }}
            <button class="x" @click="toggleTooth(t.id)">×</button>
          </span>
        </div>
      </div>

      <!-- کد محصول برای هر دندان -->
      <div v-if="selectedTeethData.length" class="form-group">
        <h4 style="margin: 8px 0 4px; font-weight:600;">کد محصول برای هر دندان</h4>
              <p class="instruction">
        <span>لطفاً شماره </span><span class="lot-box">LOT</span><span> را از لیبل کارت گارانتی وارد کنید.</span>
      </p>
        <div v-for="t in selectedTeethDataSorted" :key="'row-'+t.id" class="row" style="gap:10px; align-items:center;">
          <span>دندان {{ t.label }} ({{ faLocation(t.locEnum) }}):</span>
          <input
            type="text"
            :placeholder="'کد محصول دندان ' + t.label"
            v-model="perToothCodes[t.id]"
            style="flex:1"
          />
        </div>
        <!-- <small class="muted">اگر پر نکنی، از «کد محصول پیش‌فرض» بالا استفاده می‌شود.</small> -->
      </div>
    </div>

    <div class="button-box">
      <button type="button" class="confirm-button" @click="submitForm">تایید و ادامه</button>
    </div>
    <p v-if="formError" class="form-error">{{ formError }}</p>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import DatePicker from 'vue3-persian-datetime-picker'
import { useClinicStore } from '../store/clinicStore'

/* -------------------- استورها و ورودی‌ها -------------------- */
const clinicStore = (() => {
  try { return useClinicStore() } catch { return { clinicName: '', doctorName: '', doctorId: null, clinicCode: '' } }
})()

const manualClinicName = ref('')
const manualDoctorName = ref('')
const clinicCode = ref('')
const clinicId = ref(null)
const surgeryDate = ref('')
const surgeryType = ref('')
const smokingStatus = ref('')
const nextVisit = ref('')

const defaultProductCode = ref('')        // کد محصول پیش‌فرض
const perToothCodes = reactive({})        // کد محصول به‌ازای هر دندان (کلید: id)

const doctors = ref([])
const selectedDoctorId = ref('')
const loading = ref(false)
const errorMessage = ref(null)
const formError = ref('')
const hasValidClinicCode = computed(() => clinicCode.value.trim().length === 7)

const router = useRouter()
const route = useRoute()

/* -------------------- Input Validation Functions -------------------- */
// Function to handle clinic code input - only allow numbers
function onClinicCodeInput(event) {
  const value = event.target.value
  // Remove any non-numeric characters
  const numericValue = value.replace(/[^0-9]/g, '')
  clinicCode.value = numericValue
  event.target.value = numericValue
}

// Function to handle clinic name input - only allow text (no numbers)
function onClinicNameInput(event) {
  const value = event.target.value
  // Remove any numeric characters and keep only letters, spaces, and Persian characters
  const textValue = value.replace(/[0-9]/g, '')
  manualClinicName.value = textValue
  event.target.value = textValue
}

function onDoctorNameInput(event) {
  const value = event.target.value
  const sanitized = value.replace(/[^\u0600-\u06FF\s\u200c-]/g, '')
  manualDoctorName.value = sanitized
  event.target.value = sanitized
}

/* -------------------- نقشه دندان و توابع -------------------- */
/** جدول مختصات و لیبل هر دندان (1..32) */
const teeth = [
  // Upper-Right (1–8)
  { id: 1,  label: 1, top: 3.7938,  left: 55.4335 },
  { id: 2,  label: 2, top: 5.6948,  left: 65.0733 },
  { id: 3,  label: 3, top: 9.2645,  left: 72.9832 },
  { id: 4,  label: 4, top: 14.4209, left: 78.5028 },
  { id: 5,  label: 5, top: 19.8069, left: 82.6173 },
  { id: 6,  label: 6, top: 27.3604, left: 86.0550 },
  { id: 7,  label: 7, top: 36.0038, left: 89.3077 },
  { id: 8,  label: 8, top: 44.5409, left: 90.6888 },
  // Upper-Left (9–16) (labels descending)
  { id: 9,  label: 8, top: 44.7339, left: 8.0528 },
  { id: 10, label: 7, top: 36.1781, left: 9.4157 },
  { id: 11, label: 6, top: 27.5589, left: 12.7116 },
  { id: 12, label: 5, top: 20.0085, left: 16.1036 },
  { id: 13, label: 4, top: 14.6312, left: 20.2859 },
  { id: 14, label: 3, top: 9.4608,  left: 25.7555 },
  { id: 15, label: 2, top: 5.8366,  left: 33.6290 },
  { id: 16, label: 1, top: 3.9765,  left: 43.2831 },
  // Lower-Right (17–24)
  { id: 17, label: 1, top: 96.0018, left: 56.3833 },
  { id: 18, label: 2, top: 94.1309, left: 65.9983 },
  { id: 19, label: 3, top: 90.5177, left: 73.9400 },
  { id: 20, label: 4, top: 85.3551, left: 79.4052 },
  { id: 21, label: 5, top: 80.0003, left: 83.5810 },
  { id: 22, label: 6, top: 72.4082, left: 86.9847 },
  { id: 23, label: 7, top: 63.7894, left: 90.2658 },
  { id: 24, label: 8, top: 55.2600, left: 91.6159 },
  // Lower-Left (25–32) (labels descending)
  { id: 25, label: 8, top: 55.2559, left: 9.0016 },
  { id: 26, label: 7, top: 63.7831, left: 10.3597 },
  { id: 27, label: 6, top: 72.4172, left: 13.6005 },
  { id: 28, label: 5, top: 80.0070, left: 17.0388 },
  { id: 29, label: 4, top: 85.3517, left: 21.2033 },
  { id: 30, label: 3, top: 90.5120, left: 26.6819 },
  { id: 31, label: 2, top: 94.1250, left: 34.5979 },
  { id: 32, label: 1, top: 95.9798, left: 44.2131 }
]

/** انتخاب‌ها */
const selectedTeeth = ref([]) // آرایه‌ای از id ها

function toggleTooth(id) {
  if (selectedTeeth.value.includes(id)) {
    selectedTeeth.value = selectedTeeth.value.filter(x => x !== id)
    delete perToothCodes[id]
  } else {
    selectedTeeth.value.push(id)
  }
}

/** مشتق‌سازی فک/ساید/لوکیشن استاندارد از id */
function locEnumFromId(id) {
  if (id >= 1 && id <= 8)   return 'UPPER_RIGHT'
  if (id >= 9 && id <= 16)  return 'UPPER_LEFT'
  if (id >= 17 && id <= 24) return 'LOWER_RIGHT'
  if (id >= 25 && id <= 32) return 'LOWER_LEFT'
  return ''
}
function jawFromId(id)  { return id <= 16 ? 'upper' : 'lower' }
function sideFromId(id) {
  if ((id >= 1 && id <= 8) || (id >= 17 && id <= 24)) return 'right'
  return 'left'
}
function faLocation(enumVal) {
  return {
    UPPER_RIGHT: 'فک بالا - راست',
    UPPER_LEFT:  'فک بالا - چپ',
    LOWER_RIGHT: 'فک پایین - راست',
    LOWER_LEFT:  'فک پایین - چپ'
  }[enumVal] || enumVal || '—'
}
function titleForTooth(id, label) {
  return `دندان ${label} — ${faLocation(locEnumFromId(id))}`
}

/** دیتای غنی‌شده‌ی دندان‌های انتخاب‌شده */
const selectedTeethData = computed(() => {
  return teeth
    .filter(t => selectedTeeth.value.includes(t.id))
    .map(t => ({
      id: t.id,
      label: t.label,
      locEnum: locEnumFromId(t.id),
      jaw: jawFromId(t.id),     // lower-case برای API
      side: sideFromId(t.id)    // lower-case برای API
    }))
})
const selectedTeethDataSorted = computed(() => {
  // مرتب‌سازی خوش‌خوان: بر اساس لوکیشن و سپس لیبل
  const order = { UPPER_RIGHT: 1, UPPER_LEFT: 2, LOWER_RIGHT: 3, LOWER_LEFT: 4 }
  return [...selectedTeethData.value].sort((a,b) => {
    if (order[a.locEnum] !== order[b.locEnum]) return order[a.locEnum] - order[b.locEnum]
    return a.label - b.label
  })
})

// Computed property برای نمایش نام مرکز درمانی با پیشوند "دکتر"
const displayClinicName = computed(() => {
  if(clinicStore?.clinicName.includes('کلینیک') || clinicStore?.clinicName.includes('لابراتوار') || clinicStore?.clinicName.includes('درمانگاه') || clinicStore?.clinicName.includes('دانشکده') || clinicStore?.clinicName.includes('بیمارستان') || clinicStore?.clinicName.includes('مجتمع') || clinicStore?.clinicName.includes('دندانپزشکی')) {
    return clinicStore?.clinicName
  } else {
    return `دکتر ${clinicStore.clinicName}`
  }
})

/* -------------------- پرِلود از Query (اگر از Confirm برگشتی) -------------------- */
function idFromLocAndLabel(locEnum, label) {
  const L = Number(label)
  if (locEnum === 'UPPER_RIGHT') return L                     // 1..8
  if (locEnum === 'UPPER_LEFT')  return 17 - L                // 1→16 , 8→9
  if (locEnum === 'LOWER_RIGHT') return 16 + L                // 1→17 , 8→24
  if (locEnum === 'LOWER_LEFT')  return 33 - L                // 1→32 , 8→25
  return null
}

function normalizeLocationEnum(loc) {
  if (!loc) return ''
  const s = String(loc).trim().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').toLowerCase()
  if (s.includes('بالا') || s.includes('پایین')) {
    const isUpper = s.includes('بالا')
    const isLower = s.includes('پایین')
    const isRight = s.includes('راست')
    const isLeft = s.includes('چپ')
    if (isUpper && isRight) return 'UPPER_RIGHT'
    if (isUpper && isLeft)  return 'UPPER_LEFT'
    if (isLower && isRight) return 'LOWER_RIGHT'
    if (isLower && isLeft)  return 'LOWER_LEFT'
  }
  const hasUpper = s.includes('upper')
  const hasLower = s.includes('lower')
  const hasRight = s.includes('right')
  const hasLeft = s.includes('left')
  if (hasUpper && hasRight) return 'UPPER_RIGHT'
  if (hasUpper && hasLeft)  return 'UPPER_LEFT'
  if (hasLower && hasRight) return 'LOWER_RIGHT'
  if (hasLower && hasLeft)  return 'LOWER_LEFT'
  return ''
}

function toothIdFromPayload(imp) {
  const n = Number(imp?.tooth_number)
  if (Number.isFinite(n) && n >= 1 && n <= 32) return n
  if (Number.isFinite(n) && n >= 1 && n <= 8) {
    const loc = normalizeLocationEnum(imp?.implant_location)
    return idFromLocAndLabel(loc, n)
  }
  return null
}


onMounted(() => {
  if (route.query.clinic_code) clinicCode.value = route.query.clinic_code
  if (route.query.clinic_id) clinicId.value = route.query.clinic_id
  if (route.query.surgery_date) surgeryDate.value = route.query.surgery_date
  if (route.query.surgery_type) surgeryType.value = route.query.surgery_type
  if (route.query.next_visit_date) nextVisit.value = route.query.next_visit_date
  if (route.query.smoking !== undefined) {
    smokingStatus.value = route.query.smoking === 'true' || route.query.smoking === true
  }
  clinicStore.doctorId   = clinicStore.doctorId   || route.query.doctor_id   || null
  clinicStore.clinicName = clinicStore.clinicName || route.query.clinic_name || ''
  clinicStore.doctorName = clinicStore.doctorName || route.query.doctor_name || ''

  if (route.query.implants) {
    try {
      const arr = JSON.parse(route.query.implants)
      const ids = []
      arr.forEach(imp => {
        const id = toothIdFromPayload(imp)
        if (id) {
          ids.push(id)
          perToothCodes[id] = (imp.product_code || '').trim()
        }
      })
      selectedTeeth.value = Array.from(new Set(ids.map(Number)))
    } catch (e) {
      selectedTeeth.value = []
    }
  }
})

watch(selectedDoctorId, id => {
  const doc = doctors.value.find(d => d.id === id)
  if (doc) {
    clinicStore.doctorId = doc.id
    clinicStore.doctorName = doc.name
  } else {
    clinicStore.doctorId = null
    clinicStore.doctorName = ''
  }
})

watch(clinicCode, async newVal => {
  if (newVal && newVal.length === 7) {
    loading.value = true
    errorMessage.value = null
    clinicStore.doctorId = null
    clinicStore.doctorName = ''
    selectedDoctorId.value = ''
    try {
      const res = await fetch(`https://smilecard.ir/api/patient/clinics/code/${newVal}/doctors`)
      const data = await res.json()
      if (data.success) {
        clinicStore.clinicName = data.clinic?.name || ''
        doctors.value = data.doctors || []
      } else {
        clinicStore.clinicName = ''
        doctors.value = []
        errorMessage.value = data.message || 'خطایی رخ داد'
      }
    } catch (err) {
      clinicStore.clinicName = ''
      doctors.value = []
      errorMessage.value = 'خطا در ارتباط با سرور'
      console.error('خطا در دریافت لیست پزشکان:', err)
    } finally {
      loading.value = false
    }
  } else {
    doctors.value = []
    clinicStore.clinicName = ''
    clinicStore.doctorId = null
    clinicStore.doctorName = ''
    selectedDoctorId.value = ''
    errorMessage.value = null
  }
})


async function submitForm() {
  formError.value = ''

  const trimmedClinicCode = clinicCode.value.trim()
  if (trimmedClinicCode.length !== 7) {
    formError.value = 'کد مرکز درمانی باید دقیقاً ۷ رقم باشد'
    return
  }

  const clinicNameToSend = (clinicStore?.clinicName || '').trim() || manualClinicName.value.trim()
  if (!clinicNameToSend || clinicNameToSend.length < 3) {
    formError.value = 'نام مرکز درمانی را به‌صورت کامل وارد کنید'
    return
  }

  if (doctors.value.length > 0) {
    if (!selectedDoctorId.value) {
      formError.value = 'یک دندانپزشک را از فهرست انتخاب کنید'
      return
    }
  } else {
    const trimmedDoctor = manualDoctorName.value.trim()
    if (!trimmedDoctor || trimmedDoctor.length < 3) {
      formError.value = 'نام دندانپزشک باید حداقل سه کاراکتر فارسی باشد'
      return
    }
  }

  if (!surgeryDate.value) {
    formError.value = 'تاریخ جراحی را وارد کنید'
    return
  }

  if (!nextVisit.value) {
    formError.value = 'تاریخ مراجعه بعدی را وارد کنید'
    return
  }

  if (!surgeryType.value) {
    formError.value = 'نوع جراحی را مشخص کنید'
    return
  }

  if (smokingStatus.value === '') {
    formError.value = 'وضعیت مصرف سیگار را مشخص کنید'
    return
  }

  if (!selectedTeethData.value.length) {
    formError.value = 'لطفاً حداقل یک دندان را انتخاب کنید'
    return
  }

  const implantsPayload = selectedTeethDataSorted.value.map(t => {
    const code = (perToothCodes[t.id] || defaultProductCode.value || '').trim()
    return {
      tooth_number: String(t.id),
      jaw: t.jaw,
      side: t.side,
      implant_location: t.locEnum,
      product_code: code
    }
  })

  if (implantsPayload.some(i => !i.product_code)) {
    formError.value = 'برای همه دندان‌ها کد محصول وارد کنید'
    return
  }

  const trimmedDoctorName = (clinicStore?.doctorName || '').trim() || manualDoctorName.value.trim()
  const normalizedSmoking = typeof smokingStatus.value === 'boolean' ? smokingStatus.value : smokingStatus.value === 'true'

  const meta = {
    clinic_name: clinicNameToSend,
    doctor_name: trimmedDoctorName,
    doctor_id:   clinicStore?.doctorId   || (selectedDoctorId.value || null),
    clinic_code: trimmedClinicCode,
    clinic_id:   clinicId.value,
    surgery_date: surgeryDate.value,
    surgery_type: surgeryType.value,
    smoking: normalizedSmoking,
    next_visit_date: nextVisit.value,
  }
  
  router.push({
    name: 'ImplantConfirm',
    query: {
      ...meta,
      implants: JSON.stringify(implantsPayload)
    }
  })
}
</script>

<style scoped>
.implant-form {
  direction: rtl; max-width: 480px; margin: 0 auto; padding: 16px;
  font-family: 'Vazir'; background-color: #f9f9f9;
}
.top-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 1rem 1.25rem; font-weight: bold; font-size: 1.2rem; color: #06205c;
}
.back-button { font-size: 1.5rem; color: #06205c; cursor: pointer; }
.header-title { flex: 1; margin-left: -1.5rem; margin: 20px; }
.header-icon { width: 36px; height: 36px; }

.form-box {
  display: flex; flex-direction: column; gap: 12px;
  background: rgba(255, 255, 255, 0.80);
  padding: 16px; border-radius: 16px; margin: 16px 0; border: 1px solid #ccc;
}
input, select, date-picker {
  padding: 10px; border-radius: 12px; border: 1px solid #ccc; font-size: 14px; font-family: 'Vazir'; background-color: white;
}
.confirm-button {
  background-color: #06205C; color: white; border: none; padding: 12px 20px; font-size: 16px; border-radius: 14px; cursor: pointer; font-family: 'Vazir'; margin-top: 1rem; width: 300px;
}
.confirm-button:hover { background-color: #144d84; }
.sub-label { margin: 8px 0; font-weight: 600; color: #344563; font-size: 14px; text-align: right; }

.map-wrapper { margin-top: 8px; }
.map-title { font-size: 14px; color: #005baa; margin: 6px 0 12px; }
.image-wrapper { position: relative; display: inline-block; width: 100%; max-width: 420px; }
.teeth-image { width: 100%; height: auto; display: block; }
.tooth-btn {
  position: absolute; transform: translate(-50%, -50%);
  width: 28px; height: 28px; border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #ffffff, #e6f7ff);
  border: 2px solid #0093c4;
  box-shadow: inset 0 2px 4px rgba(255,255,255,0.8), 0 2px 6px rgba(0,0,0,0.15);
  font-size: 13px; color: #005f7a; cursor: pointer; text-align: center; line-height: 24px;
  transition: transform 0.2s ease, background 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}
.tooth-btn:hover {
  transform: translate(-50%, -50%) scale(1.12);
  background: #e0f7ff;
  box-shadow: inset 0 1px 3px rgba(255,255,255,0.9), 0 4px 10px rgba(0,0,0,0.2);
  border-color: #007fa3;
}
.tooth-btn.active {
  background: #D95461; color: #ffffff; border-color: #006a90;
  box-shadow: 0 0 6px rgba(0,147,196,0.7), inset 0 2px 4px rgba(255,255,255,0.5);
}

.chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.chip {
  background: #eef7ff; color: #155E9A; border: 1px solid #cfe7ff;
  padding: 4px 8px; border-radius: 16px; font-size: 12px;
}
.chip .x { background: transparent; border: none; margin-right: 6px; cursor: pointer; font-weight: bold; color: #d33; }

.radio-group { display: flex; gap: 20px; }
.radio-item { display: flex; align-items: center; font-size: 14px; gap: 6px; cursor: pointer; }
.radio-item input[type="radio"] { accent-color: #007bff; width: 16px; height: 16px; }

.lot-box { display: inline-block; padding: 4px 12px; background-color: #f8f8f8; border: 2px solid #4CAF50; border-radius: 6px; font-weight: bold; color: #333; margin: 0 4px; font-size: 14px; }
.instruction { font-size: 12px; }

.row { display: flex; justify-content: space-between; padding: 6px 0; }
.muted { color: #888; font-size: 12px; }
.button-box { display: flex; justify-content: center; }
.doctor-list { display: flex; flex-direction: column; gap: 12px; }
.doctor-select { width: 100%; padding: 10px; border-radius: 12px; border: 1px solid #ccc; font-size: 14px; background-color: white; }
.form-error { color: #b91c1c; background-color: #fee2e2; border-right: 4px solid #b91c1c; padding: 0.75rem 1rem; border-radius: 12px; margin: 1rem 0; text-align: center; font-size: 0.95rem; }
.doctor-hint { margin-top: 0.5rem; font-size: 0.9rem; color: #64748b; }
</style>

<!-- ImplantConfirm.vue -->
<template>
  <div class="confirmation-view">
    <header class="top-header">
      <span><img class="header-icon" src="../assets/images/iconamoon_profile.svg" alt=""></span>
      <span class="header-title">مرور و تأیید اطلاعات</span>
      <span class="back-button" @click="goBack">←</span>
    </header>

    <div v-if="errorMessage" class="error-box">{{ errorMessage }}</div>

    <div class="info-box">
      <div class="row"><span>نام مرکز درمانی:</span><span>{{ meta.clinic_name }}</span></div>
      <div class="row"><span>کد مرکز درمانی:</span><span>{{ meta.clinic_code }}</span></div>
      <div class="row"><span>پزشک جراح:</span><span>{{ meta.doctor_name }}</span></div>
      <div class="row">
        <span>نوع جراحی:</span>
        <span>{{ meta.surgery_type === 'digital' ? 'ایمپلنت دیجیتال' : (meta.surgery_type === 'conventional' ? 'ایمپلنت کانونشنال' : meta.surgery_type) }}</span>
      </div>
      <div class="row"><span>تاریخ جراحی:</span><span>{{ toJalali(meta.surgery_date) }}</span></div>
      <div class="row"><span>تاریخ مراجعه بعدی:</span><span>{{ toJalali(meta.next_visit_date) }}</span></div>
      <div class="row"><span>سیگار:</span><span>{{ meta.smoking ? 'بله' : 'خیر' }}</span></div>

      <div v-for="(implant, i) in implants" :key="i" class="row">
        <span>دندان:</span>
        <span>
          {{ implant.tooth_number }}
          [{{ faLocation(implant.implant_location) }} | {{ implant.jaw }} / {{ implant.side }}]
        </span>
        <span>کد محصول: {{ implant.product_code }}</span>
      </div>
    </div>

    <div class="actions">
      <button class="confirm-button" @click="goNext" :disabled="submitting">
        {{ submitting ? 'در حال ارسال...' : 'تایید و ادامه' }}
      </button>
      <button class="edit-button" @click="goBack">ویرایش اطلاعات</button>
    </div>
  </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { ref, onMounted } from 'vue'
import axios from 'axios'
import moment from 'moment-jalaali'
import { useClinicStore } from '../store/clinicStore'

const route = useRoute()
const router = useRouter()
const clinicStore = (() => { try { return useClinicStore() } catch { return { clinicCode: '' } } })()

const errorMessage = ref(null)
const submitting = ref(false)

const meta = ref({
  clinic_name: route.query.clinic_name || '',
  clinic_code: route.query.clinic_code || '',
  doctor_name: route.query.doctor_name || '',
  doctor_id:   route.query.doctor_id   || null,
  clinic_id:   route.query.clinic_id   || null,
  surgery_date: route.query.surgery_date || null,
  surgery_type: route.query.surgery_type || '',
  smoking: route.query.smoking === 'true' || route.query.smoking === true,
  next_visit_date: route.query.next_visit_date || null,
})

const implants = ref([])

onMounted(() => {
  try { implants.value = JSON.parse(route.query.implants || '[]') } catch { implants.value = [] }
})

const faLocation = (e) => ({
  UPPER_RIGHT: 'فک بالا - راست',
  UPPER_LEFT:  'فک بالا - چپ',
  LOWER_RIGHT: 'فک پایین - راست',
  LOWER_LEFT:  'فک پایین - چپ'
}[String(e || '')] || e || '—')

moment.loadPersian({ usePersianDigits: true })
function toJalali(date) { if (!date) return '—'; return moment(date).format('jYYYY/jMM/jDD') }

function normalizeLocationEnum(loc) {
  if (!loc) return ''
  const s0 = String(loc).trim()
  const s = s0.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').toLowerCase()
  // فارسی
  if (s.includes('فک') || s.includes('بالا') || s.includes('پایین')) {
    const isUpper = s.includes('بالا'), isLower = s.includes('پایین')
    const isRight = s.includes('راست'), isLeft = s.includes('چپ')
    if (isUpper && isRight) return 'UPPER_RIGHT'
    if (isUpper && isLeft)  return 'UPPER_LEFT'
    if (isLower && isRight) return 'LOWER_RIGHT'
    if (isLower && isLeft)  return 'LOWER_LEFT'
  }
  // انگلیسی
  const hasUpper = s.includes('upper'), hasLower = s.includes('lower')
  const hasRight = s.includes('right'), hasLeft = s.includes('left')
  if (hasUpper && hasRight) return 'UPPER_RIGHT'
  if (hasUpper && hasLeft)  return 'UPPER_LEFT'
  if (hasLower && hasRight) return 'LOWER_RIGHT'
  if (hasLower && hasLeft)  return 'LOWER_LEFT'
  return ''
}
function deriveJawSide(locEnum) {
  const e = String(locEnum || '').toUpperCase()
  if (e === 'UPPER_RIGHT') return { jaw: 'upper', side: 'right' }
  if (e === 'UPPER_LEFT')  return { jaw: 'upper', side: 'left'  }
  if (e === 'LOWER_RIGHT') return { jaw: 'lower', side: 'right' }
  if (e === 'LOWER_LEFT')  return { jaw: 'lower', side: 'left'  }
  return { jaw: '', side: '' }
}

async function goNext() {
  errorMessage.value = null
  submitting.value = true

  try {
    if (!Array.isArray(implants.value) || implants.value.length === 0) {
      errorMessage.value = 'آیتمی برای ثبت وجود ندارد'
      submitting.value = false
      return
    }

    // نرمال‌سازی قبل از ارسال
    const ready = implants.value.map(raw => {
      const locEnum = normalizeLocationEnum(raw.implant_location)
      const j = (raw.jaw || '').toString().toLowerCase()
      const s = (raw.side || '').toString().toLowerCase()
      const fb = deriveJawSide(locEnum)
      return {
        ...raw,
        implant_location: locEnum || raw.implant_location,
        jaw: j || fb.jaw,
        side: s || fb.side
      }
    })

    const bad = ready.find(i => !i.implant_location || !i.jaw || !i.side || !i.product_code || !i.tooth_number)
    if (bad) {
      errorMessage.value = 'داده‌های ایمپلنت ناقص است. لطفاً برگردید و بررسی کنید.'
      submitting.value = false
      return
    }

    const results = await Promise.all(
      ready.map(imp => axios.post('https://smilecard.ir/api/patient/warranty/register-product', {
        tooth_number: String(imp.tooth_number),
        doctor_name: meta.value.doctor_name,
        surgery_date: meta.value.surgery_date,
        jaw: imp.jaw,
        side: imp.side,
        surgery_type: meta.value.surgery_type,
        product_code: imp.product_code,
        implant_location: imp.implant_location,
        doctor_id: meta.value.doctor_id,
        next_visit_date: meta.value.next_visit_date,
        clinic_code: meta.value.clinic_code || clinicStore.clinicCode || '',
        clinic_id: meta.value.clinic_id || null,
      }))
    )

    const first = results?.[0]?.data
    router.push({
      name: 'UserPanel',
      query: {
        card: first?.surgery?.implants?.[0]?.guarantee_card?.card_number,
        status: first?.surgery?.implants?.[0]?.guarantee_card?.status,
        expires_at: first?.surgery?.implants?.[0]?.guarantee_card?.expires_at,
        abutment_name: first?.abutment?.product_name
      }
    })
  } catch (error) {
    console.error('خطا در ارسال داده:', error)
    const resData = error?.response?.data
    if (resData?.errors) {
      const allErrors = []
      for (const field in resData.errors) {
        const messages = Array.isArray(resData.errors[field]) ? resData.errors[field] : [resData.errors[field]]
        messages.forEach(msg => allErrors.push(String(msg)))
      }
      errorMessage.value = allErrors.join(' ، ')
    } else {
      errorMessage.value = resData?.message || 'ارسال اطلاعات با مشکل مواجه شد'
    }
  } finally {
    submitting.value = false
  }
}

function goBack() {
  router.push({
    name: 'implant',
    query: { ...meta.value, implants: JSON.stringify(implants.value) } // همون ورودی اولیه
  })
}
</script>

<style scoped>
.confirmation-view {
  direction: rtl; max-width: 480px; margin: 0 auto; padding: 16px;
  text-align: center; font-family: 'Vazir'; background: #f9f9f9;
}
.top-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 1rem 1.25rem; font-weight: bold; font-size: 1.2rem; color: #06205c;
}
.back-button { font-size: 1.5rem; color: #06205c; cursor: pointer; }
.header-title { flex: 1; margin-left: -1.5rem; margin: 20px; }
.header-icon { width: 36px; height: 36px; }

.info-box {
  background: #fff; border: 1px solid #e5e5e5; border-radius: 12px;
  padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.04);
}
.row {
  display: flex; justify-content: space-between; align-items: center;
  padding: 10px 0; font-size: 14px; border-bottom: 1px solid #f0f0f0;
}
.row:last-child { border-bottom: none; }
.row span:first-child { font-weight: bold; color: #083d77; min-width: 120px; }
.row span:nth-child(2), .row span:nth-child(3) { color: #444; text-align: left; }

.actions { display: flex; justify-content: center; gap: 12px; margin-top: 24px; }
.confirm-button, .edit-button {
  padding: 12px 20px; font-size: 16px; border-radius: 8px; cursor: pointer;
  font-family: 'Vazir', sans-serif; min-width: 140px; transition: background 0.2s, color 0.2s;
}
.confirm-button { background-color: #061E5A; color: #fff; border: none; }
.confirm-button:hover { background-color: #144d84; }
.edit-button { background: #fff; color: #1e5fa3; border: 2px solid #1e5fa3; }
.edit-button:hover { background: #e6f0fa; }

.error-box {
  margin: 12px 0; padding: 10px 14px; background: #ffe6e6;
  border: 1px solid #e0a1a1; border-radius: 8px; color: #d93025; font-size: 14px;
}
</style>

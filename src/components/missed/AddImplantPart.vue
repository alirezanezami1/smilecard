<template>
  <div class="add-part-root">
    <header class="top-header">
      <span class="left">
        <!-- <img class="header-icon" src="../assets/images/teethicon.png" alt=""> -->
      </span>
      <span class="header-title">افزودن قطعه به ایمپلنت</span>
      <span class="back-button" @click="$router.back()">←</span>
    </header>

    <div class="form-box">
      <div class="segmented">
        <button
          :class="['seg-btn', partType === 'fixture' ? 'active' : '']"
          @click="partType = 'fixture'"
          type="button"
        >فیکسچر</button>
        <button
          :class="['seg-btn', partType === 'abutment' ? 'active' : '']"
          @click="partType = 'abutment'"
          type="button"
        >اباتمنت</button>
      </div>

      <!-- فیلدهای مشترک -->
      <input type="text" v-model.trim="form.product_name" placeholder="نام محصول" />
      <input type="text" v-model.trim="form.lot_number" placeholder="سری ساخت, Lot Number" />

      <!-- تاریخ, ذخیره میلادی, نمایش جلالی -->
      <div class="form-group">
        <date-picker
          v-model="formDate"
          type="date"
          format="YYYY-MM-DD"
          display-format="jYYYY/jMM/jDD"
          :locale="'fa'"
          :display-persian-digit="true"
          placeholder="تاریخ ثبت"
          auto-submit
          required
        />
      </div>

      <!-- فیلدهای مخصوص فیکسچر -->
      <template v-if="partType === 'fixture'">
        <input type="text" v-model.trim="form.type" placeholder="نوع فیکسچر, مثلا tapered" />
        <input type="text" v-model.trim="form.position" placeholder="محل قطعه, مثلا front" />
      </template>

      <!-- فیلدهای مخصوص اباتمنت -->
      <template v-else>
        <input type="text" v-model.trim="form.type" placeholder="نوع اباتمنت, مثلا straight" />
        <input type="text" v-model.trim="form.position" placeholder="محل قطعه, مثلا Upper Left" />
        <input type="number" step="0.01" v-model.number="form.torque" placeholder="گشتاور, نیوتن متر" />
        <input type="url" v-model.trim="form.label_image" placeholder="آدرس تصویر لیبل, اختیاری" />
      </template>

      <div class="actions">
        <button class="save-btn" :disabled="loading" @click="submit">
          {{ loading ? 'در حال ثبت' : 'ثبت قطعه' }}
        </button>
        <div v-if="err" class="error">{{ err }}</div>
        <div v-if="ok" class="ok">با موفقیت ثبت شد</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DatePicker from 'vue3-persian-datetime-picker'
import moment from 'moment-jalaali'

moment.loadPersian({ usePersianDigits: true })

const route = useRoute()
const router = useRouter()

const implantId = Number(route.params.implantId)

// نوع قطعه, پیش فرض فیکسچر
const partType = ref('fixture')

// تاریخ برای ویجت, میلادی
const formDate = ref('')

// مدل داده
const form = reactive({
  product_name: '',
  lot_number: '',
  type: '',
  position: '',
  torque: null,         // فقط برای اباتمنت
  label_image: '',      // فقط برای اباتمنت
  creation_date: '',    // فقط برای فیکسچر طبق نمونه API
})

// همگام سازی creation_date با formDate
watch(formDate, v => {
  // v میلادی به فرمت YYYY-MM-DD است
  form.creation_date = v || ''
})

const loading = ref(false)
const err = ref('')
const ok = ref(false)

// ارسال به API
const BASE = 'https://smilecard.ir'

async function submit() {
  err.value = ''
  ok.value = false

  // اعتبار حداقلی
  if (!form.product_name || !form.lot_number) {
    err.value = 'نام محصول و سری ساخت را وارد کنید'
    return
  }
  if (partType.value === 'fixture' && !form.creation_date) {
    err.value = 'تاریخ ثبت فیکسچر را وارد کنید'
    return
  }

  loading.value = true
  try {
    const token =
      localStorage.getItem('access_token') ||
      localStorage.getItem('token') ||
      ''

    // انتخاب اندپوینت بر اساس نوع
    const url =
      partType.value === 'fixture'
        ? `${BASE}/api/patient/implants/${implantId}/fixtures`
        : `${BASE}/api/patient/implants/${implantId}/abutments`

    // ساخت بدنه بر اساس نوع
    const body =
      partType.value === 'fixture'
        ? {
            product_name: form.product_name,
            lot_number: form.lot_number,
            type: form.type || null,
            position: form.position || null,
            creation_date: form.creation_date, // YYYY-MM-DD
          }
        : {
            product_name: form.product_name,
            lot_number: form.lot_number,
            type: form.type || null,
            position: form.position || null,
            torque: form.torque ?? null,
            label_image: form.label_image || null,
          }

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(body),
    })

    const raw = await res.text()
    let json = null
    try { json = JSON.parse(raw) } catch {}

    if (!res.ok) {
      const msg =
        json?.message ||
        json?.error ||
        raw ||
        'خطا در ثبت اطلاعات'
      throw new Error(msg)
    }

    ok.value = true

    // بازگشت به صفحه گارانتی همان ایمپلنت
    // اگر صفحه مقصد همان لیست فعلی است, back کافی است
    // اگر صفحه اختصاصی دارد, مسیر را تغییر بده
    setTimeout(() => {
      // برگشت به قبلی
      router.back()
      // یا مثلا, router.replace({ name: 'WarrantyList' })
      // یا مثلا, router.replace(`/warranty/${implantId}/edit`)
    }, 600)
  } catch (e) {
    err.value = e.message || 'خطای ناشناخته'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.add-part-root {
  direction: rtl;
  max-width: 420px;
  margin: 0 auto;
  padding: 16px;
  font-family: 'Vazirmatn', Vazir, Arial, sans-serif;
  background: #f7f9fc;
}

.top-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #06205c;
  font-weight: 700;
  font-size: 1.1rem;
  padding: 12px 8px;
}

.header-icon {
  width: 32px;
  height: 32px;
}

.header-title {
  flex: 1;
  text-align: center;
}

.back-button {
  font-size: 1.4rem;
  color: #06205c;
  cursor: pointer;
}

.form-box {
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: rgba(255,255,255,0.9)
  ;
  padding: 16px;
  border-radius: 14px;
  margin-top: 12px;
  border: 1px solid #e5e7eb;
}

.segmented {
  display: flex;
  gap: 8px;
  background: #eef2f7;
  border-radius: 10px;
  padding: 6px;
}

.seg-btn {
  flex: 1;
  background: transparent;
  border: none;
  border-radius: 8px;
  padding: 8px 10px;
  cursor: pointer;
  font-weight: 600;
  color: #1f2a37;
}

.seg-btn.active {
  background: #06205c;
  color: #fff;
}

input,
select,
date-picker {
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #cfd6e0;
  font-size: 14px;
  background: #fff;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.actions {
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.save-btn {
  background: #1e5fa3;
  color: #fff;
  border: none;
  padding: 12px 16px;
  border-radius: 12px;
  font-weight: 700;
  cursor: pointer;
}

.error {
  color: #b91c1c;
  font-size: 13px;
}

.ok {
  color: #059669;
  font-size: 13px;
}
</style>

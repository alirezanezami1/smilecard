<template>
  <div class="step-screen">
    <img src="../../assets/images/logo-blue.png" class="logo" alt="logo" />
    <h2 class="title">کد تأیید را وارد کنید</h2>
    <p class="subtitle">کد پیامک‌شده به شماره موبایل شما</p>

    <div class="otp-inputs">
      <input
        v-for="(_, index) in otp"
        :key="index"
        :value="otp[index]"
        maxlength="1"
        class="otp-box"
        type="text"
        ref="otpInputs"
        inputmode="numeric"
        pattern="[0-9]*"
        autocomplete="one-time-code"
        name="one-time-code"
        enterkeyhint="done"
        @input="handleInput(index, $event)"
        @keydown="handleKeydown(index, $event)"
        @paste="handlePaste($event)"
        @focus="selectIfFilled(index)"
      />
    </div>

    <button
      class="main-button"
      :disabled="loading"
      @click="submit"
    >
      <span v-if="!loading">تایید کد</span>
      <span v-else>در حال بررسی...</span>
    </button>

    <p class="error" v-if="error">{{ error }}</p>
    <p class="resend" v-if="timer > 0">ارسال مجدد کد در {{ timerDisplay }}</p>

<button
  v-else
  class="resend-button"
  @click="resendCode"
  :disabled="loading"
>
  ارسال مجدد کد
</button>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { useAuthStore } from '../../store/auth'
import { storeToRefs } from 'pinia'

// store و router
const router = useRouter()
const auth   = useAuthStore()
const { mobile, nationalCode } = storeToRefs(auth)

// state
const OTP_LENGTH = 5
const otp      = ref(Array(OTP_LENGTH).fill(''))
const loading  = ref(false)
const error    = ref('')
const timer    = ref(58)
let timerInterval = null
const otpInputs = ref([]) // refs to inputs

// computed
const timerDisplay = computed(() => {
  const m = Math.floor(timer.value / 60)
  const s = timer.value % 60
  return `${m}:${s < 10 ? '0'+s : s}`
})

// lifecycle
function startTimer() {
  timerInterval = setInterval(() => {
    if (timer.value > 0) timer.value--
    else clearInterval(timerInterval)
  }, 1000)
}

onMounted(() => {
  startTimer()
  // فوکوس روی اولین باکس خالی
  nextTick(() => focusIndex(firstEmptyIndex()))
  // تلاش برای فعال‌سازی Web OTP در دستگاه‌های پشتیبانی‌شده
  startWebOtp()
})

onBeforeUnmount(() => clearInterval(timerInterval))

// helpers
function firstEmptyIndex() {
  return otp.value.findIndex(d => d === '')
}

function focusIndex(i) {
  const nodes = otpInputs.value?.length ? otpInputs.value : document.querySelectorAll('.otp-box')
  if (nodes && nodes[i]) nodes[i].focus()
}

function selectIfFilled(index) {
  const el = otpInputs.value[index]
  if (el && el.value) el.select()
}

function clearOtp() {
  otp.value = Array(OTP_LENGTH).fill('')
  nextTick(() => focusIndex(0))
}

// ورودی عددی و حرکت به بعدی, به علاوه ارسال خودکار وقتی همه پر شد
function handleInput(index, e) {
  const v = (e.target.value || '').replace(/[^0-9]/g, '')
  otp.value[index] = v.slice(-1) // فقط آخرین رقم
  if (v && index < OTP_LENGTH - 1) {
    focusIndex(index + 1)
  }
  if (otp.value.every(d => d !== '')) {
    submit()
  }
}

// پاک کردن درست با Backspace و همچنین ناوبری با کلیدها
function handleKeydown(index, e) {
  const key = e.key

  if (key === 'Backspace') {
    e.preventDefault()
    if (otp.value[index]) {
      // اگر داخل همین باکس مقداری هست, همان را پاک کن
      otp.value[index] = ''
    } else if (index > 0) {
      // اگر خالی بود, برو به قبلی و آن را هم خالی کن
      focusIndex(index - 1)
      otp.value[index - 1] = ''
    }
    return
  }

  if (key === 'Delete') {
    e.preventDefault()
    otp.value[index] = ''
    return
  }

  if (key === 'ArrowLeft') {
    e.preventDefault()
    if (index > 0) focusIndex(index - 1)
    return
  }

  if (key === 'ArrowRight') {
    e.preventDefault()
    if (index < OTP_LENGTH - 1) focusIndex(index + 1)
    return
  }
}

// پشتیبانی از Paste برای چسباندن کل کد یکجا
function handlePaste(e) {
  const paste = (e.clipboardData || window.clipboardData).getData('text') || ''
  const digits = paste.replace(/\D/g, '').slice(0, OTP_LENGTH).split('')
  if (!digits.length) return
  e.preventDefault()
  for (let i = 0; i < OTP_LENGTH; i++) {
    otp.value[i] = digits[i] || ''
  }
  const empty = firstEmptyIndex()
  if (empty === -1) submit()
  else focusIndex(empty)
}

// Web OTP API, خواندن خودکار پیامک
async function startWebOtp() {
  try {
    if (!('OTPCredential' in window) || !navigator.credentials) return
    // فقط در secure context کار می‌کند
    const ac = new AbortController()
    // اگر کاربر صفحه را ترک کند, درخواست را لغو کن
    window.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') ac.abort()
    })
    const cred = await navigator.credentials.get({
      otp: { transport: ['sms'] },
      signal: ac.signal
    })
    const code = cred?.code?.toString?.() || ''
    if (code) {
      // اگر کد طول بیشتری داشت, فقط به اندازه OTP_LENGTH بگیر
      const digits = code.replace(/\D/g, '').slice(0, OTP_LENGTH).split('')
      for (let i = 0; i < OTP_LENGTH; i++) {
        otp.value[i] = digits[i] || ''
      }
      nextTick(() => {
        const empty = firstEmptyIndex()
        if (empty === -1) submit()
        else focusIndex(empty)
      })
    }
  } catch (e) {
    // خواندن خودکار اختیاری است, خطا را نادیده می‌گیریم
    // console.debug('Web OTP error', e)
  }
}

// ارسال
async function submit() {
  const code = otp.value.join('')
  if (code.length !== OTP_LENGTH) {
    error.value = 'لطفاً کد کامل را وارد کنید.'
    return
  }

  loading.value = true
  error.value   = ''

  try {
    const payload = {
      mobile: mobile.value,
      national_code: nationalCode.value,
      agreed_to_terms: true,
      code
    }

    // اگر baseURL دارید, از axios.defaults.baseURL استفاده کنید, اینجا لازم نبود
    const { data, status } = await axios.post(
      'https://smilecard.ir/api/patient/verify-otp',
      payload
    )

    if (status === 200 && data.access_token) {
      auth.setAuth(data.access_token, data.user)
      const isReturningUser = !!data.user.first_name && !!data.user.last_name && !!data.user.agreed_to_terms
      if (isReturningUser) {
        router.push('/user-panel')
      } else {
        router.push('/dashboard')
      }
    } else {
      error.value = data.message || 'کد وارد شده اشتباه است.'
      clearOtp()
    }
  } catch (err) {
    error.value = err.response?.data?.message
      || 'خطایی در ارتباط با سرور رخ داد. لطفاً دوباره تلاش کنید.'
    clearOtp()
  } finally {
    loading.value = false
  }
}

async function resendCode() {
  try {
    loading.value = true
    error.value = ''

    const payload = {
      mobile: mobile.value,
      national_code: nationalCode.value,
    }

    // درخواست ارسال مجدد کد
    await axios.post('https://smilecard.ir/api/patient/request-otp', payload)

    // ریست کردن تایمر و otp
    clearOtp()
    timer.value = 58
    startTimer()
  } catch (err) {
    error.value = err.response?.data?.message || 'خطا در ارسال مجدد کد.'
  } finally {
    loading.value = false
  }
}

</script>

<style scoped>
.step-screen {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #f9f9f9;
  padding: 24px;
  text-align: center;
  direction: rtl;
}

.title {
  font-size: 20px;
  color: #06205c;
  margin-bottom: 8px;
}

.subtitle {
  font-size: 14px;
  color: #555;
  margin-bottom: 24px;
}

.otp-inputs {
  display: flex;
  flex-direction: row-reverse;
  gap: 12px;
  margin-bottom: 16px;
}

.otp-box {
  width: 48px;
  height: 56px;
  text-align: center;
  font-size: 24px;
  border: 1px solid #ccc;
  border-radius: 8px;
  direction: ltr;
}

.main-button {
  background-color: #06205c;
  color: white;
  border: none;
  padding: 14px;
  font-size: 15px;
  border-radius: 8px;
  width: 90%;
  max-width: 300px;
  cursor: pointer;
  font-family: 'Vazir';
}

.main-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error {
  color: #c00;
  margin-top: 12px;
  font-size: 14px;
}

.resend {
  font-size: 13px;
  color: #888;
  margin-top: 16px;
}

.logo {
  width: 200px;
  margin-bottom: 24px;
}

.resend-button {
  background: none;
  border: none;
  color: #06205c;
  font-size: 14px;
  margin-top: 16px;
  cursor: pointer;
  text-decoration: underline;
}
.resend-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

</style>

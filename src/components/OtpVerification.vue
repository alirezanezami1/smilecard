<template>
  <div class="step-screen">
    <!-- لوگو و متن خوش‌آمد -->
    <div class="logofont">
      <img src="../../src/assets/images/logo-blue.svg" class="logo" alt="logo" />
      <!-- <p class="welcome-text">
        تأیید شماره همراه<br />
        <strong>کد یکبار مصرف</strong>
      </p> -->
    </div>

    <!-- نمایش شماره موبایل -->
    <p class="subtitle">لطفا کد ارسالی به شماره</p>
    <p class="phone-number">{{ formattedPhoneNumber }}</p>
    <p class="subtitle">را وارد نمایید</p>

    <!-- فرم وارد کردن کد ۶ رقمی -->
    <form class="otp-form" @submit.prevent="verifyOtp">
      <div class="otp-inputs">
        <input
          v-for="i in 5"
          :key="i"
          v-model="otp[i - 1]"
          type="text"
          maxlength="1"
          @keydown="handleOtpKeyDown($event, i - 1)"
          @input="handleOtpInput($event, i - 1)"
          ref="otpInputs"
        />
      </div>

      <!-- ارسال مجدد -->
      <div class="otp-resend">
        <span v-if="countdown > 0" class="subtitle">ارسال مجدد کد پس از {{ countdown }} ثانیه</span>
        <button
          v-else
          type="button"
          @click="resendOtp"
          class="resend-button"
        >
          ارسال مجدد کد
        </button>
      </div>

      <!-- دکمه تایید -->
      <button class="main-button" style="margin-top: 30px;" type="submit" :disabled="isLoading || !isOtpComplete">
        <span v-if="isLoading" class="button-loading">
          <span class="spinner"></span>
          در حال بررسی...
        </span>
        <span v-else>تأیید و ادامه</span>
      </button>
    </form>
  </div>
</template>

<script>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '../store/auth'
import { useRegistrationStore } from '../store/registration'
import axios from 'axios'

export default {
  name: 'OtpVerification',
  setup() {
    const router = useRouter()
    const otp = ref(Array(5).fill(''))
    const isLoading = ref(false)
    const countdown = ref(60)
    const otpInputs = ref([])

    const authStore = useAuthStore()
    const regStore = useRegistrationStore()
    const { userData } = storeToRefs(regStore)

    // اگر داده‌ها نباشه برگرد به ثبت‌نام
    if (!userData.value) {
      router.push('/register')
      return
    }

    const phoneNumber = userData.value.mobile
    const nCode = userData.value.national_code

    const formattedPhoneNumber = computed(() => {
      return `+98 ${phoneNumber.slice(1, 4)} ${phoneNumber.slice(4, 7)} ${phoneNumber.slice(7)}`
    })

    const isOtpComplete = computed(() => otp.value.every(digit => digit !== ''))

    const handleOtpKeyDown = (e, index) => {
      if (e.key === 'Backspace' && !otp.value[index] && index > 0) {
        otpInputs.value[index - 1].focus()
      }
    }

    const handleOtpInput = (e, index) => {
      if (e.target.value && index < 4) {
        otpInputs.value[index + 1].focus()
      }
    }

    const verifyOtp = async () => {
      isLoading.value = true
      try {
        const otpCode = otp.value.join('')

        const response = await axios.post('https://smilecard.ir/api/patient/verify-otp', {
          mobile: phoneNumber,
          national_code: nCode,
          agreed_to_terms: true,
          code: otpCode
        })

        const { access_token, user } = response.data
        authStore.setAuth(access_token, user)

        router.push('/user-info-1')
      } catch (error) {
        alert(error.response?.data?.message || 'کد تأیید نامعتبر است')
        otp.value = Array(5).fill('')
        otpInputs.value[0].focus()
      } finally {
        isLoading.value = false
      }
    }

    const resendOtp = () => {
      countdown.value = 60
      alert('کد جدید ارسال شد!')
    }

    let timer
    onMounted(() => {
      otpInputs.value[0].focus()
      timer = setInterval(() => {
        if (countdown.value > 0) countdown.value--
      }, 1000)
    })

    onUnmounted(() => clearInterval(timer))

    return {
      otp,
      isLoading,
      countdown,
      otpInputs,
      formattedPhoneNumber,
      isOtpComplete,
      handleOtpKeyDown,
      handleOtpInput,
      verifyOtp,
      resendOtp
    }
  }
}

</script>

<style scoped>
.step-screen {
  min-height: 100vh;
  background-color: #f3f4f6;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 1rem;
  text-align: center;
}

.logofont {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 1.5rem;
}

.logo {
  height: 120px;
  margin-top: 2.5rem;
  margin-bottom: 1rem;
}

.welcome-text {
  font-size: 1.2rem;
  line-height: 1.6;
  color: #1f2937;
}

.subtitle {
  color: #06205c;
  font-size: 0.95rem;
  margin-bottom: 0.5rem;
}

.phone-number {
  font-size: 1.1rem;
  font-weight: 600;
  color: #06205c;
  /* margin-bottom: 1.5rem; */
  direction: ltr;
}

.otp-form {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}

.otp-inputs {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  direction: ltr;
}

.otp-inputs input {
  width: 2.5rem;
  height: 3rem;
  text-align: center;
  font-size: 1.4rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  background-color: white;
  font-family: inherit;
}

.otp-inputs input:focus {
  outline: none;
  border-color: #06205c;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.25);

}

.otp-resend {
  font-size: 0.875rem;
  color: #6b7280;
}

.resend-button {
  background: none;
  border: none;
  color: #06205c;
  cursor: pointer;
  font-size: 0.875rem;
}

.resend-button:hover {
  text-decoration: underline;
}

.main-button {
  width: 100%;
  max-width: 300px;
  padding: 0.75rem;
  background-color: #06205c;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
  font-family: Vazir, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
}

.main-button:hover {
  background-color: #06205c;
}

.main-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.button-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.button-loading .spinner {
  width: 1.25rem;
  height: 1.25rem;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>

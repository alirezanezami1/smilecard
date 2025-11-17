<template>
  <div class="step-screen">
    <div class="logofont">
      <img src="../../assets/images/logo-blue.png" class="logo" alt="logo" />
      <p class="welcome-text">به خانواده بزرگ دایو پارس<br /><strong>خوش آمدید!</strong></p>
    </div>
    <p class="subtitle"></p>

    <div class="phonebox">
      <label for="mobile">شماره همراه</label>
      <div style="display: flex; justify-content: center; width: 300px; margin:12px;">
        <input id="mobile" class="input" v-model="mobile" maxlength="11" inputmode="numeric"
          @input="mobile = mobile.replace(/[^0-9]/g, '')" placeholder="مثلاً 09123456789" />
      </div>
      <label for="nationalCode">کد ملی</label>
      <div style="display: flex; justify-content: center; width: 300px; margin:12px;">
        <input
          id="nationalCode"
          class="input"
          v-model="nationalCode"
          maxlength="10"
          type="text"
          inputmode="numeric"
          @input="nationalCode = nationalCode.replace(/[^0-9]/g, '')"
          placeholder="مثلاً 0010111111"
        />
      </div>
      <div class="error" v-if="mobile && (!isMobileValid || !isNcodeValid)">
        شماره موبایل یا کد ملی اشتباه وارد شده است.
      </div>
    </div>

    <button class="main-button" style="margin-top: 10px;" @click="requestOtp">
      ورود به حساب کاربری
    </button>
    <!-- <a class="termlink" ref="مطالعه قوانین و مقررات" @click="$router.push('/terms')">مطالعه قوانین و مقررات </a> -->
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { defineEmits } from 'vue'
import axios from 'axios'
import { useAuthStore } from '../../store/auth'

const emit = defineEmits(['next'])
const auth = useAuthStore()

const mobile = ref('')
const nationalCode = ref('')


const isMobileValid = computed(() => mobile.value.length === 11 && /^09\d{9}$/.test(mobile.value))
const isNcodeValid  = computed(() => nationalCode.value.length === 10)

async function requestOtp() {
  if (mobile.value.length !== 11) {
    alert('شماره موبایل باید ۱۱ رقم باشد.')
    return
  }



  try {
        const payload = {
      mobile: mobile.value,
      national_code: nationalCode.value
    }

    console.log('sending payload', payload)
    const baseUrl = import.meta.env.VITE_BASE_URL || ''
    const { data, status } = await axios.post(
      `https://smilecard.ir/api/patient/request-otp`,
      payload
    )
    console.log(mobile.value, nationalCode.value)
        console.log('sending payload', payload)

    if (status === 200) {
    auth.setCredentials(mobile.value, nationalCode.value)
      console.log('OTP Requested:', data)
      emit('next')
    } else {
      throw new Error(data.message || 'خطا در ارسال کد')
    }
  } catch (err) {
    alert('خطا: ' + (err.response?.data?.message || err.message))
  }
}
</script>


<style scoped>
.step-screen {
  display: flex;
  flex-direction: column;
  /* justify-content: center; */
  align-items: center;
  height: 100vh;
  background: #f9f9f9;
  padding: 24px;
  text-align: center;
}

.logo {
  width: 150px;
  margin-bottom: 24px;
}

.title {
  font-size: 20px;
  color: #06205c;
  margin-bottom: 12px;
}

.subtitle {
  font-size: 14px;
  color: #555;
  margin-bottom: 24px;
}

label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}

.input {
  width: 90%;
  max-width: 300px;
  padding: 12px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 8px;
  margin-bottom: 8px;
  direction: ltr;
  text-align: left;
  font-family: 'Vazir';
}

.error {
  color: red;
  font-size: 13px;
  margin-bottom: 16px;
}

.main-button {
  background-color: #06205c;
  color: white;
  border: none;
  padding: 12px;
  font-size: 15px;
  border-radius: 8px;
  width: 90%;
  max-width: 300px;
  cursor: pointer;
  font-family: 'Vazir';
}

.logofont {
  margin-bottom: 20px;
  margin-top: 100px;
}

.welcome-text {
  font-size: 16px;
  color: #0f4473;
  margin-bottom: 40px;
  line-height: 1.8;
}

.termlink {
  font-family: 'Vazir';
  font-size: small;
  margin: 10px;
  color: #06205c;
}
</style>

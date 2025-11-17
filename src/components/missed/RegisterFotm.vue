<template>
    <div class="step-screen">
      <div class="logofont">
        <img src="../../assets/images/logo-blue.png" class="logo" alt="logo" />
        <p class="welcome-text">به خانواده بزرگ دایو پارس<br /><strong>خوش آمدید!</strong></p>
      </div>
  
      <form class="form" @submit.prevent="submitForm">
        <label for="nationalCode">کد ملی</label>
        <input
          id="nationalCode"
          v-model="nationalCode"
          maxlength="10"
          inputmode="numeric"
          placeholder="مثلاً 1234567890"
          @input="nationalCode = nationalCode.replace(/[^0-9]/g, '')"
          class="input"
        />
        <div class="error" v-if="nationalCode && nationalCode.length !== 10">
          کد ملی باید ۱۰ رقم باشد
        </div>
  
        <label for="mobile">شماره همراه</label>
        <input
          id="mobile"
          v-model="mobile"
          maxlength="11"
          inputmode="numeric"
          placeholder="مثلاً 09123456789"
          @input="mobile = mobile.replace(/[^0-9]/g, '')"
          class="input"
        />
        <div class="error" v-if="mobile && mobile.length !== 11">
          شماره موبایل باید ۱۱ رقم باشد
        </div>
  
        <!-- <div class="terms">
          <input type="checkbox" id="terms" v-model="accepted" />
          <label for="terms">
            قوانین و مقررات را خوانده‌ام و قبول دارم.
          </label>
        </div> -->
  
<button
  class="main-button"
  type="button"
  @click="goToTerms"
>
  مطالعه قوانین و مقررات
</button>

      </form>
    </div>
  </template>
  
<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useRegistrationStore } from '../../store/registration'  // مسیر را مطابق پروژه بگذار

export default {
  name: 'RegisterForm',
  setup() {
    const nationalCode = ref('')
    const mobile = ref('')
    const router = useRouter()
    const regStore = useRegistrationStore()

    const goToTerms = () => {
      if (nationalCode.value.length !== 10 || mobile.value.length !== 11) {
        alert('لطفاً کد ملی و شماره موبایل را به‌درستی وارد کنید')
        return
      }

      regStore.setUserData({
        national_code: nationalCode.value,
        mobile: mobile.value
      })

      router.push('/terms')
    }

    return { nationalCode, mobile, goToTerms }
  }
}
</script>


  
  <style scoped>
.step-screen {
  min-height: 100vh;
  background-color: #f9f9f9;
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
    height: 100px;
    margin-bottom: 1rem;
    margin-top: 2.5rem;
}

.welcome-text {
  font-size: 1.2rem;
  line-height: 1.6;
  color: #06205c;
}

.subtitle {
  color: #6b7280;
  font-size: 0.95rem;
  margin-bottom: 0.5rem;
}

.form {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 300px;
}

.input {
  width: 100%;
  padding: 0.75rem;
  font-size: 1rem;
  margin-bottom: 0.5rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  background-color: white;
  text-align: center;
  font-family: Vazir, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
}

.input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.25);
}

.error {
  color: #dc2626;
  font-size: 0.85rem;
  margin-bottom: 0.75rem;
  text-align: right;
  width: 100%;
}

.terms {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.5rem;
  margin: 1rem 0;
  font-size: 0.9rem;
  color: #374151;
  width: 100%;
  text-align: right;
}

.terms input[type="checkbox"] {
  accent-color: #3b82f6;
  width: 18px;
  height: 18px;
}

.main-button {
  width: 100%;
  padding: 0.75rem;
  background-color: #06205c;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
  margin: 20px;
  font-family: 'Vazirmatn';
}

.main-button:hover {
  background-color: #06205c;
}

.main-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>

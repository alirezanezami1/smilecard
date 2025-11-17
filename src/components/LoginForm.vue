<template>
  <div class="login-container">
    <div class="login-card">
      <div class="login-header">
        <h2>ورود به حساب کاربری</h2>
      </div>
      
      <form class="login-form" @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="nationalCode">کد ملی</label>
          <input
            id="nationalCode"
            v-model="nationalCode"
            type="text"
            maxlength="10"
            placeholder="مثال: 1234567890"
            required
          />
          <span class="form-hint">کد ملی باید 10 رقم باشد</span>
        </div>

        <div class="form-group">
          <label for="phoneNumber">شماره همراه</label>
          <div class="phone-input">
            <span class="prefix">+98</span>
            <input
              id="phoneNumber"
              v-model="phoneNumber"
              type="tel"
              maxlength="11"
              placeholder="مثال: 9123456789"
              required
            />
          </div>
          <span class="form-hint">شماره همراه باید با 09 شروع شود</span>
        </div>

        <button type="submit" :disabled="isLoading">
          <span v-if="isLoading" class="button-loading">
            <span class="spinner"></span>
            در حال ارسال...
          </span>
          <span v-else>دریافت کد تأیید</span>
        </button>
      </form>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

export default {
  name: 'LoginForm',
  setup() {
    const nationalCode = ref('')
    const phoneNumber = ref('')
    const isLoading = ref(false)
    const router = useRouter()

    const handleLogin = async () => {
      isLoading.value = true
      
      // اعتبارسنجی
      if (!/^\d{10}$/.test(nationalCode.value)) {
        alert('کد ملی باید 10 رقم باشد')
        isLoading.value = false
        return
      }

      if (!/^09\d{9}$/.test(phoneNumber.value)) {
        alert('شماره همراه باید با 09 شروع شود و 11 رقم باشد')
        isLoading.value = false
        return
      }

      // شبیه‌سازی ارسال به سرور
      try {
        await new Promise(resolve => setTimeout(resolve, 1500))
        router.push('/otp')
      } catch (error) {
        console.error('Login error:', error)
        alert('خطا در ارتباط با سرور')
      } finally {
        isLoading.value = false
      }
    }

    return {
      nationalCode,
      phoneNumber,
      isLoading,
      handleLogin
    }
  }
}
</script>

<style scoped>
.login-container {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  overflow-y: auto;
}

.login-card {
  width: 100%;
  max-width: 24rem;
  background-color: white;
  border-radius: 0.75rem;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.login-header {
  background-color: #3b82f6;
  padding: 1.5rem;
  text-align: center;
}

.login-header h2 {
  color: white;
  font-size: 1.25rem;
  font-weight: bold;
  margin: 0;
}

.login-form {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
align-items: center;
}

.form-group label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

.form-group input {
  width: 75%;
  padding: 0.75rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 1rem;
  direction: rtl;
  font-family: Vazir, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
}

.form-group input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
}

.phone-input {
  position: relative;
}

.phone-input .prefix {
  position: absolute;
  left: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  color: #6b7280;
}

.phone-input input {
  padding-left: 2.5rem;
}

.form-hint {
  font-size: 0.75rem;
  color: #6b7280;
}

button {
  width: 100%;
  padding: 0.75rem;
  background-color: #3b82f6;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 500;
  font-family: Vazir, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  cursor: pointer;
  transition: background-color 0.2s;
}

button:hover {
  background-color: #2563eb;
}

button:disabled {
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
  animation: spin 1s ease-in-out infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
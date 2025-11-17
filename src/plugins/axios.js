// axios.js
import axios from 'axios'
import router from '../router/index'
import { useAuthStore } from '../store/auth'

axios.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.status === 401) {
      const authStore = useAuthStore()
      authStore.clearAuth()
      router.push('/login-forms') // همون صفحه لاگین شما
    }
    return Promise.reject(error)
  }
)

export default axios

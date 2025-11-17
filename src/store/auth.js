// src/stores/auth.js
import { defineStore } from 'pinia'
import axios from 'axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: null,
    user: null,
    mobile: '',
    nationalCode: '',
  }),
  actions: {
    setCredentials(mobile, nationalCode) {
      this.mobile       = mobile
      this.nationalCode = nationalCode
    },
    setAuth(token, user) {
      this.token = token
      this.user = user

      // ذخیره در localStorage
      localStorage.setItem('access_token', token)
      localStorage.setItem('user', JSON.stringify(user))

      // ست کردن هدر Authorization برای همه درخواست‌های بعدی
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    },
    // اگر لازم بود واکشی مجدد از localStorage
initAuthFromStorage() {
  const token = localStorage.getItem('access_token')
  const userJson = localStorage.getItem('user')

  if (token && userJson && userJson !== 'undefined') {
    try {
      this.token = token
      this.user = JSON.parse(userJson)
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    } catch (error) {
      console.error('خطا در بارگذاری اطلاعات کاربر:', error)
      // پاک کردن اطلاعات خراب
      this.clearAuth()
    }
  }
}
,
    clearAuth() {
      this.token = null
      this.user = null
      localStorage.removeItem('access_token')
      localStorage.removeItem('user')
      delete axios.defaults.headers.common['Authorization']
    },

    isAuthenticated() {
  return !!this.token
}
  }
})





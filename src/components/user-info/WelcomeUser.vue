<template>
    <div class="welcome-box">
      <p class="greeting">سلام {{ fullName }} عزیز 👋</p>
      <button @click="logout" class="logout-button">خروج از حساب کاربری</button>
    </div>
  </template>
  
  <script setup>
  import { useAuthStore } from '../../store/auth.js'
  import { computed } from 'vue'
  import { useRouter } from 'vue-router'
  
  const auth = useAuthStore()
  const router = useRouter()
  
  // محاسبه نام کامل کاربر
  const fullName = computed(() => {
    if (!auth.user) return ''
    return `${auth.user.first_name || ''} ${auth.user.last_name || ''}`.trim()
  })
  
  // خروج از حساب
  function logout() {
    auth.clearAuth()
    router.push('/splash-welcome')
  }
  </script>
  
  <style scoped>
  .welcome-box {
    text-align: center;
    margin: 20px auto;
    padding: 20px;
    border: 1px solid #ddd;
    border-radius: 12px;
    background-color: #f0f4ff;
    max-width: 400px;
  }
  
  .greeting {
    font-size: 18px;
    font-weight: bold;
    color: #06205c;
    margin-bottom: 15px;
  }
  
  .logout-button {
    background-color: #ff4d4f;
    color: white;
    border: none;
    padding: 10px 20px;
    font-size: 15px;
    border-radius: 6px;
    cursor: pointer;
    font-family: inherit;
  }
  
  .logout-button:hover {
    background-color: #d9363e;
  }
  </style>
  
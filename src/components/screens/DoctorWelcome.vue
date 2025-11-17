<template>
    <div class="welcome-page" v-if="doctor">
      <h2 class="welcome-text">
        {{ doctor.name }} عزیز، خوش آمدید!
      </h2>
  
      <div class="info-box">
        <p><strong>تخصص:</strong> {{ doctor.specialty_id }}</p>
        <p><strong>شماره نظام پزشکی:</strong> {{ doctor.medical_number }}</p>
        <p><strong>تلفن:</strong> {{ doctor.phone }}</p>
        <p><strong>نام کلینیک:</strong> {{ doctor.clinic.name }}</p>
        <p><strong>آدرس کلینیک:</strong> {{ doctor.clinic.address }}</p>
      </div>
  
      <button class="continue-btn" @click="goNext">
        ادامه
      </button>
    </div>
    <p v-else class="loading">در حال بارگذاری اطلاعات...</p>
  </template>
  
  <script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const doctor = ref(null)

onMounted(async () => {
  try {
    const { data } = await axios.get(`https://smilecard.ir/api/patient/doctors/${route.params.id}`)
    doctor.value = data.doctor
  } catch (err) {
    console.error('خطا در واکشی اطلاعات دکتر:', err)
  }
})

  
  function goNext() {
    router.push('/next-step') // مسیر بعدی که باید بری
  }
  </script>
  
  <style scoped>
  .welcome-page {
    padding: 20px;
    text-align: center;
    direction: rtl;
  }
  
  .welcome-text {
    font-size: 20px;
    margin-bottom: 20px;
    color: #06205c;
  }
  
  .info-box {
    text-align: right;
    background: #f3f6fb;
    padding: 16px;
    border-radius: 10px;
    margin-bottom: 24px;
  }
  
  .continue-btn {
    background: #06205c;
    color: white;
    border: none;
    padding: 10px 20px;
    font-size: 14px;
    border-radius: 6px;
    cursor: pointer;
  }
  
  .loading {
    text-align: center;
    padding: 40px;
    color: #888;
  }
  </style>
  
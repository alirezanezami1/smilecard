<template>
  <div class="header">
      <div class="back-wrapper">
        <button class="back-button" @click="goBack">←</button>
        <span class="back-label">بازگشت</span>
      </div>
</div>

  <div class="container" v-if="isLoading">
    <p>در حال بارگذاری اطلاعات پزشک...</p>
  </div>

  <div class="container" v-else-if="error">
    <p style="color:red;">خطا در دریافت اطلاعات: {{ error }}</p>
  </div>

  <div class="container" v-else-if="doctor">
    <img :src="doctor.avatar" class="avatar" />
    <h2 class="name">{{ doctor.name }}</h2>

    <div class="section">
      <h3>تخصص</h3>
      <p>{{ doctor.specialty || '—' }}</p>
    </div>

    <div class="section">
      <h3>شماره تماس</h3>
      <p>{{ doctor.phone || '—' }}</p>
    </div>

    <div class="section">
      <h3>شماره نظام پزشکی</h3>
      <p>{{ doctor.medicalNumber || '—' }}</p>
    </div>

    <div class="section">
      <h3>کلینیک</h3>
      <p>{{ doctor.clinicName || '—' }}</p>
      <p>{{ doctor.clinicAddress || '' }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '../store/auth'

import { useRouter } from 'vue-router'

const router = useRouter()



const route = useRoute()
const doctorId = route.params.id

const authStore = useAuthStore()
const token = authStore.token

// state ها
const doctor = ref(null)
const isLoading = ref(true)
const error = ref(null)

async function loadDoctor() {
  try {
    const res = await fetch(`https://smilecard.ir/api/patient/my-doctors/${doctorId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`)
    }

    const data = await res.json()
      if (data.success && data.doctor) {
      const d = data.doctor
      doctor.value = {
        id: d.id,
        name: d.name,
        phone: d.phone,
        medicalNumber: d.medical_number,
        specialty: d.specialty_id,   // چون API specialty رو با id داده
        clinicName: d.clinic?.name,
        clinicAddress: d.clinic?.address,
        avatar: d.image_url
          // ? `https://smilecard.ir/${d.image}`
          // : '/default-doctor.png'
      }
    } else {
      error.value = 'اطلاعاتی یافت نشد.'
    }

  } catch (e) {
    error.value = e.message
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  loadDoctor()
})


const goBack = () => {
  if (window.history.length > 1) {
    router.back()   // یا router.go(-1)
  } else {
    router.push('/user-panel') // مسیر fallback
  }
}
</script>

  
  <style scoped>
  .container {
    padding-top: 24px;
    background: #f5f5f5;
    margin-bottom: 100px;
        padding-bottom: 100px;
  }
  .avatar {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid #2466ad;
    display: block;
    margin: 0 auto;
  }
  .name {
    text-align: center;
    margin-top: 12px;
    font-size: 18px;
    font-weight: bold;
    color: #083d77;
  }
  .stats {
    display: flex;
    justify-content: space-around;
    margin: 16px 0;
  }
  .stat {
    background: #083d77;
    color: white;
    border-radius: 12px;
    padding: 8px 12px;
    text-align: center;
    width: 70px;
  }
  .value {
    font-size: 16px;
    font-weight: bold;
  }
  .label {
    font-size: 12px;
    margin-top: 4px;
  }
  .section {
    background: white;
    border-radius: 16px;
    padding: 16px;
    margin: 12px 12px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
  }
  .section h3 {
    font-size: 15px;
    font-weight: bold;
    color: #083d77;
    margin-bottom: 8px;
  }
  .section p {
    font-size: 14px;
    line-height: 1.6;
    color: #444;
  }
  .map-placeholder {
    margin-top: 12px;
    height: 120px;
    background: repeating-linear-gradient(
      45deg,
      #ccc,
      #ccc 10px,
      #eee 10px,
      #eee 20px
    );
    border-radius: 12px;
  }
  .feedback .stars {
    margin-top: 8px;
    font-size: 24px;
    color: #ccc;
    text-align: center;
  }
  .feedback .stars .active {
    color: #f7b801;
  }
  .book-button {
    margin-top: 10px;
    background: #083d77;
    color: white;
    padding: 10px 20px;
    border: none;
    border-radius: 12px;
    font-size: 14px;
    cursor: pointer;
    display: block;
    width: 100%;
    font-family: 'Vazir';
  }
  .header {
  display: flex;
  justify-content: flex-end;
  padding: 16px;
}

.back-label,
.add-label {
  margin-top: 4px;
  font-size: 11px;
  color: #004085;
  font-family: 'Vazir';
}

.back-button,
.add-button {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: #004085;
  color: #fff;
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.2s ease-in-out;
  box-shadow: 0 2px 6px rgba(0,0,0,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Vazir';
}

.back-button:hover,
.add-button:hover {
  background: #062f7c;
  transform: scale(1.05);
}

/* بسته‌بندی برای back */
.back-wrapper {
  position: absolute;
  top: 8px;
  left: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

  </style>
  
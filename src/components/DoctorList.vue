<template>
<div class="doctor-list-root">
  <div class="header">
      <div class="back-wrapper">
        <button class="back-button" @click="goBack">←</button>
        <span class="back-label">بازگشت</span>
      </div>
  <h2 class="title">دندانپزشکان من</h2>
  </div>
    <div class="container">
        <!-- لیست پزشکان -->
        <div class="card-scroll-wrapper" ref="scrollWrapper">
            <div class="card-scroll-container">
                <div v-for="(doctor, index) in doctors" :key="index" class="card"
                    :class="{ active: index === selectedIndex }" @click="scrollToCard(index)"
                    :ref="el => cardRefs[index] = el">
                    <img :src="doctor.avatar" alt="avatar" class="avatar" />
                    <h3 class="name">{{ doctor.name }}</h3>
                    <!-- <div class="rating">

                        <span class="star">★</span>
                        {{ doctor.rating }}
                    </div> -->
                    <button class="info-button" @click="goToDoctor(index)">اطلاعات بیشتر</button>
                </div>
            </div>
        </div>

        <!-- اطلاعات پزشک -->
                <div class="info-card" v-if="doctors.length > 0">
                <div class="info-text">دندانپزشک: {{ doctors[selectedIndex].name }}</div>
                <div class="info-text">تخصص: {{ doctors[selectedIndex].specialty }}</div>
                <div class="info-text">شماره نظام پزشکی: {{ doctors[selectedIndex].medicalNumber }}</div>
                <div class="info-text">کلینیک: {{ doctors[selectedIndex].clinicName }}</div>
                <div class="info-text">آدرس کلینیک: {{ doctors[selectedIndex].clinicAddress }}</div>
                </div>

                <div v-else class="info-card">
                <div>در حال بارگذاری پزشکان...</div>
                </div>

    </div>
</div>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'

const authStore = useAuthStore()
const token = authStore.token

const doctors = ref([])
const selectedIndex = ref(0)
const cardRefs = ref([])
const scrollWrapper = ref(null)

const router = useRouter()

async function loadDoctors() {
  try {
    const res = await fetch('https://smilecard.ir/api/patient/my-doctors', {
      headers: {
        'Authorization': 'Bearer ' + token
      }
    })
    const data = await res.json()
    if (data.success && Array.isArray(data.doctors)) {
      doctors.value = data.doctors.map(d => ({
        id: d.id,
        name: d.name,
        specialty: d.specialty,
        phone: d.phone,
        medicalNumber: d.medical_number,
        clinicName: d.clinic?.name,
        clinicAddress: d.clinic?.address,
        avatar: d.clinic.image_url,
        lastVisit: '—',
        surgeryDate: '—',
        position: '—',
        nextVisit: '—'
      }))
    }
  } catch (e) {
    console.error('Error fetching doctors:', e)
  }
}

const scrollToCard = index => {
  selectedIndex.value = index
  const card = cardRefs.value[index]
  const container = scrollWrapper.value
  if (card && container) {
    const containerRect = container.getBoundingClientRect()
    const cardRect = card.getBoundingClientRect()
    const scrollLeft =
      container.scrollLeft +
      (cardRect.left - containerRect.left) -
      (container.offsetWidth / 2 - card.offsetWidth / 2)
    container.scrollTo({ left: scrollLeft, behavior: 'smooth' })
  }
}

onMounted(async () => {
  await loadDoctors()
  if (doctors.value.length > 0) {
    scrollToCard(selectedIndex.value)
  }
})

function goToDoctor(index) {
  router.push({ name: 'DoctorDetail', params: { id: doctors.value[index].id } })
}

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
    padding-top: 16px;
    padding-bottom: 240px;
    background: #f5f5f5;
}

.card-scroll-wrapper {
    overflow-x: auto;
    padding-bottom: 16px;
    margin-bottom: 24px;
    scroll-behavior: smooth;
    padding-top: inherit;
  overflow-y: scroll; /* Ensure scrolling works */
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
}

.card-scroll-container {
    display: flex;
    gap: 16px;
    width: max-content;
    padding: 0 32px;
}

.card {
    width: 200px;
    height: 250px;
    border-radius: 20px;
    background: linear-gradient(143.1deg, #66A3D3 8.81%, #16639F 69.18%);
    /* آبی گرادیانت */
    color: white;
    padding: 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    /* justify-content: space-between; */
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
    transition: transform 0.3s ease;
    margin: 20px;
}

/* .card:hover {
  transform: scale(1.03);
} */
.card.active {
    transform: scale(1.1);
    opacity: 1;
    z-index: 2;
    border-color: white;
    border-style: solid;
}

.avatar {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid #16639F;
    /* box-shadow: 0 0 0 4px #2a6bbf; */
}

.name {
    margin-top: 12px;
    font-size: 16px;
    font-weight: bold;
    text-align: center;
}

.rating {
    font-size: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    margin-top: 4px;
}

.rating .star {
    color: gold;
    font-size: 16px;
}

.info-button {
    margin-top: 8px;
    background-color:#0F3F63;
    color: white;
    border: none;
    padding: 8px 16px;
    font-size: 13px;
    border-radius: 10px;
    cursor: pointer;
    font-family: 'Vazir';
    width: 100%;
}

.info-card {
    background: white;
    border-radius: 20px;
    padding: 30px;
    margin: 30px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
}

.info-text {
    text-align: right;
    font-size: 14px;
    margin-bottom: 4px;
    color: #444;
    text-align: center;
}

.next-visit {
    text-align: right;
    margin-top: 8px;
    font-size: 14px;
    font-weight: bold;
    color: #0052cc;
    /* display: flex; */
    align-items: center;
    gap: 6px;
    justify-content: flex-end;
}

.remindicon {
    height: 30px;
}

.iconholder {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 100%; /* یا مقدار مشخص مثل 200px */
}

.header {
  position: relative;
  display: flex;
  justify-content: center; /* متن وسط */
  align-items: center;
  padding: 16px 24px 0;
  background: #f5f5f5;
}

.title {
  font-size: 18px;
  margin: 0;
}

/* .back-button {
  position: absolute;
  left: 24px; 
  background: none;
  border: none;
  font-size: 12px;
  color: #004085;
  cursor: pointer;
  font-weight: bold;
  font-family: 'Vazir';
} */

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
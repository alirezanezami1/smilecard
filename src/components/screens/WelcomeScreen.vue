<template>
  <div class="screen welcome-screen" :class="{ 'enter-active': entered }">
    <div class="svg-wave">
      <div class="wave-container" style="position: relative;">
        <!-- SVG موج -->
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path fill="#06205c" d="M0,160 C360,240 1080,80 1440,160 L1440,320 L0,320 Z" />
        </svg>


        <!-- SVG ستاره‌ها با نسبت تصویر حفظ‌شده -->
        <svg viewBox="0 0 1440 380" preserveAspectRatio="xMidYMid meet"
          style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none;">
          <!-- تعداد زیادی ستاره -->
          <circle class="twinkle" cx="100" cy="100" r="1.5" />
          <circle class="twinkle twinkle-delay1" cx="200" cy="180" r="2" />
          <circle class="twinkle twinkle-delay2" cx="300" cy="90" r="1.2" />
          <circle class="twinkle twinkle-delay3" cx="400" cy="160" r="2.2" />
          <circle class="twinkle twinkle-delay4" cx="500" cy="130" r="1.6" />
          <circle class="twinkle" cx="600" cy="200" r="2.4" />
          <circle class="twinkle twinkle-delay1" cx="700" cy="70" r="1.5" />
          <circle class="twinkle twinkle-delay2" cx="800" cy="140" r="2" />
          <circle class="twinkle twinkle-delay3" cx="900" cy="190" r="1.8" />
          <circle class="twinkle twinkle-delay4" cx="1000" cy="120" r="1.4" />
          <circle class="twinkle" cx="1100" cy="160" r="2.1" />
          <circle class="twinkle twinkle-delay1" cx="1200" cy="180" r="1.6" />
          <circle class="twinkle twinkle-delay2" cx="1300" cy="90" r="1.5" />
          <circle class="twinkle twinkle-delay3" cx="1400" cy="200" r="2" />
          <circle class="twinkle" cx="150" cy="300" r="1.3" />
          <circle class="twinkle twinkle-delay1" cx="350" cy="320" r="2.2" />
          <circle class="twinkle twinkle-delay2" cx="550" cy="340" r="1.4" />
          <circle class="twinkle twinkle-delay3" cx="750" cy="310" r="1.8" />
          <circle class="twinkle twinkle-delay4" cx="950" cy="350" r="2" />
          <circle class="twinkle" cx="1150" cy="330" r="1.5" />
          <circle class="twinkle twinkle-delay1" cx="1350" cy="300" r="2" />
        </svg>


      </div>

    </div>


    <img v-if="show.logo" class="logo enter" src="../../assets/images/logo-blue.png" />
    <h4 class="enter">
      <template v-if="fromQr">
        به خانواده بزرگ دایو پارس <span class="highlight">خوش آمدید!</span>
      </template>
      <template v-else>
        به خانواده بزرگ <span class="highlight">دایو پارس</span>
        <br><span class="welcome">خوش آمدید! </span>
      </template>
    </h4>

    <p class="parag">
      <template v-if="fromQr">
        شما با اسکن کد <strong>{{ doctorName }}</strong>
        در <strong>{{ clinicName }}</strong> وارد شده‌اید.
        لطفاً برای ثبت‌نام یا ورود به سامانه،<br />
        دکمه شروع را بزنید.
      </template>
      <template v-else>
        لطفاً برای ثبت‌نام یا ورود به سامانه،<br />
        دکمه شروع را بزنید.
      </template>

      <!--  -->

      <!-- شما با اسکن کد <strong>{{ clinicStore.doctorName }}</strong>
      در <strong>{{ clinicStore.clinicName }}</strong> وارد شده‌اید.
      لطفاً برای ثبت‌نام یا ورود به سامانه،<br />
      دکمه شروع را بزنید. -->

    </p>

    <button v-if="show.button" class="enter" @click="submit">شروع</button>
  </div>
</template>

<script setup>

import { ref, onMounted, watch} from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../store/auth'
import { useClinicStore } from '../../store/clinicStore' // فرض بر این است که این فایل در مسیر درست قرار دارد

import { useRoute } from 'vue-router'

const route = useRoute()
const fromQr = route.query.fromQr === 'true'
// const doctorId = route.query.doctorId || ''
// const doctorName = route.query.doctorName || ''
// const clinicId = route.query.clinicId || ''
// const clinicName = route.query.clinicName || ''


const router = useRouter()
const authStore = useAuthStore()
const clinicStore = useClinicStore()



authStore.initAuthFromStorage() // مقداردهی از localStorage

const entered = ref(false)

function saveClinicInfoFromRoute() {
  const clinicId = route.query.clinicId || ''
  const clinicName = route.query.clinicName || ''
  const doctorId = route.query.doctorId || ''
  const doctorName = route.query.doctorName || ''

  clinicStore.setClinicInfo({
    clinicId,
    clinicName,
    doctorId,
    doctorName,
  })
}

onMounted(() => {
  saveClinicInfoFromRoute()
  console.log('Clinic info set:', clinicStore.$state)

  setTimeout(() => {
    entered.value = true
  }, 200) 

})



const show = ref({
  logo: false,
  title: false,
  button: false,
})

onMounted(() => {
  setTimeout(() => show.value.logo = true, 300)
  setTimeout(() => show.value.title = true, 600)
  setTimeout(() => show.value.button = true, 900)
})

function submit() {
  if (authStore.token) {
    router.push({ name: 'implant' })
  } else {
    router.push({ name: 'LoginFlow' }) // یا /login-forms اگر اون مسیر loginته
  }
}


</script>

<style scoped>
.welcome-screen {
  /* background: linear-gradient(to top, #06205c 0%, white 65%); */
  text-align: center;
  padding: 10px -1px;
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.6s ease;
}

.parag {
  padding: 0 75px;
  color: #5389B2;
  font-size:larger;
  margin-top:35px;
}


.enter-active {
  opacity: 1;
  transform: translateY(0);

}

.logo {
  width: 150px;
  margin-bottom: 24px;
  /* padding-bottom: 100px; */
}
h2 {
  color: #333;
  font-size: 20px;
}
.highlight {
  color: #06205c;
  font-size: medium;
}
p {
  color: #444;
  font-size: 14px;
  margin-top: 12px;
  padding: 20px;
}
button {
  margin-top: 120px;
  background: white;
  color: #06205c;
  border: 1px solid #06205c;
  padding: 10px 32px;
  border-radius: 12px;
  font-size: 16px;
  font-family: 'Vazir';

}

.enter {
  opacity: 0;
  transform: translateY(20px);
  animation: fade-in-up 0.4s ease forwards;
  color:#06205c;
}
@keyframes fade-in-up {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.svg-wave {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  /* height: 60vh;  */
  z-index: 0;
}

.svg-wave svg {
  width: 100%;
  height: 380px; 
  display: block;
}

.welcome {
  font-size: larger;
  padding-bottom: 100px;
}

.twinkle {
  fill: white;
  opacity: 0.4;
  animation: twinkleAnim 1.5s infinite ease-in-out;
  filter: drop-shadow(0 0 3px white); /* درخشش نرم */
}

.twinkle-delay1 { animation-delay: 0.2s; }
.twinkle-delay2 { animation-delay: 0.4s; }
.twinkle-delay3 { animation-delay: 0.6s; }
.twinkle-delay4 { animation-delay: 0.8s; }

@keyframes twinkleAnim {
  0%, 100% { opacity: 0.1; transform: scale(0.9); }
  50% { opacity: 1; transform: scale(1.1); }
}


</style>

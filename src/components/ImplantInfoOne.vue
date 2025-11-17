<template>
  <div class="implant-form">
    <header class="top-header">
      <span class="back-button" @click="$router.back()">←</span>
      <span class="form-title">
        فرم اطلاعات ایمپلنت
        <img src="../assets/images/teethicon.png" class="icon" alt="icon" />
      </span>
    </header>

    <div class="implant-list">
      <div class="implant-card" v-for="(item, index) in implants" :key="index">
        <div class="implant-info">
          <strong>ایمپلنت {{ index + 1 }}:</strong>
          <p>دندان {{ item.tooth }} ، {{ item.jaw }} ، {{ item.side }}</p>
        </div>
        <!-- <router-link class="details" :to="{ name: 'ImplantConfirm', query: item }">جزئیات</router-link> -->
               <button class="details" @click="openDetails(item)">جزئیات</button>
      </div>
    </div>

    <div class="add-new">
      <button @click="addImplant">+ ثبت اطلاعات ایمپلنت جدید</button>
    </div>
    <div style="text-align: center; margin:20px;">
      <button class="go-home" @click="$router.push('/home')">ورود به صفحه اصلی</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'
import { useImplantStoreList } from '../store/implantStore'

const router = useRouter()
const implants = ref([])
const implantStoreList = useImplantStoreList()



const fetchImplants = async () => {
  try {
    const { data } = await axios.get('https://smilecard.ir/api/patient/implants')
    if (data.success) {
      const list = data.implants.map(item => ({
        id: item.id,
        tooth: String(item.tooth_number),
        jaw: item.jaw,
        side: item.side,
        surgery_type: item.surgery_type,
        product_code: item.product_code,
        surgery_date: item.surgery_date
      }))
      implants.value = list
      implantStoreList.setImplants(list) // ذخیره در استور
      console.log('implantStore:', implantStore)
    }
  } catch (e) {
    console.error('خطا در دریافت اطلاعات ایمپلنت', e)
  }
}


onMounted(fetchImplants)

const addImplant = () => {
  router.push({ name: 'implant' })
}

function openDetails(item) {
  implantStore.setSelectedImplant(item)
  router.push({ name: 'ImplantConfirm' })
}



</script>



<style scoped>
.implant-form {
  direction: rtl;
  max-width: 414px;
  margin: 0 auto;
  padding: 16px;
  font-family: 'Vazir';
  background-color: #f9f9f9;
  min-height: 100vh;
  box-sizing: border-box;
}

.top-header {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-bottom: 16px;
}

.back-button {
  position: absolute;
  left: 16px;
  font-size: 20px;
  color: #06205c;
  cursor: pointer;
}

.form-title {
  font-size: 16px;
  font-weight: bold;
  color: #005baa;
  display: flex;
  align-items: center;
  gap: 6px;
}

.icon {
  width: 20px;
  height: 20px;
}

.implant-list {
  background: white;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 1px 5px rgba(0,0,0,0.06);
}

.implant-card + .implant-card {
  border-top: 1px solid #eee;
  margin-top: 12px;
  padding-top: 12px;
}

.implant-info p {
  margin: 4px 0 8px;
  color: #444;
  font-size: 14px;
}

.details {
  color: #06205c;
  font-size: 14px;
  text-decoration: none;
}

.add-new {
  text-align: center;
  margin-top: 28px;
}

.add-new button {
  background: none;
  color: #06205c;
  border: none;
  font-size: 15px;
  font-family: 'Vazir';
  cursor: pointer;
}

.go-home { 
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
</style>

<template>
    <div class="detail-container" v-if="implant">
      <h2>جزئیات گارانتی</h2>
      <p><strong>نام دکتر:</strong> {{ implant.doctor.name }}</p>
      <p><strong>کد محصول:</strong> {{ implant.product_code }}</p>
      <p><strong>تاریخ جراحی:</strong> {{ implant.surgery_date }}</p>
      <p><strong>محل کاشت:</strong> {{ implant.jaw }} - {{ implant.side }}</p>
  
      <!-- فرم افزودن فیکسچر -->
      <form @submit.prevent="addFixture">
        <label>نام فیکسچر جدید:</label>
        <input v-model="fixtureName" placeholder="مثلاً FixtureX-123" />
        <button type="submit">افزودن فیکسچر</button>
      </form>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue'
  import { useRoute } from 'vue-router'
  import axios from 'axios'
  
  const route = useRoute()
  const implantId = route.params.id
  const implant = ref(null)
  const fixtureName = ref('')
  
  onMounted(async () => {
    try {
      const { data } = await axios.get(`https://smilecard.ir/api/patient/implants/${implantId}`)
      implant.value = data.implant
    } catch (err) {
      console.error('خطا در واکشی ایمپلنت:', err)
    }
  })
  
  async function addFixture() {
    try {
      await axios.post(`https://smilecard.ir/api/patient/implants/${implantId}/fixtures`, {
        name: fixtureName.value
      })
      alert('فیکسچر با موفقیت افزوده شد.')
      fixtureName.value = ''
    } catch (err) {
      alert('خطا در افزودن فیکسچر.')
    }
  }
  </script>
  
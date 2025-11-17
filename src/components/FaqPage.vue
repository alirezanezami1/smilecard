<template>
    <div class="faq-container">
      
      <ButtonBack />
      <h2 class="faq-title">سوالات متداول</h2>

      <div v-if="loading" class="loading">در حال دریافت اطلاعات...</div>
      <div v-else>
  
      <!-- لیست سوالات -->
     <div class="faq-list">
      <div v-for="(faq, index) in faqs" :key="faq.id" class="faq-item">
        <div class="faq-question" @click="toggleAnswer(index)">
          <span>{{ faq.question }}</span>
          <span class="icon">{{ activeIndex === index ? '−' : '+' }}</span>
        </div>
        <div class="faq-answer" v-if="activeIndex === index">
          {{ faq.answer }}
        </div>
      </div>
     </div>
    </div>
      <!-- راهنمای ارسال سوال -->
      <div class="faq-footer">
        <p>هنوز پاسخ مورد نظر خود را نیافته‌اید؟ می‌توانید سوال خود را از طریق فرم زیر برای ما ارسال کنید.</p>
        <button class="submit-btn" @click="showForm = true">ارسال سوال</button>
      </div>
  
      <!-- فرم ارسال سوال -->
      <div v-if="showForm" class="faq-form">
        <h3>ارسال سوال</h3>
        <input v-model="form.fullName" placeholder="نام و نام خانوادگی" />
        <input v-model="form.title" placeholder="سوال" />
        <textarea v-model="form.message" placeholder="متن سوال"></textarea>
        <button class="submit-btn" @click="submitQuestion">ارسال سوال</button>
      </div>

    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue'
  import axios from 'axios'
  
  const faqs = ref([])
  const activeIndex = ref(null)
  const showForm = ref(false)
  const loading = ref(true)

  
  const form = ref({
    fullName: '',
    title: '',
    message: ''
  })
  
  const toggleAnswer = (index) => {
    activeIndex.value = activeIndex.value === index ? null : index
  }
  
  const fetchFaqs = async () => {
  loading.value = true
  try {
    const { data } = await axios.get('https://smilecard.ir/api/patient/faqs')
    faqs.value = data || []
  } catch (err) {
    console.error('خطا در دریافت سوالات متداول:', err)
  } finally {
    loading.value = false
  }
}

  
  const submitQuestion = () => {
    if (!form.value.fullName || !form.value.title || !form.value.message) {
      alert('لطفاً تمام فیلدها را پر کنید.')
      return
    }
  
    // اینجا می‌تونی درخواست ارسال به سرور رو اضافه کنی
    console.log('ارسال سوال:', form.value)
  
    alert('سوال شما با موفقیت ثبت شد.')
    form.value = { fullName: '', title: '', message: '' }
    showForm.value = false
  }
  
  onMounted(fetchFaqs)
  </script>
  
  <style scoped>
  .faq-container {
    max-width: 500px;
    margin: auto;
    padding: 20px;
    gap: 76px;
    direction: rtl;
    font-family: 'Vazir', sans-serif;
    padding-bottom: 100px;
  }  
  
  .faq-list {
    margin-top: 36px;
  }

  .faq-title {
    font-size: 20px;
    font-weight: bold;
    color: #06205c;
    margin-bottom: 16px;
  }

  .faq-item {
    background: #f9f9f9;
    border-radius: 8px;
    margin-bottom: 12px;
    padding: 12px;
    box-shadow: 0 1px 4px rgba(0,0,0,0.05);
  }
  
  .faq-question {
    display: flex;
    justify-content: space-between;
    cursor: pointer;
    font-weight: bold;
    font-size: 15px;
  }
  
  .faq-answer {
    margin-top: 10px;
    font-size: 14px;
    color: #333;
    line-height: 1.6;
  }
  
  .icon {
    font-size: 18px;
    width: 24px;
    text-align: center;
  }
  
  .faq-footer {
    background: #eef5ff;
    padding: 16px;
    border-radius: 8px;
    margin-top: 24px;
    text-align: center;
  }
  
  .faq-footer p {
    font-size: 14px;
    margin-bottom: 12px;
  }
  
  .submit-btn {
    background-color: #06205c;
    color: white;
    padding: 10px 20px;
    border: none;
    font-size: 14px;
    border-radius: 6px;
    cursor: pointer;
    font-family: 'Vazir';
  }
  
  .submit-btn:hover {
    background-color: #094c9b;
  }
  
  .faq-form {
    margin-top: 24px;
    background: #fff;
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    margin-bottom: 60px;
  }
  
  .faq-form input,
  .faq-form textarea {
    width: 90%;
    padding: 10px;
    margin-bottom: 40px;
    border-radius: 6px;
    border: 1px solid #ccc;
    font-family: inherit;
    font-size: 14px;
  }
  
  .faq-form textarea {
    resize: vertical;
    min-height: 100px;
    margin-bottom: 20px;
  }
  .loading {
  text-align: center;
  padding: 40px 0;
  font-size: 16px;
  color: #06205c;
}

  </style>
  
<template>
  <div class="blog-layout">


    <!-- محتوای اصلی -->
    <div class="post-detail">
      <!-- گارد لودینگ -->
      <div v-if="loading" class="loading">در حال بارگذاری...</div>

      <!-- محتوای پست -->
      <div v-else-if="post" class="post-card">
        <h2 class="post-title">{{ post.title }}</h2>
                <img :src="post.image" :alt="post.title" class="post-image">
        <!-- <p class="post-content">{{ post.content }}</p> -->
        <p class="post-content" v-html="post.content"></p>

        <div class="back-div">
          <button class="back-btn" @click="goBack">برگشت</button>
        </div>
      </div>

      <!-- وقتی چیزی پیدا نشه -->
      <div v-else class="not-found">
        پست پیدا نشد.
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const router = useRouter()
const loading = ref(true)
const post = ref(null)

const goBack = () => {
  router.back()
}

onMounted(async () => {
  try {
    const { data } = await axios.get(
      `https://smilecard.ir/api/patient/posts/${route.params.id}`
    )
    post.value = data
  } catch (err) {
    console.error("خطا در گرفتن پست:", err)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.blog-layout {
  font-family: Vazirmatn, sans-serif;
  direction: rtl;
  background-color: #f9f9f9;
  min-height: 100vh;
}

/* ناوبری */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #2c3e50;
  padding: 15px 30px;
  color: #fff;
}

.logo {
  font-size: 18px;
  font-weight: bold;
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 20px;
}

.nav-links a {
  color: #fff;
  text-decoration: none;
  transition: 0.3s;
}

.nav-links a:hover {
  color: #1abc9c;
}

/* بخش پست */
.post-detail {
  padding: 30px;
}

.post-card {
  background: #fff;
  padding: 25px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.post-title {
  font-size: 22px;
  margin-bottom: 15px;
  color: #2c3e50;
  text-align: center;
}

.post-content {
  font-size: 16px;
  line-height: 1.8;
  color: #333;
  margin-bottom: 25px;
}

/* دکمه برگشت */
.back-btn {
  background: #1abc9c;
  border: none;
  padding: 10px 18px;
  color: white;
  border-radius: 5px;
  cursor: pointer;
  transition: 0.3s;
  font-family: 'Vazirmatn';
}

.back-btn:hover {
  background: #16a085;
}

/* حالت لودینگ و not found */
.loading, .not-found {
  text-align: center;
  font-size: 15px;
  color: #666;
  margin-top: 20px;
}

.back-div {

  align-items: center;
  text-align: center;
}

.post-image{
      width: -webkit-fill-available;
  display: block;
  width: 100%;
  max-width: 100%;
  height: auto;
  border-radius: 12px; /* گوشه‌های گرد */
  border: 2px solid #eee; /* فریم روشن */
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); /* سایه ملایم */
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  margin-bottom: 30px;
}
</style>

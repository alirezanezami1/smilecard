<template>
  <div class="category-posts">

    <!-- هدر دسته -->
    <div class="category-header">
      <h2>{{ categoryName }}</h2>
      <p class="subtitle">مطالب مرتبط با این دسته</p>
    </div>

    <!-- لیست پست‌ها -->
<div class="posts-grid">
  <div v-for="post in posts" :key="post.id" class="post-card">
    <router-link :to="`/posts/${post.id}`" class="post-link">
      <h4 class="post-title">{{ post.title }}</h4>
        <p class="post-excerpt">{{ getExcerpt(post.content, 120) }}</p>
      <span class="read-more">ادامه مطلب</span>
    </router-link>
  </div>
</div>

    <!-- وقتی چیزی پیدا نشه -->
    <div v-if="!posts.length" class="empty">هنوز مطلبی در این دسته وجود ندارد.</div>


    <div class="back-to-home">
      <button @click="goHome">بازگشت به صفحه اصلی</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const posts = ref([])
const categoryName = ref("")

const router = useRouter()

const fetchPosts = async (id) => {
  try {
    const { data } = await axios.get(`https://smilecard.ir/api/patient/categories/${id}/posts`)
    posts.value = data

    const catRes = await axios.get("https://smilecard.ir/api/patient/categories")
    const cat = catRes.data
      .flatMap(c => [c, ...(c.children || [])])
      .find(c => c.id == id)
    categoryName.value = cat?.name || "دسته‌بندی"
  } catch (err) {
    console.error(err)
  }
}

function getExcerpt(html, length = 150) {
  const div = document.createElement("div");
  div.innerHTML = html;       // HTML رو تبدیل به DOM می‌کنیم
  const text = div.innerText; // فقط متن خالص بدون تگ
  return text.substring(0, length) + (text.length > length ? "..." : "");
}



function goHome() {
  router.push({ name: 'HomePage' }) 
}

onMounted(() => {
  fetchPosts(route.params.id)
})

watch(() => route.params.id, (newId) => {
  fetchPosts(newId)
})
</script>

<style scoped>
.category-posts {
  padding: 30px;
  direction: rtl;
  font-family: Vazirmatn, sans-serif;
  background-color: #f9f9f9;
  min-height: 100vh;
}

/* هدر دسته */
.category-header {
  text-align: center;
  margin-bottom: 30px;
}
.category-header h2 {
  font-size: 24px;
  margin-bottom: 5px;
  color: #2c3e50;
}
.category-header .subtitle {
  font-size: 14px;
  color: #7f8c8d;
}

/* گرید پست‌ها */
.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
  margin-bottom: 100px;
}

/* کارت پست */
.post-card {
  background: #fff;
  padding: 18px;
  border-radius: 12px;
  box-shadow: 0 3px 10px rgba(0,0,0,0.08);
  transition: transform 0.3s, box-shadow 0.3s;
}
.post-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 18px rgba(0,0,0,0.15);
}

.post-link {
  text-decoration: none;
  color: inherit;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.post-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 10px;
  color: #34495e;
}

.post-excerpt {
  font-size: 14px;
  color: #555;
  flex-grow: 1;
  line-height: 1.6;
  margin-bottom: 12px;
}

.read-more {
  display: inline-block;
  font-size: 13px;
  color: #fff;
  background: #1abc9c;
  font-weight: bold;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
  text-align: center;
  position: relative;
  overflow: hidden;
  border: none;
}

/* پالس دائمی */
.read-more::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100%;
  height: 100%;
  background: rgba(26, 188, 156, 0.4);
  border-radius: inherit;
  transform: translate(-50%, -50%) scale(0.8);
  opacity: 0;
  z-index: -1;
  animation: pulse 1.5s infinite;
}

/* انیمیشن پالس */
@keyframes pulse {
  0% {
    transform: translate(-50%, -50%) scale(0.8);
    opacity: 0.6;
  }
  70% {
    transform: translate(-50%, -50%) scale(1.4);
    opacity: 0;
  }
  100% {
    transform: translate(-50%, -50%) scale(0.8);
    opacity: 0;
  }
}


.post-link:hover .read-more {
  color: #16a085;
}

/* حالت خالی */
.empty {
  text-align: center;
  color: #888;
  margin-top: 40px;
  font-size: 15px;
}

/* .back-home {
  background: #1abc9c;
  color: #fff;
  border: none;
  padding: 10px 16px;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 20px;
  font-size: 14px;
  transition: background 0.3s, transform 0.2s;
}
.back-home:hover {
  background: #16a085;
  transform: scale(1.05);
} */

.back-to-home {
  margin-top: 12px;
  margin-bottom: 60px;
  text-align: center;
}

.back-to-home button {
  background: #ff4d4d;
  color: #fff;
  border: none;
  padding: 10px 24px;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
  font-family: 'Vazirmatn';
}

</style>

<template>
  <div class="care-slider">
    <h3 class="slider-title">{{ parentCategory.name }}</h3>
    <swiper
      :modules="[Pagination]"
      :slides-per-view="'auto'"
      :space-between="16"
      class="care-swiper"
      grab-cursor="true"
    >
      <swiper-slide
        v-for="child in parentCategory.children"
        :key="child.id"
        class="care-card"
        :style="{ backgroundColor: getRandomColor(child.id) }"
      >
        <!-- لینک به مسیر دسته -->
        <router-link :to="`/category/${child.id}`" class="card-link">
          <div class="card-content">
            <p class="card-text">{{ child.name }}</p>
            <img :src="child.icon_url" alt="icon" class="card-icon" />
          </div>
        </router-link>
      </swiper-slide>
    </swiper>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const API_URL = 'https://smilecard.ir/api/patient/categories'

const colors = ['#16649F', '#16649F', '#F87171', '#A090E4', '#64B5CD', '#F75413', '#0DA966', '#16649F']

const parentCategory = ref({
  id: null,
  name: '',
  children: []
})

onMounted(async () => {
  try {
    const res = await fetch(API_URL)
    const data = await res.json()
    console.log(data);
    
    parentCategory.value = data.find(c => c.id === 5)
  } catch (err) {
    console.error(err)
  }
})

const getRandomColor = (id) => {
  const index = id % colors.length
  return colors[index]
}

const getIcon = (child) => {
  const defaultIcon = new URL('../../assets/images/icons/global.png', import.meta.url).href
  return defaultIcon
}
</script>

<style scoped>
.care-slider {
  padding: 16px 21px;
  background-color: #f4f4f4;
  /* margin-bottom: 60px; */
}

.slider-title {
  color: #163C9F;
  text-align: right;
  font-feature-settings: 'liga' off, 'clig' off;
  font-size: 15px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  margin-bottom: 18px;
}

.care-swiper {
  /* overflow: visible; */
  padding-bottom: 20px; /* فاصله برای نشان دادن اسلاید بعدی */
}

.swiper-slide.care-card {
  width: 208px;
  height: 120px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.card-link {
  display: flex;
  width: 100%;
  height: 100%;
  text-decoration: none;
}

.card-content {
  display: flex;
  flex-direction: row-reverse;
  align-items: center;
  justify-content: center;
  color: white;
  text-align: center;
  padding: 34px 28px;
  gap: 8px;
}

.card-icon {
  width: 40px;
  height: 40px;
  object-fit: cover;
}

.card-text {
  color: #FFF;
  text-align: center;
  font-feature-settings: 'liga' off, 'clig' off;
  font-family: Roboto;
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
  line-height: 26px; /* 144.444% */
}
</style>

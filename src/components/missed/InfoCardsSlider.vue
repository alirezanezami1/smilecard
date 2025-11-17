<template>
  <div class="info-slider">
    <h3 class="slider-title">{{ parentCategory.name }}</h3>
    <swiper
      :modules="[Pagination]"
      :slides-per-view="'auto'"
      :space-between="16"
      class="info-swiper"
      grab-cursor="true"
    >
      <swiper-slide
        v-for="child in parentCategory.children"
        :key="child.id"
        class="info-card"
        :style="{ backgroundColor: getRandomColor(child.id) }"
      >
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

const colors = ['#F75413', '#0DA966', '#16649F', '#16649F', '#A090E4', '#64B5CD', '#0b5a91', '#FFAC00']

const parentCategory = ref({
  id: null,
  name: '',
  children: []
})

// گرفتن داده از API و انتخاب دسته با id=6
onMounted(async () => {
  try {
    const res = await fetch(API_URL)
    const data = await res.json()
    parentCategory.value = data.find(c => c.id === 6)
  } catch (err) {
    console.error(err)
  }
})

// تولید رنگ رندوم براساس id (ثبات داده)
const getRandomColor = (id) => {
  const index = id % colors.length
  return colors[index]
}

// گرفتن آیکون، اگر نداشت آیکون دندون پیش‌فرض
const getIcon = (child) => {
  const defaultIcon = new URL('../../assets/images/icons/why.png', import.meta.url).href
  return defaultIcon
}
</script>

<style scoped>
.info-slider {
  padding: 16px 21px;
  background-color: #f4f4f4;
  margin-bottom: 60px;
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

.info-swiper {
  /* overflow: visible; */
  padding-bottom: 20px;
}

.swiper-slide.info-card {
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

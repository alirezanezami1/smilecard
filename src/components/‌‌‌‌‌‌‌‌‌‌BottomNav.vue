<template>
  <nav class="bottom-nav">
    <div class="nav-container">
      <button
        v-for="item in items"
        :key="item.name"
        @click="navigate(item.path)"
        class="nav-item"
        :class="{ active: route.path === item.path }"
      >
        <!-- آیکون svg -->
        <img
          :src="getIconSrc(item.icon)"
          :alt="item.name"
          class="icon"
        />
        <!-- متن -->
        <!-- <span class="label">{{ item.name }}</span> -->
      </button>
    </div>
  </nav>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'

const props = defineProps({
  items: {
    type: Array,
    required: true,
    validator: (value) =>
      value.every((item) => 'name' in item && 'icon' in item && 'path' in item)
  }
})

const route = useRoute()
const router = useRouter()

const navigate = (path) => {
  if (route.path !== path) {
    router.push(path)
  }
}

// فقط اسم آیکون رو می‌دی، مثلا "home.svg"
const getIconSrc = (iconName) => {
  return new URL(`../assets/images/menu/${iconName}.svg`, import.meta.url).href
}
</script>

<style scoped>
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #ffffff;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1);
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
  padding: 12px 0 8px;
  z-index: 1000;
}

.nav-container {
  display: flex;
  justify-content: space-around;
  align-items: center;
  max-width: 500px;
  margin: 0 auto;
}

.nav-item {
  background: none;
  border: none;
  outline: none;
  padding: 4px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: 'Vazir';
  cursor: pointer;
}

.icon {
  width: 24px;
  height: 24px;
  filter: grayscale(100%) brightness(5); /*حالت inactive*/
  transition: filter 0.2s ease;
}

.nav-item.active .icon {
  filter: none; /* رنگ اصلی svg */
}

.label {
  margin-top: 4px;
  font-size: 11px;
  color: #5f6368;
}

.nav-item.active .label {
  color: #16649F;
  font-weight: bold;
}
</style>

<template>
  <div class="floating-nav">
    <div 
      v-for="(item, index) in items" 
      :key="index" 
      class="nav-item" 
      :class="{ active: activeIndex === index }"
      @click="activeIndex = index"
    >
      <img
        :src="getIconSrc(item.icon, index === activeIndex)"
        class="nav-icon"
        :alt="item.name"
      />
    </div>
  </div>
</template>

<script>
export default {
  name: 'FloatingBottomNav',
  data() {
    return {
      activeIndex: 0,
      items: [
        { icon: 'home', name: 'خانه' },
        { icon: 'grid', name: 'دسته‌ها' },
        { icon: 'card', name: 'کارت' },
        { icon: 'user', name: 'پروفایل' }
      ]
    };
  },
  methods: {
    getIconSrc(name, isActive) {
      // فرض بر اینکه تصویر فعال و غیر فعال با نام‌های متفاوت هستند مثلاً:
      // home.png و home-active.png
      const suffix = isActive ? '-active' : '';
      return new URL(`../assets/images/menu/${name}${suffix}.png`, import.meta.url).href;
    }
  }
};
</script>

<style scoped>
.floating-nav {
  position: fixed;
  bottom: 16px;
  left: 16px;
  right: 16px;
  background: #ffffff;
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.1);
  border-radius: 16px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 10px 0;
  z-index: 1000;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  transition: transform 0.3s;
}

.nav-item.active {
  transform: scale(1.1);
}

.nav-icon {
  width: 24px;
  height: 24px;
}
</style>

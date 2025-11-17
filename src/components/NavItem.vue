<template>
  <nav class="bottom-nav">
    <div
      class="nav-item"
      :class="{ active: activeTab === 'home' }"
      @click="setActive('home')"
    >
      <!-- <img src="../assets/images/menu/home.png" alt=""> -->
    </div>
    <div
      class="nav-item"
      :class="{ active: activeTab === 'menu' }"
      @click="setActive('menu')"
    >
      🔲
    </div>
    <div
      class="nav-item"
      :class="{ active: activeTab === 'card' }"
      @click="setActive('card')"
    >
      💳
    </div>
    <div
      class="nav-item"
      :class="{ active: activeTab === 'profile' }"
      @click="setActive('profile')"
    >
      👤
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
const activeTab = ref('menu')
const setActive = (tab) => {
  activeTab.value = tab
}
</script>

<style scoped>
.bottom-nav {
  position: fixed;
  bottom: 16px;
  left: 16px;
  right: 16px;
  height: 60px;
  background: white;
  border-radius: 16px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  z-index: 100;
}

.nav-item {
  font-size: 22px;
  color: #b0b0b0;
  cursor: pointer;
  transition: all 0.2s ease;
}

.nav-item.active {
  color: #1e5fa3;
  font-weight: bold;
}
</style>

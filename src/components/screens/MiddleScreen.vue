<template>
  <div class="middle-screen" :class="{ 'fade-out': faded }"></div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const emit = defineEmits(['next'])
const faded = ref(false)

onMounted(() => {
  // اول کمی نمایش داده بشه، بعد شروع به فید اوت کنه
  setTimeout(() => {
    faded.value = true
  }, 1000)

  // بعد از فید اوت کامل، بره مرحله بعد
  setTimeout(() => {
    emit('next')
  }, 1800)
})
</script>

<style scoped>
.middle-screen {
  background: #06205c;
  /* height: 100vh; */
  transition: opacity 0.8s ease;
  opacity: 1;
  position: absolute;
}

.fade-out {
  opacity: 0;
}
</style>

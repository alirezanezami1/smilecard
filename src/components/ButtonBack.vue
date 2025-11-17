<template>
    <div class="back-wrapper">
        <button class="back-button" @click="goBack">←</button>
        <span class="back-label">بازگشت</span>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function goBack() {
  router.back()
}
</script>

<style scoped>
.back-wrapper {
  position: absolute;
  top: 8px;
  left: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.back-button {
    width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: #004085;
  color: #fff;
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.2s ease-in-out;
  box-shadow: 0 2px 6px rgba(0,0,0,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Vazir';
}

.back-button:hover {
  background: #062f7c;
  transform: scale(1.05);
}

.back-label {
    margin-top: 4px;
  font-size: 11px;
  color: #004085;
  font-weight: bold;
}
</style>
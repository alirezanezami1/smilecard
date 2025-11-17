<!-- src/views/AllRoutes.vue -->
<template>
  <div>
    <h1>All Routes</h1>
    <ul>
      <li v-for="route in routes" :key="route.path">
        <router-link :to="route.path">{{ route.name || route.path }}</router-link>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
const routes = router.getRoutes().filter(r => r.name) // یا بدون فیلتر
</script>

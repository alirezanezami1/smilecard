<!-- DentistCard.vue -->
<template>
    <div class="dentist-card">
      <img :src="dentist.image || '/path/to/default.jpg'" alt="Dentist" class="dentist-image" />
      <h3>{{ dentist.name }}</h3>
      <p>{{ dentist.city }}</p>
      <p>⭐ {{ dentist.rating }}</p>
    </div>
  </template>
  
  <script>
  export default {
    name: 'DentistCard',
    props: {
      dentist: {
        type: Object,
        required: true
      }
    }
  }
  </script>
  
  <style scoped>
  .dentist-card {
    background: white;
    border-radius: 12px;
    padding: 12px;
    text-align: center;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    min-width: 140px;
  }
  .dentist-image {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    object-fit: cover;
    margin-bottom: 8px;
  }
  </style>
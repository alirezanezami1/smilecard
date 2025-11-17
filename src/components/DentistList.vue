<template>
    <div class="home-page">
      <!-- Banner Section -->
      <div class="banner">
        <img src="../assets/images/banner.png" alt="Dio Implant System" class="banner-image" />
      </div>
  
      <!-- Top Dentists Section -->
      <section class="top-dentists">
        <h2>برترین دندانپزشکان فصل</h2>
        <p>به انتخاب مشتریان دایو پارس</p>
        <div class="dentist-list">
          <DentistCard 
            v-for="dentist in dentists" 
            :key="dentist.id" 
            :dentist="dentist" 
          />
        </div>
      </section>
  
      <!-- Important Knowledge Section -->
      <section class="knowledge-section">
        <KnowledgeCard title="بهترین زمان برای ایمپلنت" icon="calendar" />
        <KnowledgeCard title="چرا ایمپلنت؟" icon="implant" />
      </section>
  
      <!-- Bottom Navigation -->
      <nav class="bottom-nav">
        <NavItem icon="home" label="خانه" />
        <NavItem icon="calendar" label="نوبت‌ها" />
        <NavItem icon="user" label="پروفایل" />
      </nav>
    </div>
  </template>
  
  <script>
  import DentistCard from '../components/DentistCard.vue'
  import KnowledgeCard from '../components/KnowledgeCard.vue'
  import NavItem from '../components/NavItem.vue'
  
  export default {
    name: 'HomePage',
    components: {
      DentistCard,
      KnowledgeCard,
      NavItem
    },
    data() {
      return {
        dentists: [
          { id: 1, name: 'دکتر حمید احمدی', city: 'تهران', rating: 5 },
          { id: 2, name: 'دکتر سانا حامی', city: 'شیراز', rating: 4.9 },
          { id: 3, name: 'دکتر امید', city: 'چالوس', rating: 4.8 }
        ]
      }
    }
  }
  </script>
  
  <style scoped>
  .home-page {
    display: flex;
    flex-direction: column;
    padding: 16px;
  }
  .banner-image {
    width: 100%;
    border-radius: 12px;
  }
  .top-dentists {
    margin-top: 24px;
  }
  .dentist-list {
    display: flex;
    gap: 12px;
    overflow-x: auto;
    padding: 8px 0;
  }
  .knowledge-section {
    display: flex;
    gap: 12px;
    margin-top: 24px;
  }
  .bottom-nav {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: white;
    display: flex;
    justify-content: space-around;
    padding: 8px 0;
    border-top: 1px solid #eee;
  }
  </style>
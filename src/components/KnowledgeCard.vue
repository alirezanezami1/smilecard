<!-- KnowledgeCard.vue -->
<template>
    <div class="knowledge-card">
      <i :class="`icon-${icon}`"></i>
      <p>{{ title }}</p>
    </div>
  </template>
  
  <script>
  export default {
    name: 'KnowledgeCard',
    props: {
      title: {
        type: String,
        required: true
      },
      icon: {
        type: String,
        required: true
      }
    }
  }
  </script>
  
  <style scoped>
  .knowledge-card {
    background: #f5f5f5;
    border-radius: 12px;
    padding: 16px;
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  .knowledge-card i {
    font-size: 24px;
    margin-bottom: 8px;
  }
  </style>
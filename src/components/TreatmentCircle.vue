<template>
    <div class="circle-wrapper">
      <div class="date">1403/05/27</div>
      <div class="label">فعال‌سازی کارت گارانتی</div>
      <div class="arrow">➡️</div>
      <div class="circle">
        <div class="icon">🦷</div>
      </div>
      <div class="icons">
        <span class="point orange">🦷</span>
        <span class="point red">📞<span class="date-small">1404/02</span></span>
      </div>
    </div>
  </template>
  


  <style scoped>
  .circle-wrapper {
    text-align: center;
    position: relative;
    margin-bottom: 24px;
  }
  .date {
    font-weight: bold;
    color: #2d4e82;
  }
  .label {
    margin-bottom: 8px;
    color: #777;
  }
  .arrow {
    margin-bottom: 8px;
  }
  .circle {
    width: 220px;
    height: 220px;
    border-radius: 50%;
    background: #f2f2f2;
    margin: 0 auto;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .icon {
    font-size: 64px;
  }
  .icons {
    position: absolute;
    width: 100%;
    bottom: 8px;
    display: flex;
    justify-content: space-around;
  }
  .point {
    font-size: 20px;
  }
  .date-small {
    font-size: 10px;
    display: block;
    color: #f5562e;
  }
  .red {
    color: #f5562e;
  }
  .orange {
    color: #f29b38;
  }
  </style>
  

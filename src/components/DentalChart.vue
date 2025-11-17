<template>
    <div class="dental-chart-container">
      <h2 class="chart-title">نقشه دندان‌ها</h2>
      
      <!-- مرحله انتخاب فک -->
      <div v-if="step === 'select-jaw'" class="jaw-selection">
        <h3>لطفا فک مورد نظر را انتخاب کنید:</h3>
        <div class="jaw-options">
          <button class="jaw-option upper-jaw-option" @click="selectJaw('upper')">
            <ToothIcon class="jaw-icon" />
            <span style="font-family:Vazir, sans-serif;">فک بالا</span>
          </button>
          <button class="jaw-option lower-jaw-option" @click="selectJaw('lower')">
            <ToothIcon class="jaw-icon" style="transform: rotate(180deg)" />
            <span style="font-family:Vazir, sans-serif;">فک پایین</span>
          </button>
        </div>
      </div>
  
      <!-- مرحله نمایش دندان‌های فک انتخاب شده -->
      <div v-else class="teeth-selection">
        <div class="jaw-header">
          <button class="back-button" @click="backToJawSelection">
            &larr; بازگشت
          </button>
          <h3>{{ currentJaw === 'upper' ? 'فک بالا' : 'فک پایین' }}</h3>
        </div>
  
        <div class="teeth-grid">
          <div 
            v-for="tooth in currentTeeth" 
            :key="tooth.number"
            class="tooth-card"
            :class="{ 
              'selected': selectedTeeth.includes(tooth.number),
              'missing': tooth.missing
            }"
            @click="toggleTooth(tooth.number)"
          >
            <div class="tooth-icon-container">
              <ToothIcon 
                class="tooth-icon" 
                :style="currentJaw === 'lower' ? 'transform: rotate(180deg)' : ''" 
              />
              <span class="tooth-number" style="font-family:Vazir, sans-serif;">{{ tooth.number }}</span>
            </div>
            <span class="tooth-name" style="font-family:Vazir, sans-serif;">{{ tooth.name }}</span>
          </div>
        </div>
      </div>
  
      <!-- نمایش دندان‌های انتخاب شده -->
      <div v-if="selectedTeeth.length > 0" class="selected-teeth-section">
        <h3>دندان‌های انتخاب شده:</h3>
        <div class="selected-teeth-list">
          <div 
            v-for="toothNum in selectedTeeth" 
            :key="toothNum"
            class="selected-tooth"
          >
            <span>{{ getToothName(toothNum) }}</span>
            <button @click="removeTooth(toothNum)" class="remove-button">
              &times;
            </button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  // کامپوننت آیکون دندان (میتوانید با آیکون واقعی جایگزین کنید)
  const ToothIcon = {
    template: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="tooth-svg">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-3-9h6v2H9z"/>
        <path d="M9 11h6v2H9z"/>
      </svg>
    `
  }
  
  export default {
    name: 'DentalChartAdvanced',
    components: {
      ToothIcon
    },
    data() {
      return {
        step: 'select-jaw',
        currentJaw: null,
        selectedTeeth: [],
        teethData: {
          upper: [
            { number: 18, name: 'عقل', missing: false },
            { number: 17, name: 'مولر دوم', missing: false },
            { number: 16, name: 'مولر اول', missing: false },
            { number: 15, name: 'پره مولر دوم', missing: false },
            { number: 14, name: 'پره مولر اول', missing: false },
            { number: 13, name: 'نیش', missing: false },
            { number: 12, name: 'پیشین جانبی', missing: false },
            { number: 11, name: 'پیشین مرکزی', missing: false },
            { number: 21, name: 'پیشین مرکزی', missing: false },
            { number: 22, name: 'پیشین جانبی', missing: false },
            { number: 23, name: 'نیش', missing: false },
            { number: 24, name: 'پره مولر اول', missing: false },
            { number: 25, name: 'پره مولر دوم', missing: false },
            { number: 26, name: 'مولر اول', missing: false },
            { number: 27, name: 'مولر دوم', missing: false },
            { number: 28, name: 'عقل', missing: false }
          ],
          lower: [
            { number: 48, name: 'عقل', missing: false },
            { number: 47, name: 'مولر دوم', missing: false },
            { number: 46, name: 'مولر اول', missing: false },
            { number: 45, name: 'پره مولر دوم', missing: false },
            { number: 44, name: 'پره مولر اول', missing: false },
            { number: 43, name: 'نیش', missing: false },
            { number: 42, name: 'پیشین جانبی', missing: false },
            { number: 41, name: 'پیشین مرکزی', missing: false },
            { number: 31, name: 'پیشین مرکزی', missing: false },
            { number: 32, name: 'پیشین جانبی', missing: false },
            { number: 33, name: 'نیش', missing: false },
            { number: 34, name: 'پره مولر اول', missing: false },
            { number: 35, name: 'پره مولر دوم', missing: false },
            { number: 36, name: 'مولر اول', missing: false },
            { number: 37, name: 'مولر دوم', missing: false },
            { number: 38, name: 'عقل', missing: false }
          ]
        }
      }
    },
    computed: {
      currentTeeth() {
        return this.currentJaw ? this.teethData[this.currentJaw] : []
      }
    },
    methods: {
      selectJaw(jaw) {
        this.currentJaw = jaw
        this.step = 'select-teeth'
      },
      backToJawSelection() {
        this.step = 'select-jaw'
      },
      toggleTooth(toothNumber) {
        const index = this.selectedTeeth.indexOf(toothNumber)
        if (index === -1) {
          this.selectedTeeth.push(toothNumber)
        } else {
          this.selectedTeeth.splice(index, 1)
        }
      },
      removeTooth(toothNumber) {
        this.selectedTeeth = this.selectedTeeth.filter(num => num !== toothNumber)
      },
      getToothName(toothNumber) {
        const allTeeth = [...this.teethData.upper, ...this.teethData.lower]
        const tooth = allTeeth.find(t => t.number === toothNumber)
        return tooth ? `${tooth.number} (${tooth.name})` : toothNumber
      }
    }
  }
  </script>
  
  <style scoped>
  .dental-chart-container {
    font-family: Vazir, sans-serif;
    direction: rtl;
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
    background-color: #f9f9f9;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }
  
  .chart-title {
    text-align: center;
    color: #2c3e50;
    margin-bottom: 30px;
  }
  
  /* استایل بخش انتخاب فک */
  .jaw-selection {
    text-align: center;
    margin-bottom: 30px;
  }
  
  .jaw-options {
    display: flex;
    justify-content: center;
    gap: 20px;
    margin-top: 20px;
  }
  
  .jaw-option {
    width: 150px;
    padding: 20px;
    background-color: white;
    border: 2px solid #3498db;
    border-radius: 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    transition: all 0.3s;
  }
  
  .jaw-option:hover {
    background-color: #f0f8ff;
    transform: translateY(-5px);
  }
  
  .jaw-icon {
    width: 60px;
    height: 60px;
    margin-bottom: 10px;
    color: #3498db;
  }
  
  /* استایل بخش نمایش دندان‌ها */
  .teeth-selection {
    margin-top: 20px;
  }
  
  .jaw-header {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 20px;
    position: relative;
  }
  
  .jaw-header h3 {
    margin: 0;
    color: #2c3e50;
  }
  
  .back-button {
    position: absolute;
    right: 0;
    background: none;
    border: none;
    color: #3498db;
    cursor: pointer;
    font-size: 14px;
  }
  
  .teeth-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 15px;
  }
  
  .tooth-card {
    background-color: white;
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 15px;
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    transition: all 0.2s;
  }
  
  .tooth-card:hover {
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    transform: translateY(-3px);
  }
  
  .tooth-card.selected {
    background-color: #3498db;
    color: white;
    border-color: #2980b9;
  }
  
  .tooth-card.missing {
    opacity: 0.6;
    position: relative;
  }
  
  .tooth-card.missing::after {
    content: "✖";
    position: absolute;
    top: 5px;
    left: 5px;
    color: #e74c3c;
    font-size: 16px;
  }
  
  .tooth-icon-container {
    position: relative;
    margin-bottom: 8px;
  }
  
  .tooth-icon {
    width: 40px;
    height: 40px;
    color: currentColor;
  }
  
  .tooth-number {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-weight: bold;
    font-size: 14px;
  }
  
  .tooth-name {
    font-size: 12px;
    text-align: center;
  }
  
  /* استایل بخش دندان‌های انتخاب شده */
  .selected-teeth-section {
    margin-top: 30px;
    padding: 20px;
    background-color: #ecf0f1;
    border-radius: 8px;
  }
  
  .selected-teeth-section h3 {
    margin-top: 0;
    color: #2c3e50;
    text-align: center;
  }
  
  .selected-teeth-list {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 15px;
    justify-content: center;
  }
  
  .selected-tooth {
    background-color: #3498db;
    color: white;
    padding: 8px 15px;
    border-radius: 20px;
    display: flex;
    align-items: center;
    gap: 5px;
  }
  
  .remove-button {
    background: none;
    border: none;
    color: white;
    cursor: pointer;
    font-size: 16px;
    padding: 0 0 0 5px;
  }
  
  /* واکنش‌گرا برای موبایل */
  @media (max-width: 600px) {
    .jaw-options {
      flex-direction: column;
      align-items: center;
    }
    
    .teeth-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }
  
  @media (max-width: 400px) {
    .teeth-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
  </style>
<template>
  <div class="form-container">
    <div class="header">

      <h3 class="title">فرم اطلاعات ایمپلنت</h3>
            <button class="back-button" @click="$router.back()">←</button>
    </div>

    <div class="form-content">
      <div class="field"><strong>محل کاشت:</strong> فک بالا - سمت راست</div>
      <div class="field"><strong>شماره دندان:</strong> ۷</div>
      <div class="field"><strong>نوع جراحی:</strong> دیجیتال</div>
      <div class="field"><strong>پلتفرم:</strong> یونیت استخوان</div>
      <div class="field"><strong>کد محصول با شماره سریال:</strong> 120365gh6</div>
      <div class="field"><strong>پیشینه بیماری:</strong> سیگار، کم‌خونی</div>

      <input v-model="serial" class="input" placeholder="شماره سریال فیکسچر جدید" />
        <date-picker 
          id="replacehDate"
          placeholder="تاریخ تعویض"
          type="date"
          format="YYYY-MM-DD"
          display-format="jYYYY/jMM/jDD"
          :locale="'fa'"
          :display-persian-digit="true"
          auto-submit
          required
        />

      <button class="submit-btn" @click="submitChanges">ثبت تغییرات</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import DatePicker from 'vue3-persian-datetime-picker'

const serial = ref('')
const date = ref('')

function submitChanges() {
  alert(`اطلاعات ثبت شد:\nسریال: ${serial.value}\nتاریخ: ${date.value}`)
}
</script>

<style scoped>
.form-container {
  padding: 14px;
  font-family: 'Vazirmatn', sans-serif;
  background-color: #f9f9f9;
  min-height: 100vh;
}

.header {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-bottom: 24px;
}

.title {
  flex: 1;
  text-align: center;
  font-weight: bold;
  font-size: 18px;
  color: #004085;
}

.back-button {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #004085;
  cursor: pointer;
}

.form-content {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
    height: 650px;
}

.field {
  margin-bottom: 12px;
  font-size: 14px;
  direction: rtl;
  
}

.input {
  width: 85%;
  margin-bottom: 16px;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #ccc;
  text-align: right;
  direction: rtl;
  font-family: 'Vazirmatn';
}



.submit-btn {
  width: 100%;
  background-color: #16649F;
  color: white;
  border: none;
  padding: 14px;
  border-radius: 10px;
  font-weight: bold;
  font-size: 16px;
  cursor: pointer;
    margin-top: 250px;
    margin-bottom: 40px;
 font-family: 'Vazirmatn';
}

:deep(.vpd-input-group) {
    font-family: 'Vazirmatn';
}
</style>

<template>
    <div class="step-screen">
      <h2 class="title">تایید مقررات</h2>
      <div class="terms-box">
        <p>
          کارت گارانتی ایمپلنت دایوپارس

شرکت دانش بنیان دایوپارس (سهامی خاص) با شماره شناسه ملی ۱۴۰۰۵۹۱۴۱۲۲، به پشتوانه استانداردهای جهانی و به ‌منظور ارائه بهترین خدمات به هموطنان عزیز، گارانتی مادام‌العمر تعویض فیکسچر ایمپلنت را تحت شرایط خاص به مشتریان محترم ارائه می‌دهد. لطفاً توجه فرمایید که رعایت کامل شرایط زیر برای بهره ‌مندی از گارانتی الزامی است:
1) دامنه گارانتی (کالای مشمول گارانتی):
گارانتی ارائه‌شده تنها شامل فیکسچر ایمپلنت می‌باشد. بدیهی است که هزینه‌های مربوط به جراحی، پیوند استخوان، باز کردن ناحیه ایمپلنت، قطعات جایگزین، قالب‌گیری، پروتز و سایر هزینه‌های درمانی و پزشکی شامل گارانتی نمی‌شود و بر عهده بیمار خواهد بود.
2) استفاده از قطعات تأیید شده:
گارانتی فقط در صورتی قابل اعمال است که از اباتمنت برند Dio (ساخت کره ‌جنوبی و تحت لیسانس) استفاده شود. در صورتی که از قطعاتی که مورد تأیید شرکت دایوپارس نباشد استفاده گردد، گارانتی اعمال نخواهد شد و این شرکت هیچ‌گونه مسئولیتی در این خصوص ندارد.
3) غیرقابل انتقال بودن گارانتی:
گارانتی تنها برای بیمار اصلی معتبر بوده و تحت هیچ شرایطی قابل انتقال به شخص دیگر نمی‌باشد.
4) نحوه ثبت و پیگیری گارانتی:
	• هر بیمار یک کارت یا دفترچه گارانتی با کد اختصاصی دریافت خواهد کرد.
	• ثبت اطلاعات ایمپلنت در سامانه گارانتی دایوپارس برای فعال‌سازی گارانتی الزامی است. ثبت این اطلاعات به عهده         بیمار می‌باشد.
5) مراحل ارائه جایگزین در صورت مشکل:
•	مراجعه به مراکز دندانپزشکی معتبر.
•	ارتباط دندانپزشک با کارشناسان فروش یا خدمات پس از فروش شرکت دایوپارس.
•	ارائه فیکسچر مشکل‌دار به همراه تکمیل فرم مربوطه توسط دندانپزشک به نماینده شرکت دایوپارس.
•	دریافت محصول جایگزین توسط دندانپزشک از نماینده شرکت دایوپارس.
لازم به ذکر است که محصول جایگزین فقط در ازای دریافت فیکسچر مشکل‌دار و فقط به پزشک معالج تحویل داده خواهد شد.
توجه: با امضای این کارت، شما قوانین و مقررات گارانتی را مطالعه کرده و آن‌ را می پذیرد.

        </p>
      </div>

      <div class="btn-group-toggle" data-toggle="buttons">
      <label class="btn btn-primary" :class="{ active: accepted }">
        <input type="checkbox" v-model="accepted" />
        قوانین و مقررات را مطالعه کردم و پذیرفتم
      </label>
    </div>

    <button class="main-button" :disabled="!accepted" @click="$emit('next')">
      تایید و ادامه
    </button>
    </div>
  </template>
  
  <script>
  export default {
    name: 'Step5Agreement',
    data() {
    return {
      accepted: false
    }
  }
  }
  </script>
  
  <style scoped>
  .step-screen {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 75vh;
    background: #f9f9f9;
    padding: 24px;
    text-align: center;
  }
  
  .title {
    font-size: 20px;
    color: #06205c;
    margin-bottom: 20px;
  }
  
  .terms-box {
    width: 90%;
    max-width: 320px;
    height: 1000px;
    overflow-y: auto;
    padding: 16px;
    background: white;
    border: 1px solid #ccc;
    border-radius: 8px;
    text-align: justify;
    font-size: 14px;
    color: #333;
    margin-bottom: 24px;
    line-height: 1.7;
  }
  
  .main-button {
    background-color: #06205c;
    color: white;
    border: none;
    padding: 14px;
    font-size: 15px;
    border-radius: 8px;
    width: 90%;
    max-width: 300px;
    cursor: pointer;
    font-family: 'Vazir';
  }

  button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
  </style>
  
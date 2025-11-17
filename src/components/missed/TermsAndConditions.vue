<template>
  <div class="step-screen">
    <div class="terms-card">
      <h2 class="terms-title">قوانین و مقررات گارانتی ایمپلنت (اسمایل کارت)</h2>

      <div class="terms-content">
        <p>
          شرکت دانش‌بنیان دایوپارس (سهامی خاص) با شناسه ملی ۱۴۰۰۵۹۱۴۱۲۲، به پشتوانه استانداردهای جهانی و با هدف ارائه بهترین خدمات به هموطنان عزیز، گارانتی مادام‌العمر تعویض فیکسچر و اباتمنت ایمپلنت را تحت شرایط خاص به مشتریان محترم ارائه می‌دهد. رعایت کامل موارد زیر برای بهره‌مندی از گارانتی الزامی است:
        </p>

        <ol class="terms-list">
          <li>
            <strong>دامنه گارانتی (کالای مشمول گارانتی):</strong>
            گارانتی ارائه‌شده شامل فیکسچر و اباتمنت ایمپلنت می‌باشد. هزینه‌های مربوط به جراحی، پیوند استخوان، باز کردن ناحیه ایمپلنت، قطعات جایگزین دیگر، قالب‌گیری، پروتز و سایر هزینه‌های درمانی و پزشکی شامل گارانتی نمی‌شود و بر عهده بیمار خواهد بود.
          </li>

          <li>
            <strong>استفاده از قطعات تأییدشده:</strong>
            گارانتی فقط در صورتی قابل اعمال است که از فیکسچر و اباتمنت برند Dio (مدل Ultimate – ساخت کره جنوبی و تحت لیسانس) استفاده شود. در صورت استفاده از قطعات غیرتأییدشده، گارانتی اعمال نخواهد شد و شرکت هیچ‌گونه مسئولیتی در این خصوص ندارد.
          </li>

          <li>
            <strong>غیرقابل‌انتقال بودن گارانتی:</strong>
            گارانتی تنها برای بیمار اصلی معتبر بوده و تحت هیچ شرایطی قابل انتقال به شخص دیگر نیست.
          </li>

          <li>
            <strong>نحوه ثبت و فعال‌سازی گارانتی:</strong>
            <ul>
              <li>هر بیمار یک کارت یا دفترچه گارانتی با کد اختصاصی دریافت می‌کند.</li>
              <li>ثبت اطلاعات فیکسچر و اباتمنت در سامانه گارانتی دایوپارس برای فعال‌سازی گارانتی الزامی است. ثبت این اطلاعات بر عهده بیمار است و از طریق اپلیکیشن یا وب‌سایت رسمی انجام می‌شود.</li>
            </ul>
          </li>

          <li>
            <strong>مراحل دریافت محصول جایگزین در صورت بروز مشکل:</strong>
            <ul>
              <li>۱) مراجعه به مراکز دندان‌پزشکی معتبر</li>
              <li>۲) ارتباط دندان‌پزشک با کارشناسان فروش یا خدمات پس از فروش دایوپارس</li>
              <li>۳) ارائه فیکسچر یا اباتمنت مشکل‌دار به همراه فرم تکمیل‌شده توسط دندان‌پزشک به نماینده شرکت</li>
              <li>۴) تحویل محصول جایگزین به پزشک معالج توسط نماینده شرکت</li>
            </ul>
          </li>
        </ol>

        <p class="note">
          نکات مهم:
          <br />
          • محصول جایگزین فقط در ازای دریافت قطعه قبلی و صرفاً به پزشک معالج تحویل داده می‌شود.
          <br />
          • با امضای کارت گارانتی، مشتری تأیید می‌کند که مفاد این قوانین و مقررات را مطالعه کرده و آن را می‌پذیرد.
          <br />
          • کلیه اطلاعات هویتی بیماران محرمانه در سامانه نگهداری خواهد شد.
        </p>
      </div>
      <div class="confirm-box">
        <input type="checkbox" id="accept" v-model="accepted" />
        <label for="accept">قوانین و مقررات دایوپارس را می‌پذیرم.</label>
      </div>

      <button class="main-button" :disabled="!accepted" @click="goToOtp">
        ادامه و دریافت کد تأیید
      </button>
    </div>
  </div>
</template>

  
<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useRegistrationStore } from '../../store/registration'

const router = useRouter()
const regStore = useRegistrationStore()
const { userData } = storeToRefs(regStore)

const accepted = ref(false)

onMounted(() => {
  if (!userData.value) router.push('/register')
})

async function goToOtp() {
  if (!accepted.value) { alert('قوانین را بپذیرید'); return }
  if (!userData.value) { router.push('/register'); return }

  const payload = {
    mobile: userData.value.mobile,
    national_code: userData.value.national_code,
    agreed_to_terms: true,
  }

  try {
    const res = await fetch('https://smilecard.ir/api/patient/request-otp', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) throw new Error('ارسال اطلاعات با خطا مواجه شد')
    router.push('/otp')
  } catch (e) {
    alert(e.message || 'خطا در ارسال')
  }
}
</script>


  
  <style scoped>
  .step-screen {
    min-height: 100vh;
    background-color: #F3F4F6;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding: 2rem 1rem;
  }
  
  .terms-card {
    /* background: white;
    border-radius: 1rem;
    box-shadow: 0 0 8px rgba(0,0,0,0.08); */
    padding: 2rem;
    max-width: 600px;
    width: 100%;
    text-align: right;
  }
  
  .terms-title {
    color: #06205c;
    font-size: 1.3rem;
    font-weight: bold;
    margin-bottom: 1.5rem;
    text-align: center;
  }
  
  .terms-content p {
    font-size: 0.95rem;
    color: #06205c;
    margin-bottom: 1rem;
    line-height: 1.8;
  }
  
  .terms-list {
    padding-right: 1.2rem;
    font-size: 0.95rem;
    color: #06205c;
  }
  
  .terms-list li {
    margin-bottom: 1rem;
    line-height: 1.7;
  }
  
  .terms-list ul {
    list-style-type: persian;
    padding-right: 1rem;
    margin-top: 0.5rem;
  }
  
  .note {
    color: #06205c;
    font-weight: 500;
    margin-top: 1.5rem;
  }
  
  .confirm-box {
    margin: 1.5rem 0;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.9rem;
    color: #111827;
  }
  
  .confirm-box input[type="checkbox"] {
    accent-color: #0f4da8;
    width: 18px;
    height: 18px;
  }
  
  .main-button {
    width: 100%;
    padding: 0.75rem;
    background-color: #06205c;
    color: white;
    border: none;
    border-radius: 0.5rem;
    font-size: 1rem;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.2s;
    font-family: Vazir, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  }
  
  .main-button:disabled {
    background-color: #93c5fd;
    cursor: not-allowed;
  }
  </style>
  
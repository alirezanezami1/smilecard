<template>
  <div class="implant-list-root">
    <div class="header">
      <ButtonBack />
      <h2 class="title">گارانتی‌های من</h2>
    </div>

    <div class="container">
      <!-- <div class="filter-tabs">
        <button :class="{ active: filterType === 'all' }" @click="filterType = 'all'">همه</button>
        <button :class="{ active: filterType === 'fixture' }" @click="filterType = 'fixture'">فیکسچر</button>
        <button :class="{ active: filterType === 'abutment' }" @click="filterType = 'abutment'">اباتمنت</button>
      </div> -->


      <div>
        <router-link to="/implant-info" class="new-piece-btn">
          <div class="add-wrapper">
            <button class="add-button" @click="addItem">+</button>
            <span class="add-label">قطعه جدید</span>
          </div>
        </router-link>
      </div>

      <!-- کارت ضمانت -->
      <div class="card-scroll-wrapper" ref="scrollWrapper">
        <div class="card-scroll-container">
          <div v-for="(card, index) in filteredWarrantyCards" :key="card.id" class="card"
            :class="{ active: index === selectedCardIndex }" @click="scrollToCard(index)"
            :ref="el => cardRefs[index] = el">
            <img src="../assets/images/warranty/logo-white.png" alt="logo" class="logo" />
            <img src="../assets/images/warranty/implant.png" alt="icon" class="implant-icon" />

            <div class="warranty-row">
              <div class="warranty-text">تاریخ فعالسازی کارت گارانتی:</div>
              <div class="warranty-date">{{ card.date }}</div>
            </div>

            <div class="warranty-row" v-if="card.status === 'active'">
              <div class="warranty-content">
                <div class="warranty-text">وضعیت استفاده از گارانتی</div>
                <img src="../assets/images/warranty/used.png" alt="تصویر گارانتی" class="used-icon" />
              </div>
            </div>



          </div>
        </div>
      </div>

      <!-- نمایش خطا یا لودر -->
      <div v-if="loading" class="info-card">
        <div class="info-text">در حال دریافت داده, لطفا صبر کنید</div>
      </div>
      <div v-else-if="errorMsg" class="info-card">
        <div class="info-text">{{ errorMsg == 'Unauthenticated.' ? 'وارد حساب کاربری خود شوید' : 'خطا در ارتباط با سرور' }}</div>
      </div>
    </div>

    <!-- کارت اطلاعات ایمپلنت -->
    <div class="info-card" v-if="!loading && !errorMsg && warrantyCards.length">
      <div class="top-bar">
        <div class="qr-holder">
          <div class="share-button-wrapper" @click="shareWarrantyCard">
            <img src="../assets/images/warranty/share.png" alt="">
            <span style="font-size: 10px;">ارسال به دیگران</span>
          </div>
          <img src="../assets/images/warranty/qr.png" alt="qr" class="qr-image" />
        </div>
      </div>

      <div class="info-text">
        شماره کارت گارانتی: {{ selectedCard?.cardNumber || 'نامشخص' }}
      </div>
      <!-- <div class="info-text">
        تاریخ انقضا, {{ selectedCard?.expiresAt || '—' }}
      </div> -->
      <!-- <div class="info-text">
        دندانپزشک: {{ selectedCard?.doctor.id || '—' }}
      </div> -->
      <div class="info-text">
        کد محصول: {{ selectedCard?.code || '—' }}
      </div>
      <div class="info-text">
        تاریخ جراحی: {{ selectedCard?.surgeryDate || '—' }}
      </div>
      <div class="info-text">
        محل کاشت: {{ selectedCard?.position || '—' }}
      </div>
      <div class="info-text">
        نوع گارانتی: {{ selectedCard?.warrantyType || '—' }}
      </div>

      <span> ------ </span>


      <div v-if="selectedCard?.status === 'active'">
        <div class="info-text">شماره محصول جایگزین: {{ selectedCard?.productReplace }}</div>
        <div class="info-text">تاریخ تعویض: {{ selectedCard?.replacedDate }}</div>
      </div>


      <div class="card-footer">
        <button class="use-warranty-btn" @click.stop="confirmWarrantyUsage(warrantyCards[selectedCardIndex])">
          استفاده از گارانتی
        </button>
      </div>
    </div>

    <!-- اگر هیچ کارت فعالی وجود نداشت -->
    <div v-else-if="!loading && !errorMsg" class="info-card">
      <div class="info-text">چند لحظه صبر کنید. در حال بررسی داده‌ها هستیم.</div>
    </div>

    <!-- آیکون شناور برای کارت گارانتی فیزیکی -->
    <div class="floating-warranty-icon" @click="goToWarrantyCard">
      <div class="floating-icon-wrapper">
        <img src="../assets/images/warranty/logo-white.png" alt="کارت گارانتی" class="floating-icon" />
        <span class="floating-label">کارت فیزیکی</span>
      </div>
    </div>

    <!-- نوار پایین -->
    <div class="bottom-nav">
      <i class="fas fa-home"></i>
      <i class="fas fa-th-large active"></i>
      <i class="far fa-smile"></i>
      <i class="fas fa-user"></i>
    </div>

    <!-- مودال تایید -->
    <!-- مودال تایید / فرم -->
    <div v-if="showConfirmation" class="modal-backdrop">
      <div class="modal">
        <h3 class="modal-title">استفاده از گارانتی</h3>
        <p class="modal-body">
          لطفاً اطلاعات مربوط به تعویض را وارد کنید.
        </p>

        <div class="form-group">
          <label>تاریخ تعویض</label>
          <!-- <input type="date" v-model="replacementDate" /> -->
          <!-- اگر خواستی شمسی باشه -->
          <date-picker v-model="replacementDate" format="YYYY-MM-DD" display-format="jYYYY/jMM/jDD"
            initial-date="2025-08-01" />
        </div>

        <div class="form-group">
          <label>کد کالا</label>
          <input type="text" v-model="replacementCode" placeholder="کد محصول" />
        </div>

        <div class="modal-actions">
          <button class="confirm-btn" @click="submitWarrantyUsage">تایید</button>
          <button class="cancel-btn" @click="showConfirmation = false">انصراف</button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
/* eslint-disable no-undef */
import { ref, onMounted, nextTick, computed } from 'vue'
import moment from 'moment-jalaali'
import { useRouter } from 'vue-router'
import DatePicker from 'vue3-persian-datetime-picker'

const router = useRouter()

function goToWarrantyDetails(id) {
  nextTick(() => {
    router.push(`/warranty/${id}/edit`)
  })
}

function goToAddPart(implantId) {
  router.push({ name: 'AddImplantPart', params: { implantId } })
}


// فعالسازی تقویم فارسی
moment.loadPersian({ dialect: 'persian-modern', usePersianDigits: true })

// استیت ها
const warrantyCards = ref([])
const selectedCardIndex = ref(0)
const cardRefs = ref([])
const scrollWrapper = ref(null)
const loading = ref(false)
const errorMsg = ref('')
const activeTab = ref('fixtures')

const filterType = ref('all') // all, fixture, abutment


const filteredWarrantyCards = computed(() => {
  if (filterType.value === 'all') return warrantyCards.value
  return warrantyCards.value.filter(card => {
    if (filterType.value === 'fixture') return card.warrantyType === 'فیکسچر'
    if (filterType.value === 'abutment') return card.warrantyType === 'اباتمنت'
  })
})

const selectedCard = computed(() => {
  if (!filteredWarrantyCards.value.length) return null
  return filteredWarrantyCards.value[selectedCardIndex.value] || null
})



// کمکی تاریخ, ISO به جلالی
function formatDateToJalali(isoString) {
  if (!isoString) return '—'
  return moment(isoString).format('jYYYY/jMM/jDD')
}

// کمکی تاریخ, YMD به جلالی
function formatYMDToJalali(ymdString) {
  if (!ymdString) return '—'
  return moment(ymdString, 'YYYY-MM-DD').format('jYYYY/jMM/jDD')
}

// کمکی موقعیت
function formatPosition(jaw, side) {
  const j = String(jaw || '').toLowerCase()
  const s = String(side || '').toLowerCase()
  const jawFa = j === 'upper' ? 'فک بالا' : j === 'lower' ? 'فک پایین' : '—'
  const sideFa = s === 'right' ? 'راست' : s === 'left' ? 'چپ' : '—'
  return (jawFa !== '—' && sideFa !== '—') ? `${jawFa} , ${sideFa}` : '—'
}

// اسکرول نرم به کارت انتخابی
const scrollToCard = index => {
  selectedCardIndex.value = index
  const card = cardRefs.value[index]
  const container = scrollWrapper.value
  if (card && container) {
    const containerRect = container.getBoundingClientRect()
    const cardRect = card.getBoundingClientRect()
    const scrollLeft = container.scrollLeft +
      (cardRect.left - containerRect.left) -
      (container.offsetWidth / 2 - card.offsetWidth / 2)
    container.scrollTo({ left: scrollLeft, behavior: 'smooth' })
  }
}


function goBack() {
  router.back()
}

function goToWarrantyCard() {
  router.push('/warranty-card')
}

const showConfirmation = ref(false)
const selectedWarranty = ref(null)
function confirmWarrantyUsage(card) {
  selectedWarranty.value = card
  showConfirmation.value = true
}

// گرفتن دیتا از API و مپ به کارت ها
const BASE = 'https://smilecard.ir'

onMounted(async () => {
  loading.value = true
  try {
    const token =
      localStorage.getItem('access_token') ||
      localStorage.getItem('token') ||
      ''

    const res = await fetch(`${BASE}/api/patient/implants`, {
      headers: {
        Accept: 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    })

    const raw = await res.text()
    if (!res.ok) {
      let parsed
      try { parsed = JSON.parse(raw) } catch {}
      throw new Error(parsed?.message || `HTTP ${res.status}`)
    }

    const json = JSON.parse(raw)
    const implants = Array.isArray(json?.implants) ? json.implants : []    

    warrantyCards.value = implants.map(imp => {
      // تاریخ فعالسازی کارت از created_at
      const dateFa = formatDateToJalali(imp?.guarantee_card?.issued_at)

      const surgeryYMD = imp?.surgery_date || imp?.fixtures?.[0]?.creation_date || ''
      const surgeryDateFa = formatYMDToJalali(surgeryYMD)

      // شماره کارت گارانتی و انقضا
      const cardNumber = imp?.guarantee_card?.card_number || ''
      const expiresAtFa = formatDateToJalali(imp?.guarantee_card?.expires_at)

      // وضعیت استفاده از گارانتی, اگر فیلد نداریم پیش فرض
      const usageText = 'استفاده نشده'

      // تعویض, اگر نبود خط تیره
      const replaceId = imp?.replacement_fixture_id || '—'
      const replaceDateFa = formatYMDToJalali(imp?.replacement_date)
      const cardId = imp?.guarantee_card?.id || null
      const status = imp?.guarantee_card?.status || 'deactive'

        // 👇 تشخیص نوع گارانتی
  let type = 'نامشخص'
  if (imp?.fixtures?.length) type = 'فیکسچر'
  if (imp?.abutments?.length) type = 'اباتمنت'


      return {
        id: imp?.id,
        date: dateFa,
        cardId,
        status: imp?.guarantee_card?.status || 'deactive', 
        doctor: 'نامشخص',
        code: imp?.product_code || '—',
        surgeryDate: surgeryDateFa,
        position: formatPosition(imp?.jaw, imp?.side),
        usage: usageText,
        replaceid: replaceId,
        replacedate: replaceDateFa || '—',
        cardNumber,
        expiresAt: expiresAtFa,
        fixtures: imp?.fixtures || [],
        abutments: imp?.abutments || [],
        warrantyType: type,
        productReplace: imp?.new_lot_number || '—',
        replacedDate: formatDateToJalali(imp?.guarantee_card?.used_at),
      }
    })

    console.log(warrantyCards.value);
    

    if (warrantyCards.value.length) {
      await nextTick()
      scrollToCard(0)
    }
  } catch (e) {
    console.error('خطا در دریافت ایمپلنت‌ها', e)
    errorMsg.value = e?.message || 'خطا در دریافت داده'
    if (e?.message == 'Unauthenticated.') {
      router.push('/login-forms')
    }
  } finally {
    loading.value = false
  }
})

//Used Gaurantee 

const replacementDate = ref('')
const replacementCode = ref('')

async function submitWarrantyUsage() {
  if (!selectedWarranty.value?.cardId) return



  try {
    const token =
      localStorage.getItem('access_token') ||
      localStorage.getItem('token') ||
      ''

    const res = await fetch(`${BASE}/api/patient/guarantee-cards/${selectedWarranty.value.cardId}/use-warranty`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        date: replacementDate.value,
        new_lot_number: replacementCode.value,
      }),
    })

    const json = await res.json()
    if (!res.ok) throw new Error(json?.message || 'خطا در ثبت استفاده از گارانتی')

    alert('اطلاعات استفاده از گارانتی با موفقیت ثبت شد ✅')
    showConfirmation.value = false
    replacementDate.value = ''
    replacementCode.value = ''

    // می‌تونی بعدش لیست کارت‌ها رو دوباره رفرش کنی:
    // await fetchImplants()
  } catch (e) {
    alert(e.message)
  }
}

async function shareWarrantyCard() {
  if (!selectedCard.value) return

  // ساخت متن کارت
  const text = `
🦷 کارت گارانتی ایمپلنت
شماره کارت: ${selectedCard.value.cardNumber || '—'}
تاریخ انقضا: ${selectedCard.value.expiresAt || '—'}
پزشک: ${selectedCard.value.doctor || '—'}
کد محصول: ${selectedCard.value.code || '—'}
تاریخ جراحی: ${selectedCard.value.surgeryDate || '—'}
محل کاشت: ${selectedCard.value.position || '—'}
نوع گارانتی: ${selectedCard.value.warrantyType || '—'}
  `.trim()

  try {
    if (navigator.share) {
      // 📲 روش مدرن (موبایل/مرورگر جدید)
      await navigator.share({
        title: 'کارت گارانتی ایمپلنت',
        text,
      })
    } else {
      // 💾 fallback: کپی به کلیپ‌بورد
      await navigator.clipboard.writeText(text)
      alert('اطلاعات کارت گارانتی در کلیپ‌بورد کپی شد ✅')
    }
  } catch (err) {
    console.error('خطا در اشتراک‌گذاری', err)
    alert('امکان اشتراک‌گذاری وجود ندارد')
  }
}


</script>

<style scoped>
.mobile-wrapper {
  background-color: #F8F8F8;
}

.container {
  background: #F8F8F8;
  padding-top: 16px;
}

.card-scroll-wrapper {
  overflow-x: auto;
  padding-top: inherit;
  padding-bottom: 30px;
  margin-bottom: 12px;
  scroll-behavior: smooth;
  overflow-y: scroll;
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.card-scroll-container {
  display: flex;
  justify-content: flex-start;
  gap: 16px;
  width: max-content;
  padding: 0 32px;
}

.card {
  width: 200px;
  height: 280px;
  border-radius: 20px;
  background: linear-gradient(143.1deg, #43A3C6 8.81%, #06205C 69.18%);
  color: white;
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  position: relative;
  overflow: hidden;
  font-family: 'Vazirmatn', sans-serif;
  border: 4px solid #fff;
  transition: transform .2s ease;
}

.card.active {
  transform: scale(1.1);
  opacity: 1;
  z-index: 2;
}

.logo {
  width: 50px;
  align-self: flex-end;
}

.implant-icon {
  width: 75px;
}

.warranty-text {
  font-size: 9px;
  text-align: center;
}

.warranty-date {
  font-size: 16px;
  font-weight: bold;
  margin-top: 4px;
  text-align: center;
}

.info-card {
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  padding: 50px;
  margin: 30px;
  margin-top: 30px;
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.qr-holder {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  gap: 120px;
  flex-direction: row-reverse;
}

.qr-image {
  width: 72px;
  height: 72px;
}

.share-button-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  font-family: 'Vazirmatn', sans-serif;
  height: 38px;
}

.share-button-wrapper img {
  height: 36px;
}

.share-btn-circle {
  width: 24px;
  height: 24px;
}

.share-btn-circle img {
  filter: brightness(0) invert(1);
  height: 30px;
}

.share-btn-circle:hover {
  background-color: #1e5f9b;
}

.share-label {
  font-size: 12px;
  color: #333;
}

.info-text {
  text-align: right;
  font-size: 14px;
  margin-bottom: 4px;
}

.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  border-top: 1px solid #ccc;
  display: flex;
  justify-content: space-around;
  align-items: center;
  height: 60px;
  font-size: 18px;
  box-shadow: 0 -2px 6px rgba(0, 0, 0, 0.05);
}

.bottom-nav .active {
  color: #297eb7;
}

.card-footer {
  margin-top: 12px;
  margin-bottom: 36px;
      text-align: -webkit-center;
}

.use-warranty-btn {
  display: flex;
  width: 262px;
  height: 50px;
  padding: 17px 17px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  border-radius: 10px;
  background: #061E5A;
  color: #FFF;
  text-align: center;
  font-family: 'Vazirmatn';
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: 125%;
  border: none;
  cursor: pointer;
      margin-top: 60px;
}

.warranty-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.used-icon {
  height: 32px;
  padding-right: 16px;
}

.warranty-content {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header {
  display: flex;
  justify-content: flex-end;
  padding: 16px 24px 0;
  background: #f5f5f5;
}

.back-button {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #004085;
  cursor: pointer;
  font-weight: bold;
  font-family: 'Vazir';
}

.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal {
  background: #fff;
  padding: 32px;
  margin: 32px;
  border-radius: 12px;
  width: 90%;
  max-width: 400px;
  text-align: center;
  font-family: 'Vazirmatn';
}

.modal-title {
  font-size: 20px;
  margin-bottom: 16px;
  font-weight: bold;
}

.modal-body {
  font-size: 16px;
  margin-bottom: 24px;
}

.modal-actions {
  display: flex;
  justify-content: space-around;
}

.cancel-btn,
.confirm-btn {
  padding: 12px 24px;
  border-radius: 8px;
  border: none;
  font-weight: bold;
  font-size: 16px;
  cursor: pointer;
}

.cancel-btn {
  background: #ccc;
}

.confirm-btn {
  background: #061E5A;
  color: white;
}

/* تب ها */

.tabs {
  display: flex;
  justify-content: center;
  margin: 16px 0;
  gap: 12px;
}

.tabs button {
  padding: 8px 16px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-family: 'Vazirmatn';
  background: #eee;
}

.tabs button.active {
  background: #16649F;
  color: white;
  font-weight: bold;
}

.list-item {
  background: #f9f9f9;
  margin: 8px 0;
  padding: 12px;
  border-radius: 8px;
  text-align: right;
  font-size: 14px;
}

.empty-list {
  text-align: center;
  color: #999;
  font-size: 14px;
  margin: 12px 0;
}

.filter-tabs {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin: 16px 0;
  padding: 12px 20px;
  /* background: #fff; */
  border-radius: 12px;
  /* box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1); قاب سه بعدی */
  font-family: 'Vazirmatn', sans-serif; /* فونت وزیرمتن */
}

.filter-tabs button {
  padding: 10px 20px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  background: #f2f2f2;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease-in-out;
  box-shadow: inset 0 -2px 4px rgba(0, 0, 0, 0.08);
  font-family: inherit; /* از همان فونت والد */
}

.filter-tabs button:hover {
  background: #e0e0e0;
  transform: translateY(-2px);
}

.filter-tabs button.active {
  background: linear-gradient(145deg, #061E5A, #16649F);
  color: #fff;
  font-weight: bold;
  box-shadow: 0 4px 10px rgba(22, 100, 159, 0.4); /* سایه قوی‌تر برای دکمه فعال */
  transform: translateY(-2px);
}

/* پس‌زمینه تاریک پشت مودال */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
}

/* خود مودال */
.modal {
  background: #fff;
  border-radius: 16px;
  max-width: 400px;
  width: 90%;
  padding: 24px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.2);
  animation: fadeInUp 0.3s ease;
}

/* انیمیشن ورود */
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* تیتر مودال */
.modal-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 12px;
  color: #333;
}

/* متن داخل مودال */
.modal-body {
  font-size: 14px;
  color: #555;
  margin-bottom: 16px;
}

/* ورودی‌ها */
.form-group {
  margin-bottom: 12px;
  font-family: 'Vazir';
}

.form-group label {
  display: block;
  font-size: 13px;
  margin-bottom: 4px;
  color: #444;
}

.form-group input {
  width: 90%;
  padding: 8px 10px;
  font-size: 14px;
  border: 1px solid #ddd;
  border-radius: 8px;
  outline: none;
  transition: border-color 0.2s;
}

.form-group input:focus {
  border-color: #03629d; /* رنگ برند شما */
}

/* دکمه‌ها */
.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 16px;
}

.confirm-btn {
  background: #061E5A; /* رنگ اصلی برند */
  color: #fff;
  padding: 8px 16px;
  font-size: 14px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
  font-family: 'Vazir';
}

.confirm-btn:hover {
  background: #0e5c53;
}

.cancel-btn {
  background: #eee;
  color: #333;
  padding: 8px 16px;
  font-size: 14px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
  font-family: 'Vazir';
}

.cancel-btn:hover {
  background: #ddd;
}
/*  */

.new-piece-btn {
  background: linear-gradient(145deg, #061E5A, #16649F);
  color: #fff;
  font-weight: bold;
  box-shadow: 0 4px 10px rgba(22, 100, 159, 0.4); /* سایه قوی‌تر برای دکمه فعال */
  transform: translateY(-2px);
}


.header {
  position: relative;
  display: flex;
  justify-content: center; /* عنوان وسط */
  align-items: center;
  padding: 16px 24px 40px; /* جا برای نوشته زیر دکمه‌ها */
  background: #f5f5f5;
}

.title {
  font-size: 18px;
  margin: 0;
}

/* دکمه‌های گرد یک استایل مشترک */
.add-button {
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

.add-button:hover {
  background: #062f7c;
  transform: scale(1.05);
}

/* بسته‌بندی برای add */
.add-wrapper {
  position: absolute;
  top: 8px;
  right: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* لیبل‌های زیر دکمه */
.add-label {
  margin-top: 4px;
  font-size: 11px;
  color: #004085;
  font-family: 'Vazir';
}

/* آیکون شناور کارت گارانتی */
.floating-warranty-icon {
  position: fixed;
  bottom: 80px;
  left: 20px;
  z-index: 1000;
  cursor: pointer;
  transition: all 0.3s ease;
}

.floating-warranty-icon:hover {
  transform: scale(1.05);
}

.floating-icon-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(145deg, #061E5A, #16649F);
  border-radius: 50px;
  padding: 12px 16px;
  box-shadow: 0 4px 15px rgba(6, 30, 90, 0.4);
  border: 3px solid #fff;
}

.floating-icon {
  width: 32px;
  height: 32px;
  filter: brightness(0) invert(1);
}

.floating-label {
  margin-top: 4px;
  font-size: 10px;
  color: #fff;
  font-family: 'Vazirmatn', sans-serif;
  font-weight: bold;
  text-align: center;
  white-space: nowrap;
}

</style>

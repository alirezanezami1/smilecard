<template>
  <div class="circular-timeline">

    <div v-if="guaranteeCardInfo" class="guarantee-card-info">
      <div class="card-details">
        <p>{{ formatToPersianDate(guaranteeCardInfo.issuedDate) }}</p>
      </div>
      <h3>فعالسازی کارت گارانتی</h3>
    </div>

    <div>
      <!-- SVG دایره -->
      <svg viewBox="0 0 200 200" class="circle">



      <!-- تصویر وسط دایره -->
      <image x="58" y="40" width="85" height="85" xlink:href="../assets/images/circle/teeth.png" />
      <!-- دایره اصلی -->
      <circle cx="100" cy="100" r="90" stroke="#eee" stroke-width="14" fill="none" />

      <!-- گذشته -->
      <path v-if="pastAngle > 0" :d="describeArc(CENTER.x, CENTER.y, RADIUS, START_ANGLE, START_ANGLE + pastAngle)"
        :stroke="pastColor" stroke-width="14" fill="none" />
      
      <!-- آینده -->
      <path v-if="pastAngle < TOTAL_ANGLE"
        :d="describeArc(CENTER.x, CENTER.y, RADIUS, START_ANGLE + pastAngle, START_ANGLE + TOTAL_ANGLE)"
        :stroke="futureColor" stroke-width="14" fill="none" />
      
      <!-- امروز -->
      <g v-if="inRange" class="today-marker-group">
        <circle :cx="todayPos.x" :cy="todayPos.y" r="6" fill="#fff" :stroke="markerColor" stroke-width="2" />
        <text :x="todayPos.x" :y="todayPos.y" text-anchor="middle" dominant-baseline="middle" font-size="7" fill="#000">
          امروز
        </text>
      </g>

      <!-- آیکون‌ها -->
      <g v-for="(evtPos, idx) in eventPositions" :key="'icon-' + idx" class="icon-group" @click="selectEvent(idx)">
        <title>{{ sortedEvents[idx].label }} , {{ sortedEvents[idx].dateLabel }}</title>
        <image :x="evtPos.x - 11" :y="evtPos.y - 11" width="21" height="21"
          :xlink:href="typeIcons[sortedEvents[idx].type] || '/src/assets/images/icons/default.png'" />
      </g>


      <!-- آیکون شروع (فعال سازی گارانتی) -->
      <g class="start-icon">
        <image :x="startIconPos.x - 12" :y="startIconPos.y - 10" width="24" height="24"
          xlink:href="../assets/images/circle/activate.png" />
      </g>
      </svg>

      <div class="week-reminder">
      <p>هفته <span>{{ treatmentProgress.currentWeek }}</span> ام <br/>چرخه درمان</p>
      </div>
    </div>


    <div class="timeLineCard">
      <div v-for="(event, index) in sortedEvents" :key="event._time" class="timelineInfo" @click="selectEvent(index)">
        <div class="timeline-date-container">
          <p class="timeline-date" :class="{ 'past-date': isEventPast(event.date) }">
            {{ moment(event.date).format('jYYYY/jMM/jDD') }}
          </p>
          <img :src="getEventIcon(event)" class="timeline-icon" alt="event icon" />
        </div>
        <div class="timeline-visual">
          <div class="timeline-circle"></div>
          <div class="timeline-line"></div>
        </div>
        <p class="timeline-label">{{ event.label }}</p>
      </div>
      
      <!-- آیتم ثابت انتهای تایم‌لاین -->
      <div class="timelineInfo timeline-end">
        <div class="timeline-date-container">
          <p class="timeline-date"></p>
        </div>
        <div class="timeline-visual">
          <div class="timeline-circle"></div>
        </div>
        <p class="timeline-label">تکمیل چرخه 1 ساله <br /> کاشت ایمپلنت</p>
      </div>
    </div>
  

    <!-- دکمه افزودن -->
    <div class="add-event">
      <button @click="showModal = true">➕ افزودن مرحله درمان</button>
    </div>

    <!-- مدال افزودن رویداد -->
    <div v-if="showModal" class="modal-backdrop" @click.self="showModal = false">
      <div class="modal">
        <h3>افزودن مرحله درمان</h3>
        <form @submit.prevent="saveNewEvent">
          <!-- <label>نام مرحله:</label>
          <input v-model="newEvent.label" required /> -->

          <label>تاریخ:</label>
          <date-picker v-model="newEvent.date" format="YYYY-MM-DD" display-format="jYYYY/jMM/jDD" locale="fa" />

          <label>نوع:</label>
          <select v-model="newEvent.mainType" @change="onMainTypeChange">
            <option value="GENERAL_VISIT">🩺 ویزیت عمومی</option>
            <option value="PROSTHETIC_IMPLANT">🦷 کاشت قطعات پروتزی</option>
          </select>

          <!-- دراپ‌دون برای کاشت قطعات پروتزی -->
          <div v-if="newEvent.mainType === 'PROSTHETIC_IMPLANT'" class="sub-type-container">
            <label>نوع قطعه:</label>
            <select v-model="newEvent.subType">
              <option value="CROWN_INSTALLATION">👑 تاج دندان</option>
              <option value="ABUTMENT_INSTALLATION">🦷 اباتمنت</option>
              <option value="FIXTURE_REINSTALL">🔧 فیکسچر</option>
            </select>
          </div>

          <label>توضیحات:</label>
          <input v-model="newEvent.notes" placeholder="یادداشت‌ها" />

          <div class="actions">
            <button type="submit">افزودن</button>
            <button type="button" @click="showModal = false">انصراف</button>
          </div>
        </form>
      </div>
    </div>

    <!-- مودال جزئیات رویداد -->
    <div v-if="showDetailsModal" class="modal-backdrop" @click.self="closeDetailsModal">
      <div class="modal details-modal">
        <div class="modal-header">
          <h3>جزئیات رویداد</h3>
          <button class="close-btn" @click="closeDetailsModal">×</button>
        </div>
        
        <div class="modal-body" v-if="selectedEvent">
          <div class="detail-item">
            <label>عنوان:</label>
            <p>{{ selectedEvent.label }}</p>
          </div>
          
          <div class="detail-item">
            <label>تاریخ:</label>
            <p>{{ moment(selectedEvent.date).format('jYYYY/jMM/jDD') }}</p>
          </div>
          
          <div v-if="selectedEvent.extra?.یادداشت" class="detail-item">
            <label>یادداشت:</label>
            <p>{{ selectedEvent.extra.یادداشت }}</p>
          </div>
        </div>
        
        <div class="modal-footer">
          <button 
            v-if="selectedEvent?.extra?.نوع === 'GENERAL_VISIT'" 
            @click="openEditModal" 
            class="edit-button"
          >
            ویرایش
          </button>
          <button @click="showConfirmDeleteModal" class="delete-button">حذف</button>
          <button @click="closeDetailsModal" class="close-button">بستن</button>
        </div>
      </div>
    </div>

    <!-- مودال ویرایش رویداد -->
    <div v-if="showEditModal" class="modal-backdrop" @click.self="closeEditModal">
      <div class="modal edit-modal">
        <div class="modal-header">
          <h3>ویرایش مرحله درمان</h3>
          <button class="close-btn" @click="closeEditModal">×</button>
        </div>
        
        <form @submit.prevent="updateEvent" v-if="editingEvent">
          <div class="form-group">
            <label>تاریخ نوبت:</label>
            <date-picker 
              v-model="editingEvent.visit_date" 
              format="YYYY-MM-DD" 
              display-format="jYYYY/jMM/jDD" 
              locale="fa" 
              required 
            />
          </div>

          <div class="form-group">
            <label>نوع نوبت:</label>
            <select v-model="editingEvent.type" required>
              <option value="GENERAL_VISIT">🩺 ویزیت عمومی</option>
              <option value="CROWN_INSTALLATION">👑 نصب تاج دندان</option>
              <option value="ABUTMENT_INSTALLATION">🦷 نصب اباتمنت</option>
              <option value="FIXTURE_REINSTALL">🔧 کاشت فیکسچر</option>
            </select>
          </div>

          <div class="form-group">
            <label>یادداشت‌ها:</label>
            <textarea 
              v-model="editingEvent.notes" 
              placeholder="یادداشت‌های مربوط به این مرحله..."
              rows="3"
            ></textarea>
          </div>

          <div class="form-actions">
            <button type="submit" class="save-button" :disabled="isUpdating">
              {{ isUpdating ? 'در حال ذخیره...' : 'ذخیره تغییرات' }}
            </button>
            <button type="button" @click="closeEditModal" class="cancel-button">
              انصراف
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- مودال تایید حذف -->
    <div v-if="showConfirmModal" class="modal-backdrop" @click.self="closeConfirmModal">
      <div class="confirm-modal">
        <div class="confirm-header">
          <div class="confirm-icon">⚠️</div>
          <h3>تایید حذف</h3>
        </div>
        <div class="confirm-body">
          <p>آیا مطمئن هستید که می‌خواهید این مرحله درمان را حذف کنید؟</p>
          <div class="event-info">
            <strong>{{ selectedEvent?.label }}</strong>
            <span>{{ moment(selectedEvent?.date).format('jYYYY/jMM/jDD') }}</span>
          </div>
        </div>
        <div class="confirm-footer">
          <button @click="confirmDelete" class="confirm-delete-btn">حذف</button>
          <button @click="closeConfirmModal" class="confirm-cancel-btn">انصراف</button>
        </div>
      </div>
    </div>

    <!-- مودال پیام -->
    <div v-if="showMessageModal" class="modal-backdrop" @click.self="closeMessageModal">
      <div class="message-modal" :class="`message-${messageModal.type}`">
        <div class="message-header">
          <div class="message-icon">
            <span v-if="messageModal.type === 'success'">✅</span>
            <span v-else-if="messageModal.type === 'error'">❌</span>
            <span v-else-if="messageModal.type === 'warning'">⚠️</span>
          </div>
          <h3>{{ messageModal.title }}</h3>
        </div>
        <div class="message-body">
          <p>{{ messageModal.message }}</p>
        </div>
        <div class="message-footer">
          <button @click="closeMessageModal" class="message-ok-btn">تایید</button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import DatePicker from 'vue3-persian-datetime-picker'
import axios from 'axios'
import moment from 'moment-jalaali'

// آیکون‌ها
import iconActivation from '../assets/images/circle/activate.png'
import iconRemind from '../assets/images/circle/remind.png'
import iconImplant from '../assets/images/circle/implant.png'
import iconVector from '../assets/images/circle/Vector.png'
import iconCrown from '../assets/images/circle/Crown.png'
import iconFixture from '../assets/images/circle/status=fixture.png'
import iconAbutment from '../assets/images/circle/status=Aboutment.png'

const CENTER = { x: 100, y: 100 }
const RADIUS = 90
const START_ANGLE = -90
const TOTAL_ANGLE = 360

const pastColor = '#1F7DC4'
const futureColor = '#D9D9D9'
const markerColor = '#E74C3C'

const typeIcons = {
  surgery: iconImplant,
  activation: iconActivation,
  visit: iconImplant,
  remind: iconRemind,
  crown: iconCrown,
  fixture: iconFixture,
  abutment: iconAbutment
}

const rawEvents = ref([])

// گرفتن داده از API و تبدیل به ایونت‌ها
onMounted(async () => {
  try {
    const res = await axios.get('https://smilecard.ir/api/patient/implants')
    
    if (res.data && Array.isArray(res.data.implants)) {
      const implants = res.data.implants
      let events = []

      implants.forEach((imp, index) => {        
        // کارت گارانتی
        if (imp.guarantee_card?.issued_at) {
          events.push({
            date: imp.guarantee_card.issued_at,
            dateLabel: `کارت ${imp.guarantee_card.card_number}`,
            label: 'صدور کارت گارانتی',
            type: 'visit',
            extra: {
              شماره_کارت: imp.guarantee_card.card_number,
              وضعیت: imp.guarantee_card.status,
              تاریخ_انقضا: imp.guarantee_card.expires_at
            }
          })
        }

        // تاریخ جراحی
        if (imp.implant_surgery?.surgery_date) {
          events.push({
            date: imp.implant_surgery.surgery_date,
            dateLabel: imp.implant_surgery.surgery_date,
            label: 'جراحی',
            type: 'surgery',
            extra: {
              نوع_جراحی: imp.implant_surgery.surgery_type,
              پزشک: imp.implant_surgery.doctor_id
            }
          })
        }

        // فیکسچرها
        imp.fixtures?.forEach(fix => {
          if (fix.creation_date) {
            events.push({
              date: fix.creation_date,
              dateLabel: fix.creation_date,
              label: 'کاشت فیکسچر',
              type: 'surgery',
              extra: {
                نام: fix.product_name,
                شماره_لات: fix.lot_number,
                نوع: fix.type
              }
            })
          }
        })

        // اباتمنت‌ها
        imp.abutments?.forEach(ab => {
          if (ab.created_at) {
            events.push({
              date: ab.created_at,
              dateLabel: ab.created_at,
              label: 'کاشت اباتمنت',
              type: 'visit',
              extra: {
                نام: ab.product_name,
                شماره_لات: ab.lot_number,
                نوع: ab.type
              }
            })
          }
        })

        // نکست ویزیت‌ها
        imp.implant_surgery?.next_visits?.forEach(v => {
          if (v.visit_date) {
            // تعیین نوع و برچسب بر اساس نوع ویزیت از API
            const getApiEventDetails = (apiType) => {
              const apiEventMap = {
                'GENERAL_VISIT': { label: 'ویزیت عمومی', type: 'remind' },
                'CROWN_INSTALLATION': { label: 'نصب تاج دندان', type: 'crown' },
                'ABUTMENT_INSTALLATION': { label: 'نصب اباتمنت', type: 'abutment' },
                'FIXTURE_REINSTALL': { label: 'کاشت فیکسچر', type: 'fixture' }
              }
              return apiEventMap[apiType] || { label: 'ویزیت', type: 'visit' }
            }
            
            const eventDetails = getApiEventDetails(v.type)
            
            events.push({
              id: v.id, // اضافه کردن ID
              date: v.visit_date,
              dateLabel: v.visit_date,
              label: eventDetails.label,
              type: eventDetails.type,
              extra: {
                نوع: v.type,
                وضعیت: v.status,
                پزشک: v.doctor_id
              }
            })
          }
        })
      })

      // -------------------
      // استندالون ویزیت‌ها
      // -------------------
      if (Array.isArray(res.data.standalone_next_visits)) {
        res.data.standalone_next_visits.forEach(v => {
          if (v.visit_date) {
            // تعیین نوع و برچسب بر اساس نوع ویزیت از API
            const getApiEventDetails = (apiType) => {
              const apiEventMap = {
                'GENERAL_VISIT': { label: 'ویزیت عمومی', type: 'remind' },
                'CROWN_INSTALLATION': { label: 'نصب تاج دندان', type: 'crown' },
                'ABUTMENT_INSTALLATION': { label: 'نصب اباتمنت', type: 'abutment' },
                'FIXTURE_REINSTALL': { label: 'کاشت فیکسچر', type: 'fixture' }
              }
              return apiEventMap[apiType] || { label: 'ویزیت', type: 'visit' }
            }
            
            const eventDetails = getApiEventDetails(v.type)
            
            events.push({
              id: v.id, // اضافه کردن ID
              date: v.visit_date,
              dateLabel: v.visit_date,
              label: eventDetails.label,
              type: eventDetails.type,
              extra: {
                نوع: v.type,
                وضعیت: v.status,
                یادداشت: v.notes
              }
            })
          }
        })
      }

      console.log('🎯 رویدادهای نهایی پردازش شده برای چرخه درمان:', events)
      console.log('🔍 نمونه رویداد با ID:', events.find(e => e.id))
      rawEvents.value = events
    }
  } catch (err) {
    console.error('❌ خطا در دریافت داده‌ها', err)
  }
})


// مرتب‌سازی
const sortedEvents = computed(() => {
  return rawEvents.value
    .map(evt => ({ ...evt, _time: Date.parse(evt.date) }))
    .sort((a, b) => a._time - b._time)
})

// شروع = اولین کارت گارانتی
const minTimestamp = computed(() => sortedEvents.value[0]?._time ?? Date.now())

const guaranteeCardInfo = computed(() => {
  if (rawEvents.value.length === 0) return null
  
  // پیدا کردن اولین کارت گارانتی
  const guaranteeEvent = rawEvents.value.find(event => 
    event.label === 'صدور کارت گارانتی'
  )
  
  if (!guaranteeEvent) return null
  
  return {
    issuedDate: guaranteeEvent.date,
  }
})
// تبدیل تاریخ میلادی به شمسی
const formatToPersianDate = (dateString) => {
  if (!dateString) return 'نامشخص'
  return moment(dateString).format('jYYYY/jMM/jDD')
}

// پایان = 90 روز بعد (سه ماه)
const DAY = 24 * 60 * 60 * 1000
const PERIOD_DAYS = 365
const maxTimestamp = computed(() => minTimestamp.value + PERIOD_DAYS * DAY)

const nowTimestamp = computed(() => {
  const t = Date.now()
  return Math.max(minTimestamp.value, Math.min(maxTimestamp.value, t))
})

/// محاسبه هفته ی چندم از چرخه درمان
const treatmentProgress = computed(() => {
  const daysPassed = Math.floor((nowTimestamp.value - minTimestamp.value) / (24 * 60 * 60 * 1000))
  const currentWeek = Math.ceil(daysPassed / 7)
  
  return {
    currentWeek,
    daysPassed,
  }
})


const pastAngle = computed(() => {
  const range = maxTimestamp.value - minTimestamp.value
  if (range <= 0) return 0
  const passed = nowTimestamp.value - minTimestamp.value
  return (passed / range) * TOTAL_ANGLE
})

function polarToCartesian(cx, cy, radius, angleDeg) {
  const angleRad = (angleDeg * Math.PI) / 180.0
  return {
    x: cx + radius * Math.cos(angleRad),
    y: cy + radius * Math.sin(angleRad)
  }
}

function describeArc(cx, cy, radius, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, radius, endAngle)
  const end = polarToCartesian(cx, cy, radius, startAngle)
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1'
  return `M${start.x},${start.y} A${radius},${radius} 0 ${largeArcFlag} 0 ${end.x},${end.y}`
}

const startIconPos = computed(() =>
  polarToCartesian(CENTER.x, CENTER.y, RADIUS, START_ANGLE)
)

const todayPos = computed(() => {
  const angle = START_ANGLE + pastAngle.value
  return polarToCartesian(CENTER.x, CENTER.y, RADIUS, angle)
})

const inRange = computed(() => {
  const t = Date.now()
  return t >= minTimestamp.value && t <= maxTimestamp.value
})

const eventPositions = computed(() => {
  const range = maxTimestamp.value - minTimestamp.value
  if (range <= 0) return sortedEvents.value.map(() => ({ x: CENTER.x, y: CENTER.y }))
  return sortedEvents.value.map(evt => {
    const normalized = (evt._time - minTimestamp.value) / range
    const angle = START_ANGLE + normalized * TOTAL_ANGLE
    return polarToCartesian(CENTER.x, CENTER.y, RADIUS, angle)
  })
})

const selectedIdx = ref(null)
const showDetailsModal = ref(false)
const selectedEvent = ref(null)
const showEditModal = ref(false)
const editingEvent = ref(null)
const isUpdating = ref(false)
const showConfirmModal = ref(false)
const showMessageModal = ref(false)
const messageModal = ref({
  type: 'success', // success, error, warning
  title: '',
  message: '',
  showCancel: false
})

function selectEvent(idx) {
  selectedIdx.value = idx
  selectedEvent.value = sortedEvents.value[idx]
  showDetailsModal.value = true
}

function closeDetailsModal() {
  showDetailsModal.value = false
  selectedEvent.value = null
  selectedIdx.value = null
}

// توابع مدیریت مودال تایید حذف
function showConfirmDeleteModal() {
  showConfirmModal.value = true
}

function closeConfirmModal() {
  showConfirmModal.value = false
}

function confirmDelete() {
  closeConfirmModal()
  deleteEvent(selectedIdx.value)
}

// توابع مدیریت مودال پیام
function showMessage(type, title, message, showCancel = false) {
  messageModal.value = { type, title, message, showCancel }
  showMessageModal.value = true
}

function closeMessageModal() {
  showMessageModal.value = false
}

function openEditModal(eventIndex = null) {
  console.log('🔧 openEditModal فراخوانی شد:', { eventIndex, selectedEvent: selectedEvent.value, selectedIdx: selectedIdx.value })
  
  // بررسی اینکه eventIndex واقعاً عدد است یا نه
  if (eventIndex && typeof eventIndex === 'object' && eventIndex.isTrusted) {
    console.log('⚠️ eventIndex یک PointerEvent است، از selectedEvent استفاده می‌کنم')
    eventIndex = null
  }
  
  // اگر از تایم‌لاین مستقیماً فراخوانی شده، از eventIndex استفاده کن
  const targetEvent = eventIndex !== null ? sortedEvents.value[eventIndex] : selectedEvent.value
  const targetIndex = eventIndex !== null ? eventIndex : selectedIdx.value
  
  console.log('🎯 رویداد هدف:', targetEvent)
  console.log('🎯 ایندکس هدف:', targetIndex)
  
  if (!targetEvent) {
    console.error('❌ رویداد هدف یافت نشد!')
    return
  }
  
  // بررسی اینکه آیا رویداد قابل ویرایش است یا نه
  if (targetEvent.extra?.نوع !== 'GENERAL_VISIT') {
    console.warn('⚠️ این رویداد قابل ویرایش نیست:', targetEvent.extra?.نوع)
    alert('فقط مراحل "ویزیت عمومی" قابل ویرایش هستند.')
    return
  }
  
  // تبدیل رویداد انتخاب شده به فرمت ویرایش
  editingEvent.value = {
    id: targetEvent.id || targetIndex,
    visit_date: targetEvent.date,
    type: targetEvent.extra?.نوع || 'GENERAL_VISIT',
    notes: targetEvent.extra?.یادداشت || ''
  }
  
  console.log('📝 داده‌های ویرایش:', editingEvent.value)
  
  // اگر از جزئیات مدال فراخوانی شده، آن را ببند
  if (showDetailsModal.value) {
    showDetailsModal.value = false
  }
  
  showEditModal.value = true
  console.log('✅ مدال ویرایش باز شد:', showEditModal.value)
}

function closeEditModal() {
  showEditModal.value = false
  editingEvent.value = null
  isUpdating.value = false
}

function updateEventLocally() {
  // به‌روزرسانی رویداد در آرایه محلی
  const eventIndex = rawEvents.value.findIndex(evt => 
    evt.date === selectedEvent.value.date && 
    evt.label === selectedEvent.value.label
  )
  
  if (eventIndex !== -1) {
    // به‌روزرسانی برچسب و نوع بر اساس انتخاب جدید
    const getEventDetails = (selectedType) => {
      const eventMap = {
        'follow-up': { label: 'پیگیری', type: 'remind' },
        'checkup': { label: 'معاینه', type: 'visit' },
        'GENERAL_VISIT': { label: 'ویزیت عمومی', type: 'remind' },
        'CROWN_INSTALLATION': { label: 'نصب تاج دندان', type: 'crown' },
        'ABUTMENT_INSTALLATION': { label: 'نصب اباتمنت', type: 'abutment' },
        'FIXTURE_REINSTALL': { label: 'کاشت فیکسچر', type: 'fixture' }
      }
      return eventMap[selectedType] || { label: 'ویزیت', type: 'remind' }
    }
    
    const eventDetails = getEventDetails(editingEvent.value.type)
    
        rawEvents.value[eventIndex] = {
          ...rawEvents.value[eventIndex],
          date: editingEvent.value.visit_date,
          dateLabel: editingEvent.value.visit_date,
          label: eventDetails.label,
          type: eventDetails.type,
          extra: {
            ...rawEvents.value[eventIndex].extra,
            نوع: editingEvent.value.type,
            یادداشت: editingEvent.value.notes
          }
        }
  }
  
  // بستن مدال‌ها
  closeEditModal()
  closeDetailsModal()
}


async function updateEvent() {
  if (!editingEvent.value) return
  
  isUpdating.value = true
  
  try {
    // آماده‌سازی داده‌ها برای ارسال به API
    const payload = {
      visit_date: editingEvent.value.visit_date,
      type: editingEvent.value.type,
      notes: editingEvent.value.notes
    }
    
    // ارسال درخواست به API
    const token = localStorage.getItem('access_token') || localStorage.getItem('token')
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    }
    
    try {
      const res = await axios.post(`https://smilecard.ir/api/patient/next-visit/update/${editingEvent.value.id}`, payload, { headers })
      console.log('✅ پاسخ موفق از API ویرایش:', res.data)
      
      if (res.data && res.data.success) {
        updateEventLocally()
        showMessage('success', 'موفقیت', 'مرحله درمان با موفقیت به‌روزرسانی شد')
      } else {
        throw new Error(res.data?.message || 'خطا در به‌روزرسانی')
      }
    } catch (error) {
      if (error.response?.status === 403) {
        const errorMessage = error.response.data?.message || 'دسترسی ندارید'
        console.warn('⚠️ خطای 403 در ویرایش:', errorMessage)
        
        // اگر دسترسی ندارید، فقط به‌روزرسانی محلی انجام بده
        console.log('🔄 انجام به‌روزرسانی محلی به جای API')
        updateEventLocally()
        showMessage('warning', 'هشدار', `${errorMessage}\n\nویرایش فقط به صورت موقت انجام شد.`)
      } else {
        throw error
      }
    }
    
  } catch (error) {
    console.error('خطا در ویرایش مرحله درمان:', error)
    showMessage('error', 'خطا', 'خطا در ویرایش مرحله درمان. لطفاً دوباره تلاش کنید.')
  } finally {
    isUpdating.value = false
  }
}

async function deleteEvent(eventIndex) {
  const event = eventIndex !== undefined ? sortedEvents.value[eventIndex] : selectedEvent.value
  if (!event) return
  
  // نمایش اطلاعات رویداد برای دیباگ
  console.log('رویداد برای حذف:', {
    id: event.id,
    label: event.label,
    date: event.date,
    extra: event.extra
  })
  
  try {
    // اگر رویداد ID دارد، از API حذف کن
    if (event.id) {
      const route = `https://smilecard.ir/api/patient/next-visit/delete/${event.id}`
      console.log('🔗 درخواست حذف به:', route)
      
      // اضافه کردن header های authentication
      const token = localStorage.getItem('access_token') || localStorage.getItem('token')
      const headers = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
      }
      
      try {
        const res = await axios.post(route, {}, { headers })
        console.log('✅ پاسخ موفق از API:', res.data)
        
        // حذف موفقیت‌آمیز
        removeEventFromLocal(event)
        closeDetailsModal()
        showMessage('success', 'موفقیت', 'مرحله درمان با موفقیت حذف شد')
        
      } catch (error) {
        if (error.response?.status === 403) {
          const errorMessage = error.response.data?.message || 'دسترسی ندارید'
          console.warn('⚠️ خطای 403:', errorMessage)
          
          // اگر دسترسی ندارید، فقط حذف محلی انجام بده
          console.log('🔄 انجام حذف محلی به جای API')
          removeEventFromLocal(event)
          closeDetailsModal()
          showMessage('warning', 'هشدار', `${errorMessage}\n\nحذف فقط به صورت موقت انجام شد.`)
        } else {
          throw error
        }
      }
    } else {
      console.warn('⚠️ رویداد ID ندارد، نمی‌توان حذف کرد')
      closeDetailsModal()
      showMessage('error', 'خطا', 'این رویداد قابل حذف نیست زیرا شناسه ندارد')
    }
    
  } catch (error) {
    console.error('خطا در حذف مرحله درمان:', error)
    
    // نمایش پیام خطا بدون حذف محلی
    if (error.response?.status === 404) {
      console.warn('⚠️ API endpoint یافت نشد')
      showMessage('error', 'خطا', 'سرور یافت نشد. لطفاً دوباره تلاش کنید.')
    } else {
      showMessage('error', 'خطا', 'خطا در حذف مرحله درمان. لطفاً دوباره تلاش کنید.')
    }
  }
}

function editEvent(idx) {
  const evt = sortedEvents.value[idx]
  alert(`ویرایش: ${evt.label}, ${evt.dateLabel}`)
}

// تابع بررسی اینکه آیا رویداد گذشته است یا نه
function isEventPast(eventDate) {
  const today = moment().format('YYYY-MM-DD')
  return moment(eventDate).isBefore(today)
}

// تابع دریافت آیکون مناسب برای رویداد
function getEventIcon(event) {
  if (isEventPast(event.date)) {
    return iconVector
  }
  
  // انتخاب آیکون بر اساس نوع رویداد
  return typeIcons[event.type] || iconImplant
}

// فرم افزودن دستی
// import axios from 'axios'

const showModal = ref(false)
const newEvent = ref({
  label: '',
  date: '',
  mainType: 'GENERAL_VISIT',
  subType: 'CROWN_INSTALLATION',
  notes: ''
})

// تابع تغییر نوع اصلی
function onMainTypeChange() {
  // اگر نوع اصلی تغییر کرد، زیرنوع را ریست کن
  if (newEvent.value.mainType === 'GENERAL_VISIT') {
    newEvent.value.subType = null
  } else if (newEvent.value.mainType === 'PROSTHETIC_IMPLANT') {
    newEvent.value.subType = 'CROWN_INSTALLATION'
  }
}

async function saveNewEvent() {
  // تعیین نوع نهایی بر اساس انتخاب کاربر
  const finalType = newEvent.value.mainType === 'GENERAL_VISIT' 
    ? 'GENERAL_VISIT' 
    : newEvent.value.subType

  if (!newEvent.value.date || !finalType) return

  try {
    const payload = {
      type: finalType,
      visit_date: newEvent.value.date,
      notes: newEvent.value.notes
    }

    const res = await axios.post('https://smilecard.ir/api/patient/next-visit-user', payload)

    // برچسب فارسی و نوع مناسب بر اساس انتخاب کاربر
    const getEventDetails = (selectedType) => {
      const eventMap = {
        GENERAL_VISIT: { 
          label: 'ویزیت عمومی', 
          type: 'remind'
        },
        CROWN_INSTALLATION: { 
          label: 'نصب تاج دندان', 
          type: 'crown'
        },
        ABUTMENT_INSTALLATION: { 
          label: 'نصب اباتمنت', 
          type: 'abutment'
        },
        FIXTURE_REINSTALL: { 
          label: 'کاشت فیکسچر', 
          type: 'fixture'
        }
      }
      return eventMap[selectedType] || { label: 'ویزیت', type: 'remind' }
    }

    const eventDetails = getEventDetails(finalType)
    
    rawEvents.value.push({
      date: newEvent.value.date,
      dateLabel: newEvent.value.date,
      label: eventDetails.label,
      type: eventDetails.type,
      extra: { 
        یادداشت: newEvent.value.notes,
        نوع_مرحله: finalType
      }
    })

    // ریست فرم
    showModal.value = false
    newEvent.value = { 
      date: '', 
      mainType: 'GENERAL_VISIT', 
      subType: 'CROWN_INSTALLATION', 
      notes: '' 
    }
  } catch (err) {
    alert('خطا در ثبت مرحله جدید')
  }
}


</script>





<style scoped>
/* همان استایل‌هایی که در کد اولیه دادی */
.circular-timeline {
  max-width: 360px;
  margin: auto;
  text-align: center;
  font-family: 'Vazirmatn', sans-serif;
  padding: 16px;
  padding-top: 30px;
  border-radius: 16px;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.06);
  margin-top: 20px;
}

.guarantee-card-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  text-align: center;
  font-family: 'Vazirmatn';
  font-size: 10px;
  font-style: normal;
  font-weight: 700;
  line-height: 10px;
}

.guarantee-card-info h3 {
  color: #16649F;
}

.card-details p {
  color: #AFB2B5;
}

.circle {
  width: 100%;
  height: auto;
  /* margin-bottom: 16px; */
  padding-inline: 20px;
  padding-top: 10px;
}

.icon-group {
  cursor: pointer;
  transition: transform 0.2s;
}

.icon-group img {
  transform: scale(1.1);
}

.event-details {
  background: #ffffff;
  border: 1px solid #e0e0e0;
  border-left: 4px solid #FFA726;
  border-radius: 10px;
  padding: 14px;
  margin: 16px auto;
  text-align: right;
  font-size: 15px;
  color: #333;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
}

.week-reminder {
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  top: -115px;
  right: 0;
  font-size: 14px;
  color: #16649F;
}

.week-reminder span {
  font-weight: bolder;
  font-size: 18px;
}

.timeLineCard {
  flex-shrink: 0;
  padding: 25px 10px;
  border-radius: 25px;
  border: 1px solid #E6E5E5;
  background: #F3F3F3;
  margin-bottom: 20px;
}

.timeLineCard .timelineInfo {
  display: flex;
  justify-content: space-between;
  align-items: start;
  width: 100%;
  gap: 20px;
  cursor: pointer;
}

.timeLineCard .timelineInfo p {
  width: 100%;
  white-space: pre-line;
  text-align: center;
}

.timeline-date-container {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 10px;
  width: 220px;
}

.timeLineCard .timelineInfo .timeline-date {
  color: #16649F;
  text-align: center;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.timeLineCard .timelineInfo .timeline-date.past-date {
  color: #43C6B3;
}

.timeline-icon {
  width: 20px;
  height: 20px;
}

.timeLineCard .timelineInfo .timeline-label {
  color: #16649F;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  text-align: start;
}

.timelineInfo.timeline-end .timeline-label {
  color: #AFB2B5;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.timelineInfo.timeline-end .timeline-circle {
  background:#AFB2B5 ;
}

.timeline-visual {
  display: flex;
  flex-direction: column; 
  align-items: center;
  justify-content: center;
}

.timeline-circle {
  width: 10px;
  height: 10px;
  background: #16649F;
  border-radius: 50%;
  z-index: 50;
}

.timeline-line {
  width: 2px;
  height: 45px;
  background: #DADADA;
  position: relative;
  margin-top: -9px;
}

.add-event {
  text-align: center;
  margin-bottom: 100px;
}

.add-event button {
  background: #06205c;
  color: white;
  border: none;
  padding: 12px 28px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 15px;
  transition: background 0.3s ease;
  font-family: 'Vazirmatn';
}

.add-event button:hover {
  background: #084a8f;
}

/* استایل‌های مدال */
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(15, 108, 191, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.modal {
  background: #fefefe;
  padding: 28px;
  border-radius: 16px;
  max-width: 360px;
  width: 90%;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.15);
  border: 2px solid #06205c20;
}

.modal h3 {
  margin-bottom: 20px;
  font-size: 20px;
  color: #06205c;
  text-align: center;
}

.modal label {
  display: block;
  margin-top: 14px;
  font-weight: 600;
  text-align: right;
  color: #555;
}

.modal input,
.modal select {
  width: 100%;
  margin-top: 4px;
  padding: 10px;
  border: 1px solid #bbb;
  border-radius: 8px;
  text-align: right;
  font-size: 14px;
  background: #fff;
  font-family: 'Vazirmatn';
}

.sub-type-container {
  margin-top: 12px;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #e9ecef;
}

.sub-type-container label {
  margin-top: 0;
  font-size: 13px;
  color: #666;
}

.actions {
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
  gap: 10px;
  font-family: 'Vazirmatn';
}

.actions button {
  flex: 1;
  padding: 10px 0;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  font-size: 14px;
  font-family: 'Vazirmatn';
}

.actions button:first-child {
  background: #FFA726;
  color: white;
  font-family: 'Vazirmatn';
}

.actions button:last-child {
  background: #e0e0e0;
  color: #333;
}

.actions button:last-child:hover {
  background: #ccc;
}

/* استایل‌های مودال جزئیات */
.details-modal {
  max-width: 350px;
  width: 85%;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #e0e0e0;
}

.modal-header h3 {
  margin: 0;
  font-size: 16px;
  color: #333;
}

.close-btn {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #666;
  padding: 0;
  width: 25px;
  height: 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background 0.3s ease;
}

.close-btn:hover {
  background: #f0f0f0;
}

.modal-body {
  margin-bottom: 15px;
}

.detail-item {
  margin-bottom: 12px;
}

.detail-item label {
  display: block;
  font-weight: 600;
  color: #555;
  margin-bottom: 4px;
  text-align: right;
  font-size: 13px;
}

.detail-item p {
  margin: 0;
  padding: 6px 10px;
  background: #f8f9fa;
  border-radius: 4px;
  text-align: right;
  color: #333;
  font-size: 14px;
  line-height: 1.4;
}

.modal-footer {
  display: flex;
  justify-content: center;
  padding-top: 10px;
  border-top: 1px solid #e0e0e0;
}


/* استایل‌های مدال ویرایش */
.edit-modal {
  max-width: 500px;
  width: 95%;
  max-height: 90vh;
  overflow-y: auto;
}

@media (max-width: 768px) {
  .edit-modal {
    width: 98%;
    max-width: none;
    margin: 10px;
  }
}

@media (max-width: 480px) {
  .edit-modal {
    width: 100%;
    margin: 5px;
    max-height: 95vh;
  }
}

.edit-button,
.delete-button,
.close-button {
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
  font-family: 'Vazirmatn';
  font-weight: 600;
  transition: all 0.3s ease;
  border: none;
  min-height: 40px;
}

.edit-button {
  background: #2196F3;
  color: white;
  margin-left: 8px;
}

.edit-button:hover {
  background: #1976D2;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(33, 150, 243, 0.3);
}

.delete-button {
  background: #f44336;
  color: white;
  margin-left: 8px;
}

.delete-button:hover {
  background: #d32f2f;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(244, 67, 54, 0.3);
}

.close-button {
  background: #FFA726;
  color: white;
}

.close-button:hover {
  background: #FF9800;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(255, 167, 38, 0.3);
}


.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  font-weight: 600;
  color: #555;
  margin-bottom: 6px;
  text-align: right;
  font-size: 14px;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  text-align: right;
  font-size: 14px;
  background: #fff;
  font-family: 'Vazirmatn';
  transition: all 0.3s ease;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #2196F3;
  box-shadow: 0 0 0 2px rgba(33, 150, 243, 0.1);
  transform: translateY(-1px);
}

.form-group textarea {
  resize: vertical;
  min-height: 80px;
}

@media (max-width: 480px) {
  .form-group {
    margin-bottom: 14px;
  }
  
  .form-group label {
    font-size: 13px;
    margin-bottom: 4px;
  }
  
  .form-group input,
  .form-group select,
  .form-group textarea {
    padding: 10px;
    font-size: 13px;
  }
  
  .form-group textarea {
    min-height: 70px;
  }
}

.form-actions {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 20px;
}

.save-button,
.cancel-button {
  flex: 1;
  padding: 12px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-family: 'Vazirmatn';
  font-weight: 600;
  transition: all 0.3s ease;
  border: none;
  min-height: 44px;
}

.save-button {
  background: #4CAF50;
  color: white;
}

.save-button:hover:not(:disabled) {
  background: #45a049;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(76, 175, 80, 0.3);
}

.save-button:disabled {
  background: #ccc;
  cursor: not-allowed;
  opacity: 0.7;
  transform: none;
  box-shadow: none;
}

.cancel-button {
  background: #f44336;
  color: white;
}

.cancel-button:hover {
  background: #da190b;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(244, 67, 54, 0.3);
}

/* استایل‌های مودال تایید حذف */
.confirm-modal {
  background: white;
  border-radius: 16px;
  padding: 0;
  max-width: 400px;
  width: 90%;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  animation: modalSlideIn 0.3s ease-out;
}

.confirm-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #f0f0f0;
}

.confirm-icon {
  font-size: 24px;
  color: #ff9800;
}

.confirm-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #333;
  font-family: 'Vazirmatn';
}

.confirm-body {
  padding: 20px 24px;
}

.confirm-body p {
  margin: 0 0 16px;
  color: #666;
  font-size: 14px;
  line-height: 1.5;
  text-align: right;
}

.event-info {
  background: #f8f9fa;
  padding: 12px 16px;
  border-radius: 8px;
  border-right: 4px solid #ff9800;
}

.event-info strong {
  display: block;
  color: #333;
  font-size: 14px;
  margin-bottom: 4px;
}

.event-info span {
  color: #666;
  font-size: 13px;
}

.confirm-footer {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 24px 20px;
  border-top: 1px solid #f0f0f0;
}

.confirm-delete-btn,
.confirm-cancel-btn {
  flex: 1;
  padding: 12px 20px;
  border-radius: 8px;
  border: none;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Vazirmatn';
}

.confirm-delete-btn {
  background: #f44336;
  color: white;
}

.confirm-delete-btn:hover {
  background: #d32f2f;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(244, 67, 54, 0.3);
}

.confirm-cancel-btn {
  background: #6c757d;
  color: white;
}

.confirm-cancel-btn:hover {
  background: #5a6268;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(108, 117, 125, 0.3);
}

/* استایل‌های مودال پیام */
.message-modal {
  background: white;
  border-radius: 16px;
  padding: 0;
  max-width: 400px;
  width: 90%;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  animation: modalSlideIn 0.3s ease-out;
}

.message-modal.message-success {
  border-top: 4px solid #4CAF50;
}

.message-modal.message-error {
  border-top: 4px solid #f44336;
}

.message-modal.message-warning {
  border-top: 4px solid #ff9800;
}

.message-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #f0f0f0;
}

.message-icon {
  font-size: 24px;
}

.message-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #333;
  font-family: 'Vazirmatn';
}

.message-body {
  padding: 20px 24px;
}

.message-body p {
  margin: 0;
  color: #666;
  font-size: 14px;
  line-height: 1.6;
  text-align: right;
  white-space: pre-line;
}

.message-footer {
  padding: 16px 24px 20px;
  border-top: 1px solid #f0f0f0;
  text-align: center;
}

.message-ok-btn {
  background: #2196F3;
  color: white;
  border: none;
  padding: 12px 32px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Vazirmatn';
}

.message-ok-btn:hover {
  background: #1976D2;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(33, 150, 243, 0.3);
}

/* انیمیشن مودال */
@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(-20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

/* ریسپانسیو برای مودال‌های جدید */
@media (max-width: 768px) {
  .confirm-modal,
  .message-modal {
    width: 95%;
    max-width: none;
    margin: 10px;
  }
  
  .confirm-header,
  .message-header {
    padding: 16px 20px 12px;
  }
  
  .confirm-body,
  .message-body {
    padding: 16px 20px;
  }
  
  .confirm-footer,
  .message-footer {
    padding: 12px 20px 16px;
  }
}

@media (max-width: 480px) {
  .confirm-modal,
  .message-modal {
    width: 98%;
    margin: 5px;
  }
  
  .confirm-footer {
    flex-direction: column;
  }
  
  .confirm-delete-btn,
  .confirm-cancel-btn {
    width: 100%;
    margin: 0;
  }
}

@media (max-width: 480px) {
  .form-actions {
    flex-direction: column;
    gap: 8px;
  }
  
  .save-button,
  .cancel-button {
    width: 100%;
    padding: 14px 20px;
    font-size: 15px;
  }
}

/* استایل‌های مدال جزئیات */
.details-modal {
  max-width: 450px;
  width: 95%;
  max-height: 90vh;
  overflow-y: auto;
}

@media (max-width: 768px) {
  .details-modal {
    width: 98%;
    max-width: none;
    margin: 10px;
  }
}

@media (max-width: 480px) {
  .details-modal {
    width: 100%;
    margin: 5px;
    max-height: 95vh;
  }
}

.modal-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 15px;
  border-top: 1px solid #e0e0e0;
  gap: 8px;
  flex-wrap: wrap;
}

@media (max-width: 480px) {
  .modal-footer {
    flex-direction: column;
    gap: 8px;
  }
  
  .edit-button,
  .delete-button,
  .close-button {
    width: 100%;
    padding: 12px 16px;
    font-size: 14px;
    margin: 0;
  }
}
</style>

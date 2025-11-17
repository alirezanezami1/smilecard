<template>
  <div class="circular-timeline">
    <!-- SVG دایره -->
    <svg viewBox="0 0 200 200" class="circle">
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
      <g
  v-for="(evtPos, idx) in eventPositions"
  :key="'icon-' + idx"
  class="icon-group"
  @click="selectEvent(idx)"
>
  <title>{{ sortedEvents[idx].label }} — {{ sortedEvents[idx].dateLabel }}</title>
  <image
    :x="evtPos.x - 12"
    :y="evtPos.y - 12"
    width="24"
    height="24"
    :xlink:href="typeIcons[sortedEvents[idx].type] || '/src/assets/images/icons/default.png'"
  />
</g>

<!-- آیکون فعال‌سازی گارانتی در ابتدای دایره -->
<g class="start-icon">
  <image
    :x="startIconPos.x - 12"
    :y="startIconPos.y - 12"
    width="24"
    height="24"
    xlink:href="../assets/images/circle/activate.png"
  />
</g>


      <image xlink:href="../assets/images/circle/teeth.png" x="30" y="50" width="146" height="116" />
    </svg>

    <!-- اطلاعات مرحله -->
    <div v-if="selectedIdx !== null" class="event-details">
      <h4>جزئیات مرحله:</h4>
      <p>📝 {{ sortedEvents[selectedIdx].label }}</p>
      <p>📅 {{ sortedEvents[selectedIdx].dateLabel }}</p>
      <button @click="editEvent(selectedIdx)">✏️ ویرایش</button>
    </div>


  </div>
  <!-- دکمه افزودن -->
  <div class="add-event">
    <button @click="showModal = true">➕ افزودن مرحله جدید</button>
  </div>

  <!-- مدال -->
  <div v-if="showModal" class="modal-backdrop" @click.self="showModal = false">
    <div class="modal">
      <h3>افزودن مرحله درمان</h3>
      <form @submit.prevent="saveNewEvent">
        <label>نام مرحله:</label>
        <input v-model="newEvent.label" required />

        <label>تاریخ:</label>
        <date-picker v-model="newEvent.date" format="YYYY-MM-DD" display-format="jYYYY/jMM/jDD" locale="fa" />

        <label>نوع:</label>
        <select v-model="newEvent.type">
          <option value="surgery">🛠️ جراحی</option>
          <option value="activation">💳 کارت</option>
          <option value="visit">🩺 ویزیت</option>
        </select>

        <div class="actions">
          <button type="submit">افزودن</button>
          <button type="button" @click="showModal = false">انصراف</button>
        </div>
      </form>
    </div>
  </div>

</template>

<script setup>
import { ref, computed } from 'vue'

// import iconSurgery from '@/assets/images/icons/surgery.png'
// import iconCard from '@/assets/images/icons/card.png'
import iconActivation from '../assets/images/circle/activate.png'
import iconRemind from '../assets/images/circle/remind.png'
import iconImplant from '../assets/images/circle/implant.png'


const CENTER = { x: 100, y: 100 }
const RADIUS = 90
const START_ANGLE = -90
const TOTAL_ANGLE = 360

const pastColor = '#1F7DC4'
const futureColor = '#D9D9D9'
const markerColor = '#E74C3C'



const typeIcons = {
  surgery: iconRemind,
  activation: iconActivation,
  visit: iconImplant
}

const statusColors = {
  done: '#2ECC71',
  pending: '#F39C12',
  future: '#BDC3C7'
}

const rawEvents = ref([
  { date: '2025-03-01', dateLabel: '۱۴۰۳/۱۲/۲۵', label: 'جراحی', type: 'activation', status: 'done' },
  { date: '2025-05-10', dateLabel: '۱۴۰۴/۰۲/۲۰', label: 'کارت', type: 'surgery', status: 'done' },
  { date: '2025-08-01', dateLabel: '۱۴۰۴/۰۳/۱۱', label: 'ویزیت', type: 'visit', status: 'pending' },
  { date: '2025-05-23', dateLabel: '۱۴۰۴/۰۳/۱۱', label: 'ویزیت', type: 'visit', status: 'pending' }
])

const sortedEvents = computed(() => {
  return rawEvents.value.map(evt => ({
    ...evt,
    _time: Date.parse(evt.date)
  })).sort((a, b) => a._time - b._time)
})

const minTimestamp = computed(() => sortedEvents.value[0]?._time ?? Date.now())
const maxTimestamp = computed(() => sortedEvents.value.at(-1)?._time ?? Date.now())

const nowTimestamp = computed(() => {
  const t = Date.now()
  return Math.max(minTimestamp.value, Math.min(maxTimestamp.value, t))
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

const startIconPos = computed(() =>
  polarToCartesian(CENTER.x, CENTER.y, RADIUS, START_ANGLE)
)


function describeArc(cx, cy, radius, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, radius, endAngle)
  const end = polarToCartesian(cx, cy, radius, startAngle)
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1'
  return `M${start.x},${start.y} A${radius},${radius} 0 ${largeArcFlag} 0 ${end.x},${end.y}`
}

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

function selectEvent(idx) {
  selectedIdx.value = idx
}

function editEvent(idx) {
  const evt = sortedEvents.value[idx]
  alert(`ویرایش: ${evt.label} - ${evt.dateLabel}`)
}

function addEvent() {
  const newDate = new Date()
  newDate.setMonth(newDate.getMonth() + 2)
  rawEvents.value.push({
    date: newDate.toISOString().split('T')[0],
    dateLabel: 'تاریخ جدید',
    label: 'مرحله جدید',
    type: 'visit',
    status: 'future'
  })
}

// 

import DatePicker from 'vue3-persian-datetime-picker'
const showModal = ref(false)

const newEvent = ref({
  label: '',
  date: '',
  type: 'visit'
})

function saveNewEvent() {
  if (!newEvent.value.label || !newEvent.value.date) return

  rawEvents.value.push({
    date: newEvent.value.date,         // میلادی (مستقیم از v-model)
    // dateLabel: toJalali(newEvent.value.date), // تبدیل برای نمایش شمسی
    label: newEvent.value.label,
    type: newEvent.value.type,
    status: 'future'
  })

  // پاکسازی فرم
  showModal.value = false
  newEvent.value = { label: '', date: '', type: 'visit' }
}

</script>

<style scoped>
.circular-timeline {
  max-width: 360px;
  margin: auto;
  text-align: center;
  font-family: 'Vazirmatn', sans-serif;
  padding: 16px;
  /* background: linear-gradient(135deg, #e3f2fd, #fff); */
  border-radius: 16px;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.06);
  margin-top: 20px;
}

.circle {
  width: 100%;
  height: auto;
  margin-bottom: 16px;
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

.add-event {
  text-align: center;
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

@media (max-width: 480px) {
  .circular-timeline {
    max-width: 90%;
  }

  .event-details {
    font-size: 14px;
  }

  .add-event button {
    width: 70%;
  }
}


/* 🔹 مدال */

.modal-backdrop {
  position: fixed;
  top: 0; left: 0;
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
}

.actions {
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

.actions button {
  flex: 1;
  padding: 10px 0;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  font-size: 14px;
}

.actions button:first-child {
  background: #FFA726;
  color: white;
}
.actions button:last-child {
  background: #e0e0e0;
  color: #333;
}
.actions button:last-child:hover {
  background: #ccc;
}


</style>

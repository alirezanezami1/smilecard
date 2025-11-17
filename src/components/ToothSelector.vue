<!-- ToothSelector.vue -->
<template>
  <div class="tooth-selector">
    <h2 class="title">🦷 انتخاب دندان برای ایمپلنت</h2>

    <select v-model="implantLocation" class="location-select">
      <option disabled value="">انتخاب محل</option>
      <option value="UPPER_RIGHT">فک بالا - راست</option>
      <option value="UPPER_LEFT">فک بالا - چپ</option>
      <option value="LOWER_RIGHT">فک پایین - راست</option>
      <option value="LOWER_LEFT">فک پایین - چپ</option>
    </select>

    <div class="selected-output">
      <p>
        ✅ دندان‌های انتخاب‌شده:
        <span v-if="selectedTeethData.length">{{ selectedTeethData.map(t => t.label).join(', ') }}</span>
        <span v-else>—</span>
        [{{ locationLabels[implantLocation] || 'نامشخص' }}]
      </p>
    </div>

    <div v-if="implantLocation" class="image-wrapper">
      <img src="../assets/images/teeth.png" alt="Teeth Map" class="teeth-image" />
      <button
        v-for="tooth in filteredTeeth"
        :key="tooth.id"
        :style="{ top: tooth.top + '%', left: tooth.left + '%' }"
        :class="['tooth-btn', { active: selectedTeeth.includes(tooth.id) }]"
        @click="selectTooth(tooth.id)"
      >
        {{ tooth.label }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const implantLocation = ref('')
const selectedTeeth = ref([])

const selectTooth = (id) => {
  if (selectedTeeth.value.includes(id)) {
    selectedTeeth.value = selectedTeeth.value.filter(t => t !== id)
  } else {
    selectedTeeth.value.push(id)
  }

    const selectedData = teeth.filter(t => selectedTeeth.value.includes(t.id))
  console.log('Selected teeth data:', selectedData)
}

const locationLabels = {
  UPPER_RIGHT: 'فک بالا - راست',
  UPPER_LEFT:  'فک بالا - چپ',
  LOWER_RIGHT: 'فک پایین - راست',
  LOWER_LEFT:  'فک پایین - چپ'
}

const teeth = [
  // بالا راست (1–8)
  { id: 1,  label: 1, top: 3.7938, left: 55.4335 },
  { id: 2,  label: 2, top: 5.6948, left: 65.0733 },
  { id: 3,  label: 3, top: 9.2645, left: 72.9832 },
  { id: 4,  label: 4, top: 14.4209, left: 78.5028 },
  { id: 5,  label: 5, top: 19.8069, left: 82.6173 },
  { id: 6,  label: 6, top: 27.3604, left: 86.0550 },
  { id: 7,  label: 7, top: 36.0038, left: 89.3077 },
  { id: 8,  label: 8, top: 44.5409, left: 90.6888 },
  // بالا چپ (9–16)
  { id: 9,  label: 8, top: 44.7339, left: 8.0528 },
  { id: 10, label: 7, top: 36.1781, left: 9.4157 },
  { id: 11, label: 6, top: 27.5589, left: 12.7116 },
  { id: 12, label: 5, top: 20.0085, left: 16.1036 },
  { id: 13, label: 4, top: 14.6312, left: 20.2859 },
  { id: 14, label: 3, top: 9.4608, left: 25.7555 },
  { id: 15, label: 2, top: 5.8366, left: 33.6290 },
  { id: 16, label: 1, top: 3.9765, left: 43.2831 },
  // پایین راست (17–24)
  { id: 17, label: 1, top: 96.0018, left: 56.3833 },
  { id: 18, label: 2, top: 94.1309, left: 65.9983 },
  { id: 19, label: 3, top: 90.5177, left: 73.9400 },
  { id: 20, label: 4, top: 85.3551, left: 79.4052 },
  { id: 21, label: 5, top: 80.0003, left: 83.5810 },
  { id: 22, label: 6, top: 72.4082, left: 86.9847 },
  { id: 23, label: 7, top: 63.7894, left: 90.2658 },
  { id: 24, label: 8, top: 55.2600, left: 91.6159 },
  // پایین چپ (25–32)
  { id: 25, label: 8, top: 55.2559, left: 9.0016 },
  { id: 26, label: 7, top: 63.7831, left: 10.3597 },
  { id: 27, label: 6, top: 72.4172, left: 13.6005 },
  { id: 28, label: 5, top: 80.0070, left: 17.0388 },
  { id: 29, label: 4, top: 85.3517, left: 21.2033 },
  { id: 30, label: 3, top: 90.5120, left: 26.6819 },
  { id: 31, label: 2, top: 94.1250, left: 34.5979 },
  { id: 32, label: 1, top: 95.9798, left: 44.2131 }
]

const filteredTeeth = computed(() => {
  switch (implantLocation.value) {
    case 'UPPER_RIGHT': return teeth.slice(0, 8)
    case 'UPPER_LEFT':  return teeth.slice(8, 16)
    case 'LOWER_RIGHT': return teeth.slice(16, 24)
    case 'LOWER_LEFT':  return teeth.slice(24, 32)
    default: return []
  }
})

const jaw = computed(() => {
  if (implantLocation.value === 'UPPER_RIGHT' || implantLocation.value === 'UPPER_LEFT') return 'Upper'
  if (implantLocation.value === 'LOWER_RIGHT' || implantLocation.value === 'LOWER_LEFT') return 'Lower'
  return ''
})
const side = computed(() => {
  if (implantLocation.value === 'UPPER_RIGHT' || implantLocation.value === 'LOWER_RIGHT') return 'Right'
  if (implantLocation.value === 'UPPER_LEFT'  || implantLocation.value === 'LOWER_LEFT')  return 'Left'
  return ''
})

const selectedTeethData = computed(() => {
  return filteredTeeth.value.filter(t => selectedTeeth.value.includes(t.id))
})

watch([jaw, side], ([newJaw, newSide]) => {
  console.log('Jaw:', newJaw, '| Side:', newSide)
})


defineExpose({
  implantLocation,
  selectedTeethData,
  jaw,
  side
})
</script>

<style scoped>
.tooth-selector {
  direction: rtl; text-align: center; max-width: 500px; margin: 0 auto;
  font-family: 'Vazirmatn', sans-serif;
}
.title { font-size: 18px; color: #005baa; margin-bottom: 16px; }
.location-select {
  padding: 8px 12px; font-size: 14px; border-radius: 8px; border: 1px solid #ccc; margin-bottom: 20px;
}
.image-wrapper { position: relative; display: inline-block; width: 100%; max-width: 400px; }
.teeth-image { width: 100%; height: auto; display: block; }
.tooth-btn {
  position: absolute; transform: translate(-50%, -50%);
  width: 28px; height: 28px; border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #ffffff, #e6f7ff);
  border: 2px solid #0093c4;
  box-shadow: inset 0 2px 4px rgba(255,255,255,0.8), 0 2px 6px rgba(0,0,0,0.15);
  font-size: 13px; color: #005f7a; cursor: pointer; text-align: center; line-height: 24px;
  transition: transform 0.2s ease, background 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}
.tooth-btn:hover {
  transform: translate(-50%, -50%) scale(1.15);
  background: #e0f7ff;
  box-shadow: inset 0 1px 3px rgba(255,255,255,0.9), 0 4px 10px rgba(0,0,0,0.2);
  border-color: #007fa3;
}
.tooth-btn.active {
  background: #D95461; color: #ffffff; border-color: #006a90;
  box-shadow: 0 0 6px rgba(0,147,196,0.7), inset 0 2px 4px rgba(255,255,255,0.5);
}
.selected-output { margin-top: 20px; font-size: 16px; }
</style>

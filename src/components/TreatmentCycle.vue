<template>
  <div class="header">
    <h2>چرخه درمان من</h2>
    <ButtonBack />
  </div>
  <div class="container">
  <StoryList :stories="storyStore.getStories" />
    <!-- <TimelineStyled :steps="steps" />
    <Timeline :steps="steps" /> -->
    <TimelineCircle />
    <div class="timeline-wrapper-scrollable">
      <!-- <TimelineCard /> -->
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import StoryList from "../components/StoryList.vue";
import Timeline from "../components/Timeline.vue";
import CircleTimeline from "./CircleTimeline.vue";

const steps = [
  { title: "جراحی کاشت فیکچر", date: "1403/05/24", type: "done", icon: "🦷" },
  {
    title: "فعال‌سازی کارت گارانتی",
    date: "1403/05/27",
    type: "done",
    icon: "✔️",
  },
  { title: "نصب تاج دندان", months: "6", type: "future", icon: "🦷" },
  {
    title: "تماس با دکتر برای گرفتن وقت",
    date: "1404/06",
    months: "9",
    type: "alert",
    icon: "📞",
  },
  { title: "بهبودی کامل", type: "future" },
];

import { useStoryStore } from "../store/storyStore";
import { computed } from "vue";
import TimelineStyled from "./TimelineStyled.vue";
import TimelineCircle from "./TimelineCircle.vue";
import TimelineCard from "./TimelineCard.vue";


const storyStore = useStoryStore();
const stories = computed(() => storyStore.getStories);

onMounted(() => {
  storyStore.fetchStories()
})

</script>

<style scoped>
/* .container {
  max-width: 420px;
  margin: 0 auto;
  padding: 16px;
} */
.timeline-wrapper-scrollable {
  max-height: 100vh; /* یا مثلاً 600px */
  overflow-y: auto;
  padding-bottom: 32px; /* مهم: برای جلوگیری از بریدگی آخر */
}

.header {
  padding: 12px 16px;
  margin-bottom: 20px;
  text-align: center;
  background-color: transparent; /* بدون پس‌زمینه پررنگ */
}

.header h2 {
  font-size: 20px;       /* نه خیلی بزرگ */
  font-weight: 500;      /* متوسط */
  color: #333;           /* خاکستری ملایم */
  margin: 0;
  line-height: 1.3;
  /* font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; */
}


</style>
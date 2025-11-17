<template>
  <div class="dental-timeline-wrapper">
    <h2>گاه‌شمار رویدادهای دندانپزشکی</h2>

    <section class="timeline-section future-events" v-if="futureEvents.length > 0">
      <h3><i class="fas fa-calendar-alt icon-header"></i>اقدامات آتی</h3>
      <div class="timeline">
        <div
          v-for="event in futureEvents"
          :key="event.id"
          class="timeline-item future"
          :style="{ '--event-accent-color': event.color || '#2ecc71' }"
        >
          <div class="timeline-icon-container">
            <div class="timeline-icon">
              <i :class="event.icon || 'fas fa-clock'"></i>
            </div>
          </div>
          <div class="timeline-content">
            <div class="content-header">
              <h4>{{ event.title }}</h4>
              <span class="countdown-badge">{{ getCountdown(event.date) }}</span>
            </div>
            <p class="event-date">تاریخ: {{ formatDate(event.date, true) }}</p>
            <p v-if="event.details" class="event-details">{{ event.details }}</p>
            <p v-if="event.doctor" class="event-doctor">
              <i class="fas fa-user-md"></i> دکتر: {{ event.doctor }}
            </p>
          </div>
        </div>
      </div>
    </section>
    <div v-else-if="!isLoading && futureEvents.length === 0 && events.length > 0" class="no-events-placeholder">
        <p><i class="fas fa-calendar-check"></i> هیچ اقدام آتی برنامه‌ریزی نشده است.</p>
    </div>


    <section class="timeline-section past-events" v-if="pastEvents.length > 0">
      <h3><i class="fas fa-history icon-header"></i>سوابق گذشته</h3>
      <div class="timeline">
        <div
          v-for="event in pastEvents"
          :key="event.id"
          class="timeline-item past"
          :style="{ '--event-accent-color': event.color || '#95a5a6' }"
        >
          <div class="timeline-icon-container">
            <div class="timeline-icon">
              <i :class="event.icon || 'fas fa-check-circle'"></i>
            </div>
          </div>
          <div class="timeline-content">
            <h4>{{ event.title }}</h4>
            <p class="event-date">تاریخ: {{ formatDate(event.date) }}</p>
            <p v-if="event.details" class="event-details">{{ event.details }}</p>
            <p v-if="event.doctor" class="event-doctor">
              <i class="fas fa-user-md"></i> دکتر: {{ event.doctor }}
            </p>
          </div>
        </div>
      </div>
    </section>
     <div v-else-if="!isLoading && pastEvents.length === 0 && events.length > 0" class="no-events-placeholder">
        <p><i class="fas fa-folder-open"></i> هیچ سابقه‌ای یافت نشد.</p>
    </div>

    <div v-if="!isLoading && events.length === 0" class="no-events-placeholder initial">
        <p><i class="fas fa-notes-medical"></i> هنوز هیچ رویدادی برای این بیمار ثبت نشده است.</p>
        <p class="subtle">برای شروع، یک رویداد جدید اضافه کنید.</p>
    </div>

    <div v-if="isLoading" class="loading-placeholder">
        <p><i class="fas fa-spinner fa-spin"></i> در حال بارگذاری رویدادها...</p>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted, onUnmounted } from 'vue';

export default {
  name: 'DentalTimeline',
  props: {
    events: {
      type: Array,
      required: true,
      default: () => [],
      // Example event structure:
      // {
      //   id: 1,
      //   title: 'معاینه و مشاوره',
      //   date: '2025-06-15T10:00:00Z', // Use ISO format, preferably UTC
      //   details: 'بررسی وضعیت کلی دندان‌ها و ارائه طرح درمان.',
      //   doctor: 'دکتر مینا احمدی',
      //   icon: 'fas fa-user-md', // Font Awesome icon class
      //   color: '#3498db' // Accent color for the event
      // }
    },
    isLoading: {
      type: Boolean,
      default: false,
    }
  },
  setup(props) {
    const now = ref(new Date()); // Current date and time
    let timer = null;

    // Update 'now' every minute to keep countdowns fresh
    onMounted(() => {
      now.value = new Date(); // Initial set
      timer = setInterval(() => {
        now.value = new Date();
      }, 60000); // Update every 60 seconds
    });

    onUnmounted(() => {
      if (timer) {
        clearInterval(timer);
      }
    });

    const sortedEvents = computed(() => {
      // Ensure dates are valid Date objects for robust sorting
      return [...props.events]
        .map(event => ({ ...event, dateObj: new Date(event.date) }))
        .sort((a, b) => a.dateObj - b.dateObj);
    });

    const futureEvents = computed(() => {
      const today = new Date(now.value);
      // Set time to 00:00:00 for today to compare dates correctly for "future"
      today.setHours(0, 0, 0, 0);
      return sortedEvents.value
        .filter(event => event.dateObj >= today)
        .sort((a, b) => a.dateObj - b.dateObj); // Ascending for future (soonest first)
    });

    const pastEvents = computed(() => {
      const today = new Date(now.value);
      today.setHours(0,0,0,0);
      return sortedEvents.value
        .filter(event => event.dateObj < today)
        .sort((a, b) => b.dateObj - a.dateObj); // Descending for past (most recent first)
    });

    const formatDate = (dateString, includeTime = false) => {
      const date = new Date(dateString);
      const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      };
      if (includeTime) {
        options.hour = '2-digit';
        options.minute = '2-digit';
        // options.timeZoneName = 'short'; // Optional: display timezone
      }
      return date.toLocaleDateString('fa-IR', options);
    };

    const getCountdown = (dateString) => {
      const eventDate = new Date(dateString);
      const today = new Date(now.value);

      // Normalize eventDate and today to compare dates only (start of day)
      const eventDateStartOfDay = new Date(eventDate);
      eventDateStartOfDay.setHours(0, 0, 0, 0);

      const todayStartOfDay = new Date(today);
      todayStartOfDay.setHours(0, 0, 0, 0);

      if (eventDateStartOfDay.getTime() < todayStartOfDay.getTime()) {
        return 'پایان یافته'; // Should ideally not happen for future events
      }

      const diffTime = eventDateStartOfDay.getTime() - todayStartOfDay.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 0) {
        return 'امروز';
      }
      if (diffDays === 1) {
        return 'فردا';
      }
      return `${diffDays} روز دیگر`;
    };

    return {
      futureEvents,
      pastEvents,
      formatDate,
      getCountdown,
    };
  },
};
</script>

<style scoped>
/*
  For icons, this component assumes you have Font Awesome (or a similar icon library)
  installed and configured in your project. For example, via CDN:
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css">
  Or install via npm: npm install @fortawesome/fontawesome-free
*/

@import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;700&display=swap');

:root {
  --timeline-line-color: #e0e0e0;
  --timeline-bg-color: #f8f9fa;
  --timeline-text-color: #333;
  --timeline-card-bg: #ffffff;
  --timeline-card-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  --timeline-icon-bg: #ffffff;
  --timeline-icon-size: 40px;
  --timeline-icon-font-size: 1.2em;
  --timeline-default-accent: #7f8c8d; /* Default color for past events */
}

.dental-timeline-wrapper {
  font-family: 'Vazirmatn', sans-serif;
  direction: rtl;
  max-width: 900px;
  margin: 30px auto;
  padding: 25px;
  background-color: var(--timeline-bg-color);
  border-radius: 12px;
  color: var(--timeline-text-color);
}

.dental-timeline-wrapper h2 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 40px;
  font-weight: 700;
  font-size: 2em;
}

.timeline-section {
  margin-bottom: 50px;
}

.timeline-section h3 {
  font-size: 1.6em;
  color: #34495e;
  margin-bottom: 25px;
  padding-bottom: 10px;
  border-bottom: 2px solid #bdc3c7;
  display: flex;
  align-items: center;
}

.icon-header {
  margin-left: 10px; /* For RTL, icon is to the right of text, so margin-left */
  font-size: 0.9em;
  color: #7f8c8d;
}

.timeline {
  position: relative;
  padding-right: 30px; /* Space for the timeline line and icons */
}

/* The main timeline vertical line */
.timeline::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  right: calc(var(--timeline-icon-size) / 2); /* Centered with icon */
  transform: translateX(50%);
  width: 3px;
  background-color: var(--timeline-line-color);
  border-radius: 2px;
}

.timeline-item {
  position: relative;
  margin-bottom: 30px;
  display: flex;
  align-items: flex-start;
}

.timeline-icon-container {
  position: absolute;
  right: 0;
  top: 0; /* Align with the top of the content card */
  transform: translateX(calc(var(--timeline-icon-size) / 2 - 1.5px)); /* Adjust to center on line */
  z-index: 10;
}

.timeline-icon {
  width: var(--timeline-icon-size);
  height: var(--timeline-icon-size);
  background-color: var(--event-accent-color, var(--timeline-default-accent));
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--timeline-icon-font-size);
  box-shadow: 0 2px 6px rgba(0,0,0,0.15);
  border: 3px solid var(--timeline-bg-color); /* Creates a nice separation from the line */
}

.timeline-content {
  background-color: var(--timeline-card-bg);
  padding: 20px;
  border-radius: 8px;
  box-shadow: var(--timeline-card-shadow);
  flex-grow: 1;
  margin-right: calc(var(--timeline-icon-size) + 25px); /* Space from icon */
  border-right: 4px solid var(--event-accent-color, var(--timeline-default-accent));
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.timeline-item:hover .timeline-content {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(0,0,0,0.12);
}

.timeline-content h4 {
  margin-top: 0;
  margin-bottom: 8px;
  color: var(--event-accent-color, #333);
  font-size: 1.25em;
  font-weight: 500;
}

.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.countdown-badge {
  background-color: var(--event-accent-color, #e67e22);
  color: white;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.85em;
  font-weight: 500;
  white-space: nowrap;
}

.timeline-item.future .countdown-badge {
   background-color: var(--event-accent-color, #27ae60); /* Default future color */
}

.timeline-item.past .timeline-content h4 {
  color: var(--event-accent-color, #7f8c8d); /* More subdued for past events */
}
.timeline-item.past .timeline-content {
  opacity: 0.9;
}


.event-date {
  font-size: 0.9em;
  color: #555;
  margin-bottom: 10px;
}

.event-details {
  font-size: 0.95em;
  color: #666;
  line-height: 1.6;
  margin-bottom: 8px;
}

.event-doctor {
  font-size: 0.9em;
  color: #777;
}
.event-doctor i {
  margin-left: 5px;
}

/* Placeholder styles */
.no-events-placeholder, .loading-placeholder {
  text-align: center;
  padding: 40px 20px;
  color: #7f8c8d;
  font-size: 1.1em;
  background-color: var(--timeline-card-bg);
  border-radius: 8px;
  margin-top: 20px;
  box-shadow: var(--timeline-card-shadow);
}
.no-events-placeholder.initial {
    background-color: transparent;
    box-shadow: none;
}
.no-events-placeholder i, .loading-placeholder i {
  font-size: 1.8em;
  margin-bottom: 15px;
  display: block;
  color: #bdc3c7;
}
.no-events-placeholder.initial i {
    color: #3498db;
}
.no-events-placeholder .subtle {
    font-size: 0.9em;
    color: #95a5a6;
}


/* Responsive adjustments */
@media (max-width: 768px) {
  .dental-timeline-wrapper {
    padding: 15px;
  }
  .dental-timeline-wrapper h2 {
    font-size: 1.6em;
    margin-bottom: 30px;
  }
  .timeline-section h3 {
    font-size: 1.3em;
  }
  .timeline {
    padding-right: 20px; /* Adjust space for line on smaller screens */
  }
  .timeline-content {
    margin-right: calc(var(--timeline-icon-size) + 15px);
    padding: 15px;
  }
   .timeline-content h4 {
    font-size: 1.1em;
  }
  .content-header {
    flex-direction: column;
    align-items: flex-start;
  }
  .countdown-badge {
    margin-top: 5px;
    align-self: flex-start; /* Keep it to the right in RTL */
  }
}

@media (max-width: 480px) {
  :root {
    --timeline-icon-size: 36px;
    --timeline-icon-font-size: 1em;
  }
   .timeline-content h4 {
    font-size: 1em;
  }
  .event-date, .event-details, .event-doctor {
    font-size: 0.85em;
  }
  .countdown-badge {
    font-size: 0.8em;
    padding: 3px 8px;
  }
}

</style>

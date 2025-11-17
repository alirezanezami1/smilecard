import { defineStore } from 'pinia'

export const useTimelineStore = defineStore('timeline', {
  state: () => ({
    steps: [
      {
        id: 1,
        title: 'جراحی کاشت فیکچر',
        date: '1403/05/24',
        icon: '🦷',
        type: 'done'
      },
      {
        id: 2,
        title: 'فعال‌سازی کارت گارانتی',
        date: '1403/05/27',
        icon: '✔️',
        type: 'done'
      },
      {
        id: 3,
        title: 'نصب تاج دندان',
        months: 6,
        icon: '👑',
        type: 'orange'
      },
      {
        id: 4,
        title: 'تماس با دکتر برای گرفتن وقت',
        date: '1404/06',
        months: 9,
        icon: '📞',
        type: 'alert'
      },
      {
        id: 5,
        title: 'بهبودی کامل',
        icon: '🌿',
        type: 'future'
      }
    ]
  }),

  getters: {
    allSteps: (state) => state.steps,
    activeStep: (state) => state.steps.find(step => step.type === 'alert' || step.type === 'orange')
  }
})

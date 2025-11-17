import { defineStore } from 'pinia'
import axios from 'axios'

export const useStoryStore = defineStore('story', {
  state: () => ({
    stories: []
  }),

  getters: {
    getStories: (state) => state.stories
  },

  actions: {
    async fetchStories() {
      try {
        console.log('📖 درخواست API برای دریافت استوری‌ها...')
        const response = await axios.get(
          'https://smilecard.ir/api/patient/stories'
        )
        console.log('📥 پاسخ کامل API استوری‌ها:', response.data)
        const rawStories = response.data.stories || []
        console.log('📚 استوری‌های خام دریافتی:', rawStories)

        this.stories = rawStories
          .filter(story => story.is_active === "1")
          .map(story => ({
            id: story.id,
            cover: story.cover_image?.url || null,
            image: story.image?.url || null
          }))
          .filter(story => story.cover && story.image) // فقط استوری‌هایی که هم cover و هم image دارند
        
        console.log('✅ استوری‌های نهایی پردازش شده:', this.stories)
      } catch (error) {
        console.error('خطا در دریافت استوری‌ها:', error)
      }
    }
  }
})

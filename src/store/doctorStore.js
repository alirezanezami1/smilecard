import { defineStore } from 'pinia'

export const useDoctorStore = defineStore('doctor', {
  state: () => ({
    doctors: [
      {
        id: 0,
        name: 'دکتر بهروز حسینی',
        avatar: 'https://randomuser.me/api/portraits/men/75.jpg',
        experience: 10,
        rating: 4.5,
        patients: 212,
        userRating: 2,
        bio: 'دکتری حرفه‌ای دندان‌پزشکی در تهران...',
        address: 'تهران، خ سهروردی، خ بهبود، پلاک 11، طبقه دوم'
      },
      {
        id: 1,
        name: 'دکتر سارا احمدی',
        avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
        experience: 12,
        rating: 4.8,
        patients: 340,
        userRating: 4,
        bio: 'متخصص ایمپلنت و جراحی...',
        address: 'تهران، خ ولیعصر، پلاک 75، طبقه سوم'
      }
    ]
  }),

  getters: {
    getDoctorById: (state) => (id) => state.doctors.find(doc => doc.id === id)
  }
})

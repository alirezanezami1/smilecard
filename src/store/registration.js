// src/store/registration.js
import { defineStore } from 'pinia'

export const useRegistrationStore = defineStore('registration', {
  state: () => ({
    userData: null,
  }),
  actions: {
    setUserData(data) {
      this.userData = data
    },
    clear() {
      this.userData = null
    }
  }
})

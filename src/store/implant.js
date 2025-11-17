// src/store/implant.js
import { defineStore } from 'pinia'

const KEY = 'selected_implant'

export const useImplantStore = defineStore('implant', {
  state: () => ({
    selectedImplant: null
  }),
  actions: {
    setSelectedImplant(item) {
      this.selectedImplant = item
      // برای دوام در رفرش
      sessionStorage.setItem(KEY, JSON.stringify(item))
    },
    loadSelectedImplant() {
      if (!this.selectedImplant) {
        const raw = sessionStorage.getItem(KEY)
        if (raw) this.selectedImplant = JSON.parse(raw)
      }
    },
    clearSelectedImplant() {
      this.selectedImplant = null
      sessionStorage.removeItem(KEY)
    }
  }
})

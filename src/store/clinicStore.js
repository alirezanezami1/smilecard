import { defineStore } from 'pinia'

export const useClinicStore = defineStore('clinic', {
  state: () => ({
    doctorId: null,
    doctorName: '',
    clinicId: null,
    clinicName: '',
    clinicCode: ''
  }),
  actions: {
    setClinicInfo({ doctorId, doctorName, clinicId, clinicName, clinicCode }) {
      this.doctorId = doctorId
      this.doctorName = doctorName
      this.clinicId = clinicId
      this.clinicName = clinicName
      this.clinicCode = clinicCode
    }
  },
  persist: true 
})

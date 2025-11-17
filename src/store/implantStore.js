// ../store/implantStore.js


import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useImplantStoreList = defineStore('implantStore', () => {
  const implants = ref([])
  const selectedImplant = ref(null)

  function setImplants(list) {
    implants.value = list
  }
  function setSelectedImplant(item) {
    selectedImplant.value = item
  }

  return { implants, selectedImplant, setImplants, setSelectedImplant }
})

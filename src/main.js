import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useAuthStore } from './store/auth'
import axios from 'axios'

import buttonBack from './components/ButtonBack.vue'

import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faHome, faThLarge, faCreditCard, faUser } from '@fortawesome/free-solid-svg-icons'
import numberToPersian from './directives/numberToPersian'


import './assets/main.css'
import './assets/fonts.css'


const app = createApp(App)


library.add(faHome, faThLarge, faCreditCard, faUser)

app.use(createPinia())
app.use(router)



// بازیابی توکن از localStorage
const auth = useAuthStore()
auth.initAuthFromStorage()

axios.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.status === 401) {
      authStore.clearAuth()
      router.push('/login')
    }
    return Promise.reject(error)
  }
)

app.directive('persian-numbers', numberToPersian)

app.component('fa-icon', FontAwesomeIcon)
app.component('ButtonBack', buttonBack)


app.mount('#app')
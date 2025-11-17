import { createRouter, createWebHistory } from 'vue-router'
import SplashScreen from '../components/SplashScreen.vue'
import LoginForm from '../components/LoginForm.vue'
import OtpVerification from '../components/OtpVerification.vue'
import Dashboard from '../components/Dashboard.vue'
import UserInfoForm from '../components/UserInfoForm.vue'
import DentistList from '../components/DentistList.vue'
import ImplenetInfo from '../components/ImplenetInfo.vue'
import UserPanel from '../components/UserPanel.vue'
import ImplantInfoForm from '../components/ImplantInfoForm.vue'
import ImplantList from '../components/ImplantList.vue'
import DoctorList from '../components/DoctorList.vue'
import DoctorDetail from '../components/DoctorDetail.vue'
import TreatmentCycle from '../components/TreatmentCycle.vue'
import StartScreen from '../components/StartScreen.vue'
import SplashWelcome from '../components/screens/SplashWelcome.vue'
import LoginFlow from '../components/login/LoginFlow.vue'
import UserInfoPreview from '../components/UserInfoPreview.vue'
import Step3Login from '../components/login/Step3Login.vue'
import ImplantInfoOne from '../components/ImplantInfoOne.vue'
import ImplantInfoDetail from '../components/ImplantInfoDetail.vue'
import ImplantConfirm from '../components/ImplantConfirm.vue'
import UserInfoStepOne from '../components/user-info/UserInfoStepOne.vue'
import UserInfoStepTwo from '../components/user-info/UserInfoStepTwo.vue'
import UserInfoConfirm from '../components/user-info/UserInfoConfirm.vue'
import WarrantyEdit from '../components/WarrantyEdit.vue'


// User Confirm 

import { useAuthStore } from '../store/auth'  // مسیر صحیح به فایل auth.js
import WarrantyDetail from '../components/WarrantyDetail.vue'
import CameraScan from '../components/CameraScan.vue'
import FaqPage from '../components/FaqPage.vue'
import DoctorWelcome from '../components/screens/DoctorWelcome.vue'
import HomePage from '../components/screens/HomePage.vue'


// Route List
import RouteList from '../views/RouteList.vue'
import RegisterFotm from '../components/missed/RegisterFotm.vue'
import TermsAndConditions from '../components/missed/TermsAndConditions.vue'
import UserProfilePage from '../components/UserProfilePage.vue'



// missed
import AddImplantPart from '../components/missed/AddImplantPart.vue'
import CategoryPosts from '../components/missed/CategoryPosts.vue'
import PostDetail from '../components/missed/PostDetail.vue'
import ProductList from '../components/non-publish/ProductList.vue'
import OrdersList from '../components/non-publish/OrdersList.vue'
import SalesReport from '../components/non-publish/SalesReport.vue'
import EditProfileView from '../components/user-info/EditProfileView.vue'
import WarrantyCardPage from '../components/WarrantyCardPage.vue'








const routes = [

  {
    path: '/login',
    name: 'Login',
    component: LoginForm
  },
  {
    path: '/otp',
    name: 'Otp',
    component: OtpVerification
  },
  {
    path: '/dashboard',
    name: 'Dahsboard',
    component: Dashboard
  },
  {
    path: '/user-info', 
    name: 'UserInfo',
    component: UserInfoForm,
    meta: { requiresAuth: false }
  },
  {
    path: '/dentist-info', 
    name: 'dentist',
    component: DentistList,
    meta: { requiresAuth: true }
  },
  {
    path: '/implant-info', 
    name: 'implant',
    component: ImplenetInfo,
    meta: { requiresAuth: true }
  },
  {
    path: '/user-panel', 
    name: 'UserPanel',
    component: UserPanel,
    meta: { requiresAuth: true }
  },
  {
    path: '/implant-form', 
    name: 'ImplantForm',
    component: ImplantInfoForm,
    meta: { requiresAuth: true }
  },
  {
    path: '/implant-list',
    name: 'ImplantList',
    component: ImplantList,
    meta: { requiresAuth: true }
  },
  {
    path: '/doctor-list', 
    name: 'DoctorList',
    component: DoctorList,
    meta: { requiresAuth: true }
  },
  {
    path: '/doctor/:id',
    name: 'DoctorDetail',
    component: DoctorDetail,
    props: true,
    meta: { requiresAuth: true }
  },
  {
    path: '/treatment',
    name: 'TreatmentCycle',
    component: TreatmentCycle,
    meta: { requiresAuth: true }
  },
  {
    path: '/start-screen',
    name: 'StartScreen',
    component: StartScreen,
  },
  {
    path: '/',
    name: 'HomeRedirect',
    beforeEnter: (to, from, next) => {
      const auth = useAuthStore()
      auth.initAuthFromStorage() // مهم: بازیابی از localStorage
      if (auth.token) {
        next('/user-panel')
      } else {
        next('/splash-welcome')
      }
    }
  },
  {
    path: '/splash-welcome',
    name: 'SplashWelcome',
    component: SplashWelcome,
    meta: { requiresAuth: false }
  },
  {
    path: '/login-forms',
    name: 'LoginFlow',
    component: LoginFlow,
    meta: { requiresAuth: false }
  },
  {
    path: '/user-info-preview',
    name: 'UserInfoPreview',
    component: UserInfoPreview,
    meta: { requiresAuth: false }
  },
  {
    path: '/step-login',
    name: 'Step3Login',
    component: Step3Login,
  },
  {
    path: '/implant-info-one',
    name: 'ImplantInfo1',
    component: ImplantInfoOne,
    meta: { requiresAuth: true }
  },
  {
    path: '/implant-info-detail',
    name: 'ImplantInfoDetail',
    component: ImplantInfoDetail,
    meta: { requiresAuth: true }
  },
  {
    path: '/implant-info-confirm',
    name: 'ImplantConfirm',
    component: ImplantConfirm,
    meta: { requiresAuth: false }
  },
  {
    path: '/user-info-1',
    name: 'UserInfoOne',
    component: UserInfoStepOne,
    meta: { requiresAuth: false }
  },
  {
    path: '/user-info-2',
    name: 'UserInfoTwo',
    component: UserInfoStepTwo,
    meta: { requiresAuth: false }
  },
  {
    path: '/user-info-confirm',
    name: 'UserInfoConfirm',
    component: UserInfoConfirm,
    meta: { requiresAuth: false }
  },
  // {
  //   path: '/warranty/:id',
  //   name: 'WarrantyDetail',
  //   component: WarrantyDetail,
  //   props: true
  // },
  {
    path: '/camera-scan',
    name: 'CameraScan',
    component: CameraScan,
    meta : { requiresAuth: true},
  },
  {
    path: '/faq',
    name: 'faq',
    component: FaqPage,
    meta : { requiresAuth: true},
  },
  {
    path: '/home',
    name: 'HomePage',
    component: HomePage,
    meta : { requiresAuth: true},
  },
  {
    path: '/all',
    name: 'RouteList',
    component: RouteList,
    meta: { requiresAuth: false }
  },
  {
    path: '/register',
    name: 'Register',
    component: RegisterFotm,
    meta: { requiresAuth: false }
  },
  {
    path: '/terms',
    name: 'Terms',
    component: TermsAndConditions,
    meta: { requiresAuth: false }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: UserProfilePage,
    meta: { requiresAuth: true }
  },
    {
    path: '/category/:id',
    name: 'CategoryPosts',
    component: CategoryPosts,
    props: true,
    meta: { requiresAuth: true }
  },
      {
  path: "/posts/:id",
    name: 'PostDetail',
    component: PostDetail,
    props: true,
    meta: { requiresAuth: true }
  },
  {
    path: '/doctor-welcome/:id',
    name: 'DoctorWelcome',
    component: DoctorWelcome,
    props: route => ({
      id: route.params.id,
      clinicName: route.query.clinicName || ''
    })
  },
  {
  path: '/warranty/:id/edit',
  name: 'WarrantyEdit',
  component: WarrantyEdit,
},  
{
  path: '/warranty/:implantId/add-part',
  name: 'AddImplantPart',
  component: AddImplantPart,
  props: true,
},
{
  path: '/product-list',
  name: 'ProductList',
  component: ProductList,
  props: false,
},
{
  path: '/order-list',
  name: 'OrdersList',
  component: OrdersList,
  props: false,
},
{
  path: '/sale-report',
  name: 'SalesReport',
  component: SalesReport,
  props: false,
},
{
  path: '/profile/edit',
  name: 'EditProfile',
  component: EditProfileView,
  props: true,
  meta: { requiresAuth: true }
},
{
  path: '/warranty-card',
  name: 'WarrantyCard',
  component: WarrantyCardPage,
  meta: { requiresAuth: true }
},
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// router/index.js
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const token = authStore.token || localStorage.getItem('token')

  if (to.meta.requiresAuth && !token) {
    next('/login-forms')
  } else {
    next()
  }
})



export default router
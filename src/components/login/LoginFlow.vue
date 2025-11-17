// LoginFlow.vue
<template>
  <div class="login-flow">
    <transition :name="transitionName" mode="out-in">
      <component :is="steps[step]" :key="step" @next="next" @prev="prev" />
    </transition>
  </div>
</template>

<script>
import Step1Welcome from './Step1Welcome.vue'
import Step2Options from './Step2Options.vue'
import Step3Login from './Step3Login.vue'
import Step4Password from './Step4Password.vue'
import Step5Agreement from './Step5Agreement.vue'
import Step6Otp from './Step6Otp.vue'

export default {
  data() {
    return {
      step: 0,
      transitionName: 'slide-left',
      steps: [
        Step1Welcome,
        // Step2Options,
        Step3Login,
        // Step4Password,
        // Step5Agreement,
        Step6Otp
      ]
    }
  },
  methods: {
    next() {
      this.transitionName = 'slide-left'
      if (this.step < this.steps.length - 1) this.step++
    },
    prev() {
      this.transitionName = 'slide-right'
      if (this.step > 0) this.step--
    }
  }
}
</script>

<style scoped>
.login-flow {
  /* width: 100vw;
  height: 100vh; */
  overflow: hidden;
  position: relative;
  background-color: #f9f9f9;
}

.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  transition: all 0.4s ease;
  position: absolute;
  width: 100%;
  height: 100%;
}

.slide-left-enter-from,
.slide-right-leave-to {
  transform: translateX(100%);
}

.slide-left-leave-to,
.slide-right-enter-from {
  transform: translateX(-100%);
}
</style>
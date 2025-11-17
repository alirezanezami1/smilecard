<template>
  <div class="step-screen">
    <div class="logofont">
      <img src="../../assets/images/logo-blue.png" class="logo" alt="logo" />
      <p class="welcome-text">به خانواده بزرگ دایو پارس<br /><strong>خوش آمدید!</strong></p>
    </div>
    <h3>فعال سازی کارت گارانتی</h3>
    <!-- <o>حساب کاربری دارید ؟</o> -->
    <button class="main-button" @click="$emit('next')">
      ورود
    </button>
    <button class="secondary-button" @click="$router.push('/register')">
  ساخت حساب کاربری
</button>

    <!-- <p>اگر حساب کاربری قبلی ندارید</p>
    <button class="secondary-button" @click="$emit('next')">
      ساخت حساب کاربری
    </button> -->
  </div>
</template>

<script>
export default {
  name: 'Step1Welcome'
}
</script>

<style scoped>
.step-screen {
  display: flex;
  flex-direction: column;
  align-items: center;
  /* justify-content: center; */
  height: 100vh;
  padding: 24px;
  background-color: #f9f9f9;
  text-align: center;
  overflow: hidden;

}

.logo {
  width: 150px;
  margin-bottom: 24px;
}

.welcome-text {
  font-size: 16px;
  color: #06205c;
  margin-bottom: 40px;
  line-height: 1.8;
}

strong {
  color: #06205c;
  font-weight: bold;
}

.main-button,
.secondary-button {
  width: 67%;
  max-width: 300px;
  padding: 8px;
  font-size: 15px;
  border-radius: 8px;
  margin-bottom: 17px;
  cursor: pointer;
}

.main-button {
  background-color: #06205c;
  color: white;
  border: none;
  font-family: 'Vazir';
}

.secondary-button {
  background-color: white;
  color: #06205c;
  border: 1px solid #06205c;
  font-family: 'Vazir';
}

h3 {
  color: #06205c;
  position: relative;
  top: -54px;
}

.logofont {
  margin-bottom: 100px;
  margin-top: 100px;
}

</style>
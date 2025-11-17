<template>
  <div class="splash-screen">
    <div class="splash-content">
      <!-- لوگو -->
      <div class="logo">
\
        <img src="../assets/images/logo-blue.png" alt="لوگو اپلیکیشن">
      </div>

      <div class="animated-logo">
        <div class="logo-circle"></div>
        <div class="logo-circle delay-1"></div>
        <div class="logo-circle delay-2"></div>
      </div>
      
      <h1>به اپلیکیشن ما خوش آمدید</h1>
      <div class="spinner"></div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SplashScreen',
  mounted() {
    setTimeout(() => {
      this.$router.push('/login')
    }, 3000)
  }
}


</script>

<style scoped>
.splash-screen {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #3b82f6;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.splash-content {
  text-align: center;
  padding: 1rem;
  max-width: 20rem;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}

.logo {
  width: 5rem;
  height: 5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: white;
  border-radius: 50%;
  padding: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.logo svg {
  width: 100%;
  height: 100%;
  color: #3b82f6;
}

.splash-content h1 {
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
  margin: 0;
}

.spinner {
  width: 2rem;
  height: 2rem;
  border: 0.25rem solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 1s ease-in-out infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.animated-logo {
  display: flex;
  gap: 0.5rem;
}

.logo-circle {
  width: 1rem;
  height: 1rem;
  background-color: white;
  border-radius: 50%;
  animation: bounce 1s infinite;
}

.delay-1 {
  animation-delay: 0.2s;
}

.delay-2 {
  animation-delay: 0.4s;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

</style>
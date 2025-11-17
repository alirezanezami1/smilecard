<template>
    <div class="scanner-container">
      <h2 class="title">اسکن کد QR</h2>
      <p class="instructions">
        دوربین را به سمت کد QR بگیرید تا به صورت خودکار هدایت شوید.
      </p>
      
      <!-- راهنمای تست -->
      <div class="test-guide">
        <h4>🧪 راهنمای تست QR Code:</h4>
        <p>برای تست، می‌توانید از QR code زیر استفاده کنید:</p>
        <div class="test-qr">
          <p><strong>مثال URL:</strong></p>
          <code>https://example.com/doctor?doctorId=123&doctorName=دکتر احمدی&clinicId=456&clinicName=کلینیک سلامت</code>
        </div>
        <p><small>💡 این URL را در یک QR code generator آنلاین قرار دهید</small></p>
      </div>
  
      <div id="reader" class="qr-reader"></div>
  
      <p class="scanned" v-if="scannedCode">کد اسکن‌شده: {{ scannedCode }}</p>
      <p class="error" v-if="cameraError">{{ cameraError }}</p>
      
      <!-- نمایش اطلاعات استخراج شده از QR -->
      <div v-if="extractedInfo" class="qr-info">
        <h3>اطلاعات استخراج شده:</h3>
        <p><strong>Doctor ID:</strong> {{ extractedInfo.doctorId || 'ندارد' }}</p>
        <p><strong>Doctor Name:</strong> {{ extractedInfo.doctorName || 'ندارد' }}</p>
        <p><strong>Clinic ID:</strong> {{ extractedInfo.clinicId || 'ندارد' }}</p>
        <p><strong>Clinic Name:</strong> {{ extractedInfo.clinicName || 'ندارد' }}</p>
      </div>
  
      <!-- <button class="back-button" @click="goBack">بازگشت به پنل کاربری</button> -->
    </div>
  </template>
  
  <script setup>
  import { onMounted, ref, onBeforeUnmount } from 'vue'
  import { Html5Qrcode } from 'html5-qrcode'
  import { useRouter } from 'vue-router'
  
  const router = useRouter()
  const scannedCode = ref('')
  const cameraError = ref('')
  const extractedInfo = ref(null)
  let html5QrCode = null
  const isScanning = ref(false)
  
  function goBack() {
    if (html5QrCode && isScanning.value) {
      html5QrCode.stop().then(() => {
        html5QrCode.clear()
        router.push('/user-panel')
      }).catch((err) => {
        console.warn('اسکنر از قبل متوقف شده بود:', err.message)
        router.push('/user-panel')
      })
    } else {
      router.push('/user-panel')
    }
  }
  
  onMounted(() => {
  html5QrCode = new Html5Qrcode("reader")

  html5QrCode.start(
    { facingMode: "environment" },
    { fps: 10, qrbox: 250 },
    (qrCodeMessage) => {
      // 🎯 لاگ اصلی QR code
      console.log('🔍 QR Code اسکن شد:', qrCodeMessage)
      console.log('📱 نوع داده:', typeof qrCodeMessage)
      console.log('📏 طول داده:', qrCodeMessage.length)
      
      scannedCode.value = qrCodeMessage
      isScanning.value = false

        html5QrCode.stop().then(() => {
            try {
                const url = new URL(qrCodeMessage)
                
                // 🎯 لاگ URL تجزیه شده
                console.log('🌐 URL تجزیه شده:', {
                  protocol: url.protocol,
                  hostname: url.hostname,
                  pathname: url.pathname,
                  search: url.search,
                  hash: url.hash
                })

              const doctorId = url.searchParams.get('doctorId')
              const doctorName = url.searchParams.get('doctorName')
              const clinicId = url.searchParams.get('clinicId')
              const clinicName = url.searchParams.get('clinicName')

              // 🎯 لاگ پارامترهای استخراج شده
              const extractedData = {
                doctorId,
                doctorName,
                clinicId,
                clinicName,
                allParams: Object.fromEntries(url.searchParams.entries())
              }
              
              console.log('👨‍⚕️ اطلاعات استخراج شده از QR:', extractedData)
              
              // ذخیره اطلاعات برای نمایش در UI
              extractedInfo.value = extractedData

                if (doctorId) {
                    console.log('✅ QR معتبر - هدایت به صفحه SplashWelcome')
                    router.push({
                        name: 'SplashWelcome',
                        params: { id: doctorId },
                        query: {
                            doctorId,
                            doctorName,
                            clinicId,
                            clinicName,
                            fromQr: true
                        }
                    })
                } else {
                    console.log('❌ QR نامعتبر - doctorId یافت نشد')
                    alert('کد QR معتبر نیست.')
                }
            } catch (err) {
                console.log('❌ خطا در تجزیه URL:', err.message)
                console.log('📄 محتوای QR که خطا داد:', qrCodeMessage)
                alert('کد QR فرمت درستی ندارد.')
            }
        })

    },
    (errorMessage) => {
      // 🎯 لاگ خطاهای اسکن
      console.log('⚠️ خطای اسکن QR:', errorMessage)
    }
  ).then(() => {
    console.log('🎬 اسکنر QR با موفقیت شروع شد')
    isScanning.value = true
  }).catch(err => {
    console.log('❌ خطا در شروع اسکنر QR:', err)
    cameraError.value = 'دسترسی به دوربین ممکن نیست یا کاربر اجازه نداده است.'
    console.error("خطا در شروع اسکن:", err)
  })
})

  onBeforeUnmount(() => {
    if (html5QrCode && isScanning.value) {
      console.log('🛑 توقف اسکنر QR...')
      html5QrCode.stop().then(() => {
        console.log('✅ اسکنر QR متوقف شد')
        html5QrCode.clear()
      }).catch((err) => {
        console.log('⚠️ خطا در توقف اسکنر:', err)
      })
    }
  })
  </script>
  
  
  <style scoped>
  .scanner-container {
    max-width: 400px;
    margin: 0 auto;
    padding: 24px;
    text-align: center;
    font-family: 'Vazirmatn', sans-serif;
  }
  
  .title {
    font-size: 22px;
    font-weight: bold;
    color: #06205c;
    margin-bottom: 12px;
  }
  
  .instructions {
    font-size: 14px;
    color: #555;
    margin-bottom: 16px;
  }
  
  .qr-reader {
    width: 100%;
    height: auto;
    margin-bottom: 16px;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 0 12px rgba(0, 0, 0, 0.1);
  }
  
  .scanned {
    font-size: 14px;
    margin-top: 8px;
    color: green;
    word-break: break-all;
  }
  
  .error {
    font-size: 14px;
    margin-top: 8px;
    color: red;
  }
  
  .back-button {
    margin-top: 20px;
    background-color: #06205c;
    color: white;
    border: none;
    padding: 10px 20px;
    font-size: 14px;
    border-radius: 6px;
    cursor: pointer;
  }
  
  .back-button:hover {
    background-color: #094e91;
  }
  
  .qr-info {
    background-color: #f8f9fa;
    border: 1px solid #dee2e6;
    border-radius: 8px;
    padding: 16px;
    margin-top: 16px;
    text-align: right;
    direction: rtl;
  }
  
  .qr-info h3 {
    color: #06205c;
    margin-bottom: 12px;
    font-size: 16px;
  }
  
  .qr-info p {
    margin: 8px 0;
    font-size: 14px;
    color: #333;
  }
  
  .qr-info strong {
    color: #06205c;
  }
  
  .test-guide {
    background-color: #e3f2fd;
    border: 1px solid #2196f3;
    border-radius: 8px;
    padding: 16px;
    margin: 16px 0;
    text-align: right;
    direction: rtl;
  }
  
  .test-guide h4 {
    color: #1976d2;
    margin-bottom: 8px;
    font-size: 14px;
  }
  
  .test-guide p {
    margin: 8px 0;
    font-size: 13px;
    color: #333;
  }
  
  .test-qr {
    background-color: #f5f5f5;
    border-radius: 4px;
    padding: 8px;
    margin: 8px 0;
  }
  
  .test-qr code {
    font-family: 'Courier New', monospace;
    font-size: 11px;
    color: #d32f2f;
    word-break: break-all;
    display: block;
    white-space: pre-wrap;
  }
  </style>
  
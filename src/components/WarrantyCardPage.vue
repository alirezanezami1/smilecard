<template>
  <div class="warranty-card-root">
    <div class="header">
      <ButtonBack />
      <h2 class="title">کارت گارانتی فیزیکی</h2>
    </div>

    <div class="container">
      <div class="content">
        <!-- توضیحات -->
        <div class="description-card">
          <p class="description-text">
            این کارت گارانتی فیزیکی شامل اطلاعات ایمپلنت‌های کار شده توسط دندانپزشک معالج شماست.
          </p>
          <p class="description-text">
            لطفاً پس از دریافت کارت از دندانپزشک، با اسکن QR کد درج‌شده یا وارد کردن شماره مرکز درمانی و شماره کارت در اپلیکیشن Smile Card، گارانتی دیجیتال قطعات ایمپلنت خود را فعال نمایید.
          </p>
          <p class="description-text">
            با فعال‌سازی گارانتی دیجیتال، اطلاعات و سوابق قطعات شما به‌صورت دائم در دسترس خواهد بود. همچنین در صورت نیاز به تعویض قطعه، می‌توانید گارانتی قطعه جدید را از طریق همین اپلیکیشن ثبت کنید.
          </p>
        </div>

        <!-- تصاویر کارت گارانتی -->
        <div class="images-container">
          <div class="image-wrapper">
            <img 
              :src="image1" 
              alt="کارت گارانتی - تصویر اول" 
              class="warranty-image"
              @click="openImageModal(image1)"
            />
          </div>
          <div class="image-wrapper">
            <img 
              :src="image2" 
              alt="کارت گارانتی - تصویر دوم" 
              class="warranty-image"
              @click="openImageModal(image2)"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- مودال نمایش تصویر -->
    <div v-if="showImageModal" class="image-modal-backdrop" @click="closeImageModal">
      <div class="image-modal-content" @click.stop>
        <button class="close-button" @click="closeImageModal">×</button>
        <img :src="selectedImage" alt="تصویر بزرگ شده" class="modal-image" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ButtonBack from './ButtonBack.vue'

// Import images
import image1 from '../assets/images/warranty/photo_2025-10-01_23-17-46.jpg'
import image2 from '../assets/images/warranty/photo_2025-10-01_23-17-52.jpg'

// State for image modal
const showImageModal = ref(false)
const selectedImage = ref('')

// Functions for image modal
function openImageModal(imageSrc) {
  selectedImage.value = imageSrc
  showImageModal.value = true
  // Prevent body scroll when modal is open
  document.body.style.overflow = 'hidden'
}

function closeImageModal() {
  showImageModal.value = false
  selectedImage.value = ''
  // Restore body scroll
  document.body.style.overflow = 'auto'
}
</script>

<style scoped>
.warranty-card-root {
  min-height: 100vh;
  background-color: #F8F8F8;
  font-family: 'Vazirmatn', sans-serif;
}

.header {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px 24px 40px;
  background: #f5f5f5;
}

.title {
  font-size: 18px;
  margin: 0;
  color: #333;
  font-weight: bold;
}

.container {
  background: #F8F8F8;
  padding: 20px;
}

.content {
  max-width: 600px;
  margin: 0 auto;
}

.description-card {
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  padding: 30px;
  margin-bottom: 30px;
  text-align: right;
}

.description-text {
  font-size: 14px;
  line-height: 1.6;
  color: #555;
  margin-bottom: 16px;
  text-align: justify;
}

.description-text:last-child {
  margin-bottom: 0;
}

.images-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.image-wrapper {
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  padding: 10px;
  text-align: center;
}

.warranty-image {
  width: 100%;
  max-width: 500px;
  height: auto;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.2s ease;
}

.warranty-image:hover {
  transform: scale(1.02);
}

/* Responsive design */
@media (max-width: 768px) {
  .container {
    padding: 16px;
  }
  
  .description-card {
    padding: 20px;
  }
  
  .description-text {
    font-size: 13px;
  }
  
  .image-wrapper {
    padding: 15px;
  }
}

/* Image Modal Styles */
.image-modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  animation: fadeIn 0.3s ease;
  padding: 20px;
}

.image-modal-content {
  position: relative;
  max-width: 90vw;
  max-height: 90vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.close-button {
  position: absolute;
  top: -15px;
  right: -15px;
  background: #ff4444;
  border: none;
  color: white;
  font-size: 24px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  z-index: 2001;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  font-weight: bold;
}

.close-button:hover {
  background: #ff6666;
  transform: scale(1.1);
}

.modal-image {
  max-width: 100%;
  max-height: 80vh;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 8px;
  animation: zoomIn 0.3s ease;
}


/* Animations */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes zoomIn {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Mobile responsive for modal */
@media (max-width: 768px) {
  .image-modal-backdrop {
    padding: 10px;
  }
  
  .image-modal-content {
    max-width: 95vw;
    max-height: 90vh;
    padding: 15px;
  }
  
  .close-button {
    top: -10px;
    right: -10px;
    width: 35px;
    height: 35px;
    font-size: 20px;
  }
  
  .modal-image {
    max-height: 75vh;
  }
}
</style>

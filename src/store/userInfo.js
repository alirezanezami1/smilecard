// store/userInfo.js
import { defineStore } from 'pinia'
import axios from 'axios'

export const useUserInfoStore = defineStore("userInfo", {
  state: () => ({
    // فیلدهای مرحلهٔ اول
formData: {
  name: "",
  lastName: "",
  gender: "",
  birthDate: "",
  provinceId: "",      // شناسه استان
  provinceName: "",    // نام استان
  cityId: "",          // شناسه شهر
  cityName: "",        // نام شهر
  telNumber: "",
  diabetes: false,
  osteoporosis: false,
  heart_disease: false,
  bone_graft: false,
  gum_treatment: false,
  other_disease: "",
},

    // فیلدهای مرحلهٔ دوم (پزشکی)
    medicalInfo: {
      surgeryType: "", // 'digital' | 'conventional'
      productCode: "", // کد محصول یا سریال
      labelScan: null, // فایل اسکن لیبل (نوعاً File object)
      specialDiseases: [], // ['diabetes', 'osteoporosis', ... , 'other']
      otherDiseaseName: "", // اگر 'other' تیک شد
      previousTreatments: [], // ['boneGraft', 'gumTherapy', ...]
    },
  }),

  actions: {
    // ---------- تنظیم داده‌های مرحلهٔ اول ------------
    setFormData(payload) {
      this.formData = { ...this.formData, ...payload };
    },

    // ---------- تنظیم داده‌های مرحلهٔ دوم ------------
    setMedicalInfo(payload) {
      this.medicalInfo = { ...this.medicalInfo, ...payload };
    },

    // ---------- متد نهایی برای ارسال هر دو بخش به API ------------
    async completeProfile() {
      // ۱. درست کردن payload نهایی
      // ـ اگر سرور نیاز دارد labelScan را به صورت multipart/form-data دریافت کند،
      //   باید از FormData استفاده کنیم. اما مثال زیر را با JSON نشان می‌دهیم.
      //   اگر labelScan فایل بود، باید Blob یا File را به FormData اضافه کنید.
      const payload = {
        // --- بخش اول (اطلاعات عمومی) ---
        first_name: this.formData.name,
        last_name: this.formData.lastName,
        gender: this.formData.gender,
        birth_date: this.formData.birthDate,
        province: this.formData.province,
        city: this.formData.city,
        telNumber: this.formData.telNumber,
        secondaryMobile: this.formData.secondaryMobile,

        // --- بخش دوم (اطلاعات پزشکی) ---
        surgeryType: this.medicalInfo.surgeryType,
        productCode: this.medicalInfo.productCode,
        // فرض می‌کنیم سرور از شما می‌خواهد که لیبل اسکن‌شده را Base64 یا URL بفرستید.
        // اگر بخواهید multipart/form-data ارسال کنید، این بخش باید اصلاح شود:
        labelScan: this.medicalInfo.labelScan,
        specialDiseases: this.medicalInfo.specialDiseases,
        otherDiseaseName: this.medicalInfo.otherDiseaseName,
        previousTreatments: this.medicalInfo.previousTreatments,
      };

      // ۲. ارسال به سرور (مثال JSON)
      return axios.post(
        "https://smilecard.ir/api/patient/complete-profile",
        payload
      );
    },
  },
});

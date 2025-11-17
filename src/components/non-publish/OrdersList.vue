<template>
  <div class="orders">
    <h2>لیست سفارش‌ها</h2>

    <div v-if="loading">در حال بارگذاری...</div>
    <div v-else-if="error">{{ error }}</div>
    <div v-else>
      <table class="orders-table">
        <thead>
          <tr>
            <th>شناسه</th>
            <th>تاریخ</th>
            <th>مشتری</th>
            <th>مبلغ</th>
            <th>وضعیت</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in paginatedOrders" :key="order.id">
            <td>{{ order.id }}</td>
            <td>{{ new Date(order.date_created).toLocaleDateString("fa-IR") }}</td>
            <td>{{ order.billing.first_name }} {{ order.billing.last_name }}</td>
            <td>{{ order.total }} تومان</td>
            <td>
              <span :class="['status', order.status]">
                {{ translateStatus(order.status) }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Pagination -->
      <div class="pagination">
        <button @click="prevPage" :disabled="page === 1">قبلی</button>
        <span>صفحه {{ page }} از {{ totalPages }}</span>
        <button @click="nextPage" :disabled="page === totalPages">بعدی</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue"

const orders = ref([])
const loading = ref(true)
const error = ref(null)

const page = ref(1)
const perPage = 10 // تعداد سفارش در هر صفحه

// گرفتن سفارش‌ها از WooCommerce API
onMounted(async () => {
  try {
    const res = await fetch(
      "https://ketabojozve.ir/wp-json/wc/v3/orders?consumer_key=ck_11f9836dbd4ad1b40e95efbc7892fb368d7780b6&consumer_secret=cs_98d697468b74b4c678d92fa3541ac2c6fa372583&per_page=50"
    )
    if (!res.ok) throw new Error("خطا در دریافت سفارش‌ها")
    orders.value = await res.json()
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
})

// محاسبه سفارش‌های صفحه جاری
const paginatedOrders = computed(() => {
  const start = (page.value - 1) * perPage
  return orders.value.slice(start, start + perPage)
})

// تعداد کل صفحات
const totalPages = computed(() =>
  Math.ceil(orders.value.length / perPage)
)

// کنترل صفحه‌ها
function nextPage() {
  if (page.value < totalPages.value) page.value++
}
function prevPage() {
  if (page.value > 1) page.value--
}

// ترجمه وضعیت سفارش به فارسی
function translateStatus(status) {
  const map = {
    pending: "در انتظار پرداخت",
    processing: "در حال پردازش",
    on_hold: "در انتظار بررسی",
    completed: "تکمیل شده",
    cancelled: "لغو شده",
    refunded: "بازگشت داده شده",
    failed: "ناموفق"
  }
  return map[status] || status
}
</script>

<style scoped>
.orders {
  padding: 20px;
}
.orders-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}
.orders-table th,
.orders-table td {
  border: 1px solid #ddd;
  padding: 10px;
  text-align: center;
}
.orders-table th {
  background: #f7f7f7;
}
.status {
  padding: 4px 8px;
  border-radius: 6px;
  color: #fff;
  font-size: 14px;
}
.status.pending { background: #f4a261; }
.status.processing { background: #2a9d8f; }
.status.completed { background: #4caf50; }
.status.cancelled { background: #e63946; }
.status.failed { background: #9d0208; }
.status.refunded { background: #264653; }
.pagination {
  display: flex;
  justify-content: center;
  gap: 15px;
  align-items: center;
}
.pagination button {
  padding: 6px 12px;
  border: none;
  background: #1d3557;
  color: #fff;
  border-radius: 6px;
  cursor: pointer;
}
.pagination button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>

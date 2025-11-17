<template>
  <div class="report">
    <h2>گزارش فروش</h2>

    <!-- فیلتر تاریخ -->
    <div class="filters">
      <label>
        از تاریخ:
        <input type="date" v-model="dateMin" />
      </label>
      <label>
        تا تاریخ:
        <input type="date" v-model="dateMax" />
      </label>
      <button @click="fetchReport">اعمال فیلتر</button>
    </div>

    <!-- نمایش گزارش -->
    <div v-if="loading">در حال بارگذاری...</div>
    <div v-else-if="error">{{ error }}</div>
    <div v-else>
      <div class="report-cards">
        <div class="card">کل فروش: {{ formatNumber(report.total_sales) }} تومان</div>
        <div class="card">فروش خالص: {{ formatNumber(report.net_sales) }} تومان</div>
        <div class="card">میانگین فروش: {{ formatNumber(report.average_sales) }} تومان</div>
        <div class="card">تعداد سفارش‌ها: {{ formatNumber(report.total_orders) }}</div>
        <div class="card">تعداد آیتم‌ها: {{ formatNumber(report.total_items) }}</div>
        <div class="card">مالیات: {{ formatNumber(report.total_tax) }} تومان</div>
        <div class="card">حمل و نقل: {{ formatNumber(report.total_shipping) }} تومان</div>
        <div class="card">مبالغ برگشتی: {{ formatNumber(report.total_refunds) }} تومان</div>
      </div>

      <!-- گزارش ماهانه -->
      <h3 style="margin-top:30px">جزئیات ماهانه</h3>
      <table class="totals-table">
        <thead>
          <tr>
            <th>ماه</th>
            <th>فروش</th>
            <th>سفارش‌ها</th>
            <th>آیتم‌ها</th>
            <th>مالیات</th>
            <th>حمل و نقل</th>
            <th>تخفیف</th>
            <th>مشتریان</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(stats, date) in report.totals" :key="date">
            <td>{{ date }}</td>
            <td>{{ formatNumber(stats.sales) }} تومان</td>
            <td>{{ formatNumber(stats.orders) }}</td>
            <td>{{ formatNumber(stats.items) }}</td>
            <td>{{ formatNumber(stats.tax) }} تومان</td>
            <td>{{ formatNumber(stats.shipping) }} تومان</td>
            <td>{{ formatNumber(stats.discount) }} تومان</td>
            <td>{{ formatNumber(stats.customers) }}</td>
          </tr>
        </tbody>
      </table>
    </div>

        <!-- ۵ محصول پر فروش -->
    <h3 style="margin-top:30px">۵ محصول پرفروش</h3>
    <table class="totals-table">
      <thead>
        <tr>
          <th>محصول</th>
          <th>تعداد فروش</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in topProducts" :key="item.product_id">
          <td>{{ item.name }}</td>
          <td>{{ formatNumber(item.quantity) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref } from "vue"

const report = ref({})
const loading = ref(false)
const error = ref(null)

const topProducts = ref([])

const dateMin = ref("2025-01-01")
const dateMax = ref("2025-12-31")

function formatNumber(value) {
  if (!value) return "۰"
  return new Intl.NumberFormat("fa-IR", {
    maximumFractionDigits: 0
  }).format(Number(value))
}

async function fetchReport() {
  loading.value = true
  error.value = null
  try {
    const salesUrl = `https://ketabojozve.ir/wp-json/wc/v3/reports/sales?consumer_key=ck_11f9836dbd4ad1b40e95efbc7892fb368d7780b6&consumer_secret=cs_98d697468b74b4c678d92fa3541ac2c6fa372583&date_min=${dateMin.value}&date_max=${dateMax.value}`
    const topUrl = `https://ketabojozve.ir/wp-json/wc/v3/reports/top_sellers?per_page=5&consumer_key=ck_11f9836dbd4ad1b40e95efbc7892fb368d7780b6&consumer_secret=cs_98d697468b74b4c678d92fa3541ac2c6fa372583`

    const [salesRes, topRes] = await Promise.all([fetch(salesUrl), fetch(topUrl)])

    if (!salesRes.ok || !topRes.ok) throw new Error("خطا در دریافت گزارش")

    const salesData = await salesRes.json()
    report.value = salesData[0]

    const topData = await topRes.json()
    topProducts.value = topData
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

fetchReport()
</script>

<style scoped>
.report {
  padding: 20px;
}
.filters {
  margin-bottom: 20px;
  display: flex;
  gap: 15px;
  align-items: center;
}
button {
  padding: 8px 12px;
  background: #1d3557;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
button:hover {
  background: #457b9d;
}
.report-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 15px;
}
.card {
  background: #fff;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  font-weight: bold;
  text-align: center;
}
.totals-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 15px;
}
.totals-table th,
.totals-table td {
  border: 1px solid #ddd;
  padding: 8px;
  text-align: center;
}
.totals-table th {
  background: #f7f7f7;
}
</style>

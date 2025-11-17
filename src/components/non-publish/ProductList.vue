<template>
  <div class="product-list">
    <!-- کارت محصول -->
    <div
      v-for="product in paginatedProducts"
      :key="product.id"
      class="product-card"
    >
      <div class="image-container">
        <img
          v-if="product.images && product.images.length"
          :src="product.images[0].src"
          :alt="product.name"
          class="product-image"
        />
      </div>

      <div class="product-info">
        <h2 class="product-title">{{ product.name }}</h2>
        <p class="product-author">
          {{ getMeta(product, "_author_name") }}
        </p>
        <p class="product-description" v-html="product.description"></p>
        <p class="product-price" v-html="product.price_html"></p>
        <a :href="product.permalink" target="_blank" class="product-link">
          مشاهده محصول
        </a>
              <button class="add-to-cart" @click="addToCart(product.id)">
        افزودن به سبد خرید
      </button>
      </div>
    </div>
  </div>

  <!-- Pagination -->
  <div class="pagination">
    <button @click="prevPage" :disabled="page === 1">قبلی</button>
    <span>صفحه {{ page }} از {{ totalPages }}</span>
    <button @click="nextPage" :disabled="page === totalPages">بعدی</button>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue"

const products = ref([])
const page = ref(1)
const perPage = 6 // تعداد محصول در هر صفحه

onMounted(async () => {
  const res = await fetch(
    "https://ketabojozve.ir/wp-json/wc/v3/products?consumer_key=ck_11f9836dbd4ad1b40e95efbc7892fb368d7780b6&consumer_secret=cs_98d697468b74b4c678d92fa3541ac2c6fa372583&per_page=50"
  )
  products.value = await res.json()
})

// محصولات هر صفحه
const paginatedProducts = computed(() => {
  const start = (page.value - 1) * perPage
  return products.value.slice(start, start + perPage)
})

// تعداد کل صفحات
const totalPages = computed(() =>
  Math.ceil(products.value.length / perPage)
)

// کنترل صفحه قبل و بعد
function nextPage() {
  if (page.value < totalPages.value) page.value++
}
function prevPage() {
  if (page.value > 1) page.value--
}

// گرفتن متادیتای محصول (مثل نویسنده)
function getMeta(product, key) {
  const meta = product.meta_data?.find((m) => m.key === key)
  return meta ? meta.value : ""
}


async function addToCart(productId) {
  const res = await fetch("https://ketabojozve.ir/wp-json/wc/store/cart/add-item", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include", // مهم: کوکی‌های سشن ذخیره بشه
    body: JSON.stringify({
      id: productId,
      quantity: 1
    })
  })
  const data = await res.json()
  console.log("Cart updated:", data)
  alert("محصول به سبد خرید اضافه شد ✅")
}

</script>

<style scoped>
.product-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 25px;
  padding: 20px;
}

.product-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 25px rgba(0, 0, 0, 0.15);
}

.image-container {
  position: relative;
  overflow: hidden;
  background: #f7f7f7;
}

.product-image {
  width: 100%;
  height: 250px;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

.product-info {
  padding: 15px;
  text-align: right;
}

.product-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 6px;
}

.product-author {
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
}

.product-description {
  font-size: 14px;
  color: #333;
  margin-bottom: 10px;
  max-height: 70px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.product-price {
  font-size: 16px;
  color: #e63946;
  font-weight: bold;
  margin-bottom: 10px;
}

.product-link {
  display: inline-block;
  padding: 8px 14px;
  background: linear-gradient(45deg, #457b9d, #1d3557);
  color: #fff;
  text-decoration: none;
  border-radius: 6px;
  transition: background 0.3s ease;
}

.product-link:hover {
  background: linear-gradient(45deg, #1d3557, #457b9d);
}

/* pagination */
.pagination {
  margin: 25px auto;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
}

.pagination button {
  padding: 8px 14px;
  border: none;
  background: #1d3557;
  color: #fff;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.3s;
}

.pagination button:hover:not(:disabled) {
  background: #457b9d;
}

.pagination button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.add-to-cart {
  padding: 8px 12px;
  border: none;
  background: linear-gradient(45deg, #457b9d, #1d3557);
  color: #fff;
  border-radius: 6px;
  cursor: pointer;
}
.add-to-cart:hover {
  background: linear-gradient(45deg, #1d3557, #457b9d);
}
</style>

<template>
  <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="flex flex-col lg:flex-row gap-8">
      <!-- Sidebar Filters -->
      <aside class="lg:w-56 flex-shrink-0">
        <div class="sticky top-24 space-y-6">
          <div>
            <h3 class="font-display font-bold text-lg text-charcoal mb-3">
              Categories
            </h3>
            <div class="space-y-1">
              <button
                @click="selectedCategory = ''"
                :class="[
                  'w-full text-left px-3 py-2 rounded-xl text-sm transition-colors',
                  !selectedCategory
                    ? 'bg-lime-600 text-white font-medium'
                    : 'text-gray-600 hover:bg-gray-100',
                ]"
              >
                All Products
              </button>
              <button
                v-for="cat in categories"
                :key="cat.id"
                @click="selectedCategory = cat.slug"
                :class="[
                  'w-full text-left px-3 py-2 rounded-xl text-sm transition-colors flex items-center justify-between',
                  selectedCategory === cat.slug
                    ? 'bg-lime-600 text-white font-medium'
                    : 'text-gray-600 hover:bg-gray-100',
                ]"
              >
                <span>{{ cat.name }}</span>
                <span
                  :class="[
                    'text-xs',
                    selectedCategory === cat.slug
                      ? 'text-lime-200'
                      : 'text-gray-400',
                  ]"
                  >{{ cat.products_count }}</span
                >
              </button>
            </div>
          </div>

          <div>
            <h3 class="font-display font-bold text-lg text-charcoal mb-3">
              Sort By
            </h3>
            <div class="space-y-1">
              <button
                v-for="opt in sortOptions"
                :key="opt.value"
                @click="selectedSort = opt.value"
                :class="[
                  'w-full text-left px-3 py-2 rounded-xl text-sm transition-colors',
                  selectedSort === opt.value
                    ? 'bg-lime-600 text-white font-medium'
                    : 'text-gray-600 hover:bg-gray-100',
                ]"
              >
                {{ opt.label }}
              </button>
            </div>
          </div>
        </div>
      </aside>

      <!-- Product Grid -->
      <div class="flex-1">
        <div class="flex items-center justify-between mb-6">
          <div>
            <h1 class="font-display text-2xl font-bold text-charcoal">
              {{
                selectedCategory
                  ? categories.find((c) => c.slug === selectedCategory)?.name
                  : "All Products"
              }}
            </h1>
            <p class="text-sm text-gray-400 mt-0.5">{{ total }} products</p>
          </div>

          <!-- Mobile sort -->
          <select
            v-model="selectedSort"
            class="lg:hidden input-field py-2 w-auto text-sm"
          >
            <option
              v-for="opt in sortOptions"
              :key="opt.value"
              :value="opt.value"
            >
              {{ opt.label }}
            </option>
          </select>
        </div>

        <!-- Search result indicator -->
        <div
          v-if="$route.query.search"
          class="mb-4 flex items-center gap-2 p-3 bg-lime-50 rounded-xl"
        >
          <MagnifyingGlassIcon class="w-4 h-4 text-lime-600" />
          <span class="text-sm text-lime-700"
            >Showing results for "<strong>{{ $route.query.search }}</strong
            >"</span
          >
          <button
            @click="clearSearch"
            class="ml-auto text-gray-400 hover:text-gray-600"
          >
            <XMarkIcon class="w-4 h-4" />
          </button>
        </div>

        <div
          v-if="loading"
          class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          <div
            v-for="i in 12"
            :key="i"
            class="h-72 bg-gray-100 rounded-2xl animate-pulse"
          />
        </div>

        <div
          v-else-if="products.length === 0"
          class="flex flex-col items-center justify-center py-24 text-center"
        >
          <div class="text-6xl mb-4">🔍</div>
          <h3 class="font-display text-xl font-semibold text-gray-700">
            No products found
          </h3>
          <p class="text-gray-400 mt-1">
            Try a different category or search term
          </p>
        </div>

        <div
          v-else
          class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          <ProductCard
            v-for="product in products"
            :key="product.id"
            :product="product"
          />
        </div>

        <!-- Pagination -->
        <div
          v-if="lastPage > 1"
          class="flex items-center justify-center gap-2 mt-10"
        >
          <button
            @click="currentPage--"
            :disabled="currentPage === 1"
            class="px-4 py-2 border border-gray-200 rounded-xl text-sm hover:bg-gray-50 disabled:opacity-40"
          >
            ← Prev
          </button>
          <span class="text-sm text-gray-600"
            >Page {{ currentPage }} of {{ lastPage }}</span
          >
          <button
            @click="currentPage++"
            :disabled="currentPage === lastPage"
            class="px-4 py-2 border border-gray-200 rounded-xl text-sm hover:bg-gray-50 disabled:opacity-40"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, watch, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { productAPI, categoryAPI } from "@/services/api";
import ProductCard from "@/components/product/ProductCard.vue";
import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/vue/24/outline";

const route = useRoute();
const router = useRouter();
const products = ref([]);
const categories = ref([]);
const loading = ref(true);
const selectedCategory = ref("");
const selectedSort = ref("");
const currentPage = ref(1);
const lastPage = ref(1);
const total = ref(0);

const sortOptions = [
  { value: "", label: "Name A-Z" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest First" },
];

async function fetchProducts() {
  loading.value = true;
  try {
    const params = {
      page: currentPage.value,
      sort: selectedSort.value || undefined,
      category: selectedCategory.value || undefined,
    };
    if (route.query.search) params.q = route.query.search;

    const endpoint = route.query.search
      ? productAPI.search(route.query.search)
      : productAPI.list(params);
    const { data } = await endpoint;
    products.value = Array.isArray(data) ? data : data.data;
    lastPage.value = data.last_page || 1;
    total.value = data.total || products.value.length;
  } catch (error) {
    console.error("Failed to fetch products:", error);
    products.value = [];
  } finally {
    loading.value = false;
  }
}

function clearSearch() {
  router.push("/shop");
}

watch([selectedCategory, selectedSort, currentPage], fetchProducts);
watch(
  () => route.query.search,
  () => {
    currentPage.value = 1;
    fetchProducts();
  },
);

onMounted(async () => {
  const { data } = await categoryAPI.list();
  categories.value = data;
  fetchProducts();
});
</script>

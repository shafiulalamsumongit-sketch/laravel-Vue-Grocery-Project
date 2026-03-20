<template>
  <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div v-if="loading">
      <div class="h-8 w-48 bg-gray-200 rounded animate-pulse mb-6" />
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        <div
          v-for="i in 8"
          :key="i"
          class="h-72 bg-gray-100 rounded-2xl animate-pulse"
        />
      </div>
    </div>

    <div v-else>
      <div class="mb-6">
        <RouterLink to="/shop" class="text-sm text-gray-400 hover:text-lime-600"
          >← Back to Shop</RouterLink
        >
        <h1 class="font-display text-3xl font-bold text-charcoal mt-2">
          {{ category?.name }}
        </h1>
        <p class="text-gray-500 mt-1">{{ products.length }} products</p>
      </div>

      <div v-if="products.length === 0" class="text-center py-16">
        <div class="text-6xl mb-4">🌿</div>
        <p class="text-gray-500">No products in this category yet</p>
      </div>

      <div v-else class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
        />
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import { categoryAPI } from "@/services/api";
import ProductCard from "@/components/product/ProductCard.vue";

const route = useRoute();
const category = ref(null);
const products = ref([]);
const loading = ref(true);

async function load() {
  loading.value = true;
  const { data } = await categoryAPI.show(route.params.slug);
  category.value = data.category;
  products.value = data.products.data || data.products;
  loading.value = false;
}

onMounted(load);
watch(() => route.params.slug, load);
</script>

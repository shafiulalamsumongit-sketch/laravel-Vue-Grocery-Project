<template>
  <div class="card group cursor-pointer" @click="goToProduct">
    <!-- Image -->
    <div class="relative overflow-hidden aspect-square bg-gray-50">
      <img
        v-if="product.image_url"
        :src="product.image_url"
        :alt="product.name"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div
        v-else
        class="w-full h-full flex items-center justify-center text-4xl"
      >
        {{ getCategoryEmoji() }}
      </div>

      <!-- Sale badge -->
      <div v-if="product.discount_percentage" class="absolute top-2 left-2">
        <span class="badge bg-red-500 text-white"
          >-{{ product.discount_percentage }}%</span
        >
      </div>

      <!-- Featured badge -->
      <div
        v-if="product.is_featured && !product.discount_percentage"
        class="absolute top-2 left-2"
      >
        <span class="badge bg-soil-500 text-white">Featured</span>
      </div>

      <!-- Add to cart overlay -->
      <div
        class="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-end justify-center pb-3 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <button
          @click.stop="addToCart"
          :disabled="adding"
          class="px-4 py-2 bg-white text-charcoal text-sm font-medium rounded-xl shadow-md hover:bg-lime-600 hover:text-white transition-all duration-200 flex items-center gap-1.5"
        >
          <ShoppingBagIcon class="w-4 h-4" />
          {{ adding ? "Adding..." : "Add to Cart" }}
        </button>
      </div>
    </div>

    <!-- Info -->
    <div class="p-3">
      <p class="text-xs text-lime-600 font-medium mb-0.5">
        {{ product.category?.name }}
      </p>
      <h3 class="font-medium text-sm text-charcoal line-clamp-2 leading-snug">
        {{ product.name }}
      </h3>
      <p class="text-xs text-gray-400 mt-0.5">per {{ product.unit }}</p>

      <div class="flex items-center justify-between mt-2">
        <div class="flex items-center gap-1.5">
          <span class="font-bold text-charcoal"
            >${{ product.current_price }}</span
          >
          <span
            v-if="product.sale_price"
            class="text-xs text-gray-400 line-through"
            >${{ product.price }}</span
          >
        </div>
        <button
          @click.stop="addToCart"
          :disabled="adding"
          class="w-8 h-8 bg-lime-600 text-white rounded-lg flex items-center justify-center hover:bg-lime-700 transition-colors disabled:opacity-50 flex-shrink-0"
        >
          <PlusIcon class="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useCartStore } from "@/stores/cart";
import { useAuthStore } from "@/stores/auth";
import { ShoppingBagIcon, PlusIcon } from "@heroicons/vue/24/outline";

const props = defineProps({
  product: { type: Object, required: true },
});

const router = useRouter();
const cartStore = useCartStore();
const authStore = useAuthStore();
const adding = ref(false);

function getCategoryEmoji() {
  const map = {
    "fresh-fruits": "🍎",
    vegetables: "🥦",
    "dairy-eggs": "🥛",
    "meat-fish": "🥩",
    bakery: "🍞",
    beverages: "🧃",
    snacks: "🍪",
    pantry: "🫙",
  };
  return map[props.product.category?.slug] || "🛒";
}

function goToProduct() {
  router.push(`/product/${props.product.slug}`);
}

async function addToCart() {
  adding.value = true;
  await cartStore.addItem(props.product.id, 1, authStore.isAuthenticated);
  adding.value = false;
}
</script>

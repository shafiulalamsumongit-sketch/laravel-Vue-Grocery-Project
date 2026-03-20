<template>
  <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div v-if="loading">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div class="aspect-square bg-gray-100 rounded-2xl animate-pulse" />
        <div class="space-y-4">
          <div class="h-8 bg-gray-100 rounded animate-pulse w-3/4" />
          <div class="h-4 bg-gray-100 rounded animate-pulse w-1/3" />
          <div class="h-20 bg-gray-100 rounded animate-pulse" />
        </div>
      </div>
    </div>

    <div v-else-if="product">
      <RouterLink
        :to="`/category/${product.category?.slug}`"
        class="text-sm text-gray-400 hover:text-lime-600 mb-4 inline-block"
      >
        ← {{ product.category?.name }}
      </RouterLink>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
        <!-- Image -->
        <div class="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
          <img
            v-if="product.image_url"
            :src="product.image_url"
            :alt="product.name"
            class="w-full h-full object-cover"
          />
          <div
            v-else
            class="w-full h-full flex items-center justify-center text-8xl"
          >
            {{ catEmoji }}
          </div>
        </div>

        <!-- Info -->
        <div>
          <div class="flex items-start gap-2 mb-2">
            <div
              v-if="product.discount_percentage"
              class="badge bg-red-500 text-white"
            >
              -{{ product.discount_percentage }}% OFF
            </div>
            <div v-if="product.is_featured" class="badge badge-orange">
              Featured
            </div>
          </div>

          <h1 class="font-display text-3xl font-bold text-charcoal mb-2">
            {{ product.name }}
          </h1>
          <p class="text-sm text-lime-600 font-medium mb-4">
            {{ product.category?.name }} · per {{ product.unit }}
          </p>

          <div class="flex items-center gap-3 mb-6">
            <span class="text-3xl font-bold text-charcoal"
              >${{ product.current_price }}</span
            >
            <span
              v-if="product.sale_price"
              class="text-lg text-gray-400 line-through"
              >${{ product.price }}</span
            >
          </div>

          <p class="text-gray-600 leading-relaxed mb-6">
            {{ product.description }}
          </p>

          <!-- Stock -->
          <div class="flex items-center gap-2 mb-6">
            <div
              :class="[
                'w-2 h-2 rounded-full',
                product.stock > 10
                  ? 'bg-lime-500'
                  : product.stock > 0
                    ? 'bg-yellow-500'
                    : 'bg-red-500',
              ]"
            />
            <span class="text-sm text-gray-600">
              {{
                product.stock > 10
                  ? "In Stock"
                  : product.stock > 0
                    ? `Only ${product.stock} left`
                    : "Out of Stock"
              }}
            </span>
          </div>

          <!-- Quantity + Add -->
          <div class="flex items-center gap-4 mb-6">
            <div
              class="flex items-center border border-gray-200 rounded-xl overflow-hidden"
            >
              <button
                @click="qty = Math.max(1, qty - 1)"
                class="w-10 h-12 flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                <MinusIcon class="w-4 h-4" />
              </button>
              <span class="w-10 text-center font-semibold">{{ qty }}</span>
              <button
                @click="qty++"
                class="w-10 h-12 flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                <PlusIcon class="w-4 h-4" />
              </button>
            </div>
            <button
              @click="addToCart"
              :disabled="adding || product.stock === 0"
              class="btn-primary flex-1 py-3"
            >
              <ShoppingBagIcon class="w-5 h-5" />
              {{
                adding
                  ? "Adding..."
                  : product.stock === 0
                    ? "Out of Stock"
                    : "Add to Cart"
              }}
            </button>
          </div>

          <!-- Origin -->
          <div
            v-if="product.origin"
            class="flex items-center gap-2 text-sm text-gray-500"
          >
            <span>🌍</span> Origin: {{ product.origin }}
          </div>
        </div>
      </div>

      <!-- Related Products -->
      <div v-if="related.length > 0">
        <h2 class="font-display text-2xl font-bold text-charcoal mb-6">
          You might also like
        </h2>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <ProductCard v-for="p in related" :key="p.id" :product="p" />
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { productAPI } from "@/services/api";
import { useCartStore } from "@/stores/cart";
import { useAuthStore } from "@/stores/auth";
import ProductCard from "@/components/product/ProductCard.vue";
import {
  MinusIcon,
  PlusIcon,
  ShoppingBagIcon,
} from "@heroicons/vue/24/outline";

const route = useRoute();
const cartStore = useCartStore();
const authStore = useAuthStore();

const product = ref(null);
const related = ref([]);
const loading = ref(true);
const qty = ref(1);
const adding = ref(false);

const catEmoji = computed(() => {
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
  return map[product.value?.category?.slug] || "🛒";
});

async function addToCart() {
  adding.value = true;
  await cartStore.addItem(
    product.value.id,
    qty.value,
    authStore.isAuthenticated,
  );
  adding.value = false;
}

onMounted(async () => {
  try {
    const { data } = await productAPI.show(route.params.slug);
    product.value = data.product;
    related.value = data.related;
  } catch {}
  loading.value = false;
});
</script>

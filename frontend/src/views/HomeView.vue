<template>
  <main>
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-hero-pattern py-16 sm:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div
              class="inline-flex items-center gap-2 bg-lime-100 text-lime-700 px-3 py-1.5 rounded-full text-sm font-medium mb-6"
            >
              <span>🚜</span> Locally sourced & fresh daily
            </div>
            <h1
              class="font-display text-5xl sm:text-6xl font-bold text-charcoal leading-tight mb-6"
            >
              Farm Fresh<br />
              <span class="text-lime-600">Delivered</span> to<br />
              Your Door
            </h1>
            <p class="text-lg text-gray-500 mb-8 max-w-md">
              Shop the freshest fruits, vegetables, and groceries. Free delivery
              on orders over $50. No account needed!
            </p>
            <div class="flex flex-col sm:flex-row gap-3">
              <RouterLink to="/shop" class="btn-primary text-base px-8 py-4">
                <span>Shop Now</span>
                <ArrowRightIcon class="w-5 h-5" />
              </RouterLink>
              <RouterLink
                to="/track-order"
                class="btn-secondary text-base px-8 py-4"
              >
                <TruckIcon class="w-5 h-5" />
                Track My Order
              </RouterLink>
            </div>

            <!-- Trust badges -->
            <div class="flex flex-wrap gap-6 mt-10">
              <div class="flex items-center gap-2 text-sm text-gray-500">
                <span class="text-green-500 font-bold">✓</span> Free delivery
                over $50
              </div>
              <div class="flex items-center gap-2 text-sm text-gray-500">
                <span class="text-green-500 font-bold">✓</span> Guest checkout
              </div>
              <div class="flex items-center gap-2 text-sm text-gray-500">
                <span class="text-green-500 font-bold">✓</span> 100% fresh
                guarantee
              </div>
            </div>
          </div>

          <!-- Hero visual -->
          <div class="relative hidden lg:block">
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-4">
                <div class="bg-white rounded-2xl p-4 shadow-md text-center">
                  <div class="text-5xl mb-2">🥑</div>
                  <p class="text-sm font-medium">Avocados</p>
                  <p class="text-lime-600 font-bold">$1.49 each</p>
                </div>
                <div class="bg-lime-600 rounded-2xl p-4 shadow-md text-center">
                  <div class="text-5xl mb-2">🍓</div>
                  <p class="text-sm font-medium text-white">Strawberries</p>
                  <p class="text-lime-200 font-bold">$3.49 / pint</p>
                </div>
              </div>
              <div class="space-y-4 mt-8">
                <div class="bg-soil-400 rounded-2xl p-4 shadow-md text-center">
                  <div class="text-5xl mb-2">🥛</div>
                  <p class="text-sm font-medium text-white">Whole Milk</p>
                  <p class="text-soil-100 font-bold">$3.99 / gal</p>
                </div>
                <div class="bg-white rounded-2xl p-4 shadow-md text-center">
                  <div class="text-5xl mb-2">🥦</div>
                  <p class="text-sm font-medium">Broccoli</p>
                  <p class="text-lime-600 font-bold">$2.49 each</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-end justify-between mb-8">
          <div>
            <h2 class="font-display text-3xl font-bold text-charcoal">
              Shop by Category
            </h2>
            <p class="text-gray-500 mt-1">
              Everything you need, fresh and ready
            </p>
          </div>
          <RouterLink
            to="/shop"
            class="text-lime-600 text-sm font-medium hover:text-lime-700 flex items-center gap-1"
          >
            View all <ArrowRightIcon class="w-4 h-4" />
          </RouterLink>
        </div>

        <div
          v-if="loadingCategories"
          class="grid grid-cols-4 sm:grid-cols-8 gap-3"
        >
          <div
            v-for="i in 8"
            :key="i"
            class="h-24 bg-gray-100 rounded-2xl animate-pulse"
          />
        </div>

        <div v-else class="grid grid-cols-4 sm:grid-cols-8 gap-3">
          <RouterLink
            v-for="cat in categories"
            :key="cat.id"
            :to="`/category/${cat.slug}`"
            class="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-lime-50 transition-colors group"
          >
            <div
              class="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform"
            >
              {{ getCatEmoji(cat.slug) }}
            </div>
            <span
              class="text-xs font-medium text-gray-700 text-center leading-tight"
              >{{ cat.name }}</span
            >
            <span class="text-xs text-gray-400">{{ cat.products_count }}</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="py-16 bg-cream">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-end justify-between mb-8">
          <div>
            <h2 class="font-display text-3xl font-bold text-charcoal">
              Today's Picks
            </h2>
            <p class="text-gray-500 mt-1">Freshly curated just for you</p>
          </div>
          <RouterLink
            to="/shop"
            class="text-lime-600 text-sm font-medium hover:text-lime-700 flex items-center gap-1"
          >
            See all <ArrowRightIcon class="w-4 h-4" />
          </RouterLink>
        </div>

        <div
          v-if="loadingProducts"
          class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <div
            v-for="i in 8"
            :key="i"
            class="h-72 bg-gray-100 rounded-2xl animate-pulse"
          />
        </div>

        <div
          v-else
          class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <ProductCard
            v-for="product in featuredProducts"
            :key="product.id"
            :product="product"
          />
        </div>
      </div>
    </section>

    <!-- Payment Methods Banner -->
    <section class="py-10 bg-charcoal">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          class="flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 class="font-display text-xl font-bold text-white">
              Multiple Ways to Pay
            </h3>
            <p class="text-gray-400 text-sm mt-1">
              Secure checkout with your preferred payment method
            </p>
          </div>
          <div class="flex items-center gap-4">
            <div
              class="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl"
            >
              <span class="text-blue-400 font-bold text-sm">STRIPE</span>
            </div>
            <div
              class="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl"
            >
              <span class="text-yellow-400 font-bold text-sm">PayPal</span>
            </div>
            <div
              class="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl"
            >
              <TruckIcon class="w-4 h-4 text-green-400" />
              <span class="text-green-400 font-bold text-sm"
                >Cash on Delivery</span
              >
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Strip -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div
            v-for="feature in features"
            :key="feature.title"
            class="text-center"
          >
            <div class="text-3xl mb-3">{{ feature.emoji }}</div>
            <h4 class="font-semibold text-charcoal">{{ feature.title }}</h4>
            <p class="text-sm text-gray-500 mt-1">{{ feature.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { ArrowRightIcon, TruckIcon } from "@heroicons/vue/24/outline";
import ProductCard from "@/components/product/ProductCard.vue";
import { productAPI, categoryAPI } from "@/services/api";

const featuredProducts = ref([]);
const categories = ref([]);
const loadingProducts = ref(true);
const loadingCategories = ref(true);

const features = [
  { emoji: "🌱", title: "Farm Fresh", desc: "Sourced from local farms daily" },
  { emoji: "🚀", title: "Fast Delivery", desc: "Same-day delivery available" },
  {
    emoji: "🔒",
    title: "Secure Payment",
    desc: "Stripe, PayPal & Cash on Delivery",
  },
  { emoji: "🛒", title: "Guest Checkout", desc: "No account required to buy" },
];

const catEmojis = {
  "fresh-fruits": "🍎",
  vegetables: "🥦",
  "dairy-eggs": "🥛",
  "meat-fish": "🥩",
  bakery: "🍞",
  beverages: "🧃",
  snacks: "🍪",
  pantry: "🫙",
};

function getCatEmoji(slug) {
  return catEmojis[slug] || "🛒";
}

onMounted(async () => {
  const [productsRes, categoriesRes] = await Promise.all([
    productAPI.featured().catch(() => ({ data: [] })),
    categoryAPI.list().catch(() => ({ data: [] })),
  ]);
  featuredProducts.value = productsRes.data;
  categories.value = categoriesRes.data;
  loadingProducts.value = false;
  loadingCategories.value = false;
});
</script>

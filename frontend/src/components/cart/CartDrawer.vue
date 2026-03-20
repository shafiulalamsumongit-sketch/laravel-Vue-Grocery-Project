<template>
  <!-- Overlay -->
  <transition name="fade">
    <div
      v-if="cartStore.isOpen"
      @click="cartStore.closeCart"
      class="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
    />
  </transition>

  <!-- Drawer -->
  <transition name="slide">
    <div
      v-if="cartStore.isOpen"
      class="fixed right-0 top-0 h-full w-full sm:w-96 bg-white z-50 shadow-2xl flex flex-col"
    >
      <!-- Header -->
      <div
        class="flex items-center justify-between p-6 border-b border-gray-100"
      >
        <div>
          <h2 class="font-display text-xl font-bold text-charcoal">
            Your Cart
          </h2>
          <p class="text-sm text-gray-500">
            {{ cartStore.itemCount }}
            {{ cartStore.itemCount === 1 ? "item" : "items" }}
          </p>
        </div>
        <button
          @click="cartStore.closeCart"
          class="p-2 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <XMarkIcon class="w-5 h-5 text-gray-500" />
        </button>
      </div>

      <!-- Free delivery progress -->
      <div
        v-if="cartStore.summary.remaining_for_free_delivery > 0"
        class="px-6 py-3 bg-lime-50 border-b border-lime-100"
      >
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-xs text-lime-700"
            >Add
            <strong
              >${{
                cartStore.summary.remaining_for_free_delivery.toFixed(2)
              }}</strong
            >
            for free delivery!</span
          >
          <TruckIcon class="w-4 h-4 text-lime-600" />
        </div>
        <div class="h-1.5 bg-lime-100 rounded-full overflow-hidden">
          <div
            class="h-full bg-lime-500 rounded-full transition-all duration-500"
            :style="{
              width: `${Math.min(100, (cartStore.summary.subtotal / 50) * 100)}%`,
            }"
          />
        </div>
      </div>
      <div
        v-else
        class="px-6 py-2.5 bg-lime-600 text-white text-xs font-medium flex items-center gap-2"
      >
        <TruckIcon class="w-4 h-4" />
        🎉 You've unlocked free delivery!
      </div>

      <!-- Cart Items -->
      <div class="flex-1 overflow-y-auto p-6 space-y-4">
        <div
          v-if="cartStore.isEmpty"
          class="flex flex-col items-center justify-center h-full text-center py-16"
        >
          <div class="text-6xl mb-4">🛒</div>
          <h3 class="font-display text-lg font-semibold text-gray-700">
            Your cart is empty
          </h3>
          <p class="text-gray-400 text-sm mt-1">Add some fresh groceries!</p>
          <button
            @click="
              cartStore.closeCart();
              $router.push('/shop');
            "
            class="mt-4 btn-primary text-sm"
          >
            Start Shopping
          </button>
        </div>

        <div
          v-for="item in cartStore.items"
          :key="item.id"
          class="flex gap-3 group"
        >
          <div
            class="w-16 h-16 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0"
          >
            <img
              v-if="item.product?.image_url"
              :src="item.product.image_url"
              :alt="item.product.name"
              class="w-full h-full object-cover"
            />
            <div
              v-else
              class="w-full h-full flex items-center justify-center text-2xl"
            >
              {{ getCategoryEmoji(item.product?.category?.slug) }}
            </div>
          </div>

          <div class="flex-1 min-w-0">
            <h4 class="text-sm font-medium text-charcoal truncate">
              {{ item.product?.name }}
            </h4>
            <p class="text-xs text-gray-400 mt-0.5">{{ item.product?.unit }}</p>
            <div class="flex items-center justify-between mt-2">
              <div
                class="flex items-center gap-1 border border-gray-200 rounded-lg overflow-hidden"
              >
                <button
                  @click="updateQty(item, item.quantity - 1)"
                  class="w-7 h-7 flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-600"
                >
                  <MinusIcon class="w-3 h-3" />
                </button>
                <span class="w-6 text-center text-sm font-medium">{{
                  item.quantity
                }}</span>
                <button
                  @click="updateQty(item, item.quantity + 1)"
                  class="w-7 h-7 flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-600"
                >
                  <PlusIcon class="w-3 h-3" />
                </button>
              </div>
              <span class="text-sm font-semibold text-charcoal"
                >${{ (item.price * item.quantity).toFixed(2) }}</span
              >
            </div>
          </div>

          <button
            @click="removeItem(item)"
            class="opacity-0 group-hover:opacity-100 self-start p-1 text-gray-300 hover:text-red-400 transition-all"
          >
            <TrashIcon class="w-4 h-4" />
          </button>
        </div>
      </div>

      <!-- Footer -->
      <div
        v-if="!cartStore.isEmpty"
        class="p-6 border-t border-gray-100 space-y-3"
      >
        <div class="space-y-2 text-sm">
          <div class="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span>${{ cartStore.summary.subtotal?.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between text-gray-600">
            <span>Delivery</span>
            <span
              :class="
                cartStore.summary.delivery_fee === 0
                  ? 'text-lime-600 font-medium'
                  : ''
              "
            >
              {{
                cartStore.summary.delivery_fee === 0
                  ? "FREE"
                  : `$${cartStore.summary.delivery_fee?.toFixed(2)}`
              }}
            </span>
          </div>
          <div class="flex justify-between text-gray-600">
            <span>Tax (8%)</span>
            <span>${{ cartStore.summary.tax?.toFixed(2) }}</span>
          </div>
          <div
            class="flex justify-between font-bold text-base text-charcoal pt-2 border-t border-gray-100"
          >
            <span>Total</span>
            <span>${{ cartStore.summary.total?.toFixed(2) }}</span>
          </div>
        </div>

        <RouterLink
          to="/checkout"
          @click="cartStore.closeCart"
          class="btn-primary w-full text-base"
        >
          Checkout · ${{ cartStore.summary.total?.toFixed(2) }}
          <ArrowRightIcon class="w-4 h-4" />
        </RouterLink>

        <button
          @click="
            cartStore.closeCart();
            $router.push('/shop');
          "
          class="w-full text-sm text-gray-500 hover:text-lime-600 transition-colors py-1"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { useCartStore } from "@/stores/cart";
import { useAuthStore } from "@/stores/auth";
import {
  XMarkIcon,
  TruckIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
  ArrowRightIcon,
} from "@heroicons/vue/24/outline";

const cartStore = useCartStore();
const authStore = useAuthStore();

function getCategoryEmoji(slug) {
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
  return map[slug] || "🛒";
}

async function updateQty(item, newQty) {
  if (newQty < 1) {
    await cartStore.removeItem(item.id, authStore.isAuthenticated);
  } else {
    await cartStore.updateItem(item.id, newQty, authStore.isAuthenticated);
  }
}

async function removeItem(item) {
  await cartStore.removeItem(item.id, authStore.isAuthenticated);
}
</script>

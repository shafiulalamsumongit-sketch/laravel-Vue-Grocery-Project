<template>
  <header
    class="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-2 group">
          <div
            class="w-8 h-8 bg-lime-600 rounded-lg flex items-center justify-center group-hover:bg-lime-700 transition-colors"
          >
            <span class="text-white text-sm font-bold">🌿</span>
          </div>
          <span class="font-display text-xl font-bold text-charcoal"
            >Fresh<span class="text-lime-600">Basket</span></span
          >
        </RouterLink>

        <!-- Search Bar (desktop) -->
        <div class="hidden md:flex flex-1 max-w-md mx-8">
          <div class="relative w-full">
            <input
              v-model="searchQuery"
              @keyup.enter="doSearch"
              type="text"
              placeholder="Search fresh produce, dairy..."
              class="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-lime-400 focus:border-transparent transition-all"
            />
            <MagnifyingGlassIcon
              class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
            />
            <button
              v-if="searchQuery"
              @click="clearSearch"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <XMarkIcon class="w-4 h-4" />
            </button>
          </div>
        </div>

        <!-- Nav Actions -->
        <div class="flex items-center gap-2">
          <!-- Track Order -->
          <RouterLink
            to="/track-order"
            class="hidden sm:flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 hover:text-lime-600 transition-colors"
          >
            <TruckIcon class="w-4 h-4" />
            <span>Track Order</span>
          </RouterLink>

          <!-- Auth -->
          <div
            v-if="authStore.isAuthenticated"
            class="relative"
            ref="userMenuRef"
          >
            <button
              @click="showUserMenu = !showUserMenu"
              class="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div
                class="w-7 h-7 bg-lime-600 rounded-full flex items-center justify-center"
              >
                <span class="text-white text-xs font-semibold">{{
                  authStore.user?.name?.[0]?.toUpperCase()
                }}</span>
              </div>
              <span class="hidden sm:block text-sm font-medium">{{
                authStore.user?.name?.split(" ")[0]
              }}</span>
              <ChevronDownIcon class="w-3 h-3 text-gray-400" />
            </button>

            <transition name="fade">
              <div
                v-if="showUserMenu"
                class="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50"
              >
                <RouterLink
                  to="/account"
                  @click="showUserMenu = false"
                  class="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <UserIcon class="w-4 h-4" /> My Account
                </RouterLink>
                <RouterLink
                  to="/account/orders"
                  @click="showUserMenu = false"
                  class="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <ClipboardDocumentListIcon class="w-4 h-4" /> My Orders
                </RouterLink>
                <hr class="my-1 border-gray-100" />
                <button
                  @click="handleLogout"
                  class="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                >
                  <ArrowRightOnRectangleIcon class="w-4 h-4" /> Sign Out
                </button>
              </div>
            </transition>
          </div>

          <div v-else class="hidden sm:flex items-center gap-2">
            <RouterLink
              to="/login"
              class="px-3 py-2 text-sm font-medium text-gray-600 hover:text-lime-600 transition-colors"
              >Sign In</RouterLink
            >
            <RouterLink
              to="/register"
              class="px-4 py-2 bg-lime-600 text-white text-sm font-medium rounded-xl hover:bg-lime-700 transition-colors"
              >Join Free</RouterLink
            >
          </div>

          <!-- Cart Button -->
          <button
            @click="cartStore.toggleCart"
            class="relative p-2.5 bg-lime-600 text-white rounded-xl hover:bg-lime-700 transition-colors"
          >
            <ShoppingBagIcon class="w-5 h-5" />
            <span
              v-if="cartStore.itemCount > 0"
              class="absolute -top-1.5 -right-1.5 w-5 h-5 bg-soil-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
            >
              {{ cartStore.itemCount > 99 ? "99+" : cartStore.itemCount }}
            </span>
          </button>
        </div>
      </div>

      <!-- Category Nav -->
      <nav
        class="hidden md:flex items-center gap-1 pb-2 overflow-x-auto scrollbar-hide"
      >
        <RouterLink
          to="/shop"
          class="flex-shrink-0 px-3 py-1.5 text-sm text-gray-600 hover:text-lime-600 hover:bg-lime-50 rounded-lg transition-colors"
          >All Products</RouterLink
        >
        <RouterLink
          v-for="cat in categories"
          :key="cat.id"
          :to="`/category/${cat.slug}`"
          class="flex-shrink-0 px-3 py-1.5 text-sm text-gray-600 hover:text-lime-600 hover:bg-lime-50 rounded-lg transition-colors"
        >
          {{ cat.name }}
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { useCartStore } from "@/stores/cart";
import { categoryAPI } from "@/services/api";
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  ShoppingBagIcon,
  UserIcon,
  ChevronDownIcon,
  TruckIcon,
  ArrowRightOnRectangleIcon,
  ClipboardDocumentListIcon,
} from "@heroicons/vue/24/outline";

const authStore = useAuthStore();
const cartStore = useCartStore();
const router = useRouter();
const categories = ref([]);
const searchQuery = ref("");
const showUserMenu = ref(false);
const userMenuRef = ref(null);

onMounted(async () => {
  const { data } = await categoryAPI.list();
  categories.value = data;

  document.addEventListener("click", handleOutsideClick);
});

onUnmounted(() => {
  document.removeEventListener("click", handleOutsideClick);
});

function handleOutsideClick(e) {
  if (userMenuRef.value && !userMenuRef.value.contains(e.target)) {
    showUserMenu.value = false;
  }
}

function doSearch() {
  if (searchQuery.value.trim()) {
    router.push({ path: "/shop", query: { search: searchQuery.value } });
    searchQuery.value = "";
  }
}

function clearSearch() {
  searchQuery.value = "";
}

async function handleLogout() {
  await authStore.logout();
  showUserMenu.value = false;
  router.push("/");
}
</script>

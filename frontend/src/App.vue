<template>
  <div>
    <!-- Admin routes render their own layout via AdminLayout nested router -->
    <template v-if="isAdmin">
      <router-view />
    </template>

    <!-- Storefront -->
    <template v-else>
      <div class="min-h-screen bg-slate-50">
        <AppNavbar />
        <CartDrawer />
        <router-view v-slot="{ Component }">
          <transition name="page" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
        <AppFooter />
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import AppNavbar  from '@/components/layout/AppNavbar.vue'
import AppFooter  from '@/components/layout/AppFooter.vue'
import CartDrawer from '@/components/cart/CartDrawer.vue'

const route     = useRoute()
const authStore = useAuthStore()
const cartStore = useCartStore()

const isAdmin = computed(() => route.path.startsWith('/admin'))

onMounted(async () => {
  if (authStore.token) {
    await authStore.fetchUser()
    await cartStore.fetchCart(true)
  } else {
    await cartStore.fetchCart(false)
  }
})
</script>

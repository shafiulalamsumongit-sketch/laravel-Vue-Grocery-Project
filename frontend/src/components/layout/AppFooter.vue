<template>
  <footer class="bg-charcoal text-white mt-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
        <!-- Brand -->
        <div>
          <div class="flex items-center gap-2 mb-4">
            <div
              class="w-8 h-8 bg-lime-600 rounded-lg flex items-center justify-center text-sm"
            >
              🌿
            </div>
            <span class="font-display text-lg font-bold"
              >Fresh<span class="text-lime-400">Basket</span></span
            >
          </div>
          <p class="text-gray-400 text-sm leading-relaxed">
            Farm-fresh groceries delivered to your door. No account required.
          </p>
          <div class="flex gap-3 mt-4">
            <div
              class="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors"
            >
              📘
            </div>
            <div
              class="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors"
            >
              📸
            </div>
            <div
              class="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors"
            >
              🐦
            </div>
          </div>
        </div>

        <!-- Shop -->
        <div>
          <h4 class="font-semibold mb-4 text-white">Shop</h4>
          <ul class="space-y-2 text-sm text-gray-400">
            <li>
              <RouterLink to="/shop" class="hover:text-white transition-colors"
                >All Products</RouterLink
              >
            </li>
            <li>
              <RouterLink
                to="/category/fresh-fruits"
                class="hover:text-white transition-colors"
                >Fresh Fruits</RouterLink
              >
            </li>
            <li>
              <RouterLink
                to="/category/vegetables"
                class="hover:text-white transition-colors"
                >Vegetables</RouterLink
              >
            </li>
            <li>
              <RouterLink
                to="/category/dairy-eggs"
                class="hover:text-white transition-colors"
                >Dairy & Eggs</RouterLink
              >
            </li>
            <li>
              <RouterLink
                to="/category/meat-fish"
                class="hover:text-white transition-colors"
                >Meat & Fish</RouterLink
              >
            </li>
          </ul>
        </div>

        <!-- Help -->
        <div>
          <h4 class="font-semibold mb-4 text-white">Help</h4>
          <ul class="space-y-2 text-sm text-gray-400">
            <li>
              <RouterLink
                to="/track-order"
                class="hover:text-white transition-colors"
                >Track Order</RouterLink
              >
            </li>
            <li>
              <a href="#" class="hover:text-white transition-colors"
                >Delivery Info</a
              >
            </li>
            <li>
              <a href="#" class="hover:text-white transition-colors"
                >Returns Policy</a
              >
            </li>
            <li>
              <a href="#" class="hover:text-white transition-colors"
                >Contact Us</a
              >
            </li>
          </ul>
        </div>

        <!-- Payment -->
        <div>
          <h4 class="font-semibold mb-4 text-white">Secure Payment</h4>
          <div class="space-y-2">
            <div class="flex items-center gap-2 text-sm text-gray-400">
              <span class="text-blue-400 font-bold text-xs">STRIPE</span>
              <span>Credit & Debit Cards</span>
            </div>
            <div class="flex items-center gap-2 text-sm text-gray-400">
              <span class="text-yellow-400 font-bold text-xs italic"
                >PayPal</span
              >
              <span>PayPal Checkout</span>
            </div>
            <div class="flex items-center gap-2 text-sm text-gray-400">
              <span class="text-green-400">💵</span>
              <span>Cash on Delivery</span>
            </div>
          </div>
          <div class="mt-4 flex items-center gap-1.5 text-xs text-gray-500">
            <span>🔒</span> SSL Secured & Encrypted
          </div>
        </div>
      </div>

      <div
        class="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500"
      >
        <p>© 2024 FreshBasket. All rights reserved.</p>
        <p>Made with 🌿 for fresh food lovers</p>
      </div>
    </div>
  </footer>
</template>

<script setup></script>

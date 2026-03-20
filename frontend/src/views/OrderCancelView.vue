<template>
  <main class="max-w-md mx-auto px-4 py-16 text-center">
    <div class="text-6xl mb-6">😔</div>
    <h1 class="font-display text-3xl font-bold text-charcoal mb-3">Payment Cancelled</h1>
    <p class="text-gray-500 mb-8">Your PayPal payment was cancelled. Your order has been created but not paid yet.</p>
    <div class="flex flex-col sm:flex-row gap-3 justify-center">
      <RouterLink to="/checkout" class="btn-primary">Try Again</RouterLink>
      <RouterLink to="/shop" class="btn-secondary">Continue Shopping</RouterLink>
    </div>
  </main>
</template>
<script setup></script>

<template>
  <main class="max-w-2xl mx-auto px-4 py-16 text-center">
    <div v-if="loading" class="flex items-center justify-center py-24">
      <div
        class="w-10 h-10 border-4 border-lime-200 border-t-lime-600 rounded-full animate-spin"
      />
    </div>

    <div v-else>
      <!-- Success animation -->
      <div class="relative w-24 h-24 mx-auto mb-6">
        <div
          class="absolute inset-0 bg-lime-100 rounded-full animate-ping opacity-30"
        />
        <div
          class="relative w-24 h-24 bg-lime-600 rounded-full flex items-center justify-center"
        >
          <CheckIcon class="w-12 h-12 text-white" />
        </div>
      </div>

      <h1 class="font-display text-4xl font-bold text-charcoal mb-3">
        Order Placed! 🎉
      </h1>
      <p class="text-gray-500 text-lg mb-8">
        {{
          paymentMethod === "cod"
            ? "Your order has been confirmed. Please have cash ready when it arrives!"
            : "Your payment was successful. Your order is being prepared!"
        }}
      </p>

      <div class="card p-6 text-left mb-8">
        <div class="flex items-center justify-between mb-4">
          <h2 class="font-display font-bold text-charcoal">Order Details</h2>
          <span class="badge badge-green">Confirmed</span>
        </div>

        <div class="space-y-2 text-sm">
          <div class="flex justify-between">
            <span class="text-gray-500">Order Number</span>
            <span class="font-mono font-semibold">{{ orderNumber }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-500">Payment</span>
            <span class="capitalize font-medium">{{ paymentMethodLabel }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-500">Estimated Delivery</span>
            <span class="font-medium">Tomorrow, {{ deliveryWindow }}</span>
          </div>
        </div>
      </div>

      <!-- What's next -->
      <div class="card p-6 text-left mb-8">
        <h3 class="font-semibold text-charcoal mb-3">What happens next?</h3>
        <div class="space-y-3">
          <div
            v-for="(step, i) in steps"
            :key="i"
            class="flex items-start gap-3"
          >
            <div
              class="w-6 h-6 bg-lime-100 text-lime-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
            >
              {{ i + 1 }}
            </div>
            <div>
              <p class="font-medium text-sm text-charcoal">{{ step.title }}</p>
              <p class="text-xs text-gray-500">{{ step.desc }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row gap-3 justify-center">
        <RouterLink
          :to="`/track-order?order=${orderNumber}`"
          class="btn-primary"
        >
          <TruckIcon class="w-4 h-4" />
          Track My Order
        </RouterLink>
        <RouterLink to="/shop" class="btn-secondary">
          Continue Shopping
        </RouterLink>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { paymentAPI } from "@/services/api";
import { CheckIcon, TruckIcon } from "@heroicons/vue/24/outline";

const route = useRoute();
const loading = ref(false);
const orderNumber = ref(route.query.order || "");
const paymentMethod = ref(route.query.method || "stripe");

const paymentMethodLabel = computed(() => {
  const map = {
    stripe: "Credit Card (Stripe)",
    paypal: "PayPal",
    cod: "Cash on Delivery",
  };
  return map[paymentMethod.value] || paymentMethod.value;
});

const deliveryWindow = computed(() => {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
});

const steps = [
  {
    title: "Order Confirmed",
    desc: "We've received your order and started processing it",
  },
  {
    title: "Being Prepared",
    desc: "Our team is carefully picking and packing your items",
  },
  {
    title: "Out for Delivery",
    desc: "Your order is on its way to your address",
  },
  {
    title: "Delivered",
    desc:
      paymentMethod.value === "cod"
        ? "Hand cash to the delivery person"
        : "Enjoy your fresh groceries!",
  },
];

onMounted(async () => {
  // Handle PayPal capture after redirect
  const pendingPaypalId = localStorage.getItem("pending_paypal_id");
  const pendingOrderNumber = localStorage.getItem("pending_paypal_order");
  const token = route.query.token;

  if (token && pendingPaypalId && pendingOrderNumber) {
    loading.value = true;
    try {
      await paymentAPI.capturePaypalOrder({
        paypal_order_id: pendingPaypalId,
        order_number: pendingOrderNumber,
      });
      orderNumber.value = pendingOrderNumber;
      paymentMethod.value = "paypal";
      localStorage.removeItem("pending_paypal_id");
      localStorage.removeItem("pending_paypal_order");
    } catch (error) {
      console.error("PayPal capture failed:", error);
    } finally {
      loading.value = false;
    }
  }
});
</script>

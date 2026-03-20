<template>
  <main class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <h1 class="font-display text-3xl font-bold text-charcoal mb-8">
      My Orders
    </h1>

    <div v-if="loading" class="space-y-4">
      <div
        v-for="i in 3"
        :key="i"
        class="h-32 bg-gray-100 rounded-2xl animate-pulse"
      />
    </div>

    <div v-else-if="orders.length === 0" class="text-center py-16">
      <div class="text-6xl mb-4">📦</div>
      <h2 class="font-display text-xl font-semibold text-gray-700">
        No orders yet
      </h2>
      <p class="text-gray-400 mt-1">Start shopping to see your orders here</p>
      <RouterLink to="/shop" class="btn-primary mt-4 inline-flex"
        >Shop Now</RouterLink
      >
    </div>

    <div v-else class="space-y-4">
      <div v-for="order in orders" :key="order.id" class="card p-6">
        <div class="flex items-start justify-between flex-wrap gap-4">
          <div>
            <div class="flex items-center gap-3 flex-wrap">
              <span class="font-mono font-semibold text-charcoal">{{
                order.order_number
              }}</span>
              <span :class="['badge capitalize', statusBadge(order.status)]">{{
                order.status.replace("_", " ")
              }}</span>
              <span
                :class="[
                  'badge capitalize',
                  paymentBadge(order.payment_status),
                ]"
                >{{ order.payment_status }}</span
              >
            </div>
            <p class="text-sm text-gray-400 mt-1">
              {{ formatDate(order.created_at) }} ·
              {{ order.items?.length }} items · via
              {{ paymentLabel(order.payment_method) }}
            </p>
          </div>
          <div class="text-right">
            <p class="font-bold text-xl text-charcoal">${{ order.total }}</p>
          </div>
        </div>

        <!-- Items preview -->
        <div class="mt-4 flex flex-wrap gap-2">
          <span
            v-for="item in order.items?.slice(0, 3)"
            :key="item.id"
            class="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-lg"
          >
            {{ item.product_name }} ×{{ item.quantity }}
          </span>
          <span
            v-if="order.items?.length > 3"
            class="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-lg"
          >
            +{{ order.items.length - 3 }} more
          </span>
        </div>

        <div class="flex items-center gap-3 mt-4">
          <RouterLink
            :to="`/track-order?order=${order.order_number}`"
            class="btn-secondary text-sm py-2"
          >
            <TruckIcon class="w-4 h-4" /> Track Order
          </RouterLink>
          <button
            v-if="['pending', 'confirmed'].includes(order.status)"
            @click="cancelOrder(order)"
            class="text-sm text-red-500 hover:text-red-700 transition-colors"
          >
            Cancel Order
          </button>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { orderAPI } from "@/services/api";
import { TruckIcon } from "@heroicons/vue/24/outline";
import { useToast } from "vue-toastification";

const orders = ref([]);
const loading = ref(true);
const toast = useToast();

function statusBadge(s) {
  const map = {
    pending: "bg-yellow-100 text-yellow-700",
    confirmed: "bg-blue-100 text-blue-700",
    processing: "bg-purple-100 text-purple-700",
    out_for_delivery: "bg-orange-100 text-orange-700",
    delivered: "bg-lime-100 text-lime-700",
    cancelled: "bg-red-100 text-red-700",
  };
  return map[s] || "bg-gray-100 text-gray-600";
}

function paymentBadge(s) {
  return s === "paid"
    ? "bg-lime-100 text-lime-700"
    : s === "pending"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-red-100 text-red-700";
}

function paymentLabel(m) {
  return { stripe: "Card", paypal: "PayPal", cod: "Cash on Delivery" }[m] || m;
}

function formatDate(d) {
  return new Date(d).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

async function cancelOrder(order) {
  if (!confirm(`Cancel order ${order.order_number}?`)) return;
  try {
    await orderAPI.cancel(order.order_number);
    order.status = "cancelled";
    toast.success("Order cancelled");
  } catch (e) {
    toast.error(e.response?.data?.message || "Could not cancel order");
  }
}

onMounted(async () => {
  try {
    const { data } = await orderAPI.list();
    orders.value = data.data || data;
  } catch {}
  loading.value = false;
});
</script>

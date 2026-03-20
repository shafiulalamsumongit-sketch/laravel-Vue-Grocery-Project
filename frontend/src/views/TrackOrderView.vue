<template>
  <main class="max-w-2xl mx-auto px-4 py-12">
    <h1 class="font-display text-3xl font-bold text-charcoal mb-2">
      Track Your Order
    </h1>
    <p class="text-gray-500 mb-8">
      Enter your order number to see its current status.
    </p>

    <!-- Search Form -->
    <div class="card p-6 mb-8">
      <div class="flex gap-3">
        <input
          v-model="orderInput"
          @keyup.enter="trackOrder"
          type="text"
          placeholder="e.g. ORD-ABC123XYZ"
          class="input-field flex-1"
        />
        <button
          @click="trackOrder"
          :disabled="loading"
          class="btn-primary px-8 flex-shrink-0"
        >
          <span v-if="loading">
            <div
              class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
            />
          </span>
          <span v-else>Track</span>
        </button>
      </div>
    </div>

    <!-- Error -->
    <div
      v-if="error"
      class="card p-4 bg-red-50 border border-red-100 text-red-600 text-sm flex items-center gap-2 mb-6"
    >
      <ExclamationCircleIcon class="w-5 h-5 flex-shrink-0" />
      {{ error }}
    </div>

    <!-- Order Details -->
    <div v-if="order" class="space-y-6">
      <!-- Status Banner -->
      <div :class="['card p-6', statusColor(order.status)]">
        <div class="flex items-center justify-between mb-1">
          <h2 class="font-display text-xl font-bold">
            {{ order.order_number }}
          </h2>
          <span
            class="badge bg-white/40 text-current font-semibold capitalize"
            >{{ order.status.replace("_", " ") }}</span
          >
        </div>
        <p class="text-sm opacity-80">
          Placed on {{ formatDate(order.created_at) }}
        </p>
      </div>

      <!-- Progress Steps -->
      <div class="card p-6">
        <h3 class="font-semibold text-charcoal mb-5">Delivery Progress</h3>
        <div class="relative">
          <div class="absolute left-5 top-5 bottom-5 w-0.5 bg-gray-200" />
          <div class="space-y-5">
            <div
              v-for="(step, i) in statusSteps"
              :key="i"
              class="relative flex items-start gap-4"
            >
              <div
                :class="[
                  'relative z-10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all',
                  isStepDone(step.key)
                    ? 'bg-lime-600 text-white'
                    : isCurrentStep(step.key)
                      ? 'bg-lime-100 border-2 border-lime-500 text-lime-600'
                      : 'bg-gray-100 text-gray-400',
                ]"
              >
                <component :is="step.icon" class="w-5 h-5" />
              </div>
              <div class="pt-2">
                <p
                  :class="[
                    'font-medium text-sm',
                    isStepDone(step.key) || isCurrentStep(step.key)
                      ? 'text-charcoal'
                      : 'text-gray-400',
                  ]"
                >
                  {{ step.label }}
                </p>
                <p class="text-xs text-gray-400">{{ step.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Items -->
      <div class="card p-6">
        <h3 class="font-semibold text-charcoal mb-4">Items Ordered</h3>
        <div class="space-y-3">
          <div
            v-for="item in order.items"
            :key="item.id"
            class="flex items-center justify-between text-sm"
          >
            <span class="text-gray-600">{{ item.product_name }}</span>
            <span class="text-gray-400">× {{ item.quantity }}</span>
            <span class="font-semibold">${{ item.total }}</span>
          </div>
        </div>
        <div
          class="border-t border-gray-100 mt-4 pt-4 flex justify-between font-bold"
        >
          <span>Total Paid</span>
          <span>${{ order.total }}</span>
        </div>
      </div>

      <!-- Delivery Address -->
      <div class="card p-6">
        <h3 class="font-semibold text-charcoal mb-3">Delivery Address</h3>
        <div class="flex items-start gap-3 text-sm text-gray-600">
          <MapPinIcon class="w-5 h-5 text-lime-600 flex-shrink-0 mt-0.5" />
          <div>
            <p>{{ order.delivery_address?.street }}</p>
            <p>
              {{ order.delivery_address?.city }},
              {{ order.delivery_address?.state }}
              {{ order.delivery_address?.zip }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { orderAPI } from "@/services/api";
import {
  ExclamationCircleIcon,
  MapPinIcon,
  ClipboardDocumentCheckIcon,
  CogIcon,
  TruckIcon,
  CheckCircleIcon,
  XCircleIcon,
} from "@heroicons/vue/24/outline";

const route = useRoute();
const orderInput = ref(route.query.order || "");
const order = ref(null);
const loading = ref(false);
const error = ref("");

const statusOrder = [
  "pending",
  "confirmed",
  "processing",
  "out_for_delivery",
  "delivered",
];
const statusSteps = [
  {
    key: "pending",
    label: "Order Placed",
    desc: "We received your order",
    icon: ClipboardDocumentCheckIcon,
  },
  {
    key: "confirmed",
    label: "Confirmed",
    desc: "Order confirmed and accepted",
    icon: CheckCircleIcon,
  },
  {
    key: "processing",
    label: "Preparing",
    desc: "Picking and packing your items",
    icon: CogIcon,
  },
  {
    key: "out_for_delivery",
    label: "Out for Delivery",
    desc: "On its way to you",
    icon: TruckIcon,
  },
  {
    key: "delivered",
    label: "Delivered",
    desc: "Enjoy your groceries!",
    icon: CheckCircleIcon,
  },
];

function isStepDone(key) {
  if (!order.value || order.value.status === "cancelled") return false;
  const orderIdx = statusOrder.indexOf(order.value.status);
  const stepIdx = statusOrder.indexOf(key);
  return stepIdx < orderIdx;
}

function isCurrentStep(key) {
  return order.value?.status === key;
}

function statusColor(status) {
  const map = {
    pending: "bg-yellow-500 text-white",
    confirmed: "bg-blue-500 text-white",
    processing: "bg-purple-500 text-white",
    out_for_delivery: "bg-orange-500 text-white",
    delivered: "bg-lime-600 text-white",
    cancelled: "bg-red-500 text-white",
  };
  return map[status] || "bg-gray-500 text-white";
}

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

async function trackOrder() {
  if (!orderInput.value.trim()) return;
  loading.value = true;
  error.value = "";
  order.value = null;

  try {
    const { data } = await orderAPI.track(orderInput.value.trim());
    order.value = data;
  } catch {
    error.value =
      "Order not found. Please check your order number and try again.";
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  if (orderInput.value) trackOrder();
});
</script>

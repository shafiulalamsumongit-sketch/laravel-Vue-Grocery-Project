<template>
  <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <h1 class="font-display text-3xl font-bold text-charcoal mb-8">Checkout</h1>

    <div v-if="cartStore.isEmpty" class="text-center py-16">
      <div class="text-6xl mb-4">🛒</div>
      <h2 class="font-display text-xl font-semibold text-gray-700">
        Your cart is empty
      </h2>
      <RouterLink to="/shop" class="btn-primary mt-4 inline-flex"
        >Start Shopping</RouterLink
      >
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Left: Form -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Guest / Auth toggle -->
        <div v-if="!authStore.isAuthenticated" class="card p-6">
          <h2 class="font-display text-lg font-bold text-charcoal mb-4">
            How would you like to checkout?
          </h2>
          <div class="grid grid-cols-2 gap-3">
            <button
              @click="checkoutMode = 'guest'"
              :class="[
                'p-4 rounded-xl border-2 text-left transition-all',
                checkoutMode === 'guest'
                  ? 'border-lime-500 bg-lime-50'
                  : 'border-gray-200 hover:border-gray-300',
              ]"
            >
              <div class="text-xl mb-1">🚀</div>
              <div class="font-semibold text-sm">Guest Checkout</div>
              <div class="text-xs text-gray-500 mt-0.5">No account needed</div>
            </button>
            <button
              @click="$router.push('/login?redirect=/checkout')"
              class="p-4 rounded-xl border-2 border-gray-200 hover:border-lime-300 text-left transition-all"
            >
              <div class="text-xl mb-1">👤</div>
              <div class="font-semibold text-sm">Sign In</div>
              <div class="text-xs text-gray-500 mt-0.5">Track your orders</div>
            </button>
          </div>
        </div>

        <!-- Contact Info (guest only) -->
        <div
          v-if="!authStore.isAuthenticated && checkoutMode === 'guest'"
          class="card p-6"
        >
          <h2 class="font-display text-lg font-bold text-charcoal mb-4">
            Contact Information
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5"
                >Full Name *</label
              >
              <input
                v-model="form.guest_name"
                type="text"
                class="input-field"
                placeholder="John Doe"
              />
              <p v-if="errors.guest_name" class="text-red-500 text-xs mt-1">
                {{ errors.guest_name }}
              </p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5"
                >Phone *</label
              >
              <input
                v-model="form.guest_phone"
                type="tel"
                class="input-field"
                placeholder="+1 (555) 000-0000"
              />
              <p v-if="errors.guest_phone" class="text-red-500 text-xs mt-1">
                {{ errors.guest_phone }}
              </p>
            </div>
            <div class="sm:col-span-2">
              <label class="block text-sm font-medium text-gray-700 mb-1.5"
                >Email *</label
              >
              <input
                v-model="form.guest_email"
                type="email"
                class="input-field"
                placeholder="john@example.com"
              />
              <p v-if="errors.guest_email" class="text-red-500 text-xs mt-1">
                {{ errors.guest_email }}
              </p>
            </div>
          </div>
        </div>

        <!-- Delivery Address -->
        <div class="card p-6">
          <h2 class="font-display text-lg font-bold text-charcoal mb-4">
            Delivery Address
          </h2>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5"
                >Street Address *</label
              >
              <input
                v-model="form.delivery_address.street"
                type="text"
                class="input-field"
                placeholder="123 Main Street, Apt 4B"
              />
              <p
                v-if="errors['delivery_address.street']"
                class="text-red-500 text-xs mt-1"
              >
                {{ errors["delivery_address.street"] }}
              </p>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div class="sm:col-span-1">
                <label class="block text-sm font-medium text-gray-700 mb-1.5"
                  >City *</label
                >
                <input
                  v-model="form.delivery_address.city"
                  type="text"
                  class="input-field"
                  placeholder="New York"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1.5"
                  >State *</label
                >
                <input
                  v-model="form.delivery_address.state"
                  type="text"
                  class="input-field"
                  placeholder="NY"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1.5"
                  >ZIP Code *</label
                >
                <input
                  v-model="form.delivery_address.zip"
                  type="text"
                  class="input-field"
                  placeholder="10001"
                />
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5"
                >Delivery Notes (optional)</label
              >
              <textarea
                v-model="form.notes"
                rows="2"
                class="input-field resize-none"
                placeholder="Leave at door, ring bell, etc."
              />
            </div>
          </div>
        </div>

        <!-- Payment Method -->
        <div class="card p-6">
          <h2 class="font-display text-lg font-bold text-charcoal mb-4">
            Payment Method
          </h2>

          <div class="space-y-3 mb-6">
            <!-- Stripe -->
            <label
              :class="[
                'flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all',
                form.payment_method === 'stripe'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300',
              ]"
            >
              <input
                v-model="form.payment_method"
                type="radio"
                value="stripe"
                class="hidden"
              />
              <div
                class="w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center"
                :class="
                  form.payment_method === 'stripe'
                    ? 'border-blue-500'
                    : 'border-gray-300'
                "
              >
                <div
                  v-if="form.payment_method === 'stripe'"
                  class="w-2.5 h-2.5 rounded-full bg-blue-500"
                />
              </div>
              <div class="flex-1">
                <div class="flex items-center gap-2">
                  <span class="font-semibold text-sm text-charcoal"
                    >Credit / Debit Card</span
                  >
                  <span class="badge bg-blue-100 text-blue-700">Stripe</span>
                </div>
                <p class="text-xs text-gray-500 mt-0.5">
                  Visa, Mastercard, Amex, and more
                </p>
              </div>
              <div class="flex gap-1">
                <div
                  class="w-8 h-5 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold"
                >
                  VISA
                </div>
                <div
                  class="w-8 h-5 bg-red-500 rounded text-white text-xs flex items-center justify-center font-bold"
                >
                  MC
                </div>
              </div>
            </label>

            <!-- PayPal -->
            <label
              :class="[
                'flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all',
                form.payment_method === 'paypal'
                  ? 'border-yellow-500 bg-yellow-50'
                  : 'border-gray-200 hover:border-gray-300',
              ]"
            >
              <input
                v-model="form.payment_method"
                type="radio"
                value="paypal"
                class="hidden"
              />
              <div
                class="w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center"
                :class="
                  form.payment_method === 'paypal'
                    ? 'border-yellow-500'
                    : 'border-gray-300'
                "
              >
                <div
                  v-if="form.payment_method === 'paypal'"
                  class="w-2.5 h-2.5 rounded-full bg-yellow-500"
                />
              </div>
              <div class="flex-1">
                <div class="flex items-center gap-2">
                  <span class="font-semibold text-sm text-charcoal"
                    >PayPal</span
                  >
                </div>
                <p class="text-xs text-gray-500 mt-0.5">
                  Pay with your PayPal account
                </p>
              </div>
              <div class="text-yellow-600 font-bold text-sm italic">
                Pay<span class="text-blue-700">Pal</span>
              </div>
            </label>

            <!-- Cash on Delivery -->
            <label
              :class="[
                'flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all',
                form.payment_method === 'cod'
                  ? 'border-lime-500 bg-lime-50'
                  : 'border-gray-200 hover:border-gray-300',
              ]"
            >
              <input
                v-model="form.payment_method"
                type="radio"
                value="cod"
                class="hidden"
              />
              <div
                class="w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center"
                :class="
                  form.payment_method === 'cod'
                    ? 'border-lime-500'
                    : 'border-gray-300'
                "
              >
                <div
                  v-if="form.payment_method === 'cod'"
                  class="w-2.5 h-2.5 rounded-full bg-lime-500"
                />
              </div>
              <div class="flex-1">
                <div class="flex items-center gap-2">
                  <span class="font-semibold text-sm text-charcoal"
                    >Cash on Delivery</span
                  >
                  <span class="badge badge-green">No Card Needed</span>
                </div>
                <p class="text-xs text-gray-500 mt-0.5">
                  Pay cash when your order arrives
                </p>
              </div>
              <span class="text-xl">💵</span>
            </label>
          </div>

          <!-- Stripe Elements -->
          <div v-if="form.payment_method === 'stripe'" class="mt-4">
            <div
              id="stripe-element"
              class="p-4 border border-gray-200 rounded-xl bg-gray-50 min-h-12"
            >
              <div
                v-if="!stripeLoaded"
                class="flex items-center gap-2 text-sm text-gray-400"
              >
                <div
                  class="w-4 h-4 border-2 border-gray-300 border-t-lime-500 rounded-full animate-spin"
                />
                Loading secure card form...
              </div>
            </div>
            <p class="text-xs text-gray-400 mt-2 flex items-center gap-1">
              <LockClosedIcon class="w-3 h-3" />
              Secured by Stripe. Your card info is never stored.
            </p>
          </div>

          <!-- PayPal Info -->
          <div
            v-if="form.payment_method === 'paypal'"
            class="mt-4 p-3 bg-yellow-50 rounded-xl border border-yellow-100"
          >
            <p class="text-xs text-yellow-700">
              You'll be redirected to PayPal to complete your payment securely.
              Then returned here to confirm your order.
            </p>
          </div>

          <!-- COD Info -->
          <div
            v-if="form.payment_method === 'cod'"
            class="mt-4 p-3 bg-lime-50 rounded-xl border border-lime-100"
          >
            <p class="text-xs text-lime-700">
              Pay with cash when your delivery arrives. Please have the exact
              amount ready:
              <strong>${{ cartStore.summary.total?.toFixed(2) }}</strong>
            </p>
          </div>
        </div>
      </div>

      <!-- Right: Order Summary -->
      <div class="lg:col-span-1">
        <div class="card p-6 sticky top-24">
          <h2 class="font-display text-lg font-bold text-charcoal mb-4">
            Order Summary
          </h2>

          <div class="space-y-3 mb-4 max-h-64 overflow-y-auto pr-1">
            <div
              v-for="item in cartStore.items"
              :key="item.id"
              class="flex items-center gap-3"
            >
              <div
                class="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
              >
                {{ getCatEmoji(item.product?.category?.slug) }}
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-charcoal truncate">
                  {{ item.product?.name }}
                </p>
                <p class="text-xs text-gray-400">
                  {{ item.quantity }} × ${{ item.price }}
                </p>
              </div>
              <span class="text-sm font-semibold"
                >${{ (item.price * item.quantity).toFixed(2) }}</span
              >
            </div>
          </div>

          <div class="border-t border-gray-100 pt-4 space-y-2 text-sm">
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

          <button
            @click="placeOrder"
            :disabled="isProcessing || !form.payment_method"
            class="btn-primary w-full mt-6 text-base py-4"
          >
            <span v-if="isProcessing" class="flex items-center gap-2">
              <div
                class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
              />
              Processing...
            </span>
            <span v-else>
              {{
                form.payment_method === "paypal"
                  ? "Continue to PayPal"
                  : `Place Order · $${cartStore.summary.total?.toFixed(2)}`
              }}
            </span>
          </button>

          <p
            class="text-xs text-gray-400 text-center mt-3 flex items-center justify-center gap-1"
          >
            <LockClosedIcon class="w-3 h-3" />
            Safe, secure checkout
          </p>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { useCartStore } from "@/stores/cart";
import { useAuthStore } from "@/stores/auth";
import { orderAPI, paymentAPI } from "@/services/api";
import { useToast } from "vue-toastification";
import { LockClosedIcon } from "@heroicons/vue/24/outline";
import { loadStripe } from "@stripe/stripe-js";

const router = useRouter();
const cartStore = useCartStore();
const authStore = useAuthStore();
const toast = useToast();

const checkoutMode = ref("guest");
const isProcessing = ref(false);
const stripeLoaded = ref(false);
let stripe = null;
let elements = null;
let cardElement = null;

const errors = ref({});
const form = ref({
  guest_name: "",
  guest_email: "",
  guest_phone: "",
  delivery_address: { street: "", city: "", state: "", zip: "" },
  payment_method: "stripe",
  notes: "",
});

function getCatEmoji(slug) {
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

async function initStripe() {
  const stripeKey = import.meta.env.VITE_STRIPE_KEY;
  if (!stripeKey) return;

  stripe = await loadStripe(stripeKey);
  elements = stripe.elements();
  cardElement = elements.create("card", {
    style: {
      base: {
        fontFamily: '"DM Sans", sans-serif',
        fontSize: "16px",
        color: "#1C1C1E",
        "::placeholder": { color: "#9CA3AF" },
      },
    },
  });

  setTimeout(() => {
    if (document.getElementById("stripe-element")) {
      cardElement.mount("#stripe-element");
      stripeLoaded.value = true;
    }
  }, 100);
}

watch(
  () => form.value.payment_method,
  (method) => {
    if (method === "stripe" && !cardElement) {
      setTimeout(initStripe, 200);
    }
  },
);

onMounted(() => {
  if (form.value.payment_method === "stripe") {
    initStripe();
  }
});

onUnmounted(() => {
  if (cardElement) cardElement.unmount();
});

function validateForm() {
  errors.value = {};
  const f = form.value;
  const isGuest = !authStore.isAuthenticated;

  if (isGuest) {
    if (!f.guest_name) errors.value.guest_name = "Name is required";
    if (!f.guest_email) errors.value.guest_email = "Email is required";
    if (!f.guest_phone) errors.value.guest_phone = "Phone is required";
  }

  if (!f.delivery_address.street)
    errors.value["delivery_address.street"] = "Street is required";
  if (!f.delivery_address.city)
    errors.value["delivery_address.city"] = "City is required";
  if (!f.delivery_address.state)
    errors.value["delivery_address.state"] = "State is required";
  if (!f.delivery_address.zip)
    errors.value["delivery_address.zip"] = "ZIP is required";

  return Object.keys(errors.value).length === 0;
}

async function placeOrder() {
  if (!validateForm()) {
    toast.error("Please fill in all required fields");
    return;
  }

  isProcessing.value = true;

  try {
    const isGuest = !authStore.isAuthenticated;
    const orderData = {
      delivery_address: form.value.delivery_address,
      payment_method: form.value.payment_method,
      notes: form.value.notes,
      ...(isGuest && {
        session_id: cartStore.guestSessionId,
        guest_name: form.value.guest_name,
        guest_email: form.value.guest_email,
        guest_phone: form.value.guest_phone,
      }),
    };

    if (form.value.payment_method === "cod") {
      await handleCOD(orderData, isGuest);
    } else if (form.value.payment_method === "stripe") {
      await handleStripe(orderData, isGuest);
    } else if (form.value.payment_method === "paypal") {
      await handlePayPal(orderData, isGuest);
    }
  } catch (error) {
    toast.error(
      error.response?.data?.message ||
        "Something went wrong. Please try again.",
    );
  } finally {
    isProcessing.value = false;
  }
}

async function handleCOD(orderData, isGuest) {
  const { data } = isGuest
    ? await orderAPI.guestCheckout(orderData)
    : await orderAPI.checkout(orderData);

  router.push({
    name: "OrderSuccess",
    query: { order: data.order_number, method: "cod" },
  });
}

async function handleStripe(orderData, isGuest) {
  if (!cardElement || !stripe) {
    toast.error("Stripe is not initialized");
    return;
  }

  // Place order first
  const { data: order } = isGuest
    ? await orderAPI.guestCheckout(orderData)
    : await orderAPI.checkout(orderData);

  // Create payment intent
  const { data: intentData } = await paymentAPI.createStripeIntent({
    amount: cartStore.summary.total,
    order_number: order.order_number,
  });

  // Confirm payment
  const { error, paymentIntent } = await stripe.confirmCardPayment(
    intentData.client_secret,
    {
      payment_method: { card: cardElement },
    },
  );

  if (error) {
    toast.error(error.message || "Payment failed");
    return;
  }

  if (paymentIntent.status === "succeeded") {
    router.push({
      name: "OrderSuccess",
      query: { order: order.order_number, method: "stripe" },
    });
  }
}

async function handlePayPal(orderData, isGuest) {
  // Place order first
  const { data: order } = isGuest
    ? await orderAPI.guestCheckout(orderData)
    : await orderAPI.checkout(orderData);

  // Create PayPal order
  const { data: paypalData } = await paymentAPI.createPaypalOrder({
    amount: cartStore.summary.total,
    order_number: order.order_number,
  });

  // Store order number for after PayPal redirect
  localStorage.setItem("pending_paypal_order", order.order_number);
  localStorage.setItem("pending_paypal_id", paypalData.paypal_order_id);

  // Redirect to PayPal
  window.location.href = paypalData.approve_url;
}
</script>

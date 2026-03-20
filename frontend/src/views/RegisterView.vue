<template>
  <main
    class="min-h-screen flex items-center justify-center px-4 py-12 bg-cream"
  >
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <RouterLink to="/" class="inline-flex items-center gap-2">
          <div
            class="w-10 h-10 bg-lime-600 rounded-xl flex items-center justify-center"
          >
            <span class="text-white text-lg">🌿</span>
          </div>
          <span class="font-display text-2xl font-bold"
            >Fresh<span class="text-lime-600">Basket</span></span
          >
        </RouterLink>
        <h1 class="font-display text-3xl font-bold text-charcoal mt-4 mb-1">
          Create account
        </h1>
        <p class="text-gray-500">Join for faster checkout & order tracking</p>
      </div>

      <div class="card p-8">
        <div
          v-if="error"
          class="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm"
        >
          {{ error }}
        </div>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5"
              >Full Name</label
            >
            <input
              v-model="form.name"
              type="text"
              class="input-field"
              :class="{ 'border-red-300': errors.name }"
              placeholder="John Doe"
            />
            <p v-if="errors.name" class="text-red-500 text-xs mt-1">
              {{ errors.name[0] }}
            </p>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5"
              >Email</label
            >
            <input
              v-model="form.email"
              type="email"
              class="input-field"
              :class="{ 'border-red-300': errors.email }"
              placeholder="your@email.com"
            />
            <p v-if="errors.email" class="text-red-500 text-xs mt-1">
              {{ errors.email[0] }}
            </p>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5"
              >Phone (optional)</label
            >
            <input
              v-model="form.phone"
              type="tel"
              class="input-field"
              placeholder="+1 (555) 000-0000"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5"
              >Password</label
            >
            <input
              v-model="form.password"
              type="password"
              class="input-field"
              :class="{ 'border-red-300': errors.password }"
              placeholder="At least 8 characters"
            />
            <p v-if="errors.password" class="text-red-500 text-xs mt-1">
              {{ errors.password[0] }}
            </p>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5"
              >Confirm Password</label
            >
            <input
              v-model="form.password_confirmation"
              type="password"
              class="input-field"
              placeholder="Repeat password"
              @keyup.enter="submit"
            />
          </div>

          <button
            @click="submit"
            :disabled="loading"
            class="btn-primary w-full py-3.5"
          >
            <span v-if="loading" class="flex items-center gap-2 justify-center">
              <div
                class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
              />
              Creating account...
            </span>
            <span v-else>Create Account</span>
          </button>
        </div>

        <p class="mt-5 text-center text-sm text-gray-500">
          Already have an account?
          <RouterLink
            to="/login"
            class="text-lime-600 font-medium hover:text-lime-700"
            >Sign in</RouterLink
          >
        </p>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const authStore = useAuthStore();

const form = ref({
  name: "",
  email: "",
  phone: "",
  password: "",
  password_confirmation: "",
});
const error = ref("");
const errors = ref({});
const loading = ref(false);

async function submit() {
  loading.value = true;
  error.value = "";
  errors.value = {};

  const result = await authStore.register(form.value);
  loading.value = false;

  if (result.success) {
    router.push("/");
  } else {
    errors.value = result.errors || {};
    error.value = result.message || "Registration failed";
  }
}
</script>

<template>
  <main
    class="min-h-screen flex items-center justify-center px-4 py-12 bg-cream"
  >
    <div class="w-full max-w-md">
      <!-- Logo -->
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
          Welcome back
        </h1>
        <p class="text-gray-500">Sign in to your account</p>
      </div>

      <div class="card p-8">
        <!-- Error -->
        <div
          v-if="error"
          class="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm flex items-center gap-2"
        >
          <ExclamationCircleIcon class="w-5 h-5 flex-shrink-0" />
          {{ error }}
        </div>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5"
              >Email</label
            >
            <input
              v-model="form.email"
              type="email"
              @keyup.enter="submit"
              class="input-field"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1.5"
              >Password</label
            >
            <div class="relative">
              <input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                @keyup.enter="submit"
                class="input-field pr-10"
                placeholder="••••••••"
              />
              <button
                @click="showPassword = !showPassword"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <EyeIcon v-if="!showPassword" class="w-5 h-5" />
                <EyeSlashIcon v-else class="w-5 h-5" />
              </button>
            </div>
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
              Signing in...
            </span>
            <span v-else>Sign In</span>
          </button>
        </div>

        <div class="mt-6 text-center space-y-3">
          <p class="text-sm text-gray-500">
            Don't have an account?
            <RouterLink
              to="/register"
              class="text-lime-600 font-medium hover:text-lime-700"
              >Create one free</RouterLink
            >
          </p>
          <div class="relative my-4">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-200" />
            </div>
            <div class="relative flex justify-center">
              <span class="bg-white px-3 text-xs text-gray-400">or</span>
            </div>
          </div>
          <RouterLink
            to="/checkout"
            class="block text-sm text-gray-500 hover:text-lime-600 transition-colors"
          >
            Continue as guest →
          </RouterLink>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import {
  ExclamationCircleIcon,
  EyeIcon,
  EyeSlashIcon,
} from "@heroicons/vue/24/outline";

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const form = ref({ email: "", password: "" });
const error = ref("");
const loading = ref(false);
const showPassword = ref(false);

async function submit() {
  if (!form.value.email || !form.value.password) {
    error.value = "Please fill in all fields";
    return;
  }
  loading.value = true;
  error.value = "";
  const result = await authStore.login(form.value);
  loading.value = false;

  if (result.success) {
    router.push(route.query.redirect || "/");
  } else {
    error.value = result.message || "Invalid credentials";
  }
}
</script>

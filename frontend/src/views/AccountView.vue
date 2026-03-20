<template>
  <main class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <h1 class="font-display text-3xl font-bold text-charcoal mb-8">
      My Account
    </h1>

    <div class="space-y-6">
      <!-- Profile Card -->
      <div class="card p-6">
        <div class="flex items-center gap-4 mb-6">
          <div
            class="w-16 h-16 bg-lime-600 rounded-2xl flex items-center justify-center"
          >
            <span class="text-2xl font-bold text-white">{{
              authStore.user?.name?.[0]?.toUpperCase()
            }}</span>
          </div>
          <div>
            <h2 class="font-display text-xl font-bold text-charcoal">
              {{ authStore.user?.name }}
            </h2>
            <p class="text-gray-500 text-sm">{{ authStore.user?.email }}</p>
          </div>
        </div>

        <div v-if="!editing">
          <div class="grid grid-cols-2 gap-4 text-sm mb-4">
            <div>
              <p class="text-gray-500">Phone</p>
              <p class="font-medium">
                {{ authStore.user?.phone || "Not set" }}
              </p>
            </div>
            <div>
              <p class="text-gray-500">Member since</p>
              <p class="font-medium">
                {{ formatDate(authStore.user?.created_at) }}
              </p>
            </div>
          </div>
          <button @click="editing = true" class="btn-secondary text-sm py-2">
            Edit Profile
          </button>
        </div>

        <div v-else class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Name</label
            >
            <input v-model="profileForm.name" class="input-field" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Phone</label
            >
            <input v-model="profileForm.phone" class="input-field" />
          </div>
          <div class="flex gap-3">
            <button
              @click="saveProfile"
              :disabled="saving"
              class="btn-primary text-sm py-2"
            >
              {{ saving ? "Saving..." : "Save" }}
            </button>
            <button @click="editing = false" class="btn-secondary text-sm py-2">
              Cancel
            </button>
          </div>
        </div>
      </div>

      <!-- Quick Links -->
      <div class="grid grid-cols-2 gap-4">
        <RouterLink
          to="/account/orders"
          class="card p-5 hover:shadow-md transition-shadow"
        >
          <div class="text-2xl mb-2">📦</div>
          <h3 class="font-semibold text-charcoal">My Orders</h3>
          <p class="text-xs text-gray-400 mt-0.5">View order history</p>
        </RouterLink>
        <RouterLink
          to="/track-order"
          class="card p-5 hover:shadow-md transition-shadow"
        >
          <div class="text-2xl mb-2">🚚</div>
          <h3 class="font-semibold text-charcoal">Track Order</h3>
          <p class="text-xs text-gray-400 mt-0.5">Check delivery status</p>
        </RouterLink>
      </div>

      <!-- Sign Out -->
      <button
        @click="handleLogout"
        class="w-full card p-4 text-red-500 hover:bg-red-50 transition-colors text-sm font-medium flex items-center justify-center gap-2"
      >
        <ArrowRightOnRectangleIcon class="w-4 h-4" />
        Sign Out
      </button>
    </div>
  </main>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { authAPI } from "@/services/api";
import { ArrowRightOnRectangleIcon } from "@heroicons/vue/24/outline";
import { useToast } from "vue-toastification";

const authStore = useAuthStore();
const router = useRouter();
const toast = useToast();
const editing = ref(false);
const saving = ref(false);
const profileForm = ref({
  name: authStore.user?.name || "",
  phone: authStore.user?.phone || "",
});

function formatDate(d) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
  });
}

async function saveProfile() {
  saving.value = true;
  try {
    await authAPI.updateProfile(profileForm.value);
    await authStore.fetchUser();
    editing.value = false;
    toast.success("Profile updated!");
  } catch {
    toast.error("Failed to update profile");
  } finally {
    saving.value = false;
  }
}

async function handleLogout() {
  await authStore.logout();
  router.push("/");
}
</script>

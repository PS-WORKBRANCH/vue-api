<script setup>
import AdminLayout from "@/layouts/AdminLayout.vue";
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import ClientLayout from "./layouts/ClientLayout.vue";

defineOptions({
  name: "App",
});

const router = useRouter();
const route = useRoute();
const isAdmin = ref(false);

router.isReady().then(() => {
  isAdmin.value = route.name.split(".")[0] === 'admin'
});
</script>

<template>
  <div>
    <div class="flex gap-10">
      <RouterLink class="text-sky-400 ml-10" :to="{ name: 'dashboard.index' }"
        >Dasboard</RouterLink
      >
      <RouterLink class="text-red-400" :to="{ name: 'posts.index' }"
        >post</RouterLink
      >
      <RouterLink
        class="text-sky-400 ml-10"
        :to="{ name: 'admin.dashboard.index' }"
        >admin-dashboard</RouterLink
      >
      <RouterLink class="text-red-400" :to="{ name: 'admin.posts.index' }"
        >admin-posts</RouterLink
      >
    </div>
  </div>

  <div>
    <AdminLayout v-if="isAdmin">
      <RouterView></RouterView>
    </AdminLayout>
    <ClientLayout v-else>
      <RouterView></RouterView>
    </ClientLayout>
  </div>
</template>

<style scoped></style>

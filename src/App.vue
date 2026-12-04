<script setup>
import AdminLayout from "@/layouts/AdminLayout.vue";
import { ref, watch, watchEffect } from "vue";
import { useRoute, useRouter } from "vue-router";
import ClientLayout from "./layouts/ClientLayout.vue";

defineOptions({
  name: "App",
});

const router = useRouter();
const route = useRoute();
const isAdmin = ref(false);
const a = ref(0);
// watch(
//   () => route.meta,
//   (newVal, oldVal) => {
//     console.log('newVal => ', newVal);
//     console.log('oldVal => ', oldVal);
    
//   },
//   {
//     // deep: true,
//     immediate: true, // чтобы сразу проверял
//   }
// );

// watchEffect(() => {
//   isAdmin.value = Boolean(route.meta?.isAdmin);
   
//   if (a.value >= 0){
//     a.value++
//     console.log(a.value);
    
//   }
// });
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

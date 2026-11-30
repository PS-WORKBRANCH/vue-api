<script setup>
// defindeOptions({
//   name: 'App',
// });
</script>

<template>
  <div>
    My site
    <div class="flex gap-10">
      <RouterLink class="text-sky-400 ml-10" :to="{ name: 'dashboard' }"
        >Dasboard</RouterLink
      >
      <RouterLink class="text-red-400" :to="{name: 'posts'}">post</RouterLink>
      <RouterLink class="text-sky-400 ml-10" :to="{name: 'admin-dashboard'}"
        >admin-dashboard</RouterLink
      >
      <RouterLink class="text-red-400" :to="{ name: 'admin-posts' }"
        >admin-posts</RouterLink
      >
    </div>
  </div>

  <div>
    <RouterView></RouterView>
  </div>
</template>

<style scoped></style>

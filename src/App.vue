<script setup>
// defindeOptions({
//   name: 'App',
// });
</script>

<template>
  <div>
    My site
    <div class="flex gap-10">
      <RouterLink class="text-sky-400 ml-10 " to="dashboard">DAAAAASH</RouterLink>
      <RouterLink class="text-red-400" to="posts">POOOOOOST</RouterLink>
    </div>
  </div>

  <div>
    <RouterView></RouterView>
  </div>
</template>

<style scoped></style>

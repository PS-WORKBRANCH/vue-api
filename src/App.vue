<script setup>
  // defindeOptions({
  //   name: 'App',
  // });
</script>

<template>
  <div>
    My site

    <RouterLink class="text-sky-400" to="dashboard">DAAAAASH</RouterLink>
    <RouterLink class="text-red-400" to="posts">POOOOOOST</RouterLink>

  </div>


  <div>
    <RouterView></RouterView>
  </div>
</template>

<style scoped>

</style>

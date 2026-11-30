<script setup>
defineOptions({
  name: 'AdminLayout'
})


</script>

<template>
  <section class="bg-white p-4">
    <header></header>
  </section>

  <section class="flex">
    <aside class="bg-gray-700 w-1/4 text-white">ASIDE</aside>
    <article class="bg-gray-700 w-3/4 p-4 text-white">
      <slot />
    </article>
  </section>
</template>

<style scoped></style>

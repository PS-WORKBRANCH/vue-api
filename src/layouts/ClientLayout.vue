<script setup>
defineOptions({
  name: 'ClientLayout'
})


</script>

<template>
  <section class="bg-white p-4">
    <header></header>
  </section>

  <section class="flex">
    <aside class="bg-yellow-300 w-1/4 text-white">ASIDE</aside>
    <article class="bg-gray-300 w-3/4 p-4 text-white">
      <slot />
    </article>
  </section>
</template>

<style scoped></style>

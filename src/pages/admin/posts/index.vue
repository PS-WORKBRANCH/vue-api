<script setup>
// import { onMounted, ref } from "vue";
// const posts = ref([]);

// onMounted(() => {
//   getPosts();
// });

// const getPosts = async () => {
//   try {
//     // Используем относительный путь от корня сайта
//     const response = await fetch("/db.json");

//     if (!response.ok) {
//       throw new Error(`Response status: ${response.status}`);
//     }

//     const data = await response.json();
//     // Если в db.json структура { "posts": [...] }, пишем data.posts
//     // Если там сразу массив [...], пишем просто data
//     posts.value = data.posts || data;

//     console.log(posts.value);
//   } catch (error) {
//     console.error("Ошибка:", error.message);
//   }
// };

import AdminLayout from "@/layouts/AdminLayout.vue";
</script>

<template>
  <!-- <div v-for="post in posts">
    <h1>{{ post.title }}</h1>
  </div> -->
  <AdminLayout>
    <h1>admin post</h1>
  </AdminLayout>
</template>

<style scoped></style>

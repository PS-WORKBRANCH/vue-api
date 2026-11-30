<script setup>
import { onMounted, ref } from "vue";
const posts = ref([]);

// const getPosts = async () => {
//   try {
//     const response = await fetch("https://vue-back/db.json");
//     if (!response.ok) {
//       throw new Error(`Response status: ${response.status}`);
//     }

//     const data = await response.json();
//     console.log(data);

//   } catch (error) {
//     console.error(error.message);
//   }
// };

onMounted(() => {
  getPosts();
});

const getPosts = async () => {
  try {
    // Используем относительный путь от корня сайта
    const response = await fetch("/db.json");

    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const data = await response.json();
    // Если в db.json структура { "posts": [...] }, пишем data.posts
    // Если там сразу массив [...], пишем просто data
    posts.value = data.posts || data;

    console.log(posts.value);
  } catch (error) {
    console.error("Ошибка:", error.message);
  }
};
</script>

<template>
  <div v-for="post in posts">
    <h1>{{ post.title }}</h1>
  </div>
</template>

<style scoped></style>

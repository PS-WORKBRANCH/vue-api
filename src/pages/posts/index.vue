<script setup>
import { ref } from "vue";
const posts = ref([]);

const getPosts = async () => {
  try {
    const response = await fetch("https://vue-back/db.json");
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    } 

    const data = await response.json();
    console.log(data);
    
  } catch (error) {
    console.error(error.message);
  }
};

await getPosts();
</script>

<template>
  <div>
    <h1>POSTS</h1>
    <h1>POSTS</h1>
  </div>
</template>

<style scoped></style>

<script setup>
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
const post = ref([]);
const route = useRoute();


onMounted(() => {
  getPost();
});

const getPost = async () => {
  try {
    // Используем относительный путь от корня сайта
    // console.log(route.params.id);
    const response = await fetch("/db.json");
    
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const data = await response.json();
    // console.log(data);
    // Если в db.json структура { "posts": [...] }, пишем data.posts
    // Если там сразу массив [...], пишем просто data
    post.value = data.posts.find((item) => item.id === String(route.params.id));
    // console.log(post.value);
    

  } catch (error) {
    console.error("Ошибка:", error.message);
  }
};
</script>

<template>
  <div>
    <div class="mb-4">
      <h3>SHOW</h3>
    </div>
    <div>
      <div>
        <div class="bg-white border border-gray-200 p-4">
          <h3 class="mb-4">{{ post.title }}</h3>
          <p>{{ post.content }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>

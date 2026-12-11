<script setup>
import { fetchApi, POST_URL } from "@/api-config";
import { usePostStore } from "@/stores/post";
import { onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";


const route = useRoute();
const router = useRouter();

onMounted(() => {
  postStore.post = {};
});

const postStore = usePostStore();




// const storePost = async () => {
//   try {
//     // Используем относительный путь от корня сайта
//     const response = await fetch("https://gdjkmfc-m2.prof.ru/api/posts", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Accept: "application/json",
//       },
//       body: JSON.stringify(post.value),
//     });

//     if (!response.ok) {
//       throw new Error(`Response status: ${response.status}`);
//     }

//     const data = await response.json();
//     console.log("Пост создан в БД", data);
//     post.value = { title: "", content: "" };

//     router.push({ name: "admin.posts.index" });
//     // Если в db.json структура { "posts": [...] }, пишем data.posts
//     // Если там сразу массив [...], пишем просто data
//     // post.value = data.posts || data;

//     // console.log(post.value);
//   } catch (error) {
//     console.error("Ошибка:", error.message);
//   }
// };
</script>

<template>
  <div class="mb-4">
    <h3>ADMIN POSTS</h3>
  </div>
  <div class="mb-4">
    <div class="bg-white p-4 border border-gray-200">
      <div class="mb-4">
        <input
          v-model="postStore.post.title"
          type="text"
          placeholder="title"
          class="w-full p-3 border border-gray-200"
        />
      </div>
      <div class="mb-4">
        <textarea
          v-model="postStore.post.content"
          placeholder="content"
          class="border border-gray-200 w-full p-3"
        ></textarea>
      </div>
      <div class="mb-4">
        <a
          @click="postStore.updatePost(route.params.id).then(() => router.push({name: 'admin.posts.index'}))"
          class="cursor-pointer inline-block px-3 py-4 bg-sky-600 border border-sky-700 text-white"
          >UPDATE POST</a
        >
      </div>
    </div>
  </div>
</template>

<style scoped></style>

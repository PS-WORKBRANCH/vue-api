<script setup>
import { onMounted, ref } from "vue";
const posts = ref([]);

onMounted(() => {
  getPosts();
});

const getPosts = async () => {
  try {
    // Используем относительный путь от корня сайта
    const response = await fetch("https://gdjkmfc-m2.prof.ru/api/posts", {
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const data = await response.json();
    // Если в db.json структура { "posts": [...] }, пишем data.posts
    // Если там сразу массив [...], пишем просто data
    posts.value = data.posts || data;

    // console.log(posts.value);
  } catch (error) {
    console.error("Ошибка:", error.message);
  }
};
</script>

<template>
  <div>
    <div class="mb-4">
      <h3>ADMIN POSTS</h3>
    </div>
    <div class="mb-4">
      <RouterLink :to="{name: 'admin.posts.create'}"
        
        class="inline-block px-3 py-4 bg-sky-600 border border-sky-700 text-white"
        >Create POST</RouterLink 
      >
    </div>

    <div>
      <div>
        <table class="w-full border-gray-200">
          <thead>
            <tr>
              <th class="bg-white border-b border-gray-20 text-left p-2">ID</th>
              <th class="bg-white border-b border-gray-20 text-left p-2">
                TITLE
              </th>
              <th class="bg-white border-b border-gray-20 text-left p-2">
                CONTENT
              </th>
              <th class="bg-white border-b border-gray-20 text-left p-2">
                ACTIONS
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="post in posts">
              <td class="bg-white border-b border-gray-20 text-left p-2">
                {{ post.id }}
              </td>
              <td class="bg-white border-b border-gray-20 text-left p-2">
                {{ post.content }}
              </td>
              <td class="bg-white border-b border-gray-20 text-left p-2">
                <RouterLink
                  :to="{ name: 'admin.posts.show', params: { id: post.id } }"
                >
                  {{ post.title }}</RouterLink
                >
              </td>
              <td class="bg-white border-b border-gray-20 text-left p-2">
                <!-- {{ post.title }} -->
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped></style>

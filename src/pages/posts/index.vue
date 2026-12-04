<script setup>
import { onMounted, ref } from "vue";
const posts = ref([]);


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
    
    // console.log(posts.value);
  } catch (error) {
    console.error("Ошибка:", error.message);
  }
};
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
</script>

<template>
  <div v-for="post in posts">
    <h1>{{ post.title }}</h1>
  </div>
</template>

<style scoped></style>

<!--  
          CRUD                |                REST API
                              |
create                        |
read                          |
update                        |
destroy                       |
                              |
read       (getPost)index  => |      /posts              GET
           (getPosts)show  => |      /posts/{id}         GET
                           => |
write      store           => |      /posts/{id}         POST
           update          => |      /posts/{id}         PATCH/PUT
           destroy         => |      /posts/{id}         DELETE
           (delete)        => |


WEB interface


idnex
show
create 
edit
-->

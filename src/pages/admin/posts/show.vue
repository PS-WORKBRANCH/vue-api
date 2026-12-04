<script setup>
import { fetchApi, POST_URL } from "@/api-config";
import { usePostStore } from "@/stores/post";
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";



const route = useRoute();
const postStore = usePostStore();

onMounted(async () => {
  await postStore.getPost(route.params.id);
  console.log(postStore.post.title);
  
});


</script>

<template>
  <div>
    <div class="mb-4">
      <h3>SHOW</h3>
    </div>
    <div>
      <div>
        <div class="bg-white border border-gray-200 p-4">
          <h3 class="mb-4">{{ postStore.postTitle }}</h3>
          <p>{{ postStore.post.content }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>

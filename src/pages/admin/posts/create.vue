<script setup>
import { API_URL, fetchApi, POST_URL } from "@/api-config";
import { usePostStore } from "@/stores/post";
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";


const route = useRoute();

const postStore = usePostStore();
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
        <a @click="postStore.storePost(route.params.id)"
          
          class="cursor-pointer inline-block px-3 py-4 bg-sky-600 border border-sky-700 text-white"
          >STORE POST</a
        >
      </div>
    </div>
  </div>
</template>

<style scoped></style>

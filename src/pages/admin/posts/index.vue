<script setup>
import { onMounted, ref } from "vue";
import PancilSvg from "@/pages/media/PancilSvg.vue";
import { fetchApi, POST_URL } from "@/api-config";
import { usePostStore } from "@/stores/post";
// const posts = ref([]);

onMounted(() => {
  postSotre.getPosts();
});

const postSotre = usePostStore();
</script>

<template>
  <div>
    <div class="mb-4">
      <h3>ADMIN POSTS</h3>
    </div>
    <div class="mb-4">
      <RouterLink
        :to="{ name: 'admin.posts.create' }"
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
            <tr v-for="post in postSotre.posts">
              <td class="bg-white border-b border-gray-20 text-left p-2">
                {{ post.id }}
              </td>
              <td class="bg-white border-b border-gray-20 text-left p-2">
                {{ post.content }}
              </td>
              <td class="bg-white border-b border-gray-20 text-left p-2">
                <div class="inline-block">
                  <RouterLink
                    :to="{ name: 'admin.posts.show', params: { id: post.id } }"
                  >
                    {{ post.title }}</RouterLink
                  >
                </div>
              </td>
              <td class="bg-white border-b border-gray-20 text-left p-2">
                <div class="flex">
                  <RouterLink
                    :to="{ name: 'admin.posts.edit', params: { id: post.id } }"
                    ,
                    ><PancilSvg></PancilSvg
                  ></RouterLink>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped></style>

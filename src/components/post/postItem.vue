<script setup>
import { computed, onMounted, ref, watchEffect } from "vue";
import PostDelete from "./PostDelete.vue";
import StarSvg from "../media/StarSvg.vue";
import PancilSvg from "../media/PancilSvg.vue";



const { post } = defineProps({
  post: {
    type: Object,
    required: true,
  },
});

const emits = defineEmits(["editpost"]);

const editPost = function (post) {
  emits("editpost", post);
};

const postClass = computed(() =>
  post.is_favorited ? "border-sky-400" : "border-gray-200",
);
</script>

<template>
  <div>
    <div
      :class="[
        postClass,

        'mb-4 bg-white border  p-4 flex items-center justify-between',
      ]"
    >
      <div>
        <h3 class="text-lg text-gray-700">{{ post.title }}</h3>
        <p class="text-sm text-gray-500">{{ post.content }}</p>
      </div>

      <div class="flex items-center gap-2">
        <PancilSvg @click="editPost"></PancilSvg>

        <PostDelete :post="post"></PostDelete>

        <StarSvg
          @click="post.is_favorited = !post.is_favorited"
          :post="post"
        ></StarSvg>
      </div>
    </div>
  </div>
</template>

<style scoped></style>

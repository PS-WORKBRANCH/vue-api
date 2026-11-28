<script setup>
import {
  computed,
  onBeforeMount,
  onMounted,
  provide,
  reactive,
  ref,
  watch,
} from "vue";
import PostItem from "./components/post/PostItem.vue";


onMounted(() => {
    // console.log(inputImage.value);

});

const posts = ref([]);
const isModalOpen = ref(false);
const errors = ref([]);
const inputImage = ref(null);
const post = ref({
  title: "",
  content: "",
  is_favorited: false,
});
const editedPost = ref({
  title: "",
  content: "",
});

provide("posts", posts);
provide("post", post.is_favorited);

const storePost = function () {
  if (isNotValidate()) return;

  posts.value.unshift({
    title: post.value.title,
    content: post.value.content,
  });

  post.value = {
    title: "",
    content: "",
  };
  inputImage.value.value = null;
};

const editPost = function (post) {
  isModalOpen.value = true;
  console.log(post);

  editedPost.value = {
    index: posts.value.indexOf(post),
    title: post.title,
    content: post.content,
  };
};
const favoritePosts = computed(() =>
  posts.value.filter((postItem) => postItem.is_favorited === true),
);

const updatePost = function (post) {
  console.log(post);

  posts.value[editedPost.value.index] = {
    title: post.title,
    content: post.content,
  };

  isModalOpen.value = false;
};

const isNotValidate = function () {
  errors.value = [];
  if (post.value.title === "") {
    errors.value.push("title обязательное поле");
  }
  if (post.value.content === "") {
    errors.value.push("content обязательное поле");
  }

  return errors.value.length > 0;
};

watch(post.value, () => {
  errors.value = [];
});
</script>

<template>
  <div class="modal-shadow" v-if="isModalOpen" @click="isModalOpen = false">
    <div @click.stop class="modal bg-white border border-gray-200 p-4 mb-4">
      <div class="mb-4">
        <input
          v-model="editedPost.title"
          type="text"
          placeholder="title"
          class="p-4 border border-gray-200 w-full"
        />
      </div>

      <div class="mb-4">
        <textarea
          v-model="editedPost.content"
          placeholder="content"
          class="p-4 border border-gray-200 w-full"
        ></textarea>
      </div>
      <div>
        <a
          @click.prevent="updatePost(editedPost)"
          class="inline-block px-3 py-2 bg-sky-600 border border-sky-700 text-white"
          href="#"
          >Update Post</a
        >
      </div>
    </div>
  </div>

  <div class="w-1/2 mx-auto p-4">
    <div class="bg-white border border-gray-200 p-4 mb-4">
      <div class="mb-4">
        <input
          v-model="post.title"
          type="text"
          placeholder="title"
          class="p-4 border border-gray-200 w-full"
        />
      </div>
      <div class="mb-4">
        <input
          ref="inputImage"
          type="file"
          placeholder="title"
          class="p-4 border border-gray-200 w-full"
        />
      </div>
      <div class="mb-4">
        <textarea
          v-model="post.content"
          placeholder="content"
          class="p-4 border border-gray-200 w-full"
        ></textarea>
      </div>
      <div v-if="errors.length > 0" class="mb-4">
        <div v-for="error in errors" class="text-red-600">
          {{ error }}
        </div>
      </div>
      <div>
        <a
          @click.prevent="storePost"
          class="inline-block px-3 py-2 bg-sky-600 border border-sky-700 text-white"
          href="#"
          >Store Post</a
        >
      </div>
    </div>
    <div class="flex gap-10">
      <div class="w-1/2 mr-4">
        <h3 class="mb-4">Posts</h3>
        <PostItem
          @editpost="editPost"
          v-for="post in posts"
          :post="post"
        ></PostItem>
      </div>
      <div class="w-1/2 mr-4">
        <h3 class="mb-4">Favorited posts</h3>
        <PostItem
          @editpost="editPost"
          v-for="post in favoritePosts"
          :post="post"
        ></PostItem>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-shadow {
  height: 100%;
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal {
  width: 50%;
}
</style>

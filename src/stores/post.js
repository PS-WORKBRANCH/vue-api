import { fetchApi, POST_URL } from "@/api-config";
import { defineStore } from "pinia";
import { useRoute, useRouter } from "vue-router";

export const usePostStore = defineStore("posts", {
  state: () => ({
    posts: [],
    post: {},
  }),

  getters: {
    postTitle: (state) => state.post.titlee,
  },

  actions: {
    async getPosts() {
      try {
        const data = await fetchApi(`${POST_URL}`, {
          headers: {
            Accept: "application/json",
          },
        });

        this.posts = data.posts || data;
      } catch (error) {
        console.error(
          "Ошибка:",
          error instanceof Error ? error.message : error,
        );
      }
    },

    async getPost(id) {
      try {
        const data = await fetchApi(`${POST_URL}/${id}`);

        this.post.value = data;
      } catch (error) {
        console.error("Ошибка:", error.message);
      }
    },

    async storePost() {
      try {
        // Используем относительный путь от корня сайта
        const data = await fetchApi(`${POST_URL}`, {
          method: "POST",
          body: JSON.stringify(this.post.value),
        });

        console.log("Пост создан в БД", data);
        this.post.value = { title: "", content: "" };

        router.push({ name: "admin.posts.index" });
      } catch (error) {
        console.error("Ошибка:", error.message);
      }
    },

    async updatePost(id) {
      try {
        const data = await fetchApi(`${POST_URL}/${id}`, {
          method: "PUT",
          body: JSON.stringify(this.post.value),
        });

        console.log("Пост изменен в БД", data);
        this.post.value = { title: "", content: "" };

      } catch (error) {
        console.error("Ошибка:", error.message);
      }
    },

    deletePost(post) {
      this.posts.value = this.posts.value.filter(
        (postItem) => postItem !== post,
      );
    },
  },
});

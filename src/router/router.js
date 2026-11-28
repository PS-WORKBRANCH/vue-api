import { createRouter, createWebHistory } from "vue-router";

import index from "@/pages/dashboard/index.vue";
import post from "@/pages/posts/index.vue";

const routes = [
  { path: "/dashboard", component: index, name: 'dashboard'},
  { path: "/posts", component: post, name: 'post' },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

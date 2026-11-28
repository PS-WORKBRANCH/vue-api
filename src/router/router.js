import { createRouter, createWebHistory } from "vue-router";

// import index from "@/pages/dashboard/index.vue";
// import post from "@/pages/posts/index.vue";

const routes = [
//   { path: "/dashboard", component: index, name: 'dashboard'},
  { path: "/dashboard", component: () => import('@/pages/dashboard/index.vue'), name: 'dashboard'},
//   { path: "/posts", component: post, name: 'post' },
  { path: "/posts", component: () => import('@/pages/posts/index.vue'), name: 'post' },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

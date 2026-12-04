import { createRouter, createWebHistory } from "vue-router";

// import index from "@/pages/dashboard/index.vue";
// import post from "@/pages/posts/index.vue";

const routes = [
  //   { path: "/dashboard", component: index, name: 'dashboard'},
  {
    path: "/dashboard",
    component: () => import("@/pages/dashboard/index.vue"),
    name: "dashboard.index",
    
  },
  //   { path: "/posts", component: post, name: 'post' },
  {
    path: "/posts",
    component: () => import("@/pages/posts/index.vue"),
    name: "posts.index",
  },
  {
    path: "/admin/dashboard",
    component: () => import("@/pages/admin/dashboard/index.vue"),
    name: "admin.dashboard.index",
    meta: {
      isAdmin: true,
    },
  },
  {
    path: "/admin/posts",
    component: () => import("@/pages/admin/posts/index.vue"),
    name: "admin.posts.index",
    meta: {
      isAdmin: true,
    },
  },
  {
    path: "/admin/posts/create",
    component: () => import("@/pages/admin/posts/create.vue"),
    name: "admin.posts.create",
    meta: {
      isAdmin: true,
    },
  },
  {
    path: "/admin/posts/show/:id",
    component: () => import("@/pages/admin/posts/show.vue"),
    name: "admin.posts.show",
    meta: {
      isAdmin: true,
    },
  },
  {
    path: "/admin/posts/show/:id/edit",
    component: () => import("@/pages/admin/posts/edit.vue"),
    name: "admin.posts.edit",
    meta: {
      isAdmin: true,
    },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    name: "main",
    component: () => import("../views/MainView.vue"),
    meta: {
      title: "Главная",
    },
  },
  {
    path: "/register",
    name: "register",
    component: () => import("../views/RegisterView.vue"),
    meta: {
      title: "Регистрация",
    },
  },
  {
    path: "/login",
    name: "login",
    component: () => import("../views/LoginView.vue"),
    meta: {
      title: "Вход",
    },
  },
  {
    path: "/constructor",
    name: "constructor",
    component: () => import("../views/ConstructorView.vue"),
    meta: {
      title: "Конструктор",
    },
  },
  {
    path: "/recipes",
    name: "recipes",
    component: () => import("../views/RecipesView.vue"),
    meta: {
      title: "Все рецепты",
    },
  },
  {
    path: "/recipe/:id",
    name: "recipe",
    component: () => import("../views/RecipeView.vue"),
    meta: {
      title: "Крем-суп",
    },
  },
  {
    path: "/recipe-edit/:id",
    name: "recipe-edit",
    component: () => import("../views/RecipeEditView.vue"),
    meta: {
      title: "Редактировать рецепт",
    },
  },
  {
    path: "/recipe-create/:id",
    name: "recipe-create",
    component: () => import("../views/RecipeCreateView.vue"),
    meta: {
      title: "Создание рецепта",
    },
  },
  {
    path: "/my-recipes",
    name: "my-recipes",
    component: () => import("../views/MyRecipesView.vue"),
    meta: {
      title: "Мои рецепты",
    },
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: () => import("../views/NotFoundView.vue"),
    meta: {
      title: "Страница не найдена",
    },
  },
  
];


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.afterEach((to) => {
  document.title = to.meta.title + " . RecipeFlow"
})

export default router;

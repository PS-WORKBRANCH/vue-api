<script setup>
import { RouterLink, RouterView, useRouter } from "vue-router";
import { useUserStore } from "./stores/user";
import { onMounted } from "vue";

const userStore = useUserStore();
const router = useRouter();

const logout = async () => {
  try {
    const res = await userStore.logout();
    if (res) {
      router.push("/");
    }
  } catch (error) {}
};


onMounted(() => {
  userStore.getUser();
});
</script>

<template>
  <div class="container">
    <nav class="navbar navbar-expand-lg px-4 py-3 navbar-glass flex-wrap gap-2">
      <RouterLink
        to="/"
        class="navbar-brand d-flex align-items-center gap-3 fw-semibold"
      >
        <span class="brand-mark"><i class="bi bi-egg-fried"></i></span
        ><span>RecipeFlow</span>
      </RouterLink>
      <div class="ms-auto d-flex flex-wrap gap-2">
        <RouterLink
          to="/recipes"
          class="btn btn-outline-secondary rounded-pill px-3 nav-pill"
          >Все рецепты</RouterLink
        >
        <RouterLink
          to="/constructor"
          class="btn btn-outline-secondary rounded-pill px-3 nav-pill"
          >Конструктор</RouterLink
        >
        <RouterLink
          v-if="userStore.user"
          to="/my-recipes"
          class="btn btn-primary rounded-pill px-3"
          href="my-recipes.html"
          >Мои рецепты</RouterLink
        >
      </div>
      <div class="ms-auto d-flex flex-wrap gap-2">
        <RouterLink
          v-if="!userStore.user"
          to="/login"
          class="btn btn-sm btn-outline-secondary rounded-pill px-3"
          >Вход</RouterLink
        >
        <RouterLink
          v-if="!userStore.user"
          to="/register"
          class="btn btn-sm btn-primary rounded-pill px-3"
          href="register.html"
          >Регистрация</RouterLink
        >

        <div
          v-if="userStore.user"
          class="ms-auto d-flex flex-wrap align-items-center gap-2"
        >
          <span class="small text-secondary"
            ><i class="bi bi-person-circle"></i> {{ userStore.user.name }}
          </span>
          <button
            href="#"
            @click.prevent="logout"
            class="btn btn-sm btn-outline-secondary rounded-pill px-3"
            type="button"
          >
            Выйти
          </button>
        </div>
      </div>
    </nav>
  </div>

  <RouterView />

  <footer
    class="site-footer container py-4 d-flex justify-content-between flex-wrap gap-2"
  >
    <span>© 2027 RecipeFlow</span><span>Платформа рецептов</span>
  </footer>
</template>

<style scoped></style>

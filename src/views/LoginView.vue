<script setup>
import { useUserStore } from "@/stores/user";
import { formatError } from "@/config";
import { ref } from "vue";
import { useRouter } from "vue-router";

const userStore = useUserStore();
const router = useRouter();

const form = ref({
  email: "",
  password: "",
});

const errors = ref({
  email: null,
  password: null,
});

const login = async () => {
  errors.value = {
    email: null,
    password: null,
  };

  const response = await userStore.login(form.value);

  if (response?.token) {
    router.push("/recipes");
  } else if (response?.errors) {
    errors.value = formatError(response.errors);
  }
};
</script>

<template>
  <div class="container page-shell">
    <div class="row justify-content-center mt-4">
      <div class="col-lg-6 col-xl-5">
        <section class="form-shell p-4 p-lg-5">
          <div class="kicker mb-2">Добро пожаловать</div>
          <h1 class="display-font h2 mb-2">Вход в аккаунт</h1>
          <p class="text-secondary mb-4">
            Войдите, чтобы управлять своими рецептами и публиковать новые блюда.
          </p>
          <form novalidate>
            <div class="mb-3">
              <label class="form-label" for="email">Email</label>
              <input
                :class="{ 'is-invalid': errors.email }"
                v-model="form.email"
                class="form-control"
                id="email"
                name="email"
                type="email"
                value="anya@example.com"
                autocomplete="email"
              />
              <div class="invalid-feedback" v-if="errors.email">
                {{ errors.email }}
              </div>
            </div>
            <div class="mb-3">
              <label class="form-label" for="password">Пароль</label>
              <input
                :class="{ 'is-invalid': errors.password }"
                v-model="form.password"
                class="form-control"
                id="password"
                name="password"
                type="password"
                autocomplete="current-password"
              />
              <div class="invalid-feedback" v-if="errors.password">
                {{ errors.password }}
              </div>
            </div>
            <div class="d-grid gap-2 mt-4">
              <button
                class="btn btn-primary btn-lg rounded-pill"
                @click.prevent="login"
                type="submit"
              >
                Войти
              </button>
              <RouterLink
                to="/register"
                class="btn btn-outline-secondary rounded-pill"
                >Создать аккаунт</RouterLink
              >
            </div>
          </form>
          <hr class="my-4" />
          <div class="surface-card p-3">
            <div class="small text-secondary mb-2">После входа вы сможете</div>
            <div class="d-flex flex-wrap gap-2">
              <span class="stats-pill"
                ><i class="bi bi-journal-plus"></i> Публиковать рецепты</span
              >
              <span class="stats-pill"
                ><i class="bi bi-pencil-square"></i> Редактировать свои
                блюда</span
              >
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<style></style>

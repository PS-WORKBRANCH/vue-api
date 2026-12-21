<script setup>
import { fetchApi, formatError } from "@/config";
import { ref } from "vue";
import { useRouter } from "vue-router";

const agree = ref(false);

const router = useRouter();

const form = ref({
  name: null,
  password: null,
  email: null,
  confirmPassword: null,
});
const errors = ref({
  name: null,
  password: null,
  email: null,
  confirmPassword: null,
});

const register = async () => {
  errors.value = {
    name: null,
    password: null,
    email: null,
    confirmPassword: null,
  };

  try {
    const response = await fetchApi("registration", {
      method: "POST",
      formData: form.value,
    });

    if (response?.errors) {
      errors.value = formatError(response.errors);
    } else {
        router.push("/login")
        
    }

  } catch (error) {
    console.log(error.message);
    
  }
};
</script>

<template>
  <div class="container page-shell">
    <div class="row justify-content-center mt-4">
      <div class="col-lg-8 col-xl-7">
        <section class="form-shell p-4 p-lg-5">
          <div class="kicker mb-2">Регистрация</div>
          <h1 class="display-font h2 mb-2">Создание аккаунта</h1>
          <p class="text-secondary mb-4">
            После успешной регистрации пользователь переходит на страницу
            авторизации.
          </p>
          <!-- POST /api/registration {name, email, password, confirmPassword}; ошибки 422 по полям -->
          <form novalidate>
            <div class="row g-3">
              <div class="col-md-6">
                <label
                  class="form-label"
                  
                  for="name"
                  >Имя</label
                >
                <input
                  class="form-control"
                  id="name"
                  :class="{ 'is-invalid': errors.name }"
                  v-model="form.name"
                  name="name"
                  type="text"
                  autocomplete="name"
                />
                <div class="invalid-feedback" v-if="errors.name">
                  {{ errors.name }}
                </div>
              </div>
              <div class="col-md-6">
                <label class="form-label" for="email">Почта</label>
                <input
                  class="form-control"
                  :class="{ 'is-invalid': errors.email }"
                  v-model="form.email"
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
              <div class="col-md-6">
                <label class="form-label" for="password">Пароль</label>
                <input
                  class="form-control"
                  :class="{ 'is-invalid': errors.password }"
                  v-model="form.password"
                  id="password"
                  name="password"
                  type="password"
                  autocomplete="new-password"
                />
                <div class="form-text">Не менее 6 символов</div>
                <div class="invalid-feedback">
                  The password must be at least 6 characters
                </div>
              </div>
              <div class="col-md-6">
                <label class="form-label" for="confirmPassword"
                  >Повторный пароль</label
                >
                <input
                  class="form-control"
                  :class="{ 'is-invalid': errors.password }"
                  v-model="form.confirmPassword"
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autocomplete="new-password"
                />
                <div class="invalid-feedback">Пароли должны совпадать</div>
              </div>
              <div class="col-12">
                <div class="border rounded-4 p-3 bg-white">
                  <div class="d-flex align-items-start gap-3">
                    <input
                      class="form-check-input mt-1 flex-shrink-0"
                      type="checkbox"
                      id="agree"
                      v-model="agree"
                    />
                    <label class="form-check-label mb-0" for="agree"
                      >Согласен на обработку персональных данных</label
                    >
                  </div>
                  <!-- для показа ошибки чекбокса добавить d-block -->
                  <div
                    class="invalid-feedback mt-2"
                    :class="{ 'd-block': !agree }"
                  >
                    Необходимо подтвердить согласие перед отправкой.
                  </div>
                </div>
              </div>
            </div>
            <div class="d-flex flex-wrap gap-2 mt-4">
              <button
                class="btn btn-primary btn-lg rounded-pill px-4"
                type="submit"
                @click.prevent="register"
                :class="{ 'disabled': !agree }"
              >
                Зарегистрироваться
              </button>
              <RouterLink
                to="/login"
                class="btn btn-outline-secondary rounded-pill px-4 d-flex align-items-center"
                >У меня есть аккаунт</RouterLink
              >
            </div>
          </form>
        </section>
      </div>
    </div>
  </div>
</template>

<style></style>

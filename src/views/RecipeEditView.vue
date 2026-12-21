<script setup>

import { fetchApi } from "@/config";

import { onMounted, ref } from "vue";
import { RouterLink, useRoute } from "vue-router";

const route = useRoute();

const recipe = ref();

const loadRecipe = async () => {
  const id = route.params.id;

  const response = await fetchApi(`recipes/${id}`);

  recipe.value = response;
};

const form = ref({
  name: null,
  description: null,
  email: null,
  confirmPassword: null,
});
const errors = ref({
  name: null,
  password: null,
  email: null,
  confirmPassword: null,
});

const update = async () => {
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

onMounted(() => {
  loadRecipe();
});

</script>

<template>
  <div class="container page-shell">
    <div class="row justify-content-center mt-4">
      <div class="col-xl-11">
        <section class="form-shell p-4 p-lg-5">
          <div class="section-title">
            <div>
              <div class="kicker mb-1">Edit recipe</div>
              <h1 class="display-font h2 mb-0">Редактирование рецепта</h1>
            </div>
          </div>
          <form novalidate enctype="multipart/form-data">
            <div class="row g-4">
              <div class="col-lg-7">
                <div class="row g-3">
                  <div class="col-12">
                    <label class="form-label" for="name">Название</label>
                    <input
                      class="form-control"
                      id="name"
                      name="name"
                      type="text"
                      value="Крем-суп из тыквы"
                    />
                    <div class="invalid-feedback">
                      The name field is required
                    </div>
                  </div>
                  <div class="col-12">
                    <label class="form-label" for="description">Описание</label>
                    <textarea
                      class="form-control"
                      id="description"
                      name="description"
                      rows="4"
                    >
Нежный суп с кокосовым молоком, запечённой тыквой и чесноком.</textarea
                    >
                    <div class="invalid-feedback">
                      The description field is required
                    </div>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label" for="calorie"
                      >Калорийность, ккал</label
                    >
                    <input
                      class="form-control"
                      id="calorie"
                      name="calorie"
                      type="number"
                      min="0"
                      value="180"
                    />
                    <div class="invalid-feedback">
                      The calorie must be an integer
                    </div>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label" for="coocking_time"
                      >Время приготовления, мин</label
                    >
                    <input
                      class="form-control"
                      id="coocking_time"
                      name="coocking_time"
                      type="number"
                      min="1"
                      value="35"
                    />
                    <div class="invalid-feedback">
                      Укажите время приготовления в минутах.
                    </div>
                  </div>
                  <div class="col-12">
                    <div class="row g-3 mb-3">
                      <div class="col-md-6">
                        <div class="surface-card h-100">
                          <div class="small text-secondary mb-2">
                            Предыдущее изображение
                          </div>
                          <img
                            src="@/assets/img/dish-hero.svg"
                            class="preview-image border"
                            alt="Прежнее изображение"
                          />
                        </div>
                      </div>
                      <div class="col-md-6">
                        <div class="surface-card h-100">
                          <div class="small text-secondary mb-2">
                            Новое изображение
                          </div>
                          <img
                            src="@/assets/img/dish-card-3.svg"
                            class="preview-image border"
                            alt="Новое изображение"
                          />
                        </div>
                      </div>
                    </div>
                    <label class="form-label" for="image"
                      >Новое изображение</label
                    >
                    <input
                      class="form-control"
                      id="image"
                      name="image"
                      type="file"
                      accept="image/jpeg,image/png"
                    />
                    <div class="invalid-feedback">
                      The image must be a file of type: jpg, jpeg, png
                    </div>
                  </div>
                  <div class="col-12">
                    <div class="form-check form-switch">
                      <input
                        class="form-check-input"
                        type="checkbox"
                        role="switch"
                        id="is_published"
                        name="is_published"
                        checked
                      />
                      <label class="form-check-label" for="is_published"
                        >Опубликован</label
                      >
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-lg-5">
                <div class="surface-card h-100">
                  <h2 class="h5 mb-3">Ингредиенты рецепта</h2>
                  <div class="d-flex flex-column gap-2 mb-3">
                    <div
                      class="ingredient-row d-flex justify-content-between align-items-center"
                    >
                      <div>
                        <strong>Тыква</strong>
                        <div class="small text-secondary">600 г</div>
                      </div>
                      <button
                        type="button"
                        class="btn btn-sm p-0 border-0 text-danger"
                        aria-label="Убрать"
                      >
                        <i class="bi bi-x-circle fs-5"></i>
                      </button>
                    </div>
                    <div
                      class="ingredient-row d-flex justify-content-between align-items-center"
                    >
                      <div>
                        <strong>Кокосовое молоко</strong>
                        <div class="small text-secondary">200 мл</div>
                      </div>
                      <button
                        type="button"
                        class="btn btn-sm p-0 border-0 text-danger"
                        aria-label="Убрать"
                      >
                        <i class="bi bi-x-circle fs-5"></i>
                      </button>
                    </div>
                    <div
                      class="ingredient-row d-flex justify-content-between align-items-center"
                    >
                      <div>
                        <strong>Чеснок</strong>
                        <div class="small text-secondary">2 зубчика</div>
                      </div>
                      <button
                        type="button"
                        class="btn btn-sm p-0 border-0 text-danger"
                        aria-label="Убрать"
                      >
                        <i class="bi bi-x-circle fs-5"></i>
                      </button>
                    </div>
                  </div>
                  <div class="invalid-feedback mb-2">
                    The ingredients field is required
                  </div>
                  <div class="row g-3">
                    <div class="col-md-7">
                      <label class="form-label" for="ingName">Ингредиент</label>
                      <input
                        class="form-control"
                        id="ingName"
                        list="ingredientList"
                        placeholder="Например, тыква"
                      />
                      <datalist id="ingredientList">
                        <option>Тыква</option>
                        <option>Кокосовое молоко</option>
                        <option>Чеснок</option>
                        <option>Лук репчатый</option>
                        <option>Морковь</option>
                        <option>Булгур</option>
                        <option>Сыр твёрдый</option>
                        <option>Соль</option>
                      </datalist>
                    </div>
                    <div class="col-md-5">
                      <label class="form-label" for="ingDesc">Количество</label>
                      <input
                        class="form-control"
                        id="ingDesc"
                        type="text"
                        placeholder="2 шт"
                      />
                    </div>
                    <div class="col-12">
                      <button
                        type="button"
                        class="btn btn-outline-primary rounded-pill w-100"
                      >
                        <i class="bi bi-plus-lg"></i> Добавить ингредиент
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="d-flex flex-wrap gap-2 mt-4">
              <button
                class="btn btn-primary btn-lg rounded-pill px-4"
                type="submit"
              >
                Сохранить изменения
              </button>
              <RouterLink to="/my-recipes"
                class="btn btn-outline-secondary rounded-pill px-4 d-flex align-items-center"
                >Отмена</RouterLink
              >
            </div>
          </form>
        </section>
      </div>
    </div>
  </div>
</template>

<style></style>

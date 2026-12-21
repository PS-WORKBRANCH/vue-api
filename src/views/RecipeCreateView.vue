<script setup>
import { fetchApi, formatError } from "@/config";
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

// Основные поля рецепта
const form = ref({
  name: "",
  description: "",
  calorie: "",
  coocking_time: "",
  image: null,
  is_published: true,
  ingredients: [], // Сюда будем пушить добавленные ингредиенты
});

// Временные переменные для двух инпутов добавления ингредиента
const ingName = ref("");
const ingDesc = ref("");

// Ошибки валидации с сервера
const errors = ref({});

// Сохраняем выбранный файл картинки в form.image
const onFileChange = (e) => {
  form.value.image = e.target.files[0];
};

// Добавляем ингредиент в список по клику на "+ Добавить ингредиент"
const addIngredient = () => {
  // Если хотя бы одно поле пустое — ничего не делаем
  if (!ingName.value || !ingDesc.value) return;

  // Закидываем объект ингредиента в массив
  form.value.ingredients.push({
    name: ingName.value,
    description: ingDesc.value,
  });

  // Очищаем поля для ввода следующего ингредиента
  ingName.value = "";
  ingDesc.value = "";
};

// Удаляем ингредиент из списка по индексу (кнопка с крестиком)
const removeIngredient = (index) => {
  form.value.ingredients.splice(index, 1);
};

// Отправка формы на сервер
const create = async () => {
  errors.value = {};

  // Создаём контейнер FormData, чтобы сервер смог принять файл картинки
  const fd = new FormData();

  // Добавляем обычные текстовые и числовые поля
  fd.append("name", form.value.name);
  fd.append("description", form.value.description);
  fd.append("calorie", form.value.calorie);
  fd.append("coocking_time", form.value.coocking_time);
  fd.append("is_published", form.value.is_published ? 1 : 0);

  // Добавляем файл картинки, только если пользователь его выбрал
  if (form.value.image) {
    fd.append("image", form.value.image);
  }

  // Перебираем массив ингредиентов и записываем каждый в формате ingredients[0][name]
  form.value.ingredients.forEach((item, i) => {
    fd.append(`ingredients[${i}][name]`, item.name);
    fd.append(`ingredients[${i}][description]`, item.description);
  });

  try {
    // Отправляем FormData через твою функцию fetchApi
    const response = await fetchApi("recipes", {
      method: "POST",
      formData: fd,
    });

    // Если сервер вернул ошибки валидации (422) — выводим их под полями
    if (response?.errors) {
      errors.value = formatError(response.errors);
    } else {
      // Если всё успешно — перекидываем на страницу "Мои рецепты"
      router.push("/my-recipes");
    }
  } catch (error) {
    console.log(error.message);
  }
};
</script>

<template>
  <div class="container page-shell">
    <div class="row justify-content-center mt-4">
      <div class="col-xl-10">
        <section class="form-shell p-4 p-lg-5">
          <div class="section-title">
            <div>
              <div class="kicker mb-1">Create recipe</div>
              <h1 class="display-font h2 mb-0">Создание рецепта</h1>
            </div>
            <span class="badge badge-green rounded-pill"
              >Все поля обязательны</span
            >
          </div>
          <form @submit.prevent="create" novalidate>
            <div class="row g-4">
              <div class="col-lg-7">
                <div class="row g-3">
                  <div class="col-12">
                    <label class="form-label" for="name">Название</label>
                    <input
                      v-model="form.name"
                      :class="{ 'is-invalid': errors.name }"
                      class="form-control"
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Крем-суп из тыквы"
                    />
                    <div class="invalid-feedback" v-if="errors.name">
                      {{ errors.name }}
                    </div>
                  </div>
                  <div class="col-12">
                    <label class="form-label" for="description">Описание</label>
                    <textarea
                      v-model="form.description"
                      :class="{ 'is-invalid': errors.description }"
                      class="form-control"
                      id="description"
                      name="description"
                      rows="4"
                      placeholder="Нежный суп с кокосовым молоком, запечённой тыквой и чесноком."
                    ></textarea>
                    <div class="invalid-feedback" v-if="errors.description">
                      {{ errors.description }}
                    </div>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label" for="calorie"
                      >Калорийность, ккал</label
                    >
                    <input
                      v-model="form.calorie"
                      :class="{ 'is-invalid': errors.calorie }"
                      class="form-control"
                      id="calorie"
                      name="calorie"
                      type="number"
                      min="0"
                    />
                    <div class="invalid-feedback" v-if="errors.calorie">
                      {{ errors.calorie }}
                    </div>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label" for="coocking_time"
                      >Время приготовления, мин</label
                    >
                    <input
                      v-model="form.coocking_time"
                      :class="{ 'is-invalid': errors.coocking_time }"
                      class="form-control"
                      id="coocking_time"
                      name="coocking_time"
                      type="number"
                      min="1"
                    />
                    <div class="invalid-feedback" v-if="errors.coocking_time">
                      {{ errors.coocking_time }}
                    </div>
                  </div>
                  <div class="col-12">
                    <label class="form-label" for="image">Изображение</label>
                    <input
                      @change="onFileChange"
                      :class="{ 'is-invalid': errors.image }"
                      class="form-control"
                      id="image"
                      name="image"
                      type="file"
                      accept="image/jpeg,image/png"
                    />
                    <div class="form-text">
                      Допустимы только jpeg/png/jpg до 2 МБ.
                    </div>
                    <div class="invalid-feedback" v-if="errors.image">
                      {{ errors.image }}
                    </div>
                  </div>
                  <div class="col-12">
                    <div class="form-check form-switch">
                      <input
                        v-model="form.is_published"
                        class="form-check-input"
                        type="checkbox"
                        role="switch"
                        id="is_published"
                        name="is_published"
                      />
                      <label class="form-check-label" for="is_published"
                        >Опубликовать сразу</label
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
                      v-for="(item, index) in form.ingredients"
                      :key="index"
                      class="ingredient-row d-flex justify-content-between align-items-center"
                    >
                      <div>
                        <strong>{{ item.name }}</strong>
                        <div class="small text-secondary">
                          {{ item.description }}
                        </div>
                      </div>
                      <button
                        type="button"
                        @click="removeIngredient(index)"
                        class="btn btn-sm p-0 border-0 text-danger"
                        aria-label="Убрать"
                      >
                        <i class="bi bi-x-circle fs-5"></i>
                      </button>
                    </div>
                  </div>
                  <div
                    class="invalid-feedback mb-2"
                    :class="{ 'd-block': errors.ingredients }"
                    v-if="errors.ingredients"
                  >
                    {{ errors.ingredients }}
                  </div>
                  <div class="row g-3">
                    <div class="col-md-7">
                      <label class="form-label" for="ingName">Ингредиент</label>
                      <input
                        v-model.trim="ingName"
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
                        v-model="ingDesc"
                        class="form-control"
                        id="ingDesc"
                        type="text"
                        placeholder="2 шт"
                      />
                    </div>
                    <div class="col-12">
                      <button
                        type="button"
                        @click="addIngredient"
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
                Сохранить рецепт
              </button>
              <RouterLink
                to="/my-recipes"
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

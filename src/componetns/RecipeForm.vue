<script setup>
import { fetchApi, formatError } from "@/config";
import { onMounted, ref } from "vue";
import { RouterLink, useRouter } from "vue-router";

const form = defineModel();
const router = useRouter();

const ingInit = () => ({
  name: "",
  description: "",
});

const ing = ref(ingInit());
const ingredientList = ref([]);
const errors = ref({});

const addIngredient = () => {
  if (!ing.value.name || !ing.value.description) return;

  form.value.ingredients.push({
    name: ing.value.name,
    description: ing.value.description,
  });
  ing.value = ingInit();
};

const removeIngredient = (index) => {
  form.value.ingredients.splice(index, 1);
};

const onFileChange = (e) => {
  form.value.image = e.target.files[0];
};

const save = async () => {
  errors.value = {};
  const fd = new FormData();

  fd.append("name", form.value.name);
  fd.append("description", form.value.description);
  fd.append("calorie", form.value.calorie);
  fd.append("coocking_time", form.value.coocking_time);
  fd.append("is_published", form.value.is_published ? 1 : 0);

  if (form.value.image) {
    fd.append("image", form.value.image);
  }

  form.value.ingredients.forEach((item, i) => {
    fd.append(`ingredients[${i}][name]`, item.name);
    fd.append(`ingredients[${i}][description]`, item.description);
  });

  const url = form.value.id ? `recipes/${form.value.id}` : "recipes";
  if (form.value.id) {
    fd.append("_method", "PUT");
  }

  try {
    const response = await fetchApi(url, {
      method: "POST",
      formData: fd,
    });

    if (response?.errors) {
      errors.value = formatError(response.errors);
    } else {
      router.push("/my-recipes");
    }
  } catch (error) {
    console.log(error.message);
  }
};

onMounted(async () => {
  const res = await fetchApi("ingredients");
  ingredientList.value = res || [];
});
</script>

<template>
  <div class="container page-shell">
    <div class="row justify-content-center mt-4">
      <div class="col-xl-11">
        <section class="form-shell p-4 p-lg-5">
          <div class="section-title">
            <div>
              <div class="kicker mb-1">
                {{ form.id ? "Edit recipe" : "Create recipe" }}
              </div>
              <h1 class="display-font h2 mb-0">
                {{ form.id ? "Редактирование рецепта" : "Создание рецепта" }}
              </h1>
            </div>
            <span v-if="!form.id" class="badge badge-green rounded-pill"
              >Все поля обязательны</span
            >
          </div>
          <form @submit.prevent="save" novalidate>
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
                  <div v-if="form.image_url" class="col-12">
                    <div class="surface-card">
                      <div class="small text-secondary mb-2">
                        Текущее изображение
                      </div>
                      <img
                        :src="form.image_url"
                        class="preview-image border"
                        alt="Текущее изображение"
                      />
                    </div>
                  </div>

                  <div class="col-12">
                    <label class="form-label" for="image">
                      {{ form.id ? "Новое изображение" : "Изображение" }}
                    </label>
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
                      <label class="form-check-label" for="is_published">{{
                        form.id ? "Опубликован" : "Опубликовать сразу"
                      }}</label>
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
                        v-model="ing.name"
                        class="form-control"
                        id="ingName"
                        list="ingredientList"
                        placeholder="Например, тыква"
                      />
                      <datalist id="ingredientList">
                        <option
                          v-for="item in ingredientList"
                          :key="item.id"
                          :value="item.name"
                        >
                          {{ item.name }}
                        </option>
                      </datalist>
                    </div>
                    <div class="col-md-5">
                      <label class="form-label" for="ingDesc">Количество</label>
                      <input
                        v-model="ing.description"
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
                Сохранить изменения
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

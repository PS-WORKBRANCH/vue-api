<script setup>
import { fetchApi } from "@/config";

import { onMounted, ref } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";


const router = useRouter();
const route = useRoute();

const recipe = ref();

const loadRecipe = async () => {
  const id = route.params.id;

  const response = await fetchApi(`recipes/${id}`);

  recipe.value = response;
};


const removeRecipe = async () => {
  await fetchApi(`recipes/${recipe.value.id}`, {
    method: "DELETE",
  });
  router.push("/my-recipes");
};


onMounted(() => {
  loadRecipe();
});
</script>

<template>
  <div class="container page-shell" v-if="recipe">
    <div class="row g-4 mt-4">
      <div class="col-lg-6">
        <img
          :src="recipe.image_url"
          class="recipe-cover border"
          :alt="recipe.name"
        />
      </div>
      <div class="col-lg-6">
        <section class="recipe-panel p-4 h-100">
          <div class="kicker mb-2">Recipe details</div>
          <h1 class="display-font mb-3">{{ recipe.name }}</h1>
          <p class="lead text-secondary">
            {{ recipe.description }}
          </p>
          <div class="metric-list mb-4">
            <div class="metric-chip">
              <small>Калорийность</small
              ><strong>{{ recipe.calorie }} ккал</strong>
            </div>
            <div class="metric-chip">
              <small>Время приготовления</small
              ><strong>{{ recipe.coocking_time }}</strong>
            </div>
            <div class="metric-chip">
              <small>Создан</small
              ><strong>{{ recipe.created_at?.slice(0, 10) }}</strong>
            </div>
          </div>
          <h2 class="h5 mb-3">Ингредиенты</h2>
          <div class="table-responsive">
            <table class="table table-soft align-middle mb-0">
              <thead>
                <tr>
                  <th>Ингредиент</th>
                  <th>Количество</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in recipe.ingredients" :key="index">
                  <td>{{ item.name }}</td>
                  <td>{{ item.description }} {{ item.unit || "" }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="d-flex flex-wrap gap-2 mt-4">
            <RouterLink
              to="../recipes"
              class="btn btn-outline-secondary rounded-pill"
              ><i class="bi bi-arrow-left"></i> К рецептам</RouterLink
            >

            <RouterLink
              :to="`/recipe-edit/${recipe.id}`"
              class="btn btn-primary rounded-pill"
              ><i class="bi bi-pencil-square"></i> Редактировать</RouterLink
            >

            <button
              class="btn btn-outline-danger rounded-pill"
              type="button"
              @click="removeRecipe"
            >
              <i class="bi bi-trash"></i> Удалить
            </button>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>


<style></style>

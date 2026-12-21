<script setup>
import { fetchApi } from "@/config";
import { computed, onMounted, ref } from "vue";

const recipes = ref([]);
const response = ref(null);

const params = ref({
  sort: null,
  search: null,
  calorie: null,
  time: null,
});

const page1 = computed(() => {
  if (response.value) {
    // если текущая страница = последняя то первая кнопка это текущая -1
    if (response.value.current_page === response.value.last_page) {
      return response.value.current_page - 2;
    }
    return response.value.current_page;
  }
  return 1;
});

const page2 = computed(() => {
  if (response.value) {
    // если текущая страница = последняя то вторая кнопка это текущая
    if (response.value.current_page === response.value.last_page) {
      return response.value.current_page - 1;
    }
    return response.value.current_page + 1;
  }
  return 2;
});

// const page3 = computed(() => {
//   if (response.value) {
//     // если текущая страница = последняя то третья кнопка это текущая -
//     if (response.value.current_page === response.value.last_page) {
//       return response.value.current_page;
//     }
//     return response.value.current_page;
//   }
//   return 3;
// });

const getLink = (page = null) => {
  const query = new URLSearchParams();

  if (page) {
    query.set("page", page);
  }

  return query.toString();
};

const loadRecipes = async () => {
  try {
    // const res = !url
    //   ? await fetchApi(`my-recipes?${getLink()}`)
    //   : await fetchApi(
    //       `my-recipes?${String(url).includes("?") ? url.split("?")[1] : url}`,
    //     );

    const res = await fetchApi("my-recipes");

    // recipes.value = [];
    if (res?.data && res.data.length) {
      recipes.value = res?.data;
      response.value = res;
    }
    console.log(res);
  } catch (error) {
    console.log(error.message);
  }
};

const goLink = async (page) => {
  await loadRecipes(getLink(page));
};

const goFirst = async () => {
  await loadRecipes(response.value.first_page_url);
};

// const goLast = () => {
//   if (response.value) {
//     если текущая страница = последняя то вторая кнопка это текущая
//     return response.value.last_page;
//   }
// };
const goLast = async () => {
  // return (response.value.current_page = response.value.last_page);

  await loadRecipes(response.value.last_page_url);
};

onMounted(async () => {
  await loadRecipes();
});
</script>

<template>
  <div class="container page-shell">
    <section class="hero-panel mt-4">
      <div class="section-title mb-0 flex-wrap">
        <div>
          <div class="kicker mb-2">My recipes</div>
          <h1 class="display-font h2 mb-2">Ваши публикации</h1>
          <p class="text-secondary mb-0">
            Редактируйте и удаляйте свои рецепты. Перед удалением показывается
            подтверждение.
          </p>
        </div>
        <RouterLink
          to="/recipe-create"
          class="btn btn-primary rounded-pill px-4"
          href="recipe-create.html"
          ><i class="bi bi-plus-lg"></i> Добавить рецепт</RouterLink
        >
      </div>
    </section>
    <div class="row g-4 mt-1">
      <div class="col-md-6" v-for="recipe in recipes">
        <article class="surface-card recipe-card h-100">
          <img src="@/assets/img/dish-hero.svg" alt="Крем-суп из тыквы" />
          <div class="pt-3">
            <div
              class="d-flex justify-content-between align-items-start gap-3 mb-2"
            >
            
            <h2 class="h4 mb-0">{{ recipe.name }}</h2>
            </div>
            <p class="text-secondary card-desc">
              {{ recipe.description }}
            </p>
            <div class="metric-list mb-3">
              <div class="metric-chip">
                <small>Ккал</small><strong>{{ recipe.calorie }}</strong>
              </div>
              <div class="metric-chip">
                <small>Время</small><strong>{{ recipe.coocking_time }}</strong>
              </div>
            </div>
            <div class="d-flex flex-wrap gap-2">
              <RouterLink
                :to="`/recipe-edit/${recipe.id}`"
                class="btn btn-primary rounded-pill"
                ><i class="bi bi-pencil-square"></i> Редактировать</RouterLink
              >
              <button
                class="btn btn-outline-danger rounded-pill"
                type="button"
                data-bs-toggle="modal"
                data-bs-target="#deleteModal"
              >
                <i class="bi bi-trash"></i> Удалить
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
    <nav class="mt-4" aria-label="Страницы">
      <ul class="pagination justify-content-center">
        <li class="page-item disabled"><span class="page-link">«</span></li>
        <li class="page-item active" aria-current="page">
          <span class="page-link">1</span>
        </li>
        <li class="page-item"><a class="page-link" href="#">2</a></li>
        <li class="page-item"><a class="page-link" href="#">»</a></li>
      </ul>
      <p class="text-center small text-secondary mb-0">Показаны 1–5 из 6</p>
    </nav>
    <div class="surface-card empty-state mt-4 d-none">
      <i class="bi bi-journal-plus"></i>У вас пока нет рецептов
    </div>
  </div>
</template>

<style></style>

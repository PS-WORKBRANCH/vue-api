<script setup>
import { fetchApi } from "@/config";
import { useUserStore } from "@/stores/user";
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

  if (params.value.search) {
    query.set("q", params.value.search);
  }

  if (params.value.calorie) {
    query.set("calorie_max", params.value.calorie);
  }

  if (params.value.sort) {
    query.set("sort", params.value.sort);
  }

  if (params.value.time) {
    query.set("time_max", params.value.time);
  }
  if (page) {
    query.set("page", page);
  }

  return query.toString();
};

const loadRecipes = async (url = null) => {
  try {
    const res = !url
      ? await fetchApi(`recipes?${getLink()}`)
      : await fetchApi(
          `recipes?${String(url).includes("?") ? url.split("?")[1] : url}`,
        );

    recipes.value = [];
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
  <div class="toast-item" role="status" aria-live="polite">
    <div class="d-flex justify-content-between align-items-start gap-3">
      <div>
        <div class="small text-secondary">Новый рецепт в каталоге</div>
        <strong>Крем-суп из тыквы</strong>
      </div>
      <button
        type="button"
        class="btn btn-sm p-0 border-0"
        aria-label="Закрыть"
      >
        <i class="bi bi-x-lg"></i>
      </button>
    </div>
  </div>

  <div class="container page-shell">
    <div class="row g-4 mt-1">
      <div class="col-xl-3">
        <aside class="surface-card h-100">
          <div class="mb-3">
            <label class="form-label" for="sort">Сортировка</label>
            <select
              class="form-select"
              id="sort"
              v-model="params.sort"
              @change="loadRecipes()"
            >
              <option value="newest_desc" selected>
                Дата создания: новые сверху
              </option>
              <option value="newest_asc">Дата создания: старые сверху</option>
              <option value="calorie_asc">Калорийность: по возрастанию</option>
              <option value="calorie_desc">Калорийность: по убыванию</option>
              <option value="time_asc">
                Время приготовления: по возрастанию
              </option>
              <option value="time_desc">
                Время приготовления: по убыванию
              </option>
            </select>
          </div>
          <div class="mb-3">
            <label class="form-label" for="q">Поиск</label>
            <input
              v-model="params.search"
              @change="loadRecipes()"
              class="form-control"
              id="q"
              type="search"
              placeholder="Название блюда"
            />
          </div>
          <div class="row g-2">
            <div class="col-6 col-xl-12">
              <label class="form-label" for="calorieMax">Ккал, до</label>
              <input
                v-model="params.calorie"
                @change="loadRecipes()"
                class="form-control"
                id="calorieMax"
                type="number"
                min="0"
              />
            </div>
            <div class="col-6 col-xl-12">
              <label class="form-label" for="timeMax">Время, до (мин)</label>
              <input
                v-model="params.time"
                @change="loadRecipes()"
                class="form-control"
                id="timeMax"
                type="number"
                min="1"
              />
            </div>
          </div>
        </aside>
      </div>
      <div class="col-xl-9">
        <section class="hero-panel mb-4">
          <div class="row align-items-center g-4">
            <div class="col-lg-8">
              <div class="kicker mb-2">Recipe feed</div>
              <h1 class="display-font h2 mb-3">Все рецепты сообщества</h1>
              <p class="text-secondary mb-0">
                Подбирайте блюда по калорийности, времени приготовления и дате
                публикации. Каждая карточка ведёт на страницу с полным составом
                и описанием.
              </p>
            </div>
            <div class="col-lg-4">
              <div class="d-flex flex-column gap-2">
                <span class="stats-pill"
                  ><i class="bi bi-funnel"></i> Удобные сортировки</span
                >
                <span class="stats-pill"
                  ><i class="bi bi-clock-history"></i> Актуальная лента</span
                >
                <span class="stats-pill"
                  ><i class="bi bi-image"></i> Фото блюд</span
                >
              </div>
            </div>
          </div>
        </section>
        <div class="row g-4">
          <div class="col-md-6" v-if="recipes" v-for="recipe in recipes">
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
                    <small>Время</small
                    ><strong>{{ recipe.coocking_time }}</strong>
                  </div>
                  <div class="metric-chip">
                    <small>Дата</small
                    ><strong>{{ recipe.created_at?.slice(0, 10) }}</strong>
                  </div>
                </div>
                <RouterLink
                  :to="`/recipe/${recipe.id}`"
                  class="btn btn-outline-secondary rounded-pill"
                  >Открыть рецепт</RouterLink
                >
              </div>
            </article>
          </div>
        </div>

        <nav class="mt-4" aria-label="Страницы">
          <ul class="pagination justify-content-center">
            <li class="page-item" @click.prevent="goFirst()">
              <span class="page-link">«</span>
            </li>
            <!-- :class="{ disabled: response.current_page > 1 } -->
            <li
              class="page-item active"
              aria-current="page"
              @click="goLink(page1)"
            >
              <!-- :class="{
                active: response.current_page === page1,
              }" -->
              <span class="page-link">1</span>
            </li>
            <li class="page-item" @click="goLink(page2)">
              <!--:class="{
                active: response.current_page === page2,
              }"  -->
              <a class="page-link" href="#">2</a>
            </li>
            <!-- <li
              class="page-item"
              
              @click="goLink(page3)"
            >  -->
            <!--:class="{
                active: response.current_page === page3,
              }"  -->
            <!-- <a class="page-link" href="#">3</a>
            </li> -->
            <li class="page-item">
              <a class="page-link" @click.prevent="goLast()" href="#">»</a>
            </li>
          </ul>
          <!-- :class="{ disabled: response.current_page > 1 }" -->
          <p class="text-center small text-secondary mb-0">Показаны 1–5 из 6</p>
        </nav>
        <div class="surface-card empty-state d-none">
          <i class="bi bi-journal-x"></i>Рецептов пока нет
        </div>
      </div>
    </div>
  </div>
</template>

<style></style>

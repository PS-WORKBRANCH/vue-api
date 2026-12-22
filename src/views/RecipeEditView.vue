<script setup>
import RecipeForm from "@/componetns/RecipeForm.vue";
import { fetchApi, formatError } from "@/config";
import { onMounted, ref } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";

const route = useRoute();

const form = ref({
  name: "",
  description: "",
  calorie: "",
  coocking_time: "",
  is_published: true,
  ingredients: [],
});

const errors = ref({});

const loadRecipe  = async () => {
  errors.value = {};

  try {
    const res = await fetchApi(`recipes/${route.params.id}`);
    const data = res?.data || res;

    form.value = {
      ...data,
      image: null,
      is_published: Boolean(data.is_published),
      ingredients: data.ingredients || [],
    };
  } catch (error) {
    console.log(error.message);
  }
};

onMounted(() => {
  loadRecipe();
});
</script>

<template>
   <RecipeForm v-model="form"/>
</template>

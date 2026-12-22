<script setup>
import RecipeForm from "@/componetns/RecipeForm.vue";
import { fetchApi, formatError } from "@/config";
import { ref } from "vue";
import { useRouter } from "vue-router";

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

</script>

<template>
  <RecipeForm v-model="form" />
</template>

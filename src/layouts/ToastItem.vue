<script setup>
const toast = defineModel();
</script>

<template>
  <div v-if="toast" class="toast-item" role="status" aria-live="polite">
    <div class="d-flex justify-content-between align-items-start gap-3">
      <div>
        <div class="small text-secondary">Новый рецепт в каталоге</div>
        <strong>{{ toast.name || toast }}</strong>
      </div>
      <button
        type="button"
        @click="toast = null"
        class="btn btn-sm p-0 border-0"
        aria-label="Закрыть"
      >
        <i class="bi bi-x-lg"></i>
      </button>
    </div>
  </div>
</template>

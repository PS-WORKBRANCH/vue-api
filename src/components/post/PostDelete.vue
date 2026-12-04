<script setup>
import { inject } from 'vue';
import TrashSvg from '../media/TrashSvg.vue';
import { usePostStore } from '@/stores/post.js';


const { post } = defineProps({
    post: {
        type: Object,
        required: true,
    }
})
const posts = inject('posts');

const postStore = usePostStore();

</script>

<template>

    <div>
        <TrashSvg @click="postStore.deletePost"></TrashSvg>
        
        
    </div>

</template>

<style scoped></style>
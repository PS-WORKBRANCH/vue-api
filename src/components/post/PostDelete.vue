<script setup>
import { inject } from 'vue';
import TrashSvg from '../media/TrashSvg.vue';


const { post } = defineProps({
    post: {
        type: Object,
        required: true,
    }
})
const posts = inject('posts');

const deletePost = function (post) {
    
    posts.value = posts.value.filter((postItem) => postItem !== post);
};

</script>

<template>

    <div>
        <TrashSvg @click="deletePost"></TrashSvg>
        
        
    </div>

</template>

<style scoped></style>
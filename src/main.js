
import { createApp } from 'vue'
import { createPinia } from 'pinia'

import "@/assets/js/bootstrap.bundle.min.js";
import "@/assets/css/style.css";
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

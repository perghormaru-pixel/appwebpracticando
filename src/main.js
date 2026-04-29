import { createApp } from 'vue';
import App from './App.vue';
import '@/css/style.css';
import { createPinia } from 'pinia';
import router from '@/router';

const app = createApp(App);

app
    .use(createPinia())
    .use(router);

app.mount('#app');

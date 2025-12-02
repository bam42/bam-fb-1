import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router';
import './firebase.js';
import * as ConfirmDialog from 'vuejs-confirm-dialog'

const app = createApp(App)

app.use(router);
app.use(ConfirmDialog);
app.mount('#app')

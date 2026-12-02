import { createApp } from 'vue'
import QueCrayon from './lib'
import App from './App.vue'

const app = createApp(App)
app.use(QueCrayon)
app.mount('#app')

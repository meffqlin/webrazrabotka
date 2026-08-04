import { createApp } from 'vue'
import App from './App.vue'
// import router from './router'
import './styles/variables.css'
import './components/CustomCheckbox.vue'
import './components/BaseButton.vue'
import './components/ProjectModal.vue'
import './components/counter.vue'
import './components/StatsSection.vue'
import './assets/main.css'
import router from './router/index.js'

const app = createApp(App)

// app.use(router)
app.use(router)
app.mount('#app')
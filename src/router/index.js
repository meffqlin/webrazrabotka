import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    {
        path: '/',
        name: 'home',
        component: () => import('../pages/HomePage.vue')
    },
    {
        path: '/about',
        name: 'about',
        component: () => import('../components/About.vue')
    },
    {
        path: '/portfolio',
        name: 'portfolio',
        component: () => import('../pages/Portfolio.vue')
    },
    {
        path: '/contacts',
        name: 'contacts',
        component: () => import('../pages/Contacts.vue')
    },
    {
        path: '/service/development', // Это тот адрес, который мы пропишем в карточке
        name: 'ServiceDetails',
        component: ()=> import ('../pages/ServiceDetails.vue') // Это связывает адрес с твоим файлом компонента
    },
    {
        path: '/seo', // тот самый путь из массива услуг
        name: 'SeoSmmDetails',
        component:  ()=> import ('../pages/SeoSmmDetails.vue')
    },
    {
        path: '/ads', // тот самый путь из массива услуг
        name: 'AdsDetails',
        component:  ()=> import ('../pages/AdsDetails.vue')
    },

    {
        path: '/calc', // тот самый путь из массива услуг
        name: 'calc',
        component:  ()=> import ('../pages/Calculator.vue')
    },

]

const router = createRouter({
    // history: createWebHistory() позволяет использовать чистые URL (например, /about вместо /#/about)
    history: createWebHistory(),
    routes,
    // Дополнительно: чтобы при переходе на новую страницу скролл всегда был вверху
    scrollBehavior(to, from, savedPosition) {
        return { top: 0 }
    }
})

export default router
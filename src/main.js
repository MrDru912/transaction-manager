import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css'
import { VueQueryPlugin } from '@tanstack/vue-query'
import { createPinia } from 'pinia';
import { createRouter, createWebHashHistory } from 'vue-router';
import Transactions from './views/TransactionsView.vue'
import Statistics from './views/StatisticsView.vue'
import BudgetAndGoals from './views/BudgetAndGoalsView.vue'
import AuthPage from './components/AuthPage.vue';

const router = createRouter({
    history: createWebHashHistory(),
    routes: [
        {path: '/', redirect: '/auth'},
        {path: '/auth', name: 'auth', component: AuthPage, meta: { public: true}},
        {path: '/transactions', name: 'Transactions', component: Transactions},
        {path: '/statistics', name: 'Statistics', component: Statistics, props: (route) => ({
            categories: route.params.categories,
            transactions: route.params.transactions
          })},
        {path: '/budget-and-goals', name: 'BudgetAndGoals', component: BudgetAndGoals}
    ]
})

function isLoggedIn() {
    const accessToken = localStorage.getItem('access_token');
    // const refreshToken = localStorage.getItem('refresh_token');
    // return accessToken && refreshToken;
    return accessToken !== null && accessToken !== '';
}

router.afterEach((to, from) => {
  console.log(from.fullPath, '->', to.fullPath, 'redirected from:', to.redirectedFrom?.fullPath)
  console.trace()
})

router.beforeEach((to) => {
  if (!to.meta.public && !isLoggedIn()) {
    return { name: 'auth', query: { redirect: to.fullPath } }
  }
  if (to.name === 'auth' && isLoggedIn()) {
    return { name: 'Transactions' }
  }

})

const vuetify = createVuetify({
    components,
    directives,
    theme: {
      themes: {
        light: {
          dark: false,
          colors: {
            primary: '#43c6ac', // Set your primary color here
            secondary: '#424242',
          },
        },
        dark: {
          dark: true,
          colors: {
            primary: '#2fe084', // Set your dark theme primary color
          },
        },
      },
    },
  })

const app = createApp(App)
app.use(vuetify)
app.use(router)
app.use(createPinia())
app.use(VueQueryPlugin)

router.isReady().then(() => app.mount('#app'))

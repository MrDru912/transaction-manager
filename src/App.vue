<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useDisplay } from 'vuetify';
import sound from '../src/assets/music-theme.mp3'
import sound2 from '../src/assets/music-theme-2.mp3'
import sound3 from '../src/assets/music-theme-3.mp3'
import clickSoundFile from '../src/assets/click4.wav'
import Transactions from './views/TransactionsView.vue'
import Statistics from './views/StatisticsView.vue'
import BudgetAndGoals from './views/BudgetAndGoalsView.vue'
import { useIsMutating, useIsFetching } from '@tanstack/vue-query';
import NavItem from './components/NavItem.vue';
import ConfirmationBtn from './components/ConfirmationBtn.vue';

const { smAndDown } = useDisplay();

import { useRouter, useRoute } from 'vue-router'
import MyBtn from './components/MyBtn.vue';

const router = useRouter()
const route = useRoute()

function openTransactionsView() {
  playClickSound()
  router.push('/transactions')
}

function openStatisticsView() {
  playClickSound()
  router.push('/statistics')
}

// const rail = ref(false);
const turnOnMusic = ref(false);

const currentView = ref('Transactions') // default view

const isMutating = useIsMutating();
const isFetching = useIsFetching();

const isLoading = computed(() => isFetching.value > 0 || isMutating.value > 0);

// const adjustNavigationdrawer = () => {
//   if (window.innerWidth < 960) {
//     rail.value = true;
//   } else {
//     rail.value = false;
//   }
// }

// window.addEventListener('resize', () => {
//   adjustNavigationdrawer();
// })

// onMounted(() => {
//   adjustNavigationdrawer();
// })

function getRandomInt(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}


const musicTheme = new Audio(sound);
const musicTheme2 = new Audio(sound2);
const musicTheme3 = new Audio(sound3);
const clickSound = new Audio(clickSoundFile);

let currentTheme = musicTheme;

const toggleMusic = () => {
  if (!turnOnMusic.value) {
    const randomNum = getRandomInt(1, 4);

    // Pause current theme and reset its time
    currentTheme.pause();
    currentTheme.currentTime = 0;

    // Switch to a new theme
    switch (randomNum) {
      case 1:
        currentTheme = musicTheme;
        break;
      case 2:
        currentTheme = musicTheme2;
        break;
      case 3:
        currentTheme = musicTheme3;
        break;
    }

    // Start new theme from beginning
    currentTheme.currentTime = 0;
    currentTheme.play();
    turnOnMusic.value = true;

  } else {
    currentTheme.pause();
    turnOnMusic.value = false;
  }
}

const playClickSound = () => {
  clickSound.play();
}

const showOffline = ref(!navigator.onLine)
const showOnline = ref(navigator.onLine)

window.addEventListener('online', () => {
  showOffline.value = false
  showOnline.value = true
})

window.addEventListener('offline', () => {
  showOffline.value = true
  showOnline.value = false
})

window.addEventListener('popstate', (event) => {
    if (event.state && event.state.view) {
        currentView.value = event.state.view;
    }
});

const isAuthPage = computed(() => route.path === '/auth')

function logOut() {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
  router.push('/auth');
}

</script>

<template>
  <v-app>
   <main class="app-layout">    
      <div class="content">
        <RouterView />
      </div>

      <aside v-if="!smAndDown && !isAuthPage" class="sidebar">
        <div class="sidebar-header">
            <div class="brand">
              <div class="brand-logo">
                <v-icon size="22">mdi-wallet-outline</v-icon>
              </div>
              <h1 class="brand-name">Finance<br>manager</h1>
            </div>
          <ConfirmationBtn
            tooltip="Log out"
            color="#7C3AED" 
            height="36px" 
            width="60px"
            text="Log out?"
            @delete="logOut()"
            :delete-duration="120">
            <v-icon size="large">mdi-logout</v-icon>
          </ConfirmationBtn>
        </div>
        <v-divider></v-divider>
        <div style="display: flex; flex-direction: column; gap: 4px; padding: 8px">
          <NavItem icon="mdi-table-large" label="Transactions" :active="route.path === '/transactions'" @click="openTransactionsView" />
          <NavItem icon="mdi-chart-arc" label="Statistics" :active="route.path === '/statistics'" @click="openStatisticsView" />

          <v-list-item link align="center">
            <v-switch color="primary" label="Turn on music" v-model="turnOnMusic" @click="playClickSound(); toggleMusic()" />
          </v-list-item>
        </div>
      </aside>    
    <nav v-if="smAndDown && !isAuthPage">
      <div class="mobile-bottom-nav">
    <button
      class="nav-tab"
      :class="{ active: route.path === '/transactions' }"
      @click="openTransactionsView"
    >
      <v-icon class="nav-icon">mdi-table-large</v-icon>
      <span class="nav-label">Transactions</span>
    </button>

    <button
      class="nav-tab"
      :class="{ active: route.path === '/statistics' }"
      @click="openStatisticsView"
    >
      <v-icon class="nav-icon">mdi-chart-arc</v-icon>
      <span class="nav-label">Statistics</span>
    </button>

    <button
      class="nav-tab"
      :class="{ active: route.path === '/budget-and-goals' }"
      @click="router.push('/budget-and-goals')"
    >
      <v-icon class="nav-icon">mdi-currency-usd</v-icon>
      <span class="nav-label">Budget</span>
    </button>

    <button
      class="nav-tab"
      :class="{ active: route.path === '/settings' }"
      @click="router.push('/settings')"
    >
      <v-icon class="nav-icon">mdi-cog</v-icon>
      <span class="nav-label">Settings</span>
    </button>
  </div>
</nav>
</main>
<v-snackbar v-model="showOnline" color="primary" timeout="2000" location="top">
  ✅ You're online.
</v-snackbar>
<v-snackbar v-model="showOffline" color="error" timeout="2000" location="top">
  ⚠️ You're offline. Some features may not work.
</v-snackbar>
  </v-app>
</template>

<style scoped>

.app-layout {
  display: grid;
  grid-template-areas: "sidebar content";
  grid-template-columns: 256px 1fr;
  height: 100vh;
  overflow: hidden;
  transition: grid-template-columns 0.15s ease;
}

.sidebar  { grid-area: sidebar; overflow-y: auto; }
.content  { grid-area: content; overflow: hidden; }

@media (max-width: 960px) {
  .app-layout {
    grid-template-columns: 0 1fr; /* don't change grid-template-areas */
  }

  .sidebar {
    transform: translateX(-256px);
    transition: transform 0.25s ease;
  }
}

/* 
main {
  position: relative;
  left: 220px;
  width: calc(100% - 220px);
  height: 100vh;
} */


.app-name {
  font-weight: 700;
  font-size: 1.4rem;
  line-height: 1.0; 
  background: white;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* .nav-header {
  text-stroke: 1px rgba(0, 0, 0, 0.51);
  -webkit-text-stroke: 1px rgba(0, 0, 0, 0.51);
} */

.app-logo {
  width: 55px;
  height: 55px;
  object-fit: contain;
  flex-shrink: 0;
  padding-right: 8px;
}

.app-title {
  height: 64px;
  position: relative;
  overflow: hidden;
background: linear-gradient(
  270deg,
  #43c6ac,
  #2ecc71,
  #a8edbd,
  #43c6ac
);
  background-size: 300% 300%;

  display: flex;
  align-items: center;
  justify-content: start;
  padding: 10px 10px;
}


.app-title::after {
  content: "";
  position: absolute;
  top: -100%;
  left: -100%;
  width: 60%;
  height: 300%;
  background: linear-gradient(
    105deg,
    transparent,
    rgba(255, 255, 255, 0.3),
    transparent
  );
}

.app-title:hover::after {
  animation: shimmer 0.8s linear;
}

@keyframes shimmer {
  0% { left: -100%; }
  100% { left: 150%; }
}


@media screen and (max-width: 960px) {
  main {
    /* left: 100px;
    width: calc(100% - 100px); */
  }

  .app-name {
    font-weight: 600;
    font-size: 1.0rem;
    background: white;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .app-title {
    margin: 0;
    width: 100%;
    box-sizing: border-box;
    padding: 8px 5px; /* reduce padding */
  }

}


.mobile-bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 64px;
  background: #111111;
  border-top: 0.5px solid rgba(124, 58, 237, 0.25);
  display: flex;
  z-index: 1000;
}

.nav-tab {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  background: transparent;
  border: none;
  cursor: pointer;
  position: relative;
  transition: background 0.18s ease;
  -webkit-tap-highlight-color: transparent;
  padding: 0;
}

.nav-tab::before {
  content: '';
  position: absolute;
  top: 0;
  left: 20%;
  right: 20%;
  height: 2px;
  background: #7C3AED;
  border-radius: 0 0 2px 2px;
  transform: scaleX(0);
  transition: transform 0.2s ease;
}

.nav-tab.active::before {
  transform: scaleX(1);
}

.nav-tab:active {
  background: rgba(124, 58, 237, 0.08);
}

.nav-tab .nav-icon {
  font-size: 22px !important;
  color: rgb(255, 255, 255);
  transition: color 0.18s ease, transform 0.15s ease;
}

.nav-tab.active .nav-icon {
  color: #7C3AED;
  transform: scale(1.1);
}

.nav-label {
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.03em;
  color: #555555;
  transition: color 0.18s ease;
}

.nav-tab.active .nav-label {
  color: #7C3AED;
}

.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 16px 12px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.brand-logo {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  background: #7C3AED;
  color: white;
}

.brand-name {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.01em;
}

</style>

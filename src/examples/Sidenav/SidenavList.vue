<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useStore } from "vuex";
import { useUserStore } from "@/stores/user";

import SidenavItem from "./SidenavItem.vue";

const store = useStore();
const userStore = useUserStore();
const router = useRouter();
const isRTL = computed(() => store.state.isRTL);

const getRoute = () => {
  const route = useRoute();
  const routeArr = route.path.split("/");
  return routeArr[1];
};

// Computed pour vérifier le rôle
const isSuperAdmin = computed(() => userStore.isSuperAdmin);
const isCaissier = computed(() => userStore.isCaissier);
const isGestionnaire = computed(() => userStore.isGestionnaire);
const isLoggedIn = computed(() => userStore.isLoggedIn);

// Fonction de déconnexion
const handleLogout = () => {
  console.log('🔓 Clic sur Déconnexion');
  userStore.logout();
  console.log('✅ Store nettoyé, redirection vers /signin');
  router.push('/signin');
  // Force le rechargement complet de la page
  setTimeout(() => {
    window.location.href = '/signin';
  }, 100);
};
</script>
<template>
  <div
    class="collapse navbar-collapse w-auto h-auto h-100"
    id="sidenav-collapse-main"
  >
    <ul class="navbar-nav">
      <!-- Section Super Admin uniquement -->
      <li class="mt-3 nav-item" v-if="isSuperAdmin">
        <h6
          class="text-xs ps-4 text-uppercase font-weight-bolder opacity-6"
          :class="isRTL ? 'me-4' : 'ms-2'"
        >
          ADMINISTRATION
        </h6>
      </li>

      <li class="nav-item" v-if="isSuperAdmin">
        <sidenav-item
          to="/societes"
          :class="getRoute() === 'societes' ? 'active' : ''"
          navText="Sociétés"
        >
          <template v-slot:icon>
            <i class="ni ni-building text-info text-sm opacity-10"></i>
          </template>
        </sidenav-item>
      </li>

      <li class="nav-item" v-if="isSuperAdmin">
        <sidenav-item
          to="/sites"
          :class="getRoute() === 'sites' ? 'active' : ''"
          navText="Sites"
        >
          <template v-slot:icon>
            <i class="ni ni-pin-3 text-warning text-sm opacity-10"></i>
          </template>
        </sidenav-item>
      </li>

      <li class="nav-item" v-if="isSuperAdmin">
        <sidenav-item
          to="/utilisateurs"
          :class="getRoute() === 'utilisateurs' ? 'active' : ''"
          navText="Utilisateurs"
        >
          <template v-slot:icon>
            <i class="ni ni-single-02 text-dark text-sm opacity-10"></i>
          </template>
        </sidenav-item>
      </li>

      <!-- Section CAISSIER - Dashboard et Point de Vente -->
      <li class="mt-3 nav-item" v-if="isCaissier">
        <h6
          class="text-xs ps-4 text-uppercase font-weight-bolder opacity-6"
          :class="isRTL ? 'me-4' : 'ms-2'"
        >
          MON ESPACE
        </h6>
      </li>

      <li class="nav-item" v-if="isCaissier">
        <sidenav-item
          to="/dashboard-default"
          :class="getRoute() === 'dashboard-default' ? 'active' : ''"
          navText="Dashboard"
        >
          <template v-slot:icon>
            <i class="ni ni-tv-2 text-primary text-sm opacity-10"></i>
          </template>
        </sidenav-item>
      </li>

      <li class="nav-item" v-if="isCaissier">
        <sidenav-item
          to="/vente"
          :class="getRoute() === 'vente' ? 'active' : ''"
          navText="Point de Vente"
        >
          <template v-slot:icon>
            <i class="ni ni-shop text-warning text-sm opacity-10"></i>
          </template>
        </sidenav-item>
      </li>

      <!-- Section GESTIONNAIRE - Toutes les fonctionnalités métier -->
      <li class="mt-3 nav-item" v-if="isGestionnaire">
        <h6
          class="text-xs ps-4 text-uppercase font-weight-bolder opacity-6"
          :class="isRTL ? 'me-4' : 'ms-2'"
        >
          GESTION
        </h6>
      </li>

      <!-- Dashboard (Gestionnaires) -->
      <li class="nav-item" v-if="isGestionnaire">
        <sidenav-item
          to="/dashboard-default"
          :class="getRoute() === 'dashboard-default' ? 'active' : ''"
          navText="Dashboard"
        >
          <template v-slot:icon>
            <i class="ni ni-tv-2 text-primary text-sm opacity-10"></i>
          </template>
        </sidenav-item>
      </li>

      <!-- Point de Vente (Gestionnaires) -->
      <li class="nav-item" v-if="isGestionnaire">
        <sidenav-item
          to="/vente"
          :class="getRoute() === 'vente' ? 'active' : ''"
          navText="Point de Vente"
        >
          <template v-slot:icon>
            <i class="ni ni-shop text-warning text-sm opacity-10"></i>
          </template>
        </sidenav-item>
      </li>

      <!-- Articles (Gestionnaires) -->
      <li class="nav-item" v-if="isGestionnaire">
        <sidenav-item
          to="/articles"
          :class="getRoute() === 'articles' ? 'active' : ''"
          navText="Articles"
        >
          <template v-slot:icon>
            <i class="ni ni-box-2 text-info text-sm opacity-10"></i>
          </template>
        </sidenav-item>
      </li>

      <!-- Stocks (Gestionnaires) -->
      <li class="nav-item" v-if="isGestionnaire">
        <sidenav-item
          to="/stocks"
          :class="getRoute() === 'stocks' ? 'active' : ''"
          navText="Stocks"
        >
          <template v-slot:icon>
            <i class="ni ni-box-2 text-primary text-sm opacity-10"></i>
          </template>
        </sidenav-item>
      </li>

      <!-- Clients (Gestionnaires) -->
      <li class="nav-item" v-if="isGestionnaire">
        <sidenav-item
          to="/clients"
          :class="getRoute() === 'clients' ? 'active' : ''"
          navText="Clients"
        >
          <template v-slot:icon>
            <i class="ni ni-circle-08 text-success text-sm opacity-10"></i>
          </template>
        </sidenav-item>
      </li>

      <!-- Commandes (Gestionnaires) -->
      <li class="nav-item" v-if="isGestionnaire">
        <sidenav-item
          to="/commandes"
          :class="getRoute() === 'commandes' ? 'active' : ''"
          navText="Commandes"
        >
          <template v-slot:icon>
            <i class="ni ni-cart text-warning text-sm opacity-10"></i>
          </template>
        </sidenav-item>
      </li>

      <!-- Réservations (Gestionnaires) -->
      <li class="nav-item" v-if="isGestionnaire">
        <sidenav-item
          to="/reservations"
          :class="getRoute() === 'reservations' ? 'active' : ''"
          navText="Réservations"
        >
          <template v-slot:icon>
            <i class="ni ni-calendar-grid-58 text-danger text-sm opacity-10"></i>
          </template>
        </sidenav-item>
      </li>

      <!-- Paiements (Gestionnaires) -->
      <li class="nav-item" v-if="isGestionnaire">
        <sidenav-item
          to="/paiements"
          :class="getRoute() === 'paiements' ? 'active' : ''"
          navText="Paiements"
        >
          <template v-slot:icon>
            <i class="ni ni-money-coins text-success text-sm opacity-10"></i>
          </template>
        </sidenav-item>
      </li>

      <!-- Journal des Ventes (Gestionnaires) -->
      <li class="nav-item" v-if="isGestionnaire">
        <sidenav-item
          to="/journal-ventes"
          :class="getRoute() === 'journal-ventes' ? 'active' : ''"
          navText="Journal des Ventes"
        >
          <template v-slot:icon>
            <i class="ni ni-book-bookmark text-primary text-sm opacity-10"></i>
          </template>
        </sidenav-item>
      </li>

      <!-- Journal des Paiements (Gestionnaires) -->
      <li class="nav-item" v-if="isGestionnaire">
        <sidenav-item
          to="/journal-paiements"
          :class="getRoute() === 'journal-paiements' ? 'active' : ''"
          navText="Journal des Paiements"
        >
          <template v-slot:icon>
            <i class="ni ni-money-coins text-success text-sm opacity-10"></i>
          </template>
        </sidenav-item>
      </li>

      <!-- Utilisateurs (Gestionnaires) -->
      <li class="nav-item" v-if="isGestionnaire">
        <sidenav-item
          to="/utilisateurs"
          :class="getRoute() === 'utilisateurs' ? 'active' : ''"
          navText="Utilisateurs"
        >
          <template v-slot:icon>
            <i class="ni ni-single-02 text-dark text-sm opacity-10"></i>
          </template>
        </sidenav-item>
      </li>

      <!-- Section compte (tous les utilisateurs connectés) -->
      <li class="mt-3 nav-item" v-if="isLoggedIn">
        <h6
          class="text-xs ps-4 text-uppercase font-weight-bolder opacity-6"
          :class="isRTL ? 'me-4' : 'ms-2'"
        >
          {{ isRTL ? 'صفحات المرافق' : 'MON COMPTE' }}
        </h6>
      </li>

      <li class="nav-item" v-if="isLoggedIn">
        <sidenav-item
          to="/profile"
          :class="getRoute() === 'profile' ? 'active' : ''"
          :navText="isRTL ? 'حساب تعريفي' : 'Profile'"
        >
          <template v-slot:icon>
            <i class="ni ni-single-02 text-dark text-sm opacity-10"></i>
          </template>
        </sidenav-item>
      </li>

      <!-- Notifications (tous sauf caissiers) -->
      <li class="nav-item" v-if="isLoggedIn && !isCaissier">
        <sidenav-item
          to="/notifications"
          :class="getRoute() === 'notifications' ? 'active' : ''"
          navText="Notifications"
        >
          <template v-slot:icon>
            <i class="ni ni-bell-55 text-info text-sm opacity-10"></i>
          </template>
        </sidenav-item>
      </li>

      <!-- Déconnexion pour utilisateurs connectés -->
      <li class="nav-item" v-if="isLoggedIn">
        <a
          class="nav-link"
          href="javascript:;"
          @click="handleLogout"
        >
          <div
            class="shadow icon icon-shape icon-sm border-radius-md bg-white text-center me-2 d-flex align-items-center justify-content-center"
          >
            <i class="ni ni-button-power text-danger text-sm opacity-10"></i>
          </div>
          <span class="nav-link-text ms-1">Déconnexion</span>
        </a>
      </li>
    </ul>
  </div>

  <!-- Documentation (tous les utilisateurs connectés) -->
  <div class="pt-3 mx-3 mt-3 sidenav-footer" v-if="isLoggedIn">
    <router-link
      to="/documentation"
      class="btn btn-primary w-100"
    >
      <i class="fas fa-book me-2"></i>
      Documentation
    </router-link>
  </div>
</template>

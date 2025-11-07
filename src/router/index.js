import { createRouter, createWebHistory } from "vue-router";
import { useUserStore } from "@/stores/user";
import Dashboard from "../views/Dashboard.vue";
import Tables from "../views/Tables.vue";
import Billing from "../views/Billing.vue";
import VirtualReality from "../views/VirtualReality.vue";
import RTL from "../views/Rtl.vue";
import Profile from "../views/Profile.vue";
import Signup from "../views/Signup.vue";
import Signin from "../views/Signin.vue";

const routes = [
  {
    path: "/",
    name: "/",
    redirect: "/dashboard-default",
  },
  {
    path: "/dashboard-default",
    name: "Dashboard",
    component: Dashboard,
    meta: { requiresAuth: true }
  },
  {
    path: "/tables",
    name: "Tables",
    component: Tables,
    meta: { requiresAuth: true }
  },
  {
    path: "/billing",
    name: "Billing",
    component: Billing,
    meta: { requiresAuth: true }
  },
  {
    path: "/virtual-reality",
    name: "Virtual Reality",
    component: VirtualReality,
    meta: { requiresAuth: true }
  },
  {
    path: "/rtl-page",
    name: "RTL",
    component: RTL,
    meta: { requiresAuth: true }
  },
  {
    path: "/profile",
    name: "Profile",
    component: Profile,
    meta: { requiresAuth: true }
  },
  {
    path: "/documentation",
    name: "Documentation",
    component: () => import("../views/Documentation.vue"),
    meta: { 
      requiresAuth: true
      // Accessible à tous les utilisateurs connectés (y compris caissiers)
    }
  },
  // Routes réservées au superadmin
  {
    path: "/societes",
    name: "Societes",
    component: () => import("../views/Societes.vue"),
    meta: { 
      requiresAuth: true,
      requiresSuperAdmin: true 
    }
  },
  {
    path: "/societes/:id",
    name: "SocieteDetail",
    component: () => import("../views/SocieteDetail.vue"),
    meta: { 
      requiresAuth: true,
      requiresSuperAdmin: true 
    }
  },
  {
    path: "/utilisateurs",
    name: "Utilisateurs",
    component: () => import("../views/Utilisateurs.vue"),
    meta: { 
      requiresAuth: true,
      requiresGestionnaire: true // Caissiers n'ont pas accès
      // Accessible aux gestionnaires ET superadmins
    }
  },
  {
    path: "/utilisateurs/:id",
    name: "UtilisateurDetail",
    component: () => import("../views/UtilisateurDetail.vue"),
    meta: {
      requiresAuth: true,
      requiresGestionnaire: true // Caissiers n'ont pas accès
      // Accessible aux gestionnaires ET superadmins
    }
  },
  {
    path: "/sites",
    name: "Sites",
    component: () => import("../views/Sites.vue"),
    meta: { 
      requiresAuth: true,
      requiresSuperAdmin: true 
    }
  },
  {
    path: "/sites/:id",
    name: "SiteDetail",
    component: () => import("../views/SiteDetail.vue"),
    meta: {
      requiresAuth: true,
      requiresSuperAdmin: true
    }
  },
  {
    path: "/articles",
    name: "Articles",
    component: () => import("../views/Articles.vue"),
    meta: {
      requiresAuth: true,
      requiresGestionnaire: true // Caissiers n'ont pas accès
    }
  },
  {
    path: "/clients",
    name: "Clients",
    component: () => import("../views/Clients.vue"),
    meta: {
      requiresAuth: true,
      requiresGestionnaire: true // Caissiers n'ont pas accès
    }
  },
  {
    path: "/commandes",
    name: "Commandes",
    component: () => import("../views/Commandes.vue"),
    meta: {
      requiresAuth: true,
      requiresGestionnaire: true // Caissiers n'ont pas accès
    }
  },
  {
    path: "/commandes/:id",
    name: "CommandeDetail",
    component: () => import("../views/CommandeDetail.vue"),
    meta: {
      requiresAuth: true,
      requiresGestionnaire: true // Caissiers n'ont pas accès
    }
  },
  {
    path: "/reservations",
    name: "Reservations",
    component: () => import("../views/Reservations.vue"),
    meta: {
      requiresAuth: true,
      requiresGestionnaire: true // Caissiers n'ont pas accès
    }
  },
  {
    path: "/paiements",
    name: "Paiements",
    component: () => import("../views/Paiements.vue"),
    meta: {
      requiresAuth: true,
      requiresGestionnaire: true // Caissiers n'ont pas accès
    }
  },
  {
    path: "/stocks",
    name: "Stocks",
    component: () => import("../views/Stocks.vue"),
    meta: {
      requiresAuth: true,
      requiresGestionnaire: true // Caissiers n'ont pas accès
    }
  },
  {
    path: "/vente",
    name: "Vente",
    component: () => import("../views/Vente.vue"),
    meta: {
      requiresAuth: true
      // Accessible à tous les rôles connectés (caissiers, gestionnaires)
    }
  },
  {
    path: "/journal-ventes",
    name: "JournalVentes",
    component: () => import("../views/JournalVentes.vue"),
    meta: {
      requiresAuth: true,
      requiresGestionnaire: true // Caissiers n'ont pas accès - données sensibles
    }
  },
  {
    path: "/journal-paiements",
    name: "JournalPaiements",
    component: () => import("../views/JournalPaiements.vue"),
    meta: {
      requiresAuth: true,
      requiresGestionnaire: true // Caissiers n'ont pas accès - données sensibles
    }
  },
  {
    path: "/notifications",
    name: "Notifications",
    component: () => import("../views/Notifications.vue"),
    meta: {
      requiresAuth: true,
      requiresGestionnaire: true // Caissiers n'ont pas accès
    }
  },
  // Routes publiques
  {
    path: "/signin",
    name: "Signin",
    component: Signin,
    meta: { requiresAuth: false }
  },
  {
    path: "/signup",
    name: "Signup",
    component: Signup,
    meta: { requiresAuth: false }
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  linkActiveClass: "active",
});

// Guard pour protéger les routes
router.beforeEach((to, from, next) => {
  const userStore = useUserStore();
  
  // Restaurer la session si nécessaire
  if (!userStore.isLoggedIn) {
    userStore.restoreSession();
  }

  // Vérifier si la route nécessite une authentification
  if (to.meta.requiresAuth) {
    if (!userStore.isLoggedIn) {
      // Rediriger vers la page de connexion
      return next({ name: 'Signin', query: { redirect: to.fullPath } });
    }

    // Vérifier si la route nécessite le rôle superadmin
    if (to.meta.requiresSuperAdmin && !userStore.isSuperAdmin) {
      // Rediriger vers le dashboard si pas superadmin
      console.warn('Accès refusé : Cette page est réservée aux super administrateurs');
      return next({ name: 'Dashboard' });
    }

    // Vérifier si la route nécessite le rôle gestionnaire (pas accessible aux caissiers)
    if (to.meta.requiresGestionnaire && userStore.isCaissier) {
      // Rediriger les caissiers vers le Point de Vente
      console.warn('Accès refusé : Les caissiers ont uniquement accès au Point de Vente');
      return next({ path: '/vente' });
    }

    // Restreindre les caissiers au Point de Vente, Dashboard, Profile et Documentation uniquement
    const allowedPathsForCaissier = ['/vente', '/profile', '/documentation', '/dashboard-default', '/signin', '/signup'];
    if (userStore.isCaissier && !allowedPathsForCaissier.includes(to.path)) {
      console.warn('Accès refusé : Les caissiers ont uniquement accès au Point de Vente et Dashboard');
      return next({ path: '/vente' });
    }
  }

  // Rediriger selon le rôle lors de la connexion
  if ((to.name === 'Signin' || to.name === 'Signup') && userStore.isLoggedIn) {
    // Tous les utilisateurs vont au Dashboard
    return next({ name: 'Dashboard' });
  }

  // Rediriger la page d'accueil selon le rôle  
  if (to.path === '/' && userStore.isLoggedIn) {
    return next({ name: 'Dashboard' });
  }

  next();
});

export default router;

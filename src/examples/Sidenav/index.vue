<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useStore } from "vuex";
import { useUserStore } from "@/stores/user";
import SidenavList from "./SidenavList.vue";
import logo from "@/assets/img/logo-ct-dark.png";
import logoWhite from "@/assets/img/logo-ct-dark.png";
import api from "@/services/api.service";

const store = useStore();
const userStore = useUserStore();

const isRTL = computed(() => store.state.isRTL);
const layout = computed(() => store.state.layout);
const sidebarType = computed(() => store.state.sidebarType);
const darkMode = computed(() => store.state.darkMode);

// Logo et nom de la société
const societeLogo = ref(null);
const societeNomAPI = ref('');

// Charger le logo de la société depuis l'API Societes
const loadSocieteLogo = async () => {
  try {
    if (!userStore.isLoggedIn || !userStore.societeId) {
      console.log('⚠️ Pas de societeId - Logo par défaut');
      return;
    }
    
    console.log('🔍 Chargement logo société ID:', userStore.societeId);
    
    // Récupérer toutes les sociétés et trouver la nôtre
    const societes = await api.getSocietes();
    const societesList = Array.isArray(societes) ? societes : (societes?.data || []);
    
    // Trouver notre société
    const maSociete = societesList.find(s => String(s.idSociete) === String(userStore.societeId));
    
    if (maSociete) {
      console.log('✅ Société trouvée:', {
        nom: maSociete.nomSociete,
        hasLogo: !!maSociete.logo,
        logoSize: maSociete.logo?.length || 0
      });
      
      // Stocker le logo (filtrer si trop grand)
      if (maSociete.logo && maSociete.logo.length > 0 && maSociete.logo.length < 150000) {
        societeLogo.value = maSociete.logo;
        console.log('✅ Logo chargé:', (maSociete.logo.length / 1024).toFixed(2), 'KB');
      }
      
      societeNomAPI.value = maSociete.nomSociete;
    } else {
      console.log('⚠️ Société non trouvée dans la liste');
    }
  } catch (error) {
    console.warn('⚠️ Impossible de charger le logo:', error.message);
  }
};

// Nom de la société (API ou store)
const societeNom = computed(() => {
  if (!userStore.isLoggedIn) {
    return 'Mon Entreprise';
  }
  return societeNomAPI.value || userStore.societeName || userStore.userName || 'Mon Entreprise';
});

// URL du logo (logo société ou logo par défaut)
const logoUrl = computed(() => {
  if (societeLogo.value) {
    return societeLogo.value;
  }
  return darkMode.value || sidebarType.value === 'bg-default' ? logoWhite : logo;
});

// Charger le logo au montage
onMounted(() => {
  if (userStore.isLoggedIn) {
    loadSocieteLogo();
  }
});

// Recharger si l'utilisateur se connecte
watch(() => userStore.isLoggedIn, (newVal) => {
  if (newVal) {
    loadSocieteLogo();
  }
});
</script>
<template>
  <div
    v-show="layout === 'default'"
    class="min-height-300 position-absolute w-100"
    :class="`${darkMode ? 'bg-transparent' : 'bg-success'}`"
  />

  <aside
    class="my-3 overflow-auto border-0 sidenav navbar navbar-vertical navbar-expand-xs border-radius-xl"
    :class="`${isRTL ? 'me-3 rotate-caret fixed-end' : 'fixed-start ms-3'}    
      ${
        layout === 'landing' ? 'bg-transparent shadow-none' : ' '
      } ${sidebarType}`"
    id="sidenav-main"
  >
    <div class="sidenav-header">
      <i
        class="top-0 p-3 cursor-pointer fas fa-times text-secondary opacity-5 position-absolute end-0 d-none d-xl-none"
        aria-hidden="true"
        id="iconSidenav"
      ></i>

      <router-link class="m-0 navbar-brand" to="/">
        <img
          :src="logoUrl"
          class="navbar-brand-img h-100"
          alt="logo_societe"
          style="max-height: 50px; object-fit: contain;"
        />

        <span class="ms-2 font-weight-bold me-2">{{ societeNom }}</span>
      </router-link>
    </div>

    <hr class="mt-0 horizontal dark" />

    <sidenav-list />
  </aside>
</template>

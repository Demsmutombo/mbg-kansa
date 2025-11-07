<script setup>
import { computed } from 'vue';
import { useUserStore } from '@/stores/user';
import DashboardAdmin from '@/components/dashboard/DashboardAdmin.vue';
import DashboardGestionnaire from '@/components/dashboard/DashboardGestionnaire.vue';
import DashboardCaissier from '@/components/dashboard/DashboardCaissier.vue';

const userStore = useUserStore();

// Détecter le rôle pour charger le bon dashboard
const isSuperAdmin = computed(() => userStore.isSuperAdmin);
const isGestionnaire = computed(() => userStore.isGestionnaire);
const isCaissier = computed(() => userStore.isCaissier);
</script>

<template>
  <div class="py-4 container-fluid">
    <!-- Dashboard dynamique selon le rôle -->
    
    <!-- SuperAdmin : statistiques globales de toutes les sociétés -->
    <dashboard-admin v-if="isSuperAdmin" />
    
    <!-- Gestionnaire : statistiques de sa propre société uniquement -->
    <dashboard-gestionnaire v-else-if="isGestionnaire" />
    
    <!-- Caissier : statistiques de ses ventes personnelles -->
    <dashboard-caissier v-else-if="isCaissier" />
    
    <!-- Fallback si pas de rôle défini -->
    <div v-else class="row">
      <div class="col-12">
        <div class="alert alert-warning">
          <strong>Attention !</strong> Votre rôle n'est pas défini. Veuillez contacter l'administrateur.
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Styles globaux du dashboard */
</style>

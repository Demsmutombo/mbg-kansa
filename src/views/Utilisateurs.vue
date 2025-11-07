<template>
  <div class="container-fluid py-4">
    <div class="row">
      <div class="col-12">
        <data-table
          title="Gestion des Utilisateurs"
          :subtitle="`${utilisateurs.length} utilisateur${utilisateurs.length > 1 ? 's' : ''} de votre société`"
          :data="utilisateurs"
          :columns="columns"
          :actions="tableActions"
          :show-search="true"
          :search-fields="['nomUtilisateur', 'prenomUtilisateur', 'email', 'login']"
          :loading="isLoading"
          :items-per-page="10"
          loading-text="Chargement des utilisateurs..."
          empty-text="Aucun utilisateur trouvé"
        >
          <template #actions>
            <span class="badge bg-gradient-info me-2" v-if="!isSuperAdmin">
              <i class="fas fa-building me-1"></i>
              Société: {{ userStore.societeName }}
            </span>
            <argon-button color="success" size="sm" @click="openCreateModal">
              <i class="fas fa-user-plus me-2"></i>
              Nouvel Utilisateur
            </argon-button>
          </template>

          <!-- Cellule Photo + Nom -->
          <template #cell-nomComplet="{ value, row }">
            <div class="d-flex align-items-center">
              <img 
                :src="getPhotoUrl(row)" 
                :alt="value"
                class="rounded-circle me-3"
                style="width: 40px; height: 40px; object-fit: cover; border: 1px solid #e9ecef;"
                @error="handleImageError"
              />
              <div>
                <h6 class="mb-0 text-sm">{{ value }}</h6>
                <p class="text-xs text-secondary mb-0">
                  <i class="fas fa-user me-1"></i>{{ row.login }}
                </p>
              </div>
            </div>
          </template>

          <!-- Cellule Email -->
          <template #cell-email="{ value }">
            <a :href="`mailto:${value}`" class="text-dark text-decoration-none">
              <i class="fas fa-envelope me-1 text-secondary"></i>
              {{ value }}
            </a>
          </template>

          <!-- Cellule Téléphone -->
          <template #cell-numeroTelephone="{ value }">
            <a :href="`tel:${value}`" class="text-dark text-decoration-none">
              <i class="fas fa-phone me-1 text-secondary"></i>
              {{ value }}
            </a>
          </template>
        </data-table>
      </div>
    </div>

    <!-- Modal Créer/Modifier -->
    <utilisateur-modal
      :utilisateur="selectedUtilisateur"
      modal-id="utilisateurModal"
      @save="handleSave"
      ref="utilisateurModalRef"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { Modal } from 'bootstrap';
import { useUserStore } from '@/stores/user';
import DataTable from '@/components/DataTable.vue';
import ArgonButton from '@/components/ArgonButton.vue';
import UtilisateurModal from '@/components/modals/UtilisateurModal.vue';
import { useAuth, useSweetAlert } from '@/composables';
import api from '@/services/api.service';

const router = useRouter();
const userStore = useUserStore();
const { requireAuth, isLoggedIn, isSuperAdmin, societeId } = useAuth();
const { showConfirm, showSuccess, showError, showLoading, close } = useSweetAlert();

// Gestionnaires ET superadmins peuvent accéder
requireAuth();

const isLoading = ref(false);
const utilisateurs = ref([]);
const utilisateursGestionnaires = ref([]); // Seulement les gestionnaires
const selectedUtilisateur = ref(null);
const utilisateurModalRef = ref(null);

// Nom du rôle à filtrer (uniquement gestionnaires)
const ROLE_GESTIONNAIRE = 'gestionnaire';

// Configuration des colonnes
const columns = [
  {
    key: 'idUtilisateur',
    label: 'N°',
    type: 'index',
    align: 'center'
  },
  {
    key: 'nomComplet',
    label: 'Gestionnaire',
    render: (value, row) => {
      const nomComplet = `${row.nomUtilisateur} ${row.postNomUtilisateur || ''} ${row.prenomUtilisateur}`.trim();
      return nomComplet;
    }
  },
  {
    key: 'email',
    label: 'Email'
  },
  {
    key: 'numeroTelephone',
    label: 'Téléphone'
  },
  {
    key: 'siteName',
    label: 'Site',
    render: (value, row) => row.siteName || `Site #${row.idSite}`
  },
  {
    key: 'roleName',
    label: 'Rôle',
    render: (value, row) => {
      const badge = row.roleName || `Rôle #${row.idRole}`;
      return `<span class="badge badge-sm bg-gradient-secondary">${badge}</span>`;
    }
  },
  {
    key: 'isConnected',
    label: 'Connexion',
    align: 'center',
    render: (value) => {
      if (value) {
        return '<span class="badge badge-sm bg-gradient-success"><i class="fas fa-circle me-1"></i>En ligne</span>';
      }
      return '<span class="badge badge-sm bg-gradient-secondary">Hors ligne</span>';
    }
  },
  {
    key: 'statut',
    label: 'Statut',
    type: 'badge',
    align: 'center',
    badgeColor: (value) => value ? 'success' : 'secondary',
    render: (value) => value ? 'Actif' : 'Inactif'
  }
];

// Actions
const tableActions = [
  {
    name: 'view',
    label: 'Voir',
    icon: 'fas fa-eye',
    class: 'text-dark',
    onClick: (row) => router.push(`/utilisateurs/${row.idUtilisateur}`)
  },
  {
    name: 'toggle',
    label: (row) => row.statut ? 'Désactiver' : 'Activer',
    icon: (row) => row.statut ? 'fas fa-toggle-on' : 'fas fa-toggle-off',
    class: (row) => row.statut ? 'text-success' : 'text-secondary',
    onClick: (row) => handleToggleStatus(row)
  },
  {
    name: 'edit',
    label: 'Modifier',
    icon: 'fas fa-edit',
    class: 'text-secondary',
    onClick: (row) => openEditModal(row)
  },
  {
    name: 'delete',
    label: 'Supprimer',
    icon: 'fas fa-trash',
    class: 'text-danger',
    iconOnly: true,
    onClick: (row) => handleDelete(row)
  }
];

// Gérer les photos (éviter erreur 431 si photo trop volumineuse)
const getPhotoUrl = (user) => {
  // Si la photo est trop grande (>50KB base64), utiliser photo par défaut
  if (user.photo && user.photo.length < 50000) {
    return user.photo;
  }
  return '/img/team-2.jpg';
};

const handleImageError = (event) => {
  // Si l'image ne charge pas, utiliser la photo par défaut
  event.target.src = '/img/team-2.jpg';
};

// Charger les utilisateurs
// ⚡ OPTIMISÉ : Utiliser l'API V_Utilisateur (site/société déjà inclus !)
const loadUtilisateurs = async () => {
  isLoading.value = true;
  console.log('⚡ Chargement utilisateurs optimisé (API V_Utilisateur)...');
  
  try {
    let response;
    
    // Utiliser l'API optimisée V_Utilisateur
    if (!isSuperAdmin.value && societeId.value) {
      console.log(`⚡ Chargement utilisateurs pour société #${societeId.value}`);
      response = await api.getUtilisateursVueBySociete(societeId.value);
    } else {
      console.log('👑 SuperAdmin : chargement de tous les utilisateurs');
      response = await api.getUtilisateursVue();
    }
    
    const allUsers = Array.isArray(response) ? response : [];
    console.log(`✅ ${allUsers.length} utilisateur(s) chargé(s)`);
    
    // Nettoyer les photos trop volumineuses pour éviter erreur 431
    utilisateurs.value = allUsers.map(user => ({
      ...user,
      photo: user.photo && user.photo.length > 100000 ? null : user.photo
    }));
    
    await enrichWithNames();
    
  } catch (error) {
    console.error('❌ Erreur chargement:', error);
    
    // Si erreur 431, c'est probablement à cause des photos
    if (error.response?.status === 431) {
      await showError(
        'Photos trop volumineuses',
        'Les photos utilisateurs sont trop grandes. Utilisez des images plus petites (max 150x150).'
      );
    } else {
      await showError('Erreur', 'Impossible de charger les utilisateurs');
    }
    utilisateurs.value = [];
  } finally {
    isLoading.value = false;
  }
};

// Enrichir avec noms sites/rôles et filtrer les gestionnaires
// ⚡ OPTIMISÉ : Les noms de sites sont déjà dans l'API V_Utilisateur !
const enrichWithNames = async () => {
  try {
    // Charger seulement les rôles (les sites sont déjà inclus dans V_Utilisateur !)
    const roles = await api.getRoles();
    
    const rolesMap = {};
    (Array.isArray(roles) ? roles : []).forEach(role => {
      rolesMap[role.idRole] = role.nom || role.name;
    });
    
    // Enrichir avec les noms (nomSite déjà présent dans la réponse !)
    let enrichedUsers = utilisateurs.value.map(user => ({
      ...user,
      nomComplet: user.nomComplet || `${user.nomUtilisateur} ${user.postNomUtilisateur || ''} ${user.prenomUtilisateur}`.trim(),
      siteName: user.nomSite || '',  // ✨ Déjà fourni par V_Utilisateur !
      roleName: rolesMap[user.idRole] || user.role || ''
    }));
    
    // ✅ AFFICHER TOUS les utilisateurs de la société (Gestionnaires + Caissiers)
    utilisateurs.value = enrichedUsers;
    
    console.log('✅ Utilisateurs chargés:', utilisateurs.value.length);
    console.log('📋 Rôles présents:', [...new Set(utilisateurs.value.map(u => u.roleName))]);
    
  } catch (error) {
    console.warn('⚠️ Erreur noms:', error);
  }
};

const openCreateModal = () => {
  selectedUtilisateur.value = null;
  const modal = new Modal(document.getElementById('utilisateurModal'));
  modal.show();
};

const openEditModal = (user) => {
  selectedUtilisateur.value = { ...user };
  const modal = new Modal(document.getElementById('utilisateurModal'));
  modal.show();
};

const handleSave = async (userData) => {
  showLoading('Enregistrement...');
  
  try {
    if (userData.idUtilisateur && userData.idUtilisateur > 0) {
      await api.updateUser(userData.idUtilisateur, userData);
      await showSuccess('Gestionnaire modifié !', `${userData.prenomUtilisateur} ${userData.nomUtilisateur} a été modifié avec succès`);
    } else {
      await api.createUser(userData);
      await showSuccess('Gestionnaire créé !', `${userData.prenomUtilisateur} ${userData.nomUtilisateur} a été créé avec succès`);
    }
    
    const modal = Modal.getInstance(document.getElementById('utilisateurModal'));
    if (modal) modal.hide();
    
    await loadUtilisateurs();
    
  } catch (error) {
    close();
    console.error('❌ Erreur:', error);
    await showError('Erreur', error.response?.data?.message || 'Erreur de sauvegarde');
  }
};

const handleToggleStatus = async (user) => {
  const newStatus = !user.statut;
  const action = newStatus ? 'activer' : 'désactiver';
  
  const result = await showConfirm(
    `${action.charAt(0).toUpperCase() + action.slice(1)} ?`,
    `Voulez-vous ${action} ${user.prenomUtilisateur} ${user.nomUtilisateur} ?`,
    { confirmButtonText: `Oui, ${action}`, confirmButtonColor: newStatus ? '#2dce89' : '#f5365c' }
  );

  if (result.isConfirmed) {
    showLoading(`${action.charAt(0).toUpperCase() + action.slice(1)}...`);
    
    try {
      await api.toggleUserStatus(user.idUtilisateur, newStatus);
      close();
      await showSuccess('Statut modifié !');
      await loadUtilisateurs();
    } catch (error) {
      close();
      await showError('Erreur', 'Impossible de modifier le statut');
    }
  }
};

const handleDelete = async (user) => {
  const result = await showConfirm(
    'Supprimer le gestionnaire ?',
    `Voulez-vous vraiment supprimer ${user.prenomUtilisateur} ${user.nomUtilisateur} ?`,
    { confirmButtonText: 'Oui, supprimer', confirmButtonColor: '#d33' }
  );

  if (result.isConfirmed) {
    showLoading('Suppression...');
    
    try {
      await api.deleteUser(user.idUtilisateur);
      close();
      await showSuccess('Gestionnaire supprimé !', 'Le gestionnaire a été supprimé avec succès');
      await loadUtilisateurs();
    } catch (error) {
      close();
      await showError('Erreur', 'Impossible de supprimer');
    }
  }
};

onMounted(() => {
  loadUtilisateurs();
});
</script>

<style scoped>
.container-fluid {
  padding-left: 0 !important;
  padding-right: 1.5rem;
  padding-top: 1.5rem;
}

a.text-decoration-none:hover {
  text-decoration: underline !important;
  opacity: 0.8;
}
</style>

<script setup>
import { ref, computed, onBeforeMount, onMounted, onBeforeUnmount } from "vue";
import { useStore } from "vuex";
import { useUserStore } from "@/stores/user";
import ArgonButton from "@/components/ArgonButton.vue";
import api from "@/services/api.service";

// Import des images Gemini pour le slider
import img1 from '@/assets/img/gemini-images/Gemini_Generated_Image_1usvb01usvb01usv.png';
import img2 from '@/assets/img/gemini-images/Gemini_Generated_Image_4gv5vg4gv5vg4gv5.png';
import img3 from '@/assets/img/gemini-images/Gemini_Generated_Image_5qijgw5qijgw5qij.png';
import img4 from '@/assets/img/gemini-images/Gemini_Generated_Image_6p74x06p74x06p74.png';
import img5 from '@/assets/img/gemini-images/Gemini_Generated_Image_6xm68y6xm68y6xm6.png';
import img6 from '@/assets/img/gemini-images/Gemini_Generated_Image_7vep9f7vep9f7vep.png';
import img7 from '@/assets/img/gemini-images/Gemini_Generated_Image_9604pz9604pz9604.png';
import img8 from '@/assets/img/gemini-images/Gemini_Generated_Image_amofk9amofk9amof.png';
import img9 from '@/assets/img/gemini-images/Gemini_Generated_Image_bigh9lbigh9lbigh.png';
import img10 from '@/assets/img/gemini-images/Gemini_Generated_Image_db26hqdb26hqdb26.png';
import img11 from '@/assets/img/gemini-images/Gemini_Generated_Image_ge166tge166tge16.png';
import img12 from '@/assets/img/gemini-images/Gemini_Generated_Image_kkrl8akkrl8akkrl.png';
import img13 from '@/assets/img/gemini-images/Gemini_Generated_Image_lyzj7hlyzj7hlyzj.png';
import img14 from '@/assets/img/gemini-images/Gemini_Generated_Image_m0fwsxm0fwsxm0fw.png';
import img15 from '@/assets/img/gemini-images/Gemini_Generated_Image_mgjwtnmgjwtnmgjw.png';
import img16 from '@/assets/img/gemini-images/Gemini_Generated_Image_n7f6z0n7f6z0n7f6.png';
import img17 from '@/assets/img/gemini-images/Gemini_Generated_Image_pt6v58pt6v58pt6v.png';
import img18 from '@/assets/img/gemini-images/Gemini_Generated_Image_s1fatls1fatls1fa.png';
import img19 from '@/assets/img/gemini-images/Gemini_Generated_Image_uwoqazuwoqazuwoq.png';
import img20 from '@/assets/img/gemini-images/Gemini_Generated_Image_vfsveqvfsveqvfsv.png';
import img21 from '@/assets/img/gemini-images/Gemini_Generated_Image_xa4pilxa4pilxa4p.png';
import img22 from '@/assets/img/gemini-images/Gemini_Generated_Image_z45zrdz45zrdz45z.png';

const body = document.getElementsByTagName("body")[0];
const store = useStore();
const userStore = useUserStore();

// Slider d'images Gemini pour le header
const currentImageIndex = ref(0);
let slideInterval = null;

const images = [
  img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11,
  img12, img13, img14, img15, img16, img17, img18, img19, img20, img21, img22
];

// Fonction pour démarrer le slideshow
const startSlideshow = () => {
  slideInterval = setInterval(() => {
    currentImageIndex.value = (currentImageIndex.value + 1) % images.length;
  }, 5000); // Change toutes les 5 secondes
};

// Données complètes de l'utilisateur (avec photo)
const userData = ref(null);
const isLoading = ref(false);

// Charger les données complètes depuis l'API
const loadUserData = async () => {
  isLoading.value = true;
  try {
    const userId = userStore.userId;
    console.log('🔍 Chargement pour userId:', userId);
    
    if (!userId) {
      console.warn('⚠️ Pas de userId - Utilisation données du store uniquement');
      isLoading.value = false;
      return;
    }
    
    try {
      const response = await api.getUserById(userId);
      
      // Vérifier si response est encapsulé ou direct
      userData.value = response?.data || response;
      
      console.log('✅ Données utilisateur chargées depuis API:', {
        id: userData.value?.idUtilisateur,
        nom: userData.value?.nomUtilisateur,
        idRole: userData.value?.idRole,
        hasPhoto: !!userData.value?.photo,
        photoLength: userData.value?.photo?.length || 0
      });
      
      // Charger aussi les noms de site et rôle
      await enrichWithNames();
      
    } catch (apiError) {
      console.warn('⚠️ API getUserById a échoué (404?) - Utilisation du store uniquement');
      console.log('💡 Les données de base du store seront utilisées');
      
      // Utiliser les données minimales du store
      userData.value = null; // Le computed user utilisera le fallback
    }
    
  } catch (error) {
    console.error('❌ Erreur générale:', error);
  } finally {
    isLoading.value = false;
  }
};

// Enrichir avec les noms de site et rôle
const enrichWithNames = async () => {
  try {
    const [sites, roles] = await Promise.all([
      api.getSites(),
      api.getRoles()
    ]);
    
    // Gérer response encapsulé
    const sitesList = Array.isArray(sites) ? sites : (sites?.data || []);
    const rolesList = Array.isArray(roles) ? roles : (roles?.data || []);
    
    console.log('📋 Sites disponibles:', sitesList.length, 'sites');
    console.log('📋 Rôles disponibles:', rolesList.map(r => ({ id: r.idRole, nom: r.nom || r.name })));
    
    if (userData.value) {
      console.log('🔍 Recherche pour idSite:', userData.value.idSite, '(type:', typeof userData.value.idSite, ')');
      console.log('🔍 Recherche pour idRole:', userData.value.idRole, '(type:', typeof userData.value.idRole, ')');
      
      // Trouver le nom du site (conversion en string pour comparaison)
      const site = sitesList.find(s => String(s.idSite) === String(userData.value.idSite));
      userData.value.siteName = site?.nomSite || userStore.societeName || 'Non renseigné';
      console.log('✅ Site trouvé:', site ? `${site.nomSite} (id: ${site.idSite})` : 'Aucun');
      
      // Trouver le nom du rôle (conversion en string pour comparaison)
      const role = rolesList.find(r => String(r.idRole) === String(userData.value.idRole));
      
      console.log('🔍 Détails du rôle:');
      console.log('  - Rôle trouvé dans API:', role);
      console.log('  - role?.nom:', role?.nom);
      console.log('  - role?.name:', role?.name);
      console.log('  - userStore.roleName:', userStore.roleName);
      console.log('  - userStore.role:', userStore.role);
      
      userData.value.roleName = role?.nom || role?.name || userStore.roleName || userStore.role || 'Non renseigné';
      console.log('✅ Rôle FINAL assigné:', userData.value.roleName);
      
      // Log de la photo avec valeur exacte
      console.log('📸 Champ photo - Valeur:', userData.value.photo);
      console.log('📸 Champ photo - Type:', typeof userData.value.photo);
      console.log('📸 Champ photo - Est null?', userData.value.photo === null);
      console.log('📸 Champ photo - Est vide?', userData.value.photo === '');
      console.log('📸 Champ photo - Longueur:', userData.value.photo?.length || 0);
      
      if (userData.value.photo && userData.value.photo.length > 0) {
        const photoSize = userData.value.photo.length;
        console.log('✅ Photo PRÉSENTE:', {
          taille: `${(photoSize / 1024).toFixed(2)} KB`,
          format: userData.value.photo.substring(0, 30) + '...',
          isBase64: userData.value.photo.startsWith('data:image')
        });
      } else {
        console.log('⚠️ Photo NULL ou VIDE - L\'utilisateur n\'a pas de photo dans la DB');
        console.log('💡 Solution: Ajouter une photo via /utilisateurs → Modifier l\'utilisateur');
      }
    }
  } catch (error) {
    console.error('❌ Erreur dans enrichWithNames:', error);
    console.error('❌ Stack:', error.stack);
  }
};

// Données de l'utilisateur connecté
const user = computed(() => {
  if (userData.value) {
    return {
      // Identité
      nom: `${userData.value.nomUtilisateur} ${userData.value.postNomUtilisateur || ''} ${userData.value.prenomUtilisateur}`.trim(),
      email: userData.value.email || 'Non renseigné',
      telephone: userData.value.numeroTelephone || 'Non renseigné',
      role: userData.value.roleName || userStore.roleName || userStore.role || 'Non renseigné',
      societe: userData.value.siteName || userStore.societeName || 'Non renseignée',
      
      // Photo (filtrer si trop volumineuse pour éviter erreur 431)
      photo: userData.value.photo && userData.value.photo.length < 100000 ? userData.value.photo : null,
      
      // Sexe et date de naissance
      sexe: userData.value.sexe || 'Non renseigné',
      dateNaissance: userData.value.dateNaissance || null,
      
      // Adresse
      province: userData.value.province || 'Non renseignée',
      ville: userData.value.ville || 'Non renseignée',
      commune: userData.value.commune || 'Non renseignée',
      quartier: userData.value.quartier || 'Non renseigné',
      avenue: userData.value.avenue || 'Non renseignée',
      numero: userData.value.numero || 'Non renseigné',
      
      // Statut
      isLoggedIn: userStore.isLoggedIn,
      userSocietes: userStore.userSocietes || []
    };
  }
  
  // Fallback si pas encore chargé ou erreur API - Utiliser les données du store
  return {
    nom: userStore.userName || 'Non renseigné',
    email: userStore.userEmail || 'Non renseigné',
    telephone: 'Non renseigné',
    role: userStore.roleName || userStore.role || 'Non renseigné',
    societe: userStore.societeName || 'Non renseignée',
    photo: null, // Pas de photo si pas dans l'API
    sexe: 'Non renseigné',
    dateNaissance: null,
    province: 'Non renseignée',
    ville: 'Non renseignée',
    commune: 'Non renseignée',
    quartier: 'Non renseigné',
    avenue: 'Non renseignée',
    numero: 'Non renseigné',
    isLoggedIn: userStore.isLoggedIn,
    userSocietes: userStore.userSocietes || []
  };
});

// Afficher le rôle EXACT récupéré depuis l'API
const roleDisplay = computed(() => {
  // Afficher le nom exact du rôle tel qu'il est dans l'API
  const exactRole = user.value.role;
  console.log('🎭 roleDisplay - Rôle à afficher:', exactRole);
  return exactRole || 'Non renseigné';
});

// Couleur du badge selon le rôle
const roleBadgeColor = computed(() => {
  const role = user.value.role.toLowerCase();
  if (role.includes('superadmin') || role.includes('super-admin')) {
    return 'bg-gradient-danger';
  } else if (role.includes('gestionnaire')) {
    return 'bg-gradient-success';
  } else if (role.includes('admin')) {
    return 'bg-gradient-info';
  }
  return 'bg-gradient-secondary';
});

// Gérer l'erreur de chargement d'image
const handleImageError = (event) => {
  console.log('⚠️ Erreur chargement image - Utilisation image par défaut');
  event.target.src = '../assets/img/team-2.jpg';
};

// URL de la photo avec fallback
const photoUrl = computed(() => {
  const photo = user.value.photo;
  console.log('📸 photoUrl computed - Photo disponible:', !!photo);
  
  if (photo && photo.length > 0 && photo.length < 100000) {
    console.log('✅ Utilisation photo utilisateur');
    return photo;
  }
  
  console.log('⚠️ Utilisation photo par défaut');
  return '../assets/img/team-2.jpg';
});

// Formater la date
const formatDate = (dateString) => {
  if (!dateString) return 'Non renseignée';
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  } catch (e) {
    return dateString;
  }
};

// Formater l'adresse
const adresseComplete = computed(() => {
  const parts = [];
  if (user.value.numero) parts.push(`N° ${user.value.numero}`);
  if (user.value.avenue) parts.push(`Avenue ${user.value.avenue}`);
  if (user.value.quartier) parts.push(user.value.quartier);
  if (user.value.commune) parts.push(user.value.commune);
  if (user.value.ville) parts.push(user.value.ville);
  if (user.value.province) parts.push(user.value.province);
  return parts.length > 0 ? parts.join(', ') : 'Non renseignée';
});

onMounted(() => {
  store.state.isAbsolute = true;
  loadUserData(); // Charger les données complètes
  startSlideshow(); // Démarrer le slider d'images
});

onBeforeMount(() => {
  store.state.imageLayout = "profile-overview";
  store.state.showNavbar = false;
  store.state.showFooter = true;
  store.state.hideConfigButton = true;
  body.classList.add("profile-overview");
});

onBeforeUnmount(() => {
  // Arrêter le slider
  if (slideInterval) {
    clearInterval(slideInterval);
  }
  
  store.state.isAbsolute = false;
  store.state.imageLayout = "default";
  store.state.showNavbar = true;
  store.state.showFooter = true;
  store.state.hideConfigButton = false;
  body.classList.remove("profile-overview");
});
</script>

<template>
  <main>
    <div class="container-fluid py-4">
      <!-- Header avec slider d'images Gemini -->
      <div
        class="page-header min-height-300 position-relative overflow-hidden"
        style="margin-right: -24px; margin-left: -34%;"
      >
        <!-- Slider d'images -->
        <transition name="fade" mode="out-in">
          <div
            :key="currentImageIndex"
            class="slider-image position-absolute w-100 h-100"
            :style="{
              backgroundImage: `url(${images[currentImageIndex]})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0
            }"
          ></div>
        </transition>
        <span class="mask bg-gradient-primary opacity-4 position-absolute w-100 h-100" style="top: 0; left: 0;"></span>
      </div>

      <!-- Carte profil -->
      <div class="card shadow-lg mt-n6">
        <div class="card-body p-3">
          <div class="row gx-4">
            <!-- Avatar -->
            <div class="col-auto">
              <div class="avatar avatar-xl position-relative">
                <img
                  :src="photoUrl"
                  alt="profile_image"
                  class="w-100 border-radius-lg profile-image-transparent"
                  @error="handleImageError"
                />
              </div>
            </div>
            
            <!-- Nom et rôle -->
            <div class="col-auto my-auto">
              <div class="h-100">
                <h5 class="mb-1">{{ user.nom }}</h5>
                <p class="mb-0 font-weight-bold text-sm">
                  <span :class="`badge ${roleBadgeColor}`">
                    {{ roleDisplay }}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Informations détaillées -->
    <div class="py-4 container-fluid">
      <div class="row">
          <!-- Informations principales -->
        <div class="col-md-8">
          <div class="card">
            <div class="card-header pb-0">
              <div class="d-flex align-items-center">
                  <p class="mb-0 font-weight-bold">Informations du profil</p>
              </div>
            </div>
            <div class="card-body">
                <p class="text-uppercase text-sm font-weight-bolder">
                  Informations personnelles
                </p>
              <div class="row">
                <div class="col-md-6">
                    <label class="form-label">Nom complet</label>
                    <div class="form-control">{{ user.nom }}</div>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Sexe</label>
                    <div class="form-control">{{ user.sexe }}</div>
                  </div>
                </div>
                <div class="row mt-3">
                  <div class="col-md-12">
                    <label class="form-label">Date de naissance</label>
                    <div class="form-control">{{ formatDate(user.dateNaissance) }}</div>
                  </div>
                </div>
                
                <hr class="horizontal dark mt-4" />
                
                <p class="text-uppercase text-sm font-weight-bolder">
                  Informations de contact
                </p>
                <div class="row">
                  <div class="col-md-6">
                    <label class="form-label">Email</label>
                    <div class="form-control">
                      <a :href="`mailto:${user.email}`" class="text-dark">
                        <i class="fas fa-envelope me-2"></i>
                        {{ user.email }}
                      </a>
                    </div>
                </div>
                <div class="col-md-6">
                    <label class="form-label">Téléphone</label>
                    <div class="form-control">
                      <a :href="`tel:${user.telephone}`" class="text-dark">
                        <i class="fas fa-phone me-2"></i>
                        {{ user.telephone }}
                      </a>
                    </div>
                  </div>
                </div>
                
                <hr class="horizontal dark mt-4" />
                
                <p class="text-uppercase text-sm font-weight-bolder">
                  Rôle et société
                </p>
                <div class="row">
                <div class="col-md-6">
                    <label class="form-label">Rôle</label>
                    <div class="form-control">
                      <span :class="`badge ${roleBadgeColor}`">
                        {{ roleDisplay }}
                      </span>
                    </div>
                </div>
                <div class="col-md-6">
                    <label class="form-label">Site</label>
                    <div class="form-control">{{ user.societe }}</div>
                  </div>
                </div>
                
                <!-- Sociétés multiples (pour SuperAdmin) -->
                <div v-if="user.userSocietes.length > 0" class="row mt-3">
                  <div class="col-12">
                    <label class="form-label">Sociétés gérées</label>
                    <div class="d-flex flex-wrap gap-2">
                      <span
                        v-for="(societe, index) in user.userSocietes"
                        :key="index"
                        class="badge bg-gradient-info"
                      >
                        {{ societe }}
                      </span>
                </div>
              </div>
                </div>
                
                <hr class="horizontal dark mt-4" />
                
                <p class="text-uppercase text-sm font-weight-bolder">
                  Adresse
                </p>
                <div class="row">
                  <div class="col-12">
                    <label class="form-label">Adresse complète</label>
                    <div class="form-control">
                      <i class="fas fa-map-marker-alt me-2"></i>
                      {{ adresseComplete }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
                </div>

          <!-- Informations de session -->
                <div class="col-md-4">
            <div class="card">
              <div class="card-header pb-0">
                <p class="mb-0 font-weight-bold">Statut de connexion</p>
              </div>
              <div class="card-body">
                <div class="text-center py-3">
                  <span class="badge bg-gradient-primary" style="font-size: 1rem; padding: 0.75rem 1.5rem;">
                    <i class="fas fa-circle me-2"></i>
                    {{ user.isLoggedIn ? 'Connecté' : 'Déconnecté' }}
                  </span>
                </div>
                <ul class="list-group">
                  <li class="list-group-item border-0 ps-0 pt-0 text-sm">
                    <strong class="text-dark">Nom:</strong> &nbsp; {{ user.nom }}
                  </li>
                  <li class="list-group-item border-0 ps-0 text-sm">
                    <strong class="text-dark">Rôle:</strong> &nbsp;
                    <span :class="`badge ${roleBadgeColor}`">
                      {{ roleDisplay }}
                    </span>
                  </li>
                  <li class="list-group-item border-0 ps-0 text-sm">
                    <strong class="text-dark">Site:</strong> &nbsp; {{ user.societe }}
                  </li>
                </ul>
              </div>
            </div>

            <!-- Actions -->
            <div class="card mt-4">
              <div class="card-header pb-0">
                <p class="mb-0 font-weight-bold">Actions</p>
              </div>
              <div class="card-body pt-0">
                <argon-button
                  color="info"
                  variant="gradient"
                  fullWidth
                  class="mb-2"
                  @click="$router.push('/dashboard')"
                >
                  <i class="fas fa-home me-2"></i>
                  Retour au Dashboard
                </argon-button>
                
                <argon-button
                  v-if="user.role.toLowerCase().includes('superadmin')"
                  color="primary"
                  variant="gradient"
                  fullWidth
                  class="mb-2"
                  @click="$router.push('/utilisateurs')"
                >
                  <i class="fas fa-users me-2"></i>
                  Gérer les utilisateurs
                </argon-button>
                
                <argon-button
                  v-if="user.role.toLowerCase().includes('superadmin')"
                  color="success"
                  variant="gradient"
                  fullWidth
                  @click="$router.push('/societes')"
                >
                  <i class="fas fa-building me-2"></i>
                  Gérer les sociétés
                </argon-button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
/* Image de profil transparente sans fond ni bordure */
.profile-image-transparent {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  object-fit: cover;
}

.form-control {
  background-color: #f8f9fa;
  border: 1px solid #dee2e6;
  padding: 0.5rem 0.75rem;
  border-radius: 0.5rem;
  min-height: 40px;
  display: flex;
  align-items: center;
}

.badge {
  padding: 0.5rem 0.75rem;
  font-size: 0.75rem;
  font-weight: 600;
}

.list-group-item {
  background-color: transparent;
  padding: 0.75rem 0;
}

.gap-2 {
  gap: 0.5rem;
}

/* Styles pour le slider d'images */
.slider-image {
  transition: opacity 1s ease-in-out;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 1s ease-in-out;
}

.fade-enter-from {
  opacity: 0;
}

.fade-leave-to {
  opacity: 0;
}

.fade-enter-to {
  opacity: 1;
}
</style>

<script setup>
import { ref, computed } from 'vue';
import { useAuth } from '@/composables';

const { isSuperAdmin, isGestionnaire, isCaissier } = useAuth();

// Section active
const activeSection = ref('introduction');

// Sections disponibles
const sections = computed(() => {
  const baseSections = [
    { id: 'introduction', title: '📘 Introduction', icon: 'fa-book' },
    { id: 'roles', title: '🔐 Rôles & Permissions', icon: 'fa-user-shield' },
  ];

  const dashboardSection = [
    { id: 'dashboard', title: '📊 Dashboard', icon: 'fa-chart-line' },
  ];

  const caissierSections = [
    { id: 'dashboard', title: '📊 Dashboard', icon: 'fa-chart-line' },
    { id: 'point-vente', title: '🛒 Point de Vente', icon: 'fa-cash-register' },
  ];

  const gestionSections = [
    { id: 'point-vente', title: '🛒 Point de Vente', icon: 'fa-cash-register' },
    { id: 'articles', title: '📦 Articles', icon: 'fa-box' },
    { id: 'stocks', title: '📋 Stocks', icon: 'fa-warehouse' },
    { id: 'clients', title: '👥 Clients', icon: 'fa-users' },
    { id: 'commandes', title: '🛍️ Commandes', icon: 'fa-shopping-cart' },
    { id: 'reservations', title: '📅 Réservations', icon: 'fa-calendar-check' },
    { id: 'paiements', title: '💰 Paiements', icon: 'fa-credit-card' },
    { id: 'utilisateurs', title: '👤 Utilisateurs', icon: 'fa-user-cog' },
  ];

  const adminSections = [
    { id: 'societes', title: '🏢 Sociétés', icon: 'fa-building' },
    { id: 'sites', title: '🏪 Sites', icon: 'fa-store' },
    { id: 'utilisateurs', title: '👤 Utilisateurs', icon: 'fa-user-cog' },
  ];

  if (isCaissier.value) {
    // Caissier : Introduction, Rôles, Point de Vente uniquement
    return [...baseSections, ...caissierSections];
  } else if (isSuperAdmin.value) {
    // SuperAdmin : Administration uniquement
    return [...baseSections, ...dashboardSection, ...adminSections];
  } else {
    // Gestionnaire : Toutes les fonctionnalités métier
    return [...baseSections, ...dashboardSection, ...gestionSections];
  }
});

const scrollToSection = (sectionId) => {
  activeSection.value = sectionId;
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};
</script>

<template>
  <div class="py-4 container-fluid">
    <div class="row">
      <!-- Menu latéral de navigation -->
      <div class="col-lg-3">
        <div class="card position-sticky" style="top: 100px;">
          <div class="card-header pb-0">
            <h5 class="mb-0">
              <i class="fas fa-book text-primary me-2"></i>
              Table des matières
            </h5>
          </div>
          <div class="card-body p-3">
            <div class="list-group">
              <a
                v-for="section in sections"
                :key="section.id"
                href="javascript:;"
                @click="scrollToSection(section.id)"
                class="list-group-item list-group-item-action border-0 px-3 py-2 mb-1"
                :class="{ 'bg-gradient-primary text-white': activeSection === section.id }"
              >
                <i :class="`fas ${section.icon} me-2`"></i>
                {{ section.title }}
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Contenu de la documentation -->
      <div class="col-lg-9">
        <!-- Introduction -->
        <div id="introduction" class="card mb-4">
          <div class="card-header pb-0">
            <h3 class="text-primary">
              <i class="fas fa-book me-2"></i>
              <span v-if="isCaissier">Documentation Caissier - Mombongo</span>
              <span v-else-if="isGestionnaire">Documentation Gestionnaire - Mombongo</span>
              <span v-else>Documentation Administrateur - Mombongo</span>
            </h3>
            <p class="text-sm mb-0">
              <span v-if="isCaissier">Guide d'utilisation du Point de Vente</span>
              <span v-else-if="isGestionnaire">Guide complet de gestion commerciale</span>
              <span v-else>Guide d'administration de la plateforme</span>
            </p>
          </div>
          <div class="card-body">
            <h5 class="text-dark">
              <span v-if="isCaissier">🎯 Bienvenue Caissier ! Guide du Point de Vente</span>
              <span v-else-if="isGestionnaire">🎯 Bienvenue Gestionnaire ! Guide Complet de Gestion</span>
              <span v-else>🎯 Bienvenue Super Administrateur ! Guide d'Administration</span>
            </h5>
            <p class="text-sm">
              <strong>Mombongo</strong> est une plateforme complète de gestion commerciale développée par 
              <a href="https://kansaconsulting.com" target="_blank" class="text-primary font-weight-bold">Kansa Business</a>.
              
              <span v-if="isCaissier">
                Cette documentation vous guidera dans l'utilisation du <strong>Point de Vente</strong> 
                pour effectuer des ventes rapides et professionnelles.
              </span>
              <span v-else-if="isGestionnaire">
                Cette documentation vous guidera à travers toutes les fonctionnalités de gestion commerciale 
                pour optimiser vos opérations quotidiennes.
              </span>
              <span v-else>
                Cette documentation vous guidera dans l'administration de la plateforme et la gestion 
                des sociétés, sites et utilisateurs.
              </span>
            </p>

            <div class="alert alert-info">
              <strong>💡 Votre rôle :</strong> 
              <span v-if="isSuperAdmin">Super Administrateur 👑</span>
              <span v-else-if="isGestionnaire">Gestionnaire 👔</span>
              <span v-else>Caissier 💰</span>
              <br>
              <small>
                Les fonctionnalités disponibles dépendent de votre rôle dans le système. 
                Consultez la section "Rôles & Permissions" pour plus de détails.
              </small>
            </div>

            <h6 class="mt-4">📋 Modules disponibles</h6>
            <div class="row">
              <div class="col-md-6" v-if="isSuperAdmin">
                <ul class="text-sm">
                  <li><strong>Sociétés</strong> - Gestion des entreprises</li>
                  <li><strong>Sites</strong> - Gestion des points de vente</li>
                  <li><strong>Utilisateurs</strong> - Gestion des accès</li>
                </ul>
              </div>
              <div class="col-md-6" v-else-if="isCaissier">
                <ul class="text-sm">
                  <li><strong>Dashboard</strong> - Vos performances de vente personnelles</li>
                  <li><strong>Point de Vente</strong> - Effectuer des ventes et générer des factures</li>
                </ul>
                <div class="alert alert-warning mt-3">
                  <small>
                    <i class="fas fa-info-circle me-2"></i>
                    <strong>Note :</strong> Votre accès est limité au Dashboard et au Point de Vente pour des raisons de sécurité. 
                    Consultez la section "Rôles & Permissions" pour plus d'informations.
                  </small>
                </div>
              </div>
              <div class="col-md-6" v-else>
                <ul class="text-sm">
                  <li><strong>Point de Vente</strong> - Ventes quotidiennes</li>
                  <li><strong>Articles</strong> - Catalogue produits</li>
                  <li><strong>Stocks</strong> - Inventaire</li>
                  <li><strong>Clients</strong> - Base clients</li>
                  <li><strong>Commandes</strong> - Gestion commandes</li>
                  <li><strong>Réservations</strong> - Réservations clients</li>
                  <li><strong>Paiements</strong> - Suivi paiements</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Rôles & Permissions -->
        <div id="roles" class="card mb-4">
          <div class="card-header pb-0">
            <h4 class="text-primary">
              <i class="fas fa-user-shield me-2"></i>
              Rôles & Permissions
            </h4>
          </div>
          <div class="card-body">
            <h6>🎯 Objectif</h6>
            <p class="text-sm">
              Mombongo dispose d'un système de rôles qui contrôle l'accès aux fonctionnalités selon le poste de chaque utilisateur.
              Chaque rôle a des permissions spécifiques pour assurer la sécurité et l'organisation de votre entreprise.
            </p>

            <h6 class="mt-4">👥 Les 3 types de rôles</h6>
            
            <!-- Super Administrateur -->
            <div class="card bg-gradient-primary text-white mb-3">
              <div class="card-body p-3">
                <h6 class="text-white mb-2">
                  <i class="fas fa-crown me-2"></i>
                  1. Super Administrateur
                </h6>
                <p class="text-sm mb-2 opacity-8">
                  <strong>Mission :</strong> Administrer la plateforme globale et gérer plusieurs sociétés
                </p>
                <p class="text-sm mb-0 opacity-8">
                  <strong>Accès :</strong>
                </p>
                <ul class="text-sm mb-0 opacity-8">
                  <li>Créer et gérer les <strong>Sociétés</strong></li>
                  <li>Créer et gérer les <strong>Sites</strong> de chaque société</li>
                  <li>Créer et gérer les <strong>Utilisateurs</strong> (Gestionnaires et Caissiers)</li>
                  <li>Accès au <strong>Dashboard</strong> administratif</li>
                  <li>Accès à la <strong>Documentation</strong></li>
                </ul>
                <div class="alert alert-light mt-3 mb-0">
                  <strong>⚠️ Important :</strong> Le SuperAdmin n'a pas accès aux opérations métier quotidiennes 
                  (ventes, stocks, clients, etc.). Son rôle est purement administratif.
                </div>
              </div>
            </div>

            <!-- Gestionnaire -->
            <div class="card bg-gradient-success text-white mb-3">
              <div class="card-body p-3">
                <h6 class="text-white mb-2">
                  <i class="fas fa-user-tie me-2"></i>
                  2. Gestionnaire
                </h6>
                <p class="text-sm mb-2 opacity-8">
                  <strong>Mission :</strong> Gérer quotidiennement les opérations commerciales de sa société
                </p>
                <p class="text-sm mb-0 opacity-8">
                  <strong>Accès complet à :</strong>
                </p>
                <ul class="text-sm mb-0 opacity-8">
                  <li><strong>Point de Vente</strong> - Effectuer des ventes</li>
                  <li><strong>Articles</strong> - Créer et modifier les produits</li>
                  <li><strong>Stocks</strong> - Gérer l'inventaire</li>
                  <li><strong>Clients</strong> - Gérer la base clients</li>
                  <li><strong>Commandes</strong> - Suivre les commandes</li>
                  <li><strong>Réservations</strong> - Gérer les réservations</li>
                  <li><strong>Paiements</strong> - Suivre les paiements</li>
                  <li><strong>Utilisateurs</strong> - Gérer les utilisateurs de sa société</li>
                  <li><strong>Notifications</strong> - Recevoir les alertes</li>
                  <li><strong>Documentation</strong> - Accès au guide</li>
                </ul>
                <div class="alert alert-light mt-3 mb-0">
                  <strong>✅ Note :</strong> Le Gestionnaire voit uniquement les données de sa propre société.
                  Il peut créer des utilisateurs (Gestionnaires et Caissiers) pour son équipe.
                </div>
              </div>
            </div>

            <!-- Caissier -->
            <div class="card bg-gradient-warning text-white mb-3">
              <div class="card-body p-3">
                <h6 class="text-white mb-2">
                  <i class="fas fa-cash-register me-2"></i>
                  3. Caissier
                </h6>
                <p class="text-sm mb-2 opacity-8">
                  <strong>Mission :</strong> Effectuer les ventes au Point de Vente uniquement
                </p>
                <p class="text-sm mb-0 opacity-8">
                  <strong>Accès limité à :</strong>
                </p>
                <ul class="text-sm mb-0 opacity-8">
                  <li><strong>Dashboard</strong> - Voir ses performances personnelles de vente</li>
                  <li><strong>Point de Vente</strong> - Vendre des articles et générer des factures</li>
                  <li><strong>Profile</strong> - Modifier son profil personnel</li>
                  <li><strong>Documentation</strong> - Consulter le guide du Point de Vente</li>
                </ul>
                <div class="alert alert-light mt-3 mb-0">
                  <strong>🔒 Sécurité :</strong> Le Caissier ne peut accéder à aucune autre fonctionnalité métier. 
                  Toute tentative de navigation vers d'autres pages le redirige automatiquement vers le Point de Vente. 
                  Cette limitation protège les données sensibles (marges, prix d'achat, statistiques globales).
                </div>
              </div>
            </div>

            <h6 class="mt-4">🛡️ Sécurité et restrictions</h6>
            <div class="table-responsive">
              <table class="table table-sm text-sm">
                <thead>
                  <tr>
                    <th>Fonctionnalité</th>
                    <th class="text-center">SuperAdmin</th>
                    <th class="text-center">Gestionnaire</th>
                    <th class="text-center">Caissier</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Dashboard</strong></td>
                    <td class="text-center"><i class="fas fa-check text-success"></i></td>
                    <td class="text-center"><i class="fas fa-check text-success"></i></td>
                    <td class="text-center"><i class="fas fa-check text-success"></i></td>
                  </tr>
                  <tr>
                    <td><strong>Sociétés</strong></td>
                    <td class="text-center"><i class="fas fa-check text-success"></i></td>
                    <td class="text-center"><i class="fas fa-times text-danger"></i></td>
                    <td class="text-center"><i class="fas fa-times text-danger"></i></td>
                  </tr>
                  <tr>
                    <td><strong>Sites</strong></td>
                    <td class="text-center"><i class="fas fa-check text-success"></i></td>
                    <td class="text-center"><i class="fas fa-times text-danger"></i></td>
                    <td class="text-center"><i class="fas fa-times text-danger"></i></td>
                  </tr>
                  <tr>
                    <td><strong>Point de Vente</strong></td>
                    <td class="text-center"><i class="fas fa-times text-danger"></i></td>
                    <td class="text-center"><i class="fas fa-check text-success"></i></td>
                    <td class="text-center"><i class="fas fa-check text-success"></i></td>
                  </tr>
                  <tr>
                    <td><strong>Articles</strong></td>
                    <td class="text-center"><i class="fas fa-times text-danger"></i></td>
                    <td class="text-center"><i class="fas fa-check text-success"></i></td>
                    <td class="text-center"><i class="fas fa-times text-danger"></i></td>
                  </tr>
                  <tr>
                    <td><strong>Stocks</strong></td>
                    <td class="text-center"><i class="fas fa-times text-danger"></i></td>
                    <td class="text-center"><i class="fas fa-check text-success"></i></td>
                    <td class="text-center"><i class="fas fa-times text-danger"></i></td>
                  </tr>
                  <tr>
                    <td><strong>Clients</strong></td>
                    <td class="text-center"><i class="fas fa-times text-danger"></i></td>
                    <td class="text-center"><i class="fas fa-check text-success"></i></td>
                    <td class="text-center"><i class="fas fa-times text-danger"></i></td>
                  </tr>
                  <tr>
                    <td><strong>Commandes</strong></td>
                    <td class="text-center"><i class="fas fa-times text-danger"></i></td>
                    <td class="text-center"><i class="fas fa-check text-success"></i></td>
                    <td class="text-center"><i class="fas fa-times text-danger"></i></td>
                  </tr>
                  <tr>
                    <td><strong>Utilisateurs</strong></td>
                    <td class="text-center"><i class="fas fa-check text-success"></i></td>
                    <td class="text-center"><i class="fas fa-check text-success"></i></td>
                    <td class="text-center"><i class="fas fa-times text-danger"></i></td>
                  </tr>
                  <tr>
                    <td><strong>Profile</strong></td>
                    <td class="text-center"><i class="fas fa-check text-success"></i></td>
                    <td class="text-center"><i class="fas fa-check text-success"></i></td>
                    <td class="text-center"><i class="fas fa-check text-success"></i></td>
                  </tr>
                  <tr>
                    <td><strong>Documentation</strong></td>
                    <td class="text-center"><i class="fas fa-check text-success"></i></td>
                    <td class="text-center"><i class="fas fa-check text-success"></i></td>
                    <td class="text-center"><i class="fas fa-check text-success"></i></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h6 class="mt-4">💡 Bonnes pratiques</h6>
            <div class="alert alert-info">
              <ul class="mb-0 text-sm">
                <li><strong>SuperAdmin :</strong> Créez une société, puis des sites, puis assignez des Gestionnaires à chaque site.</li>
                <li><strong>Gestionnaire :</strong> Créez vos articles et stocks avant d'ajouter des Caissiers.</li>
                <li><strong>Caissier :</strong> Concentrez-vous sur les ventes, votre accès est volontairement limité pour la sécurité.</li>
                <li><strong>Changement de rôle :</strong> Seul un Gestionnaire ou SuperAdmin peut modifier le rôle d'un utilisateur.</li>
              </ul>
            </div>

            <!-- Message spécial pour les caissiers -->
            <div class="alert alert-warning" v-if="isCaissier">
              <h6 class="text-dark">
                <i class="fas fa-user-check me-2"></i>
                Votre rôle : Caissier
              </h6>
              <p class="text-sm mb-0">
                En tant que <strong>Caissier</strong>, votre interface est simplifiée pour vous permettre de vous concentrer 
                sur votre mission principale : <strong>effectuer des ventes rapides et efficaces</strong>. 
                Vous avez accès à :
              </p>
              <ul class="text-sm mb-2">
                <li><strong>Dashboard</strong> - Vos performances personnelles (ventes, montants, objectifs)</li>
                <li><strong>Point de Vente</strong> - Vendre des articles et générer des factures</li>
                <li><strong>Profile</strong> - Modifier vos informations personnelles</li>
                <li><strong>Documentation</strong> - Consulter le guide d'utilisation</li>
              </ul>
              <p class="text-sm mb-0">
                <i class="fas fa-shield-alt me-2"></i>
                <strong>Sécurité :</strong> Votre accès limité protège les données sensibles de l'entreprise 
                (stocks globaux, prix d'achat, marges, statistiques des autres vendeurs).
              </p>
            </div>

            <h6 class="mt-4">🔄 Comportement de connexion</h6>
            <div class="row">
              <div class="col-md-4">
                <div class="card bg-light">
                  <div class="card-body p-3">
                    <p class="text-xs mb-1 text-secondary">SuperAdmin</p>
                    <p class="text-sm mb-0"><strong>→ Dashboard Admin</strong></p>
                  </div>
                </div>
              </div>
              <div class="col-md-4">
                <div class="card bg-light">
                  <div class="card-body p-3">
                    <p class="text-xs mb-1 text-secondary">Gestionnaire</p>
                    <p class="text-sm mb-0"><strong>→ Dashboard Gestion</strong></p>
                  </div>
                </div>
              </div>
              <div class="col-md-4">
                <div class="card bg-light">
                  <div class="card-body p-3">
                    <p class="text-xs mb-1 text-secondary">Caissier</p>
                    <p class="text-sm mb-0"><strong>→ Dashboard Caissier</strong></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Dashboard -->
        <div id="dashboard" class="card mb-4">
          <div class="card-header pb-0">
            <h4 class="text-primary">
              <i class="fas fa-chart-line me-2"></i>
              Dashboard - Tableau de bord
            </h4>
          </div>
          <div class="card-body">
            <h6>🎯 Objectif</h6>
            <p class="text-sm">
              <span v-if="isCaissier">
                Votre Dashboard personnel affiche vos performances de vente en temps réel.
              </span>
              <span v-else-if="isGestionnaire">
                Le Dashboard vous donne une vue d'ensemble en temps réel des activités commerciales de votre société.
              </span>
              <span v-else>
                Le Dashboard administratif affiche les statistiques globales de toutes les sociétés.
              </span>
            </p>

            <h6 class="mt-4">📊 Informations affichées</h6>
            <div class="row">
              <!-- Caissier -->
              <div class="col-md-12" v-if="isCaissier">
                <div class="alert alert-warning">
                  <strong>💰 Dashboard Caissier :</strong>
                  <p class="text-sm mb-2 mt-2">Vos performances personnelles en temps réel</p>
                  <div class="row">
                    <div class="col-md-6">
                      <strong class="text-sm">Statistiques :</strong>
                      <ul class="text-sm mb-0 mt-1">
                        <li>Nombre de ventes du jour</li>
                        <li>Montant total encaissé</li>
                        <li>Articles vendus (unités)</li>
                        <li>Panier moyen</li>
                      </ul>
                    </div>
                    <div class="col-md-6">
                      <strong class="text-sm">Graphiques :</strong>
                      <ul class="text-sm mb-0 mt-1">
                        <li>Courbe de ventes par heure</li>
                        <li>Top 5 articles vendus</li>
                        <li>Progression de l'objectif</li>
                        <li>Historique des 10 dernières ventes</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Gestionnaire -->
              <div class="col-md-6" v-if="isGestionnaire">
                <div class="alert alert-light">
                  <strong>👔 Dashboard Gestionnaire :</strong>
                  <ul class="text-sm mb-0 mt-2">
                    <li>Chiffre d'affaires total</li>
                    <li>Nombre de ventes du jour</li>
                    <li>Nombre de clients</li>
                    <li>Nombre d'employés</li>
                    <li>Commandes en cours</li>
                    <li>Graphiques de performance</li>
                    <li>Activités récentes</li>
                    <li>Liste de votre équipe</li>
                  </ul>
                </div>
              </div>

              <!-- SuperAdmin -->
              <div class="col-md-6" v-if="isSuperAdmin">
                <div class="alert alert-light">
                  <strong>👑 Dashboard SuperAdmin :</strong>
                  <ul class="text-sm mb-0 mt-2">
                    <li>Nombre total de sociétés</li>
                    <li>Nombre total d'utilisateurs</li>
                    <li>Revenus globaux</li>
                    <li>Statistiques système</li>
                    <li>Vue d'ensemble des sociétés</li>
                  </ul>
                </div>
              </div>
            </div>

            <h6 class="mt-4" v-if="isCaissier">💡 Utilisation du Dashboard Caissier</h6>
            <div class="card bg-light" v-if="isCaissier">
              <div class="card-body p-3">
                <ul class="text-sm mb-0">
                  <li><strong>Objectif du jour :</strong> Une barre de progression vous montre votre avancement vers l'objectif quotidien (50,000 FC)</li>
                  <li><strong>Graphique des ventes :</strong> Visualisez vos ventes heure par heure pour identifier vos pics d'activité</li>
                  <li><strong>Top articles :</strong> Voyez quels produits vous vendez le plus pour mieux conseiller vos clients</li>
                  <li><strong>Historique :</strong> Consultez vos 10 dernières ventes pour référence rapide</li>
                  <li><strong>Rafraîchissement :</strong> Les statistiques se mettent à jour automatiquement toutes les 2 minutes</li>
                </ul>
              </div>
            </div>

            <h6 class="mt-4">💡 Comment l'utiliser</h6>
            <div v-if="isCaissier">
              <ol class="text-sm">
                <li>Accédez au Dashboard depuis le menu <strong>"MON ESPACE"</strong></li>
                <li>Consultez vos <strong>4 statistiques</strong> en haut : Ventes, Montant, Articles, Panier moyen</li>
                <li>Vérifiez votre <strong>progression vers l'objectif</strong> du jour</li>
                <li>Analysez le <strong>graphique</strong> pour voir vos meilleures heures de vente</li>
                <li>Consultez votre <strong>Top 5</strong> des articles les plus vendus</li>
                <li>Vérifiez vos <strong>10 dernières ventes</strong> en bas de page</li>
              </ol>
              <div class="alert alert-info mt-3">
                <i class="fas fa-lightbulb me-2"></i>
                <strong>Astuce :</strong> Le Dashboard se rafraîchit automatiquement toutes les 2 minutes. 
                Vous pouvez aussi rafraîchir manuellement (F5) pour voir vos dernières ventes.
              </div>
            </div>
            <div v-else>
              <ol class="text-sm">
                <li>Cliquez sur <strong>"Dashboard"</strong> dans le menu latéral</li>
                <li>Consultez les statistiques affichées sur les cartes</li>
                <li>Analysez les graphiques pour identifier les tendances</li>
                <li v-if="isGestionnaire">Consultez les activités récentes de votre société</li>
                <li v-if="isGestionnaire">Vérifiez votre équipe dans le tableau en bas</li>
              </ol>
            </div>
          </div>
        </div>

        <!-- Point de Vente (Gestionnaires et Caissiers) -->
        <div id="point-vente" class="card mb-4" v-if="!isSuperAdmin">
          <div class="card-header pb-0">
            <h4 class="text-primary">
              <i class="fas fa-cash-register me-2"></i>
              Point de Vente
            </h4>
          </div>
          <div class="card-body">
            <!-- Message personnalisé pour les caissiers -->
            <div class="alert alert-primary" v-if="isCaissier">
              <h5 class="text-dark mb-2">
                <i class="fas fa-user-check me-2"></i>
                Bienvenue, Caissier !
              </h5>
              <p class="text-sm mb-0">
                Cette documentation est spécialement conçue pour vous aider à utiliser efficacement le 
                <strong>Point de Vente</strong>. Vous y trouverez toutes les informations nécessaires pour :
              </p>
              <ul class="text-sm mb-0">
                <li>Effectuer des ventes rapidement et sans erreur</li>
                <li>Générer des factures professionnelles</li>
                <li>Gérer les paiements clients</li>
                <li>Utiliser les fonctionnalités avancées (TVA, remises)</li>
              </ul>
            </div>

            <h6>🎯 Objectif</h6>
            <p class="text-sm">
              <span v-if="isCaissier">
                Le <strong>Point de Vente</strong> est votre outil principal de travail. Il vous permet d'enregistrer 
                les ventes en temps réel et de générer des factures pour vos clients.
              </span>
              <span v-else>
                Module de caisse pour enregistrer les ventes en temps réel et suivre les performances de vente.
              </span>
            </p>

            <h6 class="mt-4">📝 Comment effectuer une vente - Guide étape par étape</h6>
            <div class="card bg-light mb-3">
              <div class="card-body p-3">
                <ol class="text-sm mb-0">
                  <li class="mb-2">
                    <strong>Sélectionner le client</strong>
                    <p class="text-xs text-secondary mb-0">
                      Choisissez le client dans la liste déroulante. Si c'est un nouveau client, 
                      <span v-if="isGestionnaire">vous pouvez l'ajouter depuis le module "Clients"</span>
                      <span v-else>demandez à votre gestionnaire de le créer</span>.
                    </p>
                  </li>
                  <li class="mb-2">
                    <strong>Choisir le site de vente</strong>
                    <p class="text-xs text-secondary mb-0">
                      Sélectionnez le point de vente où la transaction a lieu.
                    </p>
                  </li>
                  <li class="mb-2">
                    <strong>Ajouter des articles au panier</strong>
                    <p class="text-xs text-secondary mb-0">
                      Sélectionnez chaque article et indiquez la quantité. Le système vérifie automatiquement 
                      la disponibilité en stock.
                    </p>
                  </li>
                  <li class="mb-2">
                    <strong>Modifier la quantité/TVA/Remise</strong>
                    <p class="text-xs text-secondary mb-0">
                      Vous pouvez modifier directement dans le panier :
                    </p>
                    <ul class="text-xs">
                      <li><strong>Quantité</strong> : Cliquez sur le champ et modifiez (min: 1, max: stock disponible)</li>
                      <li><strong>TVA</strong> : Par défaut 16%, modifiable selon besoin</li>
                      <li><strong>Remise</strong> : Appliquez une remise en % si nécessaire</li>
                    </ul>
                  </li>
                  <li class="mb-2">
                    <strong>Vérifier le montant total</strong>
                    <p class="text-xs text-secondary mb-0">
                      Le total s'affiche en <strong>Franc Congolais (FC)</strong> avec :
                    </p>
                    <ul class="text-xs">
                      <li>Sous-total HT (Hors Taxe)</li>
                      <li>Total des remises</li>
                      <li>Montant TVA</li>
                      <li><strong>Total TTC</strong> (Toutes Taxes Comprises) à encaisser</li>
                    </ul>
                  </li>
                  <li class="mb-2">
                    <strong>Choisir le mode de paiement</strong>
                    <p class="text-xs text-secondary mb-0">
                      Sélectionnez : ESPÈCES, MOBILE MONEY, CARTE BANCAIRE, VIREMENT, ou CHÈQUE
                    </p>
                  </li>
                  <li class="mb-0">
                    <strong>Valider la vente</strong>
                    <p class="text-xs text-secondary mb-0">
                      Cliquez sur <strong>"Valider la vente"</strong>. Une facture s'affiche automatiquement.
                    </p>
                  </li>
                </ol>
              </div>
            </div>

            <div class="alert alert-warning">
              <i class="fas fa-exclamation-triangle me-2"></i>
              <strong>Important :</strong> La vente décrémente automatiquement le stock. Vérifiez toujours 
              la disponibilité avant de valider. Le stock est mis à jour en temps réel.
            </div>

            <h6 class="mt-4">🧾 Facture professionnelle</h6>
            <div class="card bg-light mb-3">
              <div class="card-body p-3">
                <p class="text-sm mb-2">
                  Après validation, une <strong>facture complète</strong> s'affiche automatiquement avec :
                </p>
                <div class="row text-sm">
                  <div class="col-md-6">
                    <ul class="mb-0">
                      <li>Logo et nom de votre société</li>
                      <li>Informations du site</li>
                      <li>Identifiants fiscaux (RCCM, N° Impôt)</li>
                      <li>Adresse complète</li>
                    </ul>
                  </div>
                  <div class="col-md-6">
                    <ul class="mb-0">
                      <li>Informations du client</li>
                      <li>Détails des articles vendus</li>
                      <li>Calculs TVA et remises</li>
                      <li><strong>Votre nom comme vendeur</strong> 👤</li>
                    </ul>
                  </div>
                </div>
                <div class="alert alert-success mt-3 mb-0">
                  <p class="text-xs mb-2">
                    <i class="fas fa-print me-2"></i>
                    <strong>Imprimer :</strong> Cliquez sur "Imprimer" pour imprimer la facture
                  </p>
                  <p class="text-xs mb-0">
                    <i class="fas fa-file-pdf me-2"></i>
                    <strong>PDF :</strong> Cliquez sur "Imprimer" puis "Enregistrer en PDF" dans la fenêtre d'impression
                  </p>
                </div>
              </div>
            </div>

            <h6 class="mt-4" v-if="isCaissier">💡 Conseils pour les Caissiers</h6>
            <div class="alert alert-info" v-if="isCaissier">
              <ul class="text-sm mb-0">
                <li><strong>Vérifiez toujours</strong> le client et le site avant d'ajouter des articles</li>
                <li><strong>Contrôlez les quantités</strong> : Ne vendez pas plus que le stock disponible</li>
                <li><strong>Remises :</strong> Demandez l'autorisation de votre gestionnaire avant d'appliquer une remise importante</li>
                <li><strong>Mode de paiement :</strong> Sélectionnez le bon mode pour un suivi comptable correct</li>
                <li><strong>Facture :</strong> Vérifiez que toutes les informations sont correctes avant d'imprimer</li>
                <li><strong>En cas de doute :</strong> Consultez votre gestionnaire</li>
              </ul>
            </div>

            <h6 class="mt-4" v-if="isCaissier">⚡ Raccourcis et astuces</h6>
            <div class="card bg-light mb-3" v-if="isCaissier">
              <div class="card-body p-3">
                <div class="row text-sm">
                  <div class="col-md-6">
                    <p class="mb-2"><strong>🎯 Vente rapide :</strong></p>
                    <ol class="text-xs mb-0">
                      <li>Client → Site → Articles</li>
                      <li>Ajustez quantités si besoin</li>
                      <li>Mode paiement → Valider</li>
                      <li>Imprimez la facture</li>
                    </ol>
                  </div>
                  <div class="col-md-6">
                    <p class="mb-2"><strong>🔢 Calculs automatiques :</strong></p>
                    <ul class="text-xs mb-0">
                      <li>Prix unitaire × Quantité = Sous-total</li>
                      <li>Sous-total + TVA = Montant avec taxe</li>
                      <li>Montant avec taxe - Remise = Total</li>
                      <li>Tous les totaux en <strong>FC</strong></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <h6 class="mt-4" v-if="isGestionnaire">💰 Suivi des ventes (Gestionnaires)</h6>
            <ul class="text-sm" v-if="isGestionnaire">
              <li>Consultez le module <strong>Commandes</strong> pour voir l'historique</li>
              <li>Suivez les paiements dans le module <strong>Paiements</strong></li>
              <li>Analysez les performances dans le <strong>Dashboard</strong></li>
            </ul>

            <!-- Aide rapide pour caissiers -->
            <div class="card bg-gradient-warning mt-4" v-if="isCaissier">
              <div class="card-body p-3">
                <h6 class="text-white mb-3">
                  <i class="fas fa-question-circle me-2"></i>
                  Questions fréquentes des Caissiers
                </h6>
                <div class="accordion" id="faqCaissier">
                  <div class="accordion-item bg-transparent">
                    <h2 class="accordion-header">
                      <button class="accordion-button collapsed text-white bg-transparent" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
                        <strong>❓ Comment annuler un article ajouté par erreur ?</strong>
                      </button>
                    </h2>
                    <div id="faq1" class="accordion-collapse collapse" data-bs-parent="#faqCaissier">
                      <div class="accordion-body text-white text-sm">
                        Cliquez sur l'icône <strong>"Supprimer"</strong> (🗑️) à droite de la ligne de l'article dans le panier.
                      </div>
                    </div>
                  </div>
                  <div class="accordion-item bg-transparent mt-2">
                    <h2 class="accordion-header">
                      <button class="accordion-button collapsed text-white bg-transparent" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
                        <strong>❓ Que faire si le stock est insuffisant ?</strong>
                      </button>
                    </h2>
                    <div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqCaissier">
                      <div class="accordion-body text-white text-sm">
                        Le système vous bloque automatiquement. Contactez votre gestionnaire pour réapprovisionner le stock.
                      </div>
                    </div>
                  </div>
                  <div class="accordion-item bg-transparent mt-2">
                    <h2 class="accordion-header">
                      <button class="accordion-button collapsed text-white bg-transparent" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">
                        <strong>❓ Comment réimprimer une facture ?</strong>
                      </button>
                    </h2>
                    <div id="faq3" class="accordion-collapse collapse" data-bs-parent="#faqCaissier">
                      <div class="accordion-body text-white text-sm">
                        Après avoir validé la vente, la facture reste affichée. Cliquez sur "Imprimer" autant de fois que nécessaire. 
                        Si vous avez fermé la fenêtre, demandez à votre gestionnaire de consulter l'historique des ventes.
                      </div>
                    </div>
                  </div>
                  <div class="accordion-item bg-transparent mt-2">
                    <h2 class="accordion-header">
                      <button class="accordion-button collapsed text-white bg-transparent" type="button" data-bs-toggle="collapse" data-bs-target="#faq4">
                        <strong>❓ Puis-je modifier le prix d'un article ?</strong>
                      </button>
                    </h2>
                    <div id="faq4" class="accordion-collapse collapse" data-bs-parent="#faqCaissier">
                      <div class="accordion-body text-white text-sm">
                        Non, les prix sont définis par votre gestionnaire. Vous pouvez uniquement appliquer des remises (%). 
                        Pour modifier un prix, contactez votre gestionnaire.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Articles (Gestionnaires uniquement) -->
        <div id="articles" class="card mb-4" v-if="isGestionnaire">
          <div class="card-header pb-0">
            <h4 class="text-primary">
              <i class="fas fa-box me-2"></i>
              Articles - Catalogue Produits
            </h4>
          </div>
          <div class="card-body">
            <h6>🎯 Objectif</h6>
            <p class="text-sm">
              Gérer votre catalogue de produits et services disponibles à la vente.
            </p>

            <h6 class="mt-4">➕ Créer un nouvel article</h6>
            <ol class="text-sm">
              <li>Cliquez sur le bouton <strong>"Nouveau Article"</strong></li>
              <li>Remplissez les informations :
                <ul>
                  <li><strong>Nom</strong> : Nom du produit/service</li>
                  <li><strong>Description</strong> : Détails sur l'article</li>
                  <li><strong>Catégorie</strong> : Type de produit</li>
                  <li><strong>Prix unitaire</strong> : Prix en FC</li>
                  <li><strong>Unité</strong> : Pièce, Kg, Litre, etc.</li>
                </ul>
              </li>
              <li>Cliquez sur <strong>"Enregistrer"</strong></li>
            </ol>

            <h6 class="mt-4">✏️ Modifier un article</h6>
            <ol class="text-sm">
              <li>Cliquez sur l'icône <strong>"Modifier"</strong> (✏️) dans la liste</li>
              <li>Modifiez les informations nécessaires</li>
              <li>Cliquez sur <strong>"Enregistrer"</strong></li>
            </ol>

            <h6 class="mt-4">🗑️ Supprimer un article</h6>
            <div class="alert alert-danger">
              <i class="fas fa-exclamation-circle me-2"></i>
              <strong>Attention :</strong> Vous ne pouvez pas supprimer un article qui a des stocks actifs ou des ventes associées.
            </div>

            <h6 class="mt-4">🔍 Recherche et filtres</h6>
            <ul class="text-sm">
              <li>Utilisez la <strong>barre de recherche</strong> pour trouver rapidement un article</li>
              <li>Filtrez par <strong>catégorie</strong></li>
              <li>Triez par <strong>nom</strong> ou <strong>prix</strong></li>
            </ul>
          </div>
        </div>

        <!-- Stocks (Gestionnaires uniquement) -->
        <div id="stocks" class="card mb-4" v-if="isGestionnaire">
          <div class="card-header pb-0">
            <h4 class="text-primary">
              <i class="fas fa-warehouse me-2"></i>
              Stocks - Gestion de l'inventaire
            </h4>
          </div>
          <div class="card-body">
            <h6>🎯 Objectif</h6>
            <p class="text-sm">
              Suivre et gérer vos stocks d'articles par site (point de vente).
            </p>

            <h6 class="mt-4">➕ Ajouter du stock</h6>
            <ol class="text-sm">
              <li>Cliquez sur <strong>"Nouveau Stock"</strong></li>
              <li>Sélectionnez l'<strong>article</strong> à approvisionner</li>
              <li>Choisissez le <strong>site</strong> de destination</li>
              <li>Indiquez :
                <ul>
                  <li><strong>Quantité</strong> : Nombre d'unités</li>
                  <li><strong>Prix d'achat</strong> : Coût unitaire en FC</li>
                  <li><strong>Prix de vente</strong> : Prix public en FC</li>
                  <li><strong>Date de péremption</strong> (si applicable)</li>
                </ul>
              </li>
              <li>Le système calcule automatiquement la <strong>marge bénéficiaire</strong></li>
              <li>Cliquez sur <strong>"Enregistrer"</strong></li>
            </ol>

            <h6 class="mt-4">📊 Informations affichées</h6>
            <ul class="text-sm">
              <li><strong>N°</strong> : Numéro séquentiel (1, 2, 3...)</li>
              <li><strong>Article</strong> : Nom du produit</li>
              <li><strong>Site</strong> : Point de vente</li>
              <li><strong>Quantité disponible</strong></li>
              <li><strong>Prix d'achat</strong> en FC</li>
              <li><strong>Prix de vente</strong> en FC</li>
              <li><strong>Marge</strong> : Bénéfice par unité</li>
              <li><strong>Date de péremption</strong></li>
            </ul>

            <div class="alert alert-info">
              <i class="fas fa-info-circle me-2"></i>
              <strong>Note :</strong> Vous ne voyez que les stocks des sites appartenant à votre société.
            </div>

            <h6 class="mt-4">⚠️ Alertes de stock</h6>
            <ul class="text-sm">
              <li>Les stocks faibles sont mis en évidence en <span class="text-warning">orange</span></li>
              <li>Les stocks épuisés sont en <span class="text-danger">rouge</span></li>
              <li>Approvisionnez régulièrement pour éviter les ruptures</li>
            </ul>
          </div>
        </div>

        <!-- Clients (Gestionnaires uniquement) -->
        <div id="clients" class="card mb-4" v-if="isGestionnaire">
          <div class="card-header pb-0">
            <h4 class="text-primary">
              <i class="fas fa-users me-2"></i>
              Clients - Base de données clients
            </h4>
          </div>
          <div class="card-body">
            <h6>🎯 Objectif</h6>
            <p class="text-sm">
              Gérer vos clients et leurs informations de contact.
            </p>

            <h6 class="mt-4">➕ Ajouter un client</h6>
            <ol class="text-sm">
              <li>Cliquez sur <strong>"Nouveau Client"</strong></li>
              <li>Remplissez les informations obligatoires :
                <ul>
                  <li><strong>Nom</strong> et <strong>Prénom</strong></li>
                  <li><strong>Site</strong> : Point de vente principal du client</li>
                  <li><strong>Téléphone</strong> : Numéro de contact</li>
                </ul>
              </li>
              <li>Informations facultatives :
                <ul>
                  <li>Email</li>
                  <li>Genre (Masculin, Féminin, Non précisé)</li>
                  <li>Adresse complète (Province, Ville, Commune, Quartier, Avenue, N°)</li>
                  <li>Pièce d'identité</li>
                </ul>
              </li>
              <li>Cliquez sur <strong>"Enregistrer"</strong></li>
            </ol>

            <h6 class="mt-4">✏️ Modifier un client</h6>
            <ol class="text-sm">
              <li>Cliquez sur l'icône <strong>"Modifier"</strong> dans la liste</li>
              <li>Mettez à jour les informations</li>
              <li>Cliquez sur <strong>"Enregistrer"</strong></li>
            </ol>

            <h6 class="mt-4">🔍 Recherche de clients</h6>
            <ul class="text-sm">
              <li>Utilisez la barre de recherche pour trouver un client par nom, prénom ou téléphone</li>
              <li>Les clients sont automatiquement filtrés par votre société</li>
            </ul>

            <div class="alert alert-success">
              <i class="fas fa-check-circle me-2"></i>
              <strong>Astuce :</strong> Créez une fiche client complète pour faciliter le suivi et la fidélisation.
            </div>
          </div>
        </div>

        <!-- Commandes (Gestionnaires uniquement) -->
        <div id="commandes" class="card mb-4" v-if="isGestionnaire">
          <div class="card-header pb-0">
            <h4 class="text-primary">
              <i class="fas fa-shopping-cart me-2"></i>
              Commandes - Gestion des commandes
            </h4>
          </div>
          <div class="card-body">
            <h6>🎯 Objectif</h6>
            <p class="text-sm">
              Gérer les commandes clients de la création à la livraison.
            </p>

            <h6 class="mt-4">➕ Créer une commande</h6>
            <ol class="text-sm">
              <li>Cliquez sur <strong>"Nouvelle Commande"</strong></li>
              <li>Sélectionnez le <strong>client</strong></li>
              <li>Choisissez le <strong>site</strong></li>
              <li>Ajoutez les articles commandés avec quantités</li>
              <li>Le montant total se calcule automatiquement en FC</li>
              <li>Définissez la <strong>date de livraison</strong> prévue</li>
              <li>Cliquez sur <strong>"Enregistrer"</strong></li>
            </ol>

            <h6 class="mt-4">📋 Statuts de commande</h6>
            <div class="row">
              <div class="col-md-6">
                <ul class="text-sm">
                  <li><span class="badge bg-warning">En attente</span> - Commande créée</li>
                  <li><span class="badge bg-info">En préparation</span> - En cours</li>
                  <li><span class="badge bg-success">Livrée</span> - Terminée</li>
                  <li><span class="badge bg-danger">Annulée</span> - Annulée</li>
                </ul>
              </div>
            </div>

            <h6 class="mt-4">✏️ Modifier une commande</h6>
            <ul class="text-sm">
              <li>Cliquez sur une commande pour voir les détails</li>
              <li>Modifiez les quantités ou ajoutez des articles</li>
              <li>Changez le statut selon l'avancement</li>
            </ul>

            <div class="alert alert-warning">
              <i class="fas fa-exclamation-triangle me-2"></i>
              <strong>Attention :</strong> Une commande livrée ne peut plus être modifiée.
            </div>
          </div>
        </div>

        <!-- Réservations (Gestionnaires uniquement) -->
        <div id="reservations" class="card mb-4" v-if="isGestionnaire">
          <div class="card-header pb-0">
            <h4 class="text-primary">
              <i class="fas fa-calendar-check me-2"></i>
              Réservations - Gestion des réservations
            </h4>
          </div>
          <div class="card-body">
            <h6>🎯 Objectif</h6>
            <p class="text-sm">
              Gérer les réservations de produits ou services pour vos clients.
            </p>

            <h6 class="mt-4">➕ Créer une réservation</h6>
            <ol class="text-sm">
              <li>Cliquez sur <strong>"Nouvelle Réservation"</strong></li>
              <li>Sélectionnez le <strong>client</strong></li>
              <li>Choisissez le <strong>site</strong></li>
              <li>Sélectionnez les articles à réserver avec quantités</li>
              <li>Définissez :
                <ul>
                  <li><strong>Date de début</strong> de la réservation</li>
                  <li><strong>Date de fin</strong> prévue</li>
                </ul>
              </li>
              <li>Le montant total s'affiche en FC</li>
              <li>Cliquez sur <strong>"Enregistrer"</strong></li>
            </ol>

            <h6 class="mt-4">📊 Suivi des réservations</h6>
            <ul class="text-sm">
              <li>Consultez l'état de chaque réservation (Active, Terminée, Annulée)</li>
              <li>Visualisez les dates importantes</li>
              <li>Suivez les paiements associés</li>
            </ul>

            <div class="alert alert-info">
              <i class="fas fa-lightbulb me-2"></i>
              <strong>Astuce :</strong> Utilisez les réservations pour bloquer du stock sans le vendre immédiatement.
            </div>
          </div>
        </div>

        <!-- Paiements (Gestionnaires uniquement) -->
        <div id="paiements" class="card mb-4" v-if="isGestionnaire">
          <div class="card-header pb-0">
            <h4 class="text-primary">
              <i class="fas fa-credit-card me-2"></i>
              Paiements - Suivi financier
            </h4>
          </div>
          <div class="card-body">
            <h6>🎯 Objectif</h6>
            <p class="text-sm">
              Suivre tous les paiements reçus et gérer les encaissements.
            </p>

            <h6 class="mt-4">📋 Informations affichées</h6>
            <ul class="text-sm">
              <li><strong>Client</strong> : Qui a payé</li>
              <li><strong>Montant</strong> : En Franc Congolais (FC)</li>
              <li><strong>Mode de paiement</strong> :
                <ul>
                  <li>💵 Cash (Espèces)</li>
                  <li>📱 Mobile Money (Airtel, Vodacom, Orange)</li>
                  <li>💳 Carte bancaire</li>
                </ul>
              </li>
              <li><strong>Date</strong> : Date et heure du paiement</li>
              <li><strong>Statut</strong> : Payé, En attente, Échoué</li>
              <li><strong>Référence</strong> : N° de transaction</li>
            </ul>

            <h6 class="mt-4">💡 Bonnes pratiques</h6>
            <ol class="text-sm">
              <li>Vérifiez toujours le paiement avant de valider</li>
              <li>Pour Mobile Money, attendez la confirmation SMS</li>
              <li>Imprimez ou envoyez un reçu au client</li>
              <li>Rapprochez régulièrement avec votre caisse physique</li>
            </ol>

            <div class="alert alert-success">
              <i class="fas fa-chart-bar me-2"></i>
              <strong>Reporting :</strong> Utilisez le Dashboard pour visualiser vos revenus quotidiens, hebdomadaires et mensuels.
            </div>
          </div>
        </div>

        <!-- Sociétés (SuperAdmin uniquement) -->
        <div id="societes" class="card mb-4" v-if="isSuperAdmin">
          <div class="card-header pb-0">
            <h4 class="text-primary">
              <i class="fas fa-building me-2"></i>
              Sociétés - Gestion des entreprises
            </h4>
          </div>
          <div class="card-body">
            <h6>🎯 Objectif</h6>
            <p class="text-sm">
              Gérer toutes les sociétés clientes utilisant la plateforme Mombongo.
            </p>

            <h6 class="mt-4">➕ Créer une nouvelle société</h6>
            <ol class="text-sm">
              <li>Cliquez sur <strong>"Nouvelle Société"</strong></li>
              <li>Remplissez :
                <ul>
                  <li><strong>Nom de la société</strong></li>
                  <li><strong>Secteur d'activité</strong> (Commerce, Hôtellerie, Services, etc.)</li>
                  <li><strong>Email</strong> : Contact principal</li>
                  <li><strong>Téléphone</strong></li>
                  <li><strong>Adresse</strong> complète</li>
                  <li><strong>Logo</strong> : Chargez l'image de la société</li>
                </ul>
              </li>
              <li>Cliquez sur <strong>"Enregistrer"</strong></li>
            </ol>

            <h6 class="mt-4">📊 Informations affichées</h6>
            <ul class="text-sm">
              <li>Liste de toutes les sociétés</li>
              <li>Nombre de sites par société</li>
              <li>Nombre d'utilisateurs par société</li>
              <li>Statut (Actif/Inactif)</li>
            </ul>

            <div class="alert alert-warning">
              <i class="fas fa-shield-alt me-2"></i>
              <strong>Sécurité :</strong> Chaque société est isolée. Les données d'une société ne sont jamais visibles par une autre.
            </div>
          </div>
        </div>

        <!-- Sites (SuperAdmin uniquement) -->
        <div id="sites" class="card mb-4" v-if="isSuperAdmin">
          <div class="card-header pb-0">
            <h4 class="text-primary">
              <i class="fas fa-store me-2"></i>
              Sites - Gestion des points de vente
            </h4>
          </div>
          <div class="card-body">
            <h6>🎯 Objectif</h6>
            <p class="text-sm">
              Gérer les différents sites (points de vente, succursales, entrepôts) de chaque société.
            </p>

            <h6 class="mt-4">➕ Créer un nouveau site</h6>
            <ol class="text-sm">
              <li>Cliquez sur <strong>"Nouveau Site"</strong></li>
              <li>Sélectionnez la <strong>société</strong> propriétaire</li>
              <li>Remplissez :
                <ul>
                  <li><strong>Nom du site</strong> (ex: "Kansa Kinshasa Centre")</li>
                  <li><strong>Type</strong> : Magasin, Entrepôt, Showroom, etc.</li>
                  <li><strong>Adresse</strong> complète (Province, Ville, Commune, Quartier, Avenue, N°)</li>
                  <li><strong>Téléphone</strong> : Contact du site</li>
                  <li><strong>Responsable</strong> : Nom du gestionnaire</li>
                </ul>
              </li>
              <li>Cliquez sur <strong>"Enregistrer"</strong></li>
            </ol>

            <h6 class="mt-4">🔗 Liens avec les autres modules</h6>
            <ul class="text-sm">
              <li>Les <strong>stocks</strong> sont liés aux sites</li>
              <li>Les <strong>ventes</strong> sont effectuées depuis un site</li>
              <li>Les <strong>utilisateurs</strong> sont affectés à un site</li>
            </ul>

            <div class="alert alert-info">
              <i class="fas fa-sitemap me-2"></i>
              <strong>Hiérarchie :</strong> Société → Sites → Stocks/Ventes/Utilisateurs
            </div>
          </div>
        </div>

        <!-- Utilisateurs (SuperAdmin et Gestionnaires) -->
        <div id="utilisateurs" class="card mb-4" v-if="isSuperAdmin || isGestionnaire">
          <div class="card-header pb-0">
            <h4 class="text-primary">
              <i class="fas fa-user-cog me-2"></i>
              Utilisateurs - Gestion des accès
            </h4>
          </div>
          <div class="card-body">
            <h6>🎯 Objectif</h6>
            <p class="text-sm">
              Créer et gérer les comptes utilisateurs avec leurs rôles et permissions.
            </p>

            <h6 class="mt-4">➕ Créer un utilisateur</h6>
            <ol class="text-sm">
              <li>Cliquez sur <strong>"Nouvel Utilisateur"</strong></li>
              <li>Remplissez :
                <ul>
                  <li><strong>Nom</strong> et <strong>Prénom</strong></li>
                  <li><strong>Email</strong> : Identifiant de connexion</li>
                  <li><strong>Mot de passe</strong> : Créez un mot de passe sécurisé</li>
                  <li><strong>Téléphone</strong></li>
                  <li><strong>Rôle</strong> :
                    <ul>
                      <li>🔴 <strong>Super Administrateur</strong> : Accès total à toutes les sociétés</li>
                      <li>🟢 <strong>Gestionnaire</strong> : Gestion d'une société uniquement</li>
                    </ul>
                  </li>
                  <li><strong>Société</strong> : À quelle société appartient l'utilisateur</li>
                  <li><strong>Site</strong> : Site principal d'affectation</li>
                </ul>
              </li>
              <li>Cliquez sur <strong>"Enregistrer"</strong></li>
            </ol>

            <h6 class="mt-4">🔐 Rôles et permissions</h6>
            <div class="table-responsive">
              <table class="table table-sm text-sm">
                <thead>
                  <tr>
                    <th>Rôle</th>
                    <th>Permissions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Super Admin</strong></td>
                    <td>
                      ✅ Gestion sociétés<br>
                      ✅ Gestion sites<br>
                      ✅ Gestion utilisateurs<br>
                      ❌ Pas d'accès aux ventes/stocks
                    </td>
                  </tr>
                  <tr>
                    <td><strong>Gestionnaire</strong></td>
                    <td>
                      ✅ Ventes et Point de Vente<br>
                      ✅ Articles et Stocks<br>
                      ✅ Clients et Commandes<br>
                      ✅ Réservations et Paiements<br>
                      ❌ Pas d'accès admin (sociétés/utilisateurs)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="alert alert-danger">
              <i class="fas fa-lock me-2"></i>
              <strong>Sécurité :</strong>
              <ul class="mb-0 mt-2 text-sm">
                <li>Ne partagez jamais vos identifiants</li>
                <li>Utilisez des mots de passe forts (min. 8 caractères)</li>
                <li>Désactivez les comptes des employés qui quittent l'entreprise</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Bonnes pratiques générales -->
        <div class="card mb-4">
          <div class="card-header pb-0 bg-gradient-primary">
            <h4 class="text-white mb-0">
              <i class="fas fa-lightbulb me-2"></i>
              Bonnes pratiques générales
            </h4>
          </div>
          <div class="card-body">
            <div class="row">
              <div class="col-md-6">
                <h6>💾 Sauvegarde des données</h6>
                <ul class="text-sm">
                  <li>Toutes les données sont sauvegardées automatiquement</li>
                  <li>Vérifiez toujours vos saisies avant de valider</li>
                  <li>Les modifications sont enregistrées en temps réel</li>
                </ul>

                <h6 class="mt-4">🔍 Recherche et filtres</h6>
                <ul class="text-sm">
                  <li>Utilisez la barre de recherche pour trouver rapidement</li>
                  <li>Les données sont filtrées par votre société automatiquement</li>
                  <li>Triez les colonnes en cliquant sur les en-têtes</li>
                </ul>
              </div>

              <div class="col-md-6">
                <h6>💰 Devises</h6>
                <ul class="text-sm">
                  <li>Tous les montants sont en <strong>Franc Congolais (FC)</strong></li>
                  <li>Format : 1 000 FC, 50 000 FC, etc.</li>
                  <li>Pas de virgules pour les centimes</li>
                </ul>

                <h6 class="mt-4">📱 Support technique</h6>
                <ul class="text-sm">
                  <li>📧 Email : <a href="mailto:contact@kansaconsulting.com" class="text-primary">contact@kansaconsulting.com</a></li>
                  <li>📞 Téléphone : +243 89 65 58 249</li>
                  <li>🌐 Site web : <a href="https://kansaconsulting.com" target="_blank" class="text-primary">kansaconsulting.com</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer de documentation -->
        <div class="card bg-gradient-dark">
          <div class="card-body text-center">
            <h5 class="text-white mb-3">
              <i class="fas fa-hands-helping me-2"></i>
              <span v-if="isCaissier">Besoin d'aide avec une vente ?</span>
              <span v-else>Besoin d'aide supplémentaire ?</span>
            </h5>
            <p class="text-white text-sm mb-4">
              <span v-if="isCaissier">
                En cas de difficulté, contactez d'abord votre <strong>gestionnaire de site</strong>. 
                Pour un support technique, contactez Kansa Business.
              </span>
              <span v-else>
                Notre équipe Kansa Business est là pour vous accompagner dans l'utilisation de Mombongo
              </span>
            </p>
            <div class="d-flex gap-2 justify-content-center flex-wrap">
              <a
                href="https://kansaconsulting.com/#services"
                target="_blank"
                class="btn btn-primary btn-sm"
              >
                <i class="fas fa-book me-2"></i>
                Services
              </a>
              <a
                href="https://kansaconsulting.com/#contact"
                target="_blank"
                class="btn btn-info btn-sm"
              >
                <i class="fas fa-envelope me-2"></i>
                Nous contacter
              </a>
              <a
                href="tel:+243896558249"
                class="btn btn-success btn-sm"
              >
                <i class="fas fa-phone me-2"></i>
                +243 89 65 58 249
              </a>
            </div>
            <p class="text-white text-xs mt-4 mb-0">
              © {{ new Date().getFullYear() }} Mombongo - Développé avec ❤️ par 
              <a href="https://kansaconsulting.com" target="_blank" class="text-white font-weight-bold">Kansa Business</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.list-group-item {
  transition: all 0.2s ease-in-out;
  cursor: pointer;
  border-radius: 0.5rem;
}

.list-group-item:hover {
  background-color: #f8f9fa;
  transform: translateX(5px);
}

.list-group-item.bg-gradient-primary:hover {
  transform: translateX(5px);
  box-shadow: 0 4px 6px rgba(21, 101, 192, 0.3);
}

h6 {
  color: #344767;
  font-weight: 600;
  margin-top: 1rem;
}

.card {
  scroll-margin-top: 100px;
}

.gap-2 {
  gap: 0.5rem;
}
</style>


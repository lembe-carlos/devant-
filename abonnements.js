// ═══════════════════════════════════════════════════════
//  SuperMarché CM — abonnements.js
//  4 Plans : Starter / Pro / Business / Super Business
// ═══════════════════════════════════════════════════════

// ── Pages par plan ──
var PAGES_PAR_PLAN = {

  // STARTER — Gestion de base du supermarché
  starter: [
    'dashboard', 'supermarches', 'produits', 'achats',
    'commandes', 'ventes', 'employes', 'fournisseurs',
    'livraison', 'confidentialite', 'faq', 'parametres',
    'livraisons-admin', 'livreurs', 'livraisons-livreur',
    'retours'
  ],

  // PRO — + Services réservables
  pro: [
    'dashboard', 'supermarches', 'produits', 'achats',
    'commandes', 'ventes', 'employes', 'fournisseurs',
    'livraison', 'confidentialite', 'faq', 'parametres',
    'livraisons-admin', 'livreurs', 'livraisons-livreur',
    'retours', 'rapports', 'stats-clients', 'fidelite',
    'promotions', 'ia',
    'coiffure', 'pressing', 'automobile',
    'menuiserie', 'meubles', 'education',
    'vue-coiffeur', 'vue-blanchisseur', 'vue-mecanicien', 'vue-menuisier'
  ],

  // BUSINESS — + Secteurs lourds
  business: [
    'dashboard', 'supermarches', 'produits', 'achats',
    'commandes', 'ventes', 'employes', 'fournisseurs',
    'livraison', 'confidentialite', 'faq', 'parametres',
    'livraisons-admin', 'livreurs', 'livraisons-livreur',
    'retours', 'rapports', 'stats-clients', 'fidelite',
    'promotions', 'ia', 'reseaux',
    'coiffure', 'pressing', 'automobile',
    'menuiserie', 'meubles', 'education',
    'vue-coiffeur', 'vue-blanchisseur', 'vue-mecanicien', 'vue-menuisier',
    'restauration', 'sante', 'btp', 'energie', 'agriculture'
  ],

  // SUPER BUSINESS — Tout inclus
  super_business: [
    'dashboard', 'supermarches', 'produits', 'achats',
    'commandes', 'ventes', 'employes', 'fournisseurs',
    'livraison', 'confidentialite', 'faq', 'parametres',
    'livraisons-admin', 'livreurs', 'livraisons-livreur',
    'retours', 'rapports', 'stats-clients', 'fidelite',
    'promotions', 'ia', 'reseaux', 'utilisateurs', 'invitations',
    'coiffure', 'pressing', 'automobile',
    'menuiserie', 'meubles', 'education',
    'vue-coiffeur', 'vue-blanchisseur', 'vue-mecanicien', 'vue-menuisier',
    'restauration', 'sante', 'btp', 'energie', 'agriculture',
    'logistique', 'immobilier', 'abonnements'
  ]
};

// ── Définition des 4 plans ──
var PLANS_ABONNEMENT = [
  {
    id: 'starter',
    nom: 'Starter',
    prix: 5000,
    couleur: '#3b82f6',
    badge: 'Démarrage',
    description: 'Idéal pour un petit commerce',
    fonctionnalites: [
      '1 supermarché',
      "Jusqu'à 100 produits",
      'Commandes & ventes',
      'Gestion employés',
      'SMS notifications',
      'Support standard'
    ],
    modules: ['Produits', 'Ventes', 'Commandes', 'Employés', 'Livraisons'],
    limites: { supermarches: 1, produits: 100, ia: false }
  },
  {
    id: 'pro',
    nom: 'Pro',
    prix: 15000,
    couleur: '#007A3D',
    badge: 'Populaire',
    description: 'Pour les commerces en croissance',
    fonctionnalites: [
      '3 supermarchés',
      'Produits illimités',
      'Assistant IA inclus',
      'Rapports & statistiques',
      'Coiffure, Pressing, Auto',
      'Menuiserie, Meubles, Éducation',
      'SMS illimités',
      'Support prioritaire'
    ],
    modules: ['Tout Starter', 'Coiffure', 'Pressing', 'Automobile', 'Menuiserie', 'Meubles', 'Education', 'IA', 'Rapports'],
    limites: { supermarches: 3, produits: -1, ia: true }
  },
  {
    id: 'business',
    nom: 'Business',
    prix: 35000,
    couleur: '#CE1126',
    badge: 'Recommandé',
    description: 'Pour les grandes structures',
    fonctionnalites: [
      'Supermarchés illimités',
      'Tous modules Pro inclus',
      'Restauration & Food',
      'Santé & Médical',
      'BTP & Construction',
      'Énergie & Solaire',
      'Agriculture & Élevage',
      'Export CSV avancé',
      'Support dédié 24h/7j'
    ],
    modules: ['Tout Pro', 'Restauration', 'Santé', 'BTP', 'Énergie', 'Agriculture'],
    limites: { supermarches: -1, produits: -1, ia: true }
  },
  {
    id: 'super_business',
    nom: 'Super Business',
    prix: 75000,
    couleur: '#FCD116',
    couleur_texte: '#1A1A1A',
    badge: 'Tout inclus',
    description: 'La plateforme nationale complète',
    fonctionnalites: [
      'Tout Business inclus',
      'Logistique inter-villes',
      'Immobilier & Hébergement',
      'Gestion multi-gérants',
      'Codes d\'invitation illimités',
      'Tableau de bord global',
      'API & intégrations',
      'Account manager dédié',
      'Personnalisation complète'
    ],
    modules: ['Tout Business', 'Logistique', 'Immobilier', 'Multi-gérants', 'Invitations illimitées'],
    limites: { supermarches: -1, produits: -1, ia: true }
  }
];

// ── Données abonnements ──
var ABONNEMENTS = [];

function initAbonnements() {
  try {
    var saved = JSON.parse(localStorage.getItem('sm_abonnements') || '[]');
    if (saved) ABONNEMENTS = saved;
  } catch(e) { ABONNEMENTS = []; }
}

function saveAbonnements() {
  try { localStorage.setItem('sm_abonnements', JSON.stringify(ABONNEMENTS)); } catch(e) {}
}

function getAbonnementGerant(email) {
  if (!email) return null;
  return ABONNEMENTS.find(function(a) {
    return a.email.toLowerCase() === email.toLowerCase();
  }) || null;
}

function abonnementActif(email) {
  if (!email) return false;
  var user = typeof currentUser !== 'undefined' ? currentUser : null;
  if (user && user.role === 'administrateur') return true;
  var abo = getAbonnementGerant(email);
  if (!abo || abo.statut === 'suspendu') return false;
  return new Date(abo.expiration) >= new Date();
}

// ── Vérifier si une page est accessible selon le plan ──
function pageAccessiblePourPlan(page, planId) {
  if (!planId) return false;
  var pages = PAGES_PAR_PLAN[planId] || [];
  return pages.indexOf(page) !== -1;
}

// ── Vérifier accès page pour le gérant connecté ──
function gerantPeutAccederPage(page) {
  if (!currentUser) return false;
  if (currentUser.role === 'administrateur') return true;
  var abo = getAbonnementGerant(currentUser.email);
  if (!abo || abo.statut === 'suspendu') return false;
  if (new Date(abo.expiration) < new Date()) return false;
  return pageAccessiblePourPlan(page, abo.plan);
}

// ── Activer/Renouveler un abonnement ──
function activerAbonnement(email, planId, mois) {
  mois = mois || 1;
  var abo = getAbonnementGerant(email);
  var debut = new Date();
  var expiration = new Date();
  expiration.setMonth(expiration.getMonth() + mois);

  if (abo) {
    abo.plan       = planId;
    abo.statut     = 'actif';
    abo.debut      = debut.toISOString();
    abo.expiration = expiration.toISOString();
    abo.mois       = mois;
  } else {
    ABONNEMENTS.push({
      email:      email,
      plan:       planId,
      statut:     'actif',
      debut:      debut.toISOString(),
      expiration: expiration.toISOString(),
      mois:       mois
    });
  }
  saveAbonnements();
}

function suspendreAbonnement(email) {
  var abo = getAbonnementGerant(email);
  if (abo) { abo.statut = 'suspendu'; saveAbonnements(); }
}

// ── Vérifier expiration et bloquer si nécessaire ──
function verifierEtBloquerSiExpire(user) {
  if (!user || user.role === 'administrateur') return false;
  var abo = getAbonnementGerant(user.email);

  // Pas d'abonnement du tout
  if (!abo) {
    afficherBlocageAbonnement(user, 'Aucun abonnement actif');
    return true;
  }

  // Suspendu
  if (abo.statut === 'suspendu') {
    afficherBlocageAbonnement(user, 'Abonnement suspendu');
    return true;
  }

  // Expiré
  if (new Date(abo.expiration) < new Date()) {
    afficherBlocageAbonnement(user, 'Abonnement expiré');
    return true;
  }

  // Alerte expiration dans 5 jours
  var joursRestants = Math.floor((new Date(abo.expiration) - new Date()) / (1000*60*60*24));
  if (joursRestants <= 5) {
    toast('Votre abonnement expire dans ' + joursRestants + ' jour(s) !', 'warning');
  }

  return false;
}

// ── Écran de blocage modernisé ──
function afficherBlocageAbonnement(user, raison) {
  var app = document.getElementById('app');
  if (!app) return;

  var html = '<div style="min-height:100vh;background:linear-gradient(135deg,#007A3D,#005a2c);display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box">'
    + '<div style="background:#fff;border-radius:24px;padding:32px;max-width:600px;width:100%;box-shadow:0 20px 60px rgba(0,0,0,.3)">'

    // Logo + titre
    + '<div style="text-align:center;margin-bottom:24px">'
    + '<div style="font-size:28px;font-weight:900;color:#007A3D;margin-bottom:4px">SuperMarché CM</div>'
    + '<div style="font-size:13px;color:#999">Plateforme nationale camerounaise</div>'
    + '</div>'

    // Message blocage
    + '<div style="background:#fee2e2;border:2px solid #CE1126;border-radius:14px;padding:16px;text-align:center;margin-bottom:24px">'
    + '<div style="font-size:32px;margin-bottom:8px"><img src="https://img.icons8.com/ios/32/CE1126/lock-2.png" alt="Bloque" style="width:32px;height:32px"></div>'
    + '<div style="font-weight:800;font-size:16px;color:#CE1126;margin-bottom:4px">Accès bloqué</div>'
    + '<div style="font-size:13px;color:#CE1126">' + raison + ' — Bonjour ' + (user.email || '') + '</div>'
    + '</div>'

    // Les 4 plans
    + '<div style="font-weight:700;font-size:14px;color:#111;margin-bottom:14px;text-align:center">Choisissez votre plan</div>'
    + '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-bottom:20px">'
    + PLANS_ABONNEMENT.map(function(plan) {
        var couleurTexte = plan.couleur_texte || '#fff';
        return '<div style="border:2px solid ' + plan.couleur + ';border-radius:14px;padding:14px;cursor:pointer;position:relative" onclick="demanderUpgrade(\'' + plan.id + '\')">'
          + '<div style="position:absolute;top:-10px;left:50%;transform:translateX(-50%);background:' + plan.couleur + ';color:' + couleurTexte + ';font-size:10px;font-weight:700;padding:2px 10px;border-radius:20px;white-space:nowrap">' + plan.badge + '</div>'
          + '<div style="font-weight:800;font-size:15px;color:' + plan.couleur + ';margin-bottom:2px;margin-top:4px">' + plan.nom + '</div>'
          + '<div style="font-size:18px;font-weight:900;color:#111;margin-bottom:6px">' + plan.prix.toLocaleString('fr-FR') + ' <span style="font-size:11px;font-weight:400;color:#999">FCFA/mois</span></div>'
          + '<div style="font-size:11px;color:#555;margin-bottom:8px">' + plan.description + '</div>'
          + plan.modules.slice(0,3).map(function(m){
              return '<div style="font-size:10px;color:#007A3D;padding:1px 0"><img src="https://img.icons8.com/ios/10/007A3D/checkmark.png" style="width:8px;height:8px;vertical-align:middle"> ' + m + '</div>';
            }).join('')
          + (plan.modules.length > 3 ? '<div style="font-size:10px;color:#999">+' + (plan.modules.length-3) + ' modules...</div>' : '')
          + '<button style="width:100%;margin-top:8px;background:' + plan.couleur + ';color:' + couleurTexte + ';border:none;padding:7px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer">Activer ' + plan.nom + '</button>'
          + '</div>';
      }).join('')
    + '</div>'

    // Bouton WhatsApp
    + '<a href="https://wa.me/237683392268?text=' + encodeURIComponent('Bonjour, je voudrais activer un abonnement SuperMarché CM pour ' + (user.email||'') + '. Merci !') + '" target="_blank" style="display:block;background:#25D366;color:#fff;text-align:center;padding:14px;border-radius:12px;font-weight:700;font-size:14px;text-decoration:none;margin-bottom:12px">'
    + '<img src="https://img.icons8.com/ios/18/ffffff/whatsapp.png" alt="WA" style="width:16px;height:16px;vertical-align:middle;margin-right:6px"> Contacter l\'admin via WhatsApp'
    + '</a>'

    // Se déconnecter
    + '<div style="text-align:center">'
    + '<button onclick="seDeconnecter()" style="background:none;border:none;color:#999;font-size:12px;cursor:pointer;text-decoration:underline">Se déconnecter</button>'
    + '</div>'
    + '</div></div>';

  app.innerHTML = html;
}

// ── Demander upgrade via WhatsApp ──
function demanderUpgrade(planId) {
  var plan = PLANS_ABONNEMENT.find(function(p){ return p.id === planId; });
  if (!plan) return;
  var email = currentUser ? currentUser.email : '';
  var msg = 'Bonjour, je souhaite activer le plan ' + plan.nom + ' (' + plan.prix.toLocaleString('fr-FR') + ' FCFA/mois) pour mon compte SuperMarché CM : ' + email + '. Merci !';
  window.open('https://wa.me/237683392268?text=' + encodeURIComponent(msg), '_blank');
}

// ── Render interface admin abonnements ──
function renderAbonnements() {
  var zone = document.getElementById('page-abonnements');
  if (!zone) return;

  // Stats
  var stats = document.getElementById('abo-stats');
  if (stats) {
    var actifs    = ABONNEMENTS.filter(function(a){ return a.statut==='actif' && new Date(a.expiration)>=new Date(); }).length;
    var expires   = ABONNEMENTS.filter(function(a){ return new Date(a.expiration)<new Date(); }).length;
    var suspendus = ABONNEMENTS.filter(function(a){ return a.statut==='suspendu'; }).length;
    var revenu    = ABONNEMENTS.filter(function(a){ return a.statut==='actif'; }).reduce(function(s,a){
      var plan = PLANS_ABONNEMENT.find(function(p){ return p.id===a.plan; });
      return s + (plan ? plan.prix : 0);
    }, 0);
    stats.innerHTML = '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:20px">'
      + '<div class="cd" style="text-align:center"><div style="font-size:28px;font-weight:800;color:#007A3D">'+actifs+'</div><div style="font-size:12px;color:#666">Abonnements actifs</div></div>'
      + '<div class="cd" style="text-align:center"><div style="font-size:28px;font-weight:800;color:#CE1126">'+expires+'</div><div style="font-size:12px;color:#666">Expirés</div></div>'
      + '<div class="cd" style="text-align:center"><div style="font-size:28px;font-weight:800;color:#f59e0b">'+suspendus+'</div><div style="font-size:12px;color:#666">Suspendus</div></div>'
      + '<div class="cd" style="text-align:center"><div style="font-size:22px;font-weight:800;color:#007A3D">'+(revenu>=1000?Math.round(revenu/1000)+'K':revenu.toLocaleString('fr-FR'))+'</div><div style="font-size:12px;color:#666">Revenu mensuel FCFA</div></div>'
      + '</div>';
  }

  // Tableau des plans
  var plans_zone = document.getElementById('abo-plans');
  if (plans_zone) {
    plans_zone.innerHTML = '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px;margin-bottom:20px">'
      + PLANS_ABONNEMENT.map(function(plan) {
          var couleurTexte = plan.couleur_texte || '#fff';
          var nb = ABONNEMENTS.filter(function(a){ return a.plan===plan.id && a.statut==='actif' && new Date(a.expiration)>=new Date(); }).length;
          return '<div style="border:2px solid '+plan.couleur+';border-radius:16px;padding:16px;position:relative">'
            + '<div style="position:absolute;top:-11px;left:16px;background:'+plan.couleur+';color:'+couleurTexte+';font-size:10px;font-weight:700;padding:2px 12px;border-radius:20px">'+plan.badge+'</div>'
            + '<div style="font-weight:800;font-size:16px;color:'+plan.couleur+';margin-top:6px">'+plan.nom+'</div>'
            + '<div style="font-size:20px;font-weight:800;margin:4px 0">'+plan.prix.toLocaleString('fr-FR')+' <span style="font-size:11px;font-weight:400;color:#999">FCFA/mois</span></div>'
            + '<div style="font-size:12px;color:#555;margin-bottom:8px">'+plan.description+'</div>'
            + '<div style="background:'+plan.couleur+'22;border-radius:8px;padding:6px 10px;font-size:11px;font-weight:700;color:'+plan.couleur+';text-align:center">'+nb+' gérant(s) actif(s)</div>'
            + '<div style="margin-top:10px">'
            + plan.fonctionnalites.map(function(f){
                return '<div style="font-size:11px;color:#555;padding:2px 0"><img src="https://img.icons8.com/ios/10/007A3D/checkmark.png" style="width:9px;height:9px;vertical-align:middle"> '+f+'</div>';
              }).join('')
            + '</div></div>';
        }).join('')
      + '</div>';
  }

  // Tableau des gérants
  renderTableauGerants();
}

function renderTableauGerants() {
  var liste = document.getElementById('abo-gerants-liste');
  if (!liste) return;

  // Récupérer tous les gérants depuis sm_accounts
  var accounts = [];
  try { accounts = JSON.parse(localStorage.getItem('sm_accounts') || '[]'); } catch(e) {}
  var gerants = accounts.filter(function(a){ return a.role === 'gerant'; });

  if (gerants.length === 0) {
    liste.innerHTML = '<p style="text-align:center;color:#999;padding:20px">Aucun gérant enregistré</p>';
    return;
  }

  liste.innerHTML = '<table style="width:100%;border-collapse:collapse;font-size:13px">'
    + '<tr style="background:#007A3D;color:#fff">'
    + '<th style="padding:10px;text-align:left">Gérant</th>'
    + '<th style="padding:10px;text-align:left">Plan</th>'
    + '<th style="padding:10px;text-align:center">Statut</th>'
    + '<th style="padding:10px;text-align:center">Expiration</th>'
    + '<th style="padding:10px;text-align:center">Modules</th>'
    + '<th style="padding:10px;text-align:center">Actions</th>'
    + '</tr>'
    + gerants.map(function(g, i) {
        var abo = getAbonnementGerant(g.email);
        var plan = abo ? PLANS_ABONNEMENT.find(function(p){ return p.id===abo.plan; }) : null;
        var actif = abo && abo.statut==='actif' && new Date(abo.expiration)>=new Date();
        var joursR = abo ? Math.floor((new Date(abo.expiration)-new Date())/(1000*60*60*24)) : 0;
        var nbModules = abo ? (PAGES_PAR_PLAN[abo.plan]||[]).length : 0;
        var bg = i%2===0 ? '#fff' : '#f9fafb';
        return '<tr style="background:'+bg+'">'
          + '<td style="padding:10px;font-weight:600">'+g.email+'</td>'
          + '<td style="padding:10px">'+(plan?'<span style="font-weight:700;color:'+plan.couleur+'">'+plan.nom+'</span>':'<span style="color:#999">Aucun</span>')+'</td>'
          + '<td style="padding:10px;text-align:center">'
          + (actif
              ? '<span style="background:#dcfce7;color:#007A3D;padding:3px 12px;border-radius:20px;font-size:11px;font-weight:700">Actif</span>'
              : abo && abo.statut==='suspendu'
                ? '<span style="background:#fef3c7;color:#f59e0b;padding:3px 12px;border-radius:20px;font-size:11px;font-weight:700">Suspendu</span>'
                : '<span style="background:#fee2e2;color:#CE1126;padding:3px 12px;border-radius:20px;font-size:11px;font-weight:700">Inactif</span>')
          + '</td>'
          + '<td style="padding:10px;text-align:center;font-size:12px">'
          + (abo ? (actif ? '<span style="color:'+(joursR<=5?'#CE1126':'#007A3D')+';font-weight:700">'+joursR+'j</span>' : 'Expiré') : '—')
          + '</td>'
          + '<td style="padding:10px;text-align:center"><span style="background:#e0f2fe;color:#0369a1;padding:2px 8px;border-radius:12px;font-size:11px;font-weight:700">'+nbModules+' pages</span></td>'
          + '<td style="padding:10px;text-align:center">'
          + '<button class="btn bp bsm" onclick="ouvrirModalAbo(\''+g.email+'\')" style="margin-right:4px">Gérer</button>'
          + (actif ? '<button class="btn bd bsm" onclick="suspendreAbonnement(\''+g.email+'\');renderAbonnements()">Suspendre</button>' : '')
          + '</td>'
          + '</tr>';
      }).join('')
    + '</table>';
}

function ouvrirModalAbo(email) {
  var el = document.getElementById('m-abo-email');
  if (el) el.value = email;
  // Pré-sélectionner le plan actuel
  var abo = getAbonnementGerant(email);
  var selPlan = document.getElementById('m-abo-plan');
  if (selPlan && abo) selPlan.value = abo.plan;
  // Afficher les modules du plan sélectionné
  renderModulesPlan();
  openM('m-abo');
}

function renderModulesPlan() {
  var planId = (document.getElementById('m-abo-plan')||{}).value || '';
  var zone = document.getElementById('m-abo-modules');
  if (!zone) return;
  if (!planId) { zone.innerHTML = ''; return; }
  var pages = PAGES_PAR_PLAN[planId] || [];
  var plan = PLANS_ABONNEMENT.find(function(p){ return p.id===planId; });
  zone.innerHTML = '<div style="margin-top:10px;background:#f0faf5;border-radius:10px;padding:12px">'
    + '<div style="font-size:12px;font-weight:700;color:#007A3D;margin-bottom:8px">Modules inclus dans ' + (plan?plan.nom:'') + ' (' + pages.length + ' pages) :</div>'
    + (plan ? plan.fonctionnalites.map(function(f){
        return '<div style="font-size:11px;color:#555;padding:2px 0"><img src="https://img.icons8.com/ios/10/007A3D/checkmark.png" style="width:9px;height:9px;vertical-align:middle"> '+f+'</div>';
      }).join('') : '')
    + '<div style="margin-top:8px;font-size:11px;font-weight:700;color:#007A3D">'+(plan?plan.prix.toLocaleString('fr-FR')+' FCFA/mois':'')+'</div>'
    + '</div>';
}

function confirmerActivationAbo() {
  var email  = (document.getElementById('m-abo-email') || {}).value || '';
  var planId = (document.getElementById('m-abo-plan')  || {}).value || '';
  var mois   = parseInt((document.getElementById('m-abo-mois') || {}).value) || 1;
  if (!email)  { toast('Email requis', 'warning'); return; }
  if (!planId) { toast('Sélectionnez un plan', 'warning'); return; }
  activerAbonnement(email, planId, mois);
  closeM('m-abo');
  renderAbonnements();
  var plan = PLANS_ABONNEMENT.find(function(p){ return p.id===planId; });
  toast('Abonnement ' + (plan?plan.nom:'') + ' activé pour ' + email, 'success');
  addNotif('Abonnement activé : ' + email + ' — Plan ' + (plan?plan.nom:''), 'green');
}


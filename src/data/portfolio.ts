export interface ExperienceDetails {
  context: string;
  objectives: string[];
  missions: string[];
  features: string[];
  architecture?: { layer: string; tech: string; role: string }[];
  methodology?: string;
  challenges?: { problem: string; solution: string }[];
  results: string[];
  skillsLearned: string[];
  screenshots?: { src: string; caption: string }[];
  videos?: { src: string; caption: string }[];
  links?: { label: string; url: string }[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  stack: string[];
  details?: ExperienceDetails;
}

export interface Project {
  name: string;
  year: string;
  category: string;
  description: string;
  details: string[];
  stack: string[];
  github: string;
  liveUrl?: string;
  demoVideo?: { src: string; caption: string };
  accent: string;
}

export interface Skill {
  name: string;
  icon?: string;
}

export const profile = {
  name: 'Jawher Macherki',
  title: 'Étudiant en ingénierie informatique | Développeur Full Stack et Mobile',
  email: 'jawhermacherki10@gmail.com',
  phone: '+216 29 707 182',
  linkedin: 'https://www.linkedin.com/in/jawher-macherki-8b69a3292/',
  github: 'https://github.com/macherkiJawher',
  location: 'Mahdia, Tunisie',
  bio: "Étudiant en 3e année du cycle ingénieur en informatique à ESPRIT, spécialisé en développement Full Stack et intéressé par l'intelligence artificielle et les architectures logicielles modernes. À la recherche d'un stage de PFE pour contribuer à la conception et au développement de solutions innovantes.",
};

export const skills: { category: string; items: Skill[] }[] = [
  { category: 'Langages', items: ['JavaScript', 'TypeScript', 'Java', 'Python', 'PHP', 'HTML / CSS', 'C'].map((name) => ({ name })) },
  { category: 'Frameworks', items: ['ReactJS', 'Angular', 'Spring Boot', 'NestJS', 'Laravel', 'Symfony', 'Flutter', 'Django', '.NET'].map((name) => ({ name })) },
  { category: 'DevOps & Cloud', items: ['Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'SonarQube', 'Grafana', 'GitHub Webhooks'].map((name) => ({ name })) },
  { category: 'Bases de données', items: ['MySQL', 'PostgreSQL', 'MongoDB'].map((name) => ({ name })) },
  { category: 'Systèmes', items: [{ name: 'Linux (Ubuntu)' }] },
];

export const experiences: Experience[] = [
  {
    id: 'experience-imotion',
    company: 'i-Motion Club', role: "Stage d'été", period: 'Juil. – Sept. 2026', location: 'Tunis (Ennasr)',
    description: "Conception d'une plateforme web de gestion des formations : catalogue, sessions, inscriptions, suivi des paiements et espaces participant/administrateur. Développement de deux assistants IA : un assistant public pour guider les visiteurs et un assistant analytique pour accompagner la prise de décision.",
    stack: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'GitHub'],
    details: {
      context: "i-Motion Academy, centre de formation du réseau i-Motion Club Tunisia, gérait ses formations, inscriptions et paiements au moyen d'outils distincts et d'échanges manuels. Les données étaient dispersées et le suivi des places, des soldes et des dossiers manquait de centralisation.",
      objectives: [
        'Centraliser la présentation des formations et la gestion des sessions.',
        'Permettre les inscriptions en ligne et le suivi des participants.',
        'Faciliter le suivi des paiements, y compris partiels, et des reçus.',
        'Fournir des espaces adaptés aux participants et aux administrateurs.',
        "Intégrer des fonctions d'assistance basées sur l'intelligence artificielle.",
      ],
      missions: [
        'Analyser les besoins fonctionnels et non fonctionnels, les acteurs et les règles de gestion.',
        "Concevoir l'architecture, le modèle de données et les principaux scénarios métier.",
        'Développer les modules de la plateforme et leurs interfaces.',
        'Vérifier le comportement des modules, la validation des données et la cohérence des règles métier.',
      ],
      features: [
        'Catalogue de formations avec recherche, filtres et consultation des détails.',
        'Consultation des sessions, de leurs dates, lieux, formats et disponibilités.',
        'Inscription en ligne avec pièces justificatives, contrôle des places et prévention des doublons.',
        'Espace participant pour les inscriptions, paiements, certificats, avis, réclamations et notifications.',
        'Gestion administrative des formations, sessions, participants, inscriptions et paiements.',
        'Enregistrement des paiements, génération de reçus PDF et envoi par e-mail selon la configuration.',
        'Assistant public pour répondre aux questions sur les formations et les sessions.',
        "Copilote IA administrateur en lecture seule, alimenté par des indicateurs agrégés de la plateforme.",
      ],
      architecture: [
        { layer: 'Interface web', tech: 'React · TypeScript', role: 'Affichage des espaces public, participant et administrateur.' },
        { layer: 'Navigation et données client', tech: 'TanStack Start · TanStack Query', role: 'Navigation frontend et gestion des données échangées avec l’API.' },
        { layer: 'API et logique métier', tech: 'NestJS · API REST', role: 'Validation des requêtes, autorisations et règles métier.' },
        { layer: 'Persistance', tech: 'TypeORM · PostgreSQL', role: 'Accès aux données et stockage relationnel.' },
        { layer: 'Services externes', tech: 'Google OAuth · SMTP · Gemini', role: "Authentification, envoi d'e-mails et fonctions IA selon la configuration." },
      ],
      results: [
        'Réalisation de la plateforme i-Motion Academy avec des interfaces publiques, participant et administration.',
        'Mise en place des parcours de consultation, inscription, suivi des paiements et gestion des sessions.',
        'Intégration des assistants public et administrateur décrits dans le rapport.',
      ],
      skillsLearned: [
        'Développement web full-stack avec React, TypeScript et NestJS.',
        'Gestion de bases de données avec TypeORM et PostgreSQL.',
        "Intégration de solutions d'intelligence artificielle.",
        'Validation des données et conception de règles métier cohérentes.',
      ],
      screenshots: [
        { src: '/experience/imotion-public-assistant.jpg', caption: 'Assistant public de la plateforme — Figure 16 du rapport.' },
        { src: '/experience/imotion-admin-copilot.png', caption: 'Copilote IA administrateur et pistes de vigilance.' },
      ],
      videos: [
        { src: '/experience/imotion-academy-demo.mp4', caption: 'Démonstration de la plateforme i-Motion Academy.' },
      ],
      links: [
        { label: 'Dépôt GitHub — i-Motion Academy', url: 'https://github.com/macherkiJawher/i-motion_academy' },
      ],
    },
  },
  {
    id: 'experience-itdev-2025',
    company: 'ITDev Space', role: "Stage d'été", period: 'Juin – Juil. 2025', location: 'Mahdia',
    description: "Développement de Taksit, une application mobile de paiement par facilité avec gestion multi-rôles, validation directe, par photo ou QR Code, et génération d'échéanciers PDF.",
    stack: ['Flutter', 'Spring Boot', 'MySQL'],
    details: {
      context: "ITDevSpace est une société mahdoise de développement de solutions informatiques, de conseil, de formation et d'audit. Le projet Taksit répond aux limites du suivi manuel des paiements par facilité : erreurs sur les échéances, échanges difficiles et absence d'un moyen unifié pour confirmer les paiements.",
      objectives: [
        'Développer une application mobile Android pour les clients, prestataires et administrateurs.',
        'Créer un backend REST sécurisé pour centraliser les données.',
        'Prendre en charge la validation des paiements en direct, par photo de reçu ou par QR Code.',
        "Évaluer l'éligibilité des clients et envoyer des rappels d'échéances.",
        'Fournir un tableau de bord administratif avec statistiques.',
      ],
      missions: [
        'Concevoir les modèles et les flux de gestion des utilisateurs, échéanciers et mensualités.',
        'Développer les parcours mobiles client, prestataire et administrateur.',
        'Implémenter les API REST et la sécurisation par rôles et jetons JWT.',
        'Réaliser les trois modes de validation des paiements et les exports PDF.',
        'Tester les API avec Postman et vérifier l’application sur émulateur et appareil Android.',
      ],
      features: [
        'Authentification avec rôles Client, Prestataire et Administrateur.',
        'Création des échéanciers et génération des mensualités.',
        'Suivi des statuts de paiement : en attente, payé et en retard.',
        'Validation directe par le prestataire, avec photo du reçu ou via QR Code.',
        'Archivage de la photo du reçu pour consultation ultérieure.',
        'Génération et partage PDF des échéanciers.',
        'Notifications locales de rappel et d’alerte.',
        "Score d'éligibilité dynamique fondé sur l'historique de paiement.",
        'Tableaux de bord et statistiques pour les différents rôles.',
      ],
      architecture: [
        { layer: 'Application mobile', tech: 'Flutter · Dart', role: 'Interfaces et parcours mobiles des clients, prestataires et administrateurs.' },
        { layer: 'API', tech: 'Spring Boot · Java · REST', role: 'Gestion centralisée des opérations et des données.' },
        { layer: 'Sécurité', tech: 'Spring Security · JWT · BCrypt', role: 'Authentification, autorisation et hachage des mots de passe.' },
        { layer: 'Persistance', tech: 'Spring Data JPA · MySQL', role: 'Accès aux entités et stockage relationnel.' },
        { layer: 'Paiement QR', tech: 'ZXing · mobile_scanner · qr_flutter', role: 'Création et lecture des QR Codes de paiement.' },
        { layer: 'Fonctions mobiles', tech: 'image_picker · flutter_local_notifications · pdf · printing', role: 'Photo des reçus, rappels locaux et génération/partage PDF.' },
      ],
      challenges: [
        { problem: 'Un QR Code pouvait être invalide lorsque les nombres décimaux utilisaient une virgule.', solution: 'Forcer la locale US dans la configuration de l’ObjectMapper.' },
        { problem: 'Un compte désactivé pouvait rester connecté.', solution: 'Vérifier l’état actif du compte dans le filtre JWT.' },
        { problem: 'Le téléphone ne pouvait pas joindre le backend sur le réseau local.', solution: 'Configurer une règle du pare-feu Windows et l’écoute serveur sur 0.0.0.0.' },
        { problem: 'La version 3.5.2 de ZXing était indisponible dans l’environnement.', solution: 'Utiliser la version 3.4.1 de la dépendance.' },
        { problem: 'Un widget nécessaire à la composition du PDF n’était pas pris en charge.', solution: 'Remplacer FractionallySizedBox par une composition pw.Stack calculée.' },
      ],
      results: [
        'Réalisation d’une application mobile de gestion des paiements par facilité et de son backend.',
        'Mise en œuvre des validations directes, par photo de reçu et par QR Code.',
        'Tests des API avec Postman et essais sur émulateur Android ainsi que sur un Samsung Galaxy A32 sous Android 13.',
      ],
      skillsLearned: [
        'Développement mobile Android avec Flutter et Dart.',
        'Développement d’API REST sécurisées avec Spring Boot, Spring Security et JWT.',
        'Conception et modélisation UML.',
        'Intégration de bibliothèques de QR Code, capture photo, notifications et PDF.',
        'Tests d’API avec Postman et débogage sur appareil réel.',
        'Gestion autonome du cycle analyse, conception, développement et tests.',
      ],
      screenshots: [
        { src: '/experience/taksit-deployment.jpg', caption: 'Schéma de déploiement de l’application Taksit.' },
        { src: '/experience/taksit-payment-prompt.png', caption: 'Confirmation d’une validation directe du paiement.' },
        { src: '/experience/taksit-payment-direct-success.png', caption: 'Échéancier après validation directe.' },
        { src: '/experience/taksit-receipt-camera.png', caption: 'Capture d’un reçu pour valider un paiement — données masquées.' },
        { src: '/experience/taksit-receipt-review.png', caption: 'Aperçu du reçu avant validation — données masquées.' },
        { src: '/experience/taksit-payment-completed.png', caption: 'Mise à jour du paiement dans l’échéancier.' },
        { src: '/experience/taksit-schedule-qr-option.png', caption: 'Échéancier avec l’option de paiement par QR Code.' },
        { src: '/experience/taksit-payment-qr.png', caption: 'Écran de paiement par QR Code — code masqué.' },
        { src: '/experience/taksit-qr-confirmation.png', caption: 'Confirmation des informations du paiement par QR Code.' },
        { src: '/experience/taksit-qr-payment-completed.png', caption: 'Échéancier après validation par QR Code.' },
        { src: '/experience/taksit-eligibility-check.png', caption: 'Vérification de l’éligibilité à un échéancier.' },
        { src: '/experience/taksit-client-dashboard.png', caption: 'Tableau de bord client et score d’éligibilité.' },
        { src: '/experience/taksit-client-credit-list.png', caption: 'Liste des crédits dans l’espace client.' },
        { src: '/experience/taksit-client-notifications.png', caption: 'Notifications de l’espace client.' },
        { src: '/experience/taksit-client-profile.png', caption: 'Profil client — informations personnelles masquées.' },
        { src: '/experience/taksit-payment-schedule-pdf.png', caption: 'Aperçu PDF d’un échéancier — contenu masqué.' },
        { src: '/experience/taksit-provider-dashboard.png', caption: 'Tableau de bord prestataire.' },
        { src: '/experience/taksit-provider-search-client.png', caption: 'Recherche d’un client — informations personnelles masquées.' },
        { src: '/experience/taksit-provider-create-schedule.png', caption: 'Création d’un échéancier par le prestataire.' },
        { src: '/experience/taksit-provider-schedules.png', caption: 'Liste des échéanciers du prestataire — identités masquées.' },
        { src: '/experience/taksit-provider-schedule-details.png', caption: 'Détail d’un échéancier — identités masquées.' },
        { src: '/experience/taksit-admin-dashboard.png', caption: 'Tableau de bord administrateur.' },
        { src: '/experience/taksit-admin-users.png', caption: 'Gestion des utilisateurs — identités masquées.' },
        { src: '/experience/taksit-admin-credits.png', caption: 'Gestion administrative des crédits — identités masquées.' },
        { src: '/experience/taksit-admin-analytics.png', caption: 'Graphiques et indicateurs de l’espace administrateur.' },
      ],
      links: [
        { label: 'Dépôt GitHub — Taksit', url: 'https://github.com/macherkiJawher/Taksit' },
      ],
    },
  },
  {
    id: 'experience-iron-tech-2024',
    company: 'Iron Tech', role: 'Stage PFE (Licence)', period: 'Fév. – Mai 2024', location: 'Bennane',
    description: "Création de Goal Tracker : gestion des objectifs, tableaux de bord dédiés aux managers et développeurs, assignation, acceptation ou refus justifié et suivi de l'avancement.",
    stack: ['React', 'Spring Boot', 'MySQL', 'GitHub'],
    details: {
      context: "Iron Tech est une société tunisienne de services et de conseil informatique située à Bennane. Le rapport décrit une gestion des objectifs des développeurs auparavant répartie entre feuilles de calcul, e-mails et échanges individuels, rendant le suivi et la communication difficiles.",
      objectives: [
        'Centraliser la création, l’assignation et le suivi des objectifs individuels.',
        'Permettre aux développeurs d’accepter un objectif ou de le refuser en expliquant leur motif.',
        'Donner aux managers une vue sur les objectifs et leur progression.',
        'Améliorer la transparence du suivi et de la communication au sein de l’équipe.',
      ],
      missions: [
        'Analyser les besoins des managers et des développeurs.',
        'Concevoir les cas d’utilisation, les interfaces et le modèle de données.',
        'Participer à la réalisation de l’application web et de ses espaces par rôle.',
        'Mettre en place les vues de gestion des développeurs, des objectifs et des tableaux de bord.',
      ],
      features: [
        'Création du compte manager et des comptes développeurs.',
        'Authentification des managers et des développeurs.',
        'Création et assignation d’objectifs individuels.',
        'Acceptation ou refus d’un objectif par le développeur avec justification.',
        'Modification d’un objectif refusé par le manager et renvoi au développeur.',
        'Mise à jour de la progression des objectifs par le développeur.',
        'Tableaux de bord et statistiques de progression pour les managers.',
        'Mise à jour du profil développeur.',
      ],
      architecture: [
        { layer: 'Interface web', tech: 'ReactJS · HTML · CSS · JavaScript · Bootstrap', role: 'Interfaces manager et développeur.' },
        { layer: 'Backend', tech: 'Spring Boot · Java', role: 'Traitements et API de l’application.' },
        { layer: 'Persistance', tech: 'MySQL', role: 'Stockage relationnel des comptes et objectifs.' },
        { layer: 'Conception', tech: 'MVC · DTO · UML', role: 'Séparation des responsabilités et modélisation du système.' },
      ],
      methodology: 'Le rapport indique l’adoption de 2TUP afin de distinguer les aspects fonctionnels et techniques du cycle de développement.',
      results: [
        'Réalisation de Goal Tracker avec des espaces dédiés aux managers et aux développeurs.',
        'Mise en place des tableaux de bord, de la gestion des objectifs et du suivi de leur progression.',
        'Rapport de projet de fin d’études de Licence rédigé en collaboration.',
      ],
      skillsLearned: [],
      screenshots: [
        { src: '/experience/goal-dashboard.png', caption: 'Tableau de bord manager — Figure 24 du rapport.' },
        { src: '/experience/goal-developers.png', caption: 'Gestion des développeurs — Figure 25 du rapport.' },
        { src: '/experience/goal-objectives.png', caption: 'Gestion des objectifs par le manager — Figure 26 du rapport.' },
        { src: '/experience/goal-rejected-objective.png', caption: 'Mise à jour d’un objectif refusé — Figure 27 du rapport.' },
        { src: '/experience/goal-developer-objectives.png', caption: 'Gestion des objectifs par le développeur — Figure 28 du rapport.' },
        { src: '/experience/goal-validate-objective.png', caption: 'Validation d’un objectif par le développeur — Figure 29 du rapport.' },
        { src: '/experience/goal-progress.png', caption: 'Mise à jour de la progression d’un objectif — Figure 30 du rapport.' },
        { src: '/experience/goal-use-cases.png', caption: 'Diagramme des cas d’utilisation de Goal Tracker.' },
        { src: '/experience/goal-class-diagram.png', caption: 'Diagramme de classes de Goal Tracker.' },
      ],
      videos: [
        { src: '/experience/goal-tracker-demo.mp4', caption: 'Démonstration vidéo de Goal Tracker.' },
      ],
    },
  },
  {
    id: 'experience-itdev-2023',
    company: 'ITDev Space', role: "Stage d'été", period: 'Août 2023', location: 'Mahdia',
    description: "Réalisation d'une application de gestion de crédit pour une supérette : création des clients, ventes à crédit et saisie des paiements.",
    stack: ['Angular', 'Spring Boot'],
    details: {
      context: "ITDEV Space, société mahdoise créée en 2022, développe des solutions informatiques et propose du conseil, de la formation et de l’audit. Le projet de stage vise les vendeurs d’une supérette et la gestion de leurs ventes à crédit.",
      objectives: [
        'Simplifier la création des clients et l’enregistrement des ventes à crédit.',
        'Permettre la saisie des remboursements et la consultation de leur historique.',
        'Proposer une interface adaptée aux vendeurs.',
      ],
      missions: [
        'Définir les besoins des vendeurs et les principaux cas d’utilisation.',
        'Concevoir le modèle de données et les diagrammes UML.',
        'Réaliser les interfaces de gestion des clients et des autres entités.',
        'Mettre en œuvre les parcours de vente à crédit et d’enregistrement des paiements.',
      ],
      features: [
        'Authentification des utilisateurs et accès administrateur.',
        'Création, consultation, modification et suppression des entités.',
        'Création de clients avec leurs coordonnées.',
        'Enregistrement des ventes à crédit, des produits, des quantités et du montant dû.',
        'Saisie des paiements et mise à jour du solde de crédit du client.',
        'Consultation de l’historique des ventes à crédit et des paiements par client.',
        'Vérification des formulaires et confirmation avant suppression.',
      ],
      architecture: [
        { layer: 'Interface web', tech: 'Angular · TypeScript · HTML · CSS', role: 'Interface de gestion destinée aux vendeurs et aux administrateurs.' },
        { layer: 'Backend', tech: 'Spring Boot · Java', role: 'Services web et traitement des opérations de gestion.' },
        { layer: 'Génération de projet', tech: 'JHipster', role: 'Outil présenté dans le rapport pour les projets Angular et Spring Boot.' },
        { layer: 'Modélisation', tech: 'UML', role: 'Diagrammes de cas d’utilisation, classes et séquences.' },
      ],
      results: [
        'Réalisation d’une application web avec les parcours de création de clients, de ventes à crédit et de paiements.',
        'Mise en place d’interfaces CRUD pour les entités et de fenêtres de confirmation de suppression.',
      ],
      skillsLearned: [],
      screenshots: [
        { src: '/experience/credit-client-list.png', caption: 'Liste des clients — identifiants et coordonnées masqués.' },
        { src: '/experience/credit-client-detail.png', caption: 'Fiche client — données personnelles masquées.' },
        { src: '/experience/credit-client-form.png', caption: 'Formulaire client — données personnelles masquées.' },
        { src: '/experience/credit-client-validation.png', caption: 'Validation des champs obligatoires du formulaire client.' },
        { src: '/experience/credit-client-delete.png', caption: 'Confirmation de suppression — données personnelles masquées.' },
        { src: '/experience/credit-use-cases.png', caption: 'Diagramme des cas d’utilisation de l’application de gestion des crédits.' },
        { src: '/experience/credit-data-model.png', caption: 'Modèle de classes et relations métier de l’application.' },
      ],
    },
  },
];

export const projects: Project[] = [
  {
    name: 'DeepSkyn', year: '2026', category: 'IA & Full Stack',
    description: "Une plateforme intelligente pour accompagner l'analyse et le suivi de la peau.",
    details: ['Analyse de peau assistée par IA et profils cutanés personnalisés.', 'Routines recommandées, suivi évolutif et historique des analyses.', 'Chatbot IA et gestion des abonnements.'],
    stack: ['React', 'Tailwind CSS', 'NestJS', 'PostgreSQL', 'Docker', 'Gemini', 'Ollama', 'YOLOv8', 'JWT', 'GitHub'],
    github: 'https://github.com/yassmine37/Esprit-PIFullStackJS-4TWIN8-2026-DeepSkyn',
    liveUrl: 'https://deep-beta-ten.vercel.app/',
    demoVideo: { src: '/projects/deepskyn-demo.mp4', caption: 'Démonstration vidéo de la plateforme DeepSkyn.' },
    accent: 'from-violet-500/30 to-cyan-400/10',
  },
  {
    name: 'Gestion des commandes', year: '2026', category: 'Microservices',
    description: 'Plateforme de gestion de restaurants construite autour de services distribués.',
    details: ['Gestion des utilisateurs, plats, commandes et livraisons.', 'Suivi des livraisons en temps réel.', 'Architecture microservices avec communication événementielle.'],
    stack: ['Node.js', 'Spring Boot', 'React', 'NestJS', 'MySQL', 'MongoDB', 'Keycloak', 'RabbitMQ', 'OpenFeign', 'Docker'],
    github: 'https://github.com/Mehdi-Safraoui/restaurant-microservices', accent: 'from-cyan-400/25 to-blue-500/10',
  },
  {
    name: 'Agri+', year: '2025', category: 'Web & Desktop',
    description: 'Plateforme collaborative dédiée à la gestion des activités agricoles.',
    details: ['Gestion des stocks, des ventes, des commandes et des machines.', 'Forum intelligent avec chatbot, modération et réponses automatiques.', 'Expérience complémentaire web et desktop.'],
    stack: ['Symfony', 'JavaFX'],
    github: 'https://github.com/macherkiJawher/DevHarvest', accent: 'from-emerald-400/25 to-violet-500/10',
  },
];

export const education = [
  { school: 'ESPRIT', degree: "Cycle d'Ingénieur Informatique", period: '2024 – Présent', place: 'Ariana, Tunisie' },
  { school: 'ISIMS Sfax', degree: 'Licence en Sciences Informatiques — Big Data et Analyse des données', period: '2021 – 2024', place: 'Sfax, Tunisie' },
  { school: 'Lycée Ksour Essef', degree: 'Baccalauréat Technique', period: '2021', place: 'Mahdia, Tunisie' },
];

export const languages = [
  { name: 'Arabe', level: 'Langue maternelle', progress: 100 },
  { name: 'Français', level: 'B2', progress: 78 },
  { name: 'Anglais', level: 'B2', progress: 78 },
];

export const navItems = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#apropos' },
  { label: 'Compétences', href: '#competences' },
  { label: 'Expériences', href: '#experiences' },
  { label: 'Projets', href: '#projets' },
  { label: 'Formation', href: '#formation' },
  { label: 'Contact', href: '#contact' },
];

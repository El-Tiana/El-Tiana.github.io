// Site content, from Gracia's CVs, content brief and GitHub READMEs (rules: French, masculine, factual, nothing invented, no phone number)

export interface Education { degree: string; school: string; dates: string; note?: string; }
export interface Experience { role: string; company: string; place: string; dates: string; summary?: string; points: string[]; stack: string[]; }
export interface SkillGroup { name: string; items: string[]; }
export interface Project { title: string; label: string; team: string; summary: string; keyFigures?: string[]; context?: string; approach?: string; features?: string[]; results?: string[]; limits?: string; role?: string; tools: string[]; url?: string; }
export interface ProjectGroup { name: string; subtitle: string; projects: Project[]; }

export const links = {
  email: 'gracia.eltiana@gmail.com',
  github: 'https://github.com/El-Tiana',
  linkedin: 'https://www.linkedin.com/in/el-tiana-gracia-hanitriniaina-0a0021207/',
  cv: '/cv/CV_Gracia_HANITRINIAINA.pdf',
};

// Unsplash photos used on the site, credited in the footer
export const photoCredits = [
  { label: 'Allée des Baobabs', author: 'Yasmine Arfaoui', url: 'https://unsplash.com/photos/avenue-of-the-baobabs-madagascar-during-day-G40jEUyEsEk' },
];

export const intro = {
  pitch: 'Je suis Gracia, étudiant en MSc Big Data à Epitech Rennes. Développeur full-stack, avec plus d’un an en poste sur une solution SaaS RH et paie, je me spécialise aujourd’hui dans la data.',
  whyData: [
    'Pendant mes projets de master en IA, j’ai constaté que l’essentiel du temps part dans la collecte, le nettoyage et la mise en forme des données, bien plus que dans le modèle. Un modèle ne vaut que ce qu’on lui donne, et c’est cette partie, la construction de la donnée, que je veux apprendre à maîtriser.',
    'Mon projet de classification de messages toxiques m’a particulièrement marqué. Le modèle s’est amélioré quand j’ai combiné plusieurs sources de données et que je les ai rendues exploitables.',
  ],
};

// Chronological order
export const education: Education[] = [
  { degree: 'Licence Informatique · Web et Design', school: 'IT University, Madagascar', dates: '2016 à 2020' },
  { degree: 'MSc BIHAR (Big Data Intelligence for Human Augmented Reality)', school: 'ESTIA, France', dates: 'Mars 2021 à janv. 2023' },
  { degree: 'MSc Intelligence Artificielle et Machine Learning', school: 'University of Technology Mauritius (UTM)', dates: 'Avr. 2025 à août 2026', note: 'Diplômé, niveau M2.' },
  { degree: 'MSc Big Data', school: 'Epitech Rennes', dates: 'Depuis oct. 2026', note: 'En cours.' },
];

export const skills: SkillGroup[] = [
  { name: 'Backend', items: ['Java (Spring Boot, MVC)', 'C# / .NET', 'Python'] },
  { name: 'Data & IA', items: ['pandas', 'scikit-learn', 'PyTorch'] },
  { name: 'Big Data', items: ['Hadoop', 'Spark'] },
  { name: 'Frontend', items: ['JavaScript', 'TypeScript', 'Angular', 'Node.js'] },
  { name: 'Bases de données', items: ['SQL Server', 'PostgreSQL'] },
  { name: 'Outils', items: ['Git', 'API REST', 'GitHub Actions'] },
  { name: 'Langues', items: ['Français', 'Anglais'] },
  { name: 'En dehors du code', items: ['Football', 'Jeux vidéo', 'Curiosité high-tech'] },
];

export const projectGroups: ProjectGroup[] = [
  {
    name: 'IA et Machine Learning', subtitle: 'Projets du MSc Intelligence Artificielle et Machine Learning, University of Technology Mauritius.',
    projects: [
      {
        title: 'Estimation de la vitesse du vent des cyclones par images satellite', label: 'Vision par ordinateur', team: 'Binôme',
        summary: 'Un modèle de vision qui estime la vitesse maximale du vent d’un cyclone à partir d’une seule image satellite, pour l’alerte précoce dans l’océan Indien.',
        keyFigures: ['MAE 5,47 nœuds', 'Pearson 0,94', '55 ms par image'],
        context: 'Madagascar et les îles voisines sont régulièrement touchées par des cyclones, et dans les zones peu équipées l’intensité est estimée trop lentement pour l’alerte précoce. Le modèle estime le vent maximal, en nœuds, à partir d’une seule image satellite à quatre canaux.',
        approach: 'Transfer learning sur ConvNeXt-Tiny (environ 28 millions de paramètres, préentraîné sur ImageNet), avec une première couche adaptée aux quatre canaux (infrarouge, vapeur d’eau, visible, micro-ondes). Entraînement sur le jeu TCIR, environ 70 500 observations de 2003 à 2016, puis test sur 802 images de l’océan Indien jamais vues à l’entraînement.',
        results: ['MAE de 5,47 nœuds, pour un objectif sous 10', 'RMSE de 7,56', 'Corrélation de Pearson de 0,94', 'Environ 55 ms par image'],
        limits: 'Jeu de test déséquilibré, avec peu de cyclones intenses, et une erreur plus élevée sur les catégories 2 et 3.',
        role: 'Tout le code (exploration, prétraitement, entraînement, évaluation) et la rédaction de la méthodologie, de l’architecture, de l’entraînement et des résultats.',
        tools: ['PyTorch', 'h5py / HDF5', 'pandas', 'matplotlib', 'Google Colab'],
      },
      {
        title: 'SHAP contre LIME pour la détection d’intrusion', label: 'Mémoire de master · Article IEEE', team: 'Individuel',
        summary: 'Comparaison de deux méthodes d’explication sur des modèles de détection d’intrusion, puis test de leurs explications sur du trafic réseau rejoué.',
        keyFigures: ['2,8 M de flux réseau', 'Accepté à NMITCON 2026'],
        context: 'Les systèmes de détection d’intrusion à base de machine learning sont des boîtes noires, et SHAP et LIME, deux méthodes d’explication, sont rarement comparés dans les mêmes conditions.',
        approach: 'Random Forest et autoencodeur entraînés sur CICIDS2017 (2,8 millions de flux réseau), puis comparaison de SHAP et LIME sur les mêmes 1 000 échantillons (accord des classements, temps de calcul, stabilité). Rejeu de trafic réseau dans une machine virtuelle pour observer le modèle et ses explications hors du jeu de données.',
        results: ['Aucune méthode n’est meilleure partout. SHAP est plus fondé théoriquement, LIME est plus rapide, et leur accord dépend du modèle.', 'Sur le trafic rejoué, les prédictions s’effondrent alors que les explications restent presque identiques. Une explication stable ne prouve donc pas que le modèle fonctionne encore.'],
        role: 'L’intégralité du travail, de la conception aux expériences, au débogage et à la rédaction. Soutenu en septembre devant le jury.',
        tools: ['Python', 'scikit-learn', 'shap', 'lime', 'Tcpreplay', 'Wireshark', 'CICFlowMeter', 'LaTeX'],
      },
      {
        title: 'Classification de messages toxiques dans les jeux en ligne', label: 'NLP', team: 'Binôme',
        summary: 'Classer des messages de chat de Dota 2 selon leur niveau de toxicité, en combinant trois jeux de données pour en tirer assez d’exemples.',
        keyFigures: ['41 700 messages', 'F1 macro 0,79'],
        context: 'Classer des messages de chat de Dota 2 en trois niveaux, propre, toxicité modérée ou forte. Un sujet choisi en tant que joueur.',
        approach: 'Environ 41 700 messages issus de trois jeux de données combinés, le premier comptant beaucoup moins de lignes que prévu. Référence TF-IDF et régression logistique, puis DistilBERT affiné, avec pondération des classes (environ 77 % de messages propres).',
        results: ['F1 macro d’environ 0,75 avec TF-IDF et régression logistique', 'F1 macro d’environ 0,79 avec DistilBERT'],
        role: 'Toute l’implémentation technique (code, entraînement, évaluation) et la section méthodologie.',
        tools: ['Python', 'pandas', 'scikit-learn', 'PyTorch', 'Hugging Face Transformers'],
      },
      {
        title: 'Règles d’association avec Spark, FP-Growth contre Apriori', label: 'Big Data', team: 'Binôme',
        summary: 'Trouver quels produits s’achètent ensemble à partir de transactions e-commerce, avec FP-Growth sur Spark et un stockage HDFS.',
        keyFigures: ['18 319 transactions', '2 155 règles en 39 s'],
        context: 'Trouver quels produits s’achètent ensemble à partir de transactions e-commerce, et comparer FP-Growth et Apriori dans un environnement distribué Hadoop et PySpark. FP-Growth était ma partie.',
        approach: 'Données brutes dans HDFS, nettoyage (factures annulées, quantités et prix invalides, paniers de moins de deux articles), sortie en Parquet, puis FP-Growth de Spark MLlib sur 18 319 transactions.',
        results: ['2 405 itemsets fréquents et 2 155 règles en environ 39 secondes', 'Des articles d’une même famille achetés ensemble avec 92 à 95 % de confiance'],
        role: 'Contrat de données, ingestion et stockage HDFS, nettoyage, profilage, entraînement FP-Growth, mesures de performance et exploration des règles.',
        tools: ['PySpark', 'Spark SQL', 'HDFS', 'Parquet', 'Jupyter'],
      },
      {
        title: 'Clustering de morceaux Spotify', label: 'Apprentissage non supervisé', team: 'Individuel, 8 jours',
        summary: 'Regrouper environ 90 000 morceaux en catégories à partir des seules caractéristiques audio, et comparer trois algorithmes de clustering.',
        keyFigures: ['89 741 morceaux', '3 algorithmes comparés'],
        context: 'Regrouper environ 90 000 morceaux en catégories musicales cohérentes à partir des seules caractéristiques audio, sans utiliser les genres, et identifier le meilleur algorithme.',
        approach: 'K-Means, classification hiérarchique et DBSCAN sur 15 variables standardisées, visualisés par ACP et t-SNE, et comparés par silhouette, Davies-Bouldin, Calinski-Harabasz et temps d’exécution.',
        results: ['K-Means avec k=3 en tête (silhouette 0,196, calcul en 0,5 s), devant le hiérarchique (0,150) et DBSCAN (0,034)', 'Les caractéristiques musicales forment plutôt un continuum que des groupes nets, d’où une silhouette faible'],
        role: 'Choix du sujet et des données, exécution et analyse, choix de k=3, validation avec les vrais genres, rapport et présentation. Une partie du code a été écrite avec des outils d’IA, que j’ai dirigés, vérifiés et débogués.',
        tools: ['Python', 'pandas', 'scikit-learn', 'scipy', 'seaborn'],
      },
      {
        title: 'Planification multi-agents, A* contre A* coopératif', label: 'Recherche heuristique', team: 'Binôme',
        summary: 'Sept agents sur une grille partagée, et une question. L’A* coopératif évite-t-il les collisions sans ralentir la flotte ?',
        keyFigures: ['0 collision contre 4', 'Même durée totale'],
        context: 'Sept agents partagent une grille de 30 par 30 et doivent atteindre leur but sans collision. La question posée est de savoir si l’A* coopératif, qui planifie dans l’espace et le temps, réduit les collisions sans ralentir la flotte.',
        approach: 'A* indépendant en référence contre A* coopératif avec table de réservation, priorités fixes, détection des échanges de places et réservation des buts, avec une visualisation en temps réel.',
        results: ['0 collision contre 4 pour l’A* indépendant', 'Même durée totale (54 pas), avec 210 pas cumulés contre 216', 'Mesuré sur un seul scénario'],
        role: 'Tout le code et les simulations, l’architecture, le débogage et la présentation. Une grande partie du code a été produite avec des outils d’IA, que j’ai dirigés, compris, débogués et complétés.',
        tools: ['Python', 'NumPy', 'Pygame', 'Matplotlib'],
      },
    ],
  },
  {
    name: 'Développement', subtitle: 'Projets de développement réalisés en solo à IT University, Madagascar.',
    projects: [
      {
        title: 'ClinicFront', label: 'Application web', team: 'Individuel', url: 'https://github.com/El-Tiana/clinicFront',
        summary: 'Application web de gestion médicale, avec des espaces médecin et patient.',
        features: ['Gestion des fiches patients', 'Gestion des ordonnances et des médicaments', 'Suivi des maladies et des symptômes', 'Authentification et gestion des rôles (médecin, patient)', 'Inscription des médecins'],
        tools: ['Angular', 'TypeScript', 'Bootstrap', 'API REST'],
      },
      {
        title: 'GestionClientele', label: 'Application web', team: 'Individuel', url: 'https://github.com/El-Tiana/GestionClientele',
        summary: 'Application web de gestion de la clientèle et des réclamations clients.',
        features: ['Gestion des fiches clients (création, modification, recherche par numéro)', 'Gestion des doléances (réclamations clients)'],
        tools: ['Symfony', 'PHP', 'Doctrine', 'Twig'],
      },
      {
        title: 'RateMyPerf', label: 'Application Android', team: 'Individuel, Master 1', url: 'https://github.com/El-Tiana/RateMyPerf',
        summary: 'Application mobile pour que des coachs sportifs suivent et évaluent la performance de leurs joueurs.',
        features: ['Comptes coach et joueur séparés, avec authentification', 'Création et suivi des matchs', 'Évaluation des performances des joueurs', 'Ajout de photos depuis la galerie ou l’appareil photo', 'Notifications'],
        tools: ['Java', 'Android', 'Firebase'],
      },
    ],
  },
];

export const publication = {
  authors: 'Hanitriniaina, E.T.G., Ramwodin, L.S.',
  year: 2026,
  title: 'A Comparative Evaluation of SHAP and LIME for Explainable Machine Learning-Based Intrusion Detection',
  status: 'Accepté à NMITCON 2026 (IEEE, Bengaluru)',
  url: 'https://ieeexplore.ieee.org/document/11754383',
};

// Most recent first
export const experience: Experience[] = [
  {
    role: 'Développeur Full-Stack', company: 'Sezwan Technologies', place: 'Maurice', dates: 'Août 2025 à oct. 2026',
    summary: 'Démarré en stage, devenu un poste à temps plein de plus d’un an.',
    points: ['Développement et maintenance d’Easypay, solution SaaS RH et paie multi-tenant utilisée par plusieurs entreprises (automatisation des salaires, gestion des employés, conformité NPF/CSG).', 'Implémentation de fonctionnalités front-end et back-end à partir des demandes clients.', 'Participation en équipe à la migration d’Easypay d’une architecture ASP.NET legacy vers des microservices .NET Core, avec le découpage du monolithe en modules indépendants, l’individualisation des connexions aux bases de données et la séparation du code en contrôleurs et services par domaine.'],
    stack: ['.NET', 'C#', 'JavaScript', 'SQL Server', 'HTML/CSS'],
  },
  {
    role: 'Stage Développeur Full-Stack', company: 'Clinique Médico-Chirurgicale Siloama', place: 'Madagascar', dates: 'Mars à sept. 2024',
    points: ['Site de présentation de la clinique, pour informer le grand public sur ses activités et ses services. Travail en autonomie, du front-end à l’intégration.'],
    stack: ['Node.js (Express)', 'Angular', 'TypeScript', 'HTML/CSS', 'Bootstrap'],
  },
  {
    role: 'Stage Développeur Mobile', company: 'INFINIT Games', place: 'Madagascar', dates: 'Sept. 2023 à janv. 2024',
    points: ['Outil mobile interne pour la gestion de contenu et les tests, réalisé en autonomie.'],
    stack: ['Java', 'Kotlin'],
  },
  {
    role: 'Stage Développeur Full-Stack', company: 'Assurances ARO', place: 'Madagascar', dates: 'Juil. à nov. 2022',
    points: ['Intranet d’entreprise développé de bout en bout en Java Spring, front et back.', 'Mise en place d’une authentification unique (SSO) liée à l’Active Directory, puis intégration de ce SSO dans des applications internes existantes (Django, Odoo).', 'Participation à un projet de migration serveur.'],
    stack: ['Java', 'Spring', 'Active Directory'],
  },
  {
    role: 'Stage Développeur Web', company: 'Société Guiduchoix', place: 'Madagascar', dates: 'Juil. à oct. 2019',
    points: ['Plateforme web de promotion du savoir-faire des PME locales (mini-vitrine par entreprise, géolocalisation, suivi des visiteurs), réalisée en solo.'],
    stack: ['PHP (CodeIgniter)', 'MySQL'],
  },
];

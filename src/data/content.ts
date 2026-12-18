// Site content, from Gracia's CVs, content brief and GitHub READMEs (rules: French, masculine, factual, nothing invented, no phone number)
// Project images: real figures and screenshots from the projects
import imgCyclone from '../assets/projets/cyclone.png';
import imgShapLime from '../assets/projets/shap-lime.png';
import imgToxicite from '../assets/projets/toxicite.png';
import imgFpGrowth from '../assets/projets/fp-growth.png';
import imgSpotify from '../assets/projets/spotify.png';
import imgAstar from '../assets/projets/astar.png';
import figCycloneSamples from '../assets/projets/figures/cyclone-samples.jpg';
import figCycloneEval from '../assets/projets/figures/cyclone-evaluation.png';
import figCycloneTraining from '../assets/projets/figures/cyclone-training.png';
import figShapPipeline from '../assets/projets/figures/shap-pipeline.png';
import figShapLimeImportance from '../assets/projets/figures/shap-lime-importance.png';
import figShapRanking from '../assets/projets/figures/shap-ranking-replay.png';
import figToxTsne from '../assets/projets/figures/toxicite-tsne.png';
import figToxMetrics from '../assets/projets/figures/toxicite-metrics.png';
import figToxConfusion from '../assets/projets/figures/toxicite-confusion.png';
import figFpTopItems from '../assets/projets/figures/fp-growth-top-items.png';
import figFpTime from '../assets/projets/figures/fp-growth-time.png';
import figSpotifyTsne from '../assets/projets/figures/spotify-tsne.png';
import figSpotifySilhouette from '../assets/projets/figures/spotify-silhouette.png';
import figAstarGrid from '../assets/projets/figures/astar-grid.png';
import figAstarResults from '../assets/projets/figures/astar-results.png';
import figAstarCompletion from '../assets/projets/figures/astar-completion.png';

export interface Education { degree: string; school: string; dates: string; note?: string; }
export interface Experience { role: string; company: string; place: string; dates: string; summary?: string; points: string[]; stack: string[]; }
export interface SkillGroup { name: string; items: string[]; }
export interface Figure { src: ImageMetadata; caption: string; }
export interface Project { title: string; image?: ImageMetadata; figures?: Figure[]; label: string; team: string; summary: string; keyFigures?: string[]; context?: string; approach?: string; features?: string[]; results?: string[]; limits?: string; role?: string; tools: string[]; url?: string; }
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
  { label: 'Route vers la montagne', author: 'Marcelo Delgado', url: 'https://unsplash.com/photos/an-empty-road-with-a-mountain-in-the-background-O0-8w-YWbnY' },
  { label: 'Arbre dans les herbes', author: 'iAko Randrianarivelo', url: 'https://unsplash.com/photos/brown-grass-field-with-green-tree-under-blue-sky-during-daytime-Bh7zPvlC0dc' },
  { label: 'Champ vert', author: 'Graphic Node', url: 'https://unsplash.com/photos/green-field-VQdgOEC6Tgc' },
];

export const intro = {
  status: 'À la recherche d’un stage en data ou en développement',
  role: 'Full-stack · Data & IA · Master Big Data à Epitech Rennes',
  tagline: 'J’ai un profil full-stack, avec une spécialisation en data et en intelligence artificielle.',
  pitch: 'Plus d’un an de développement en entreprise et deux masters terminés m’ont amené à Epitech Rennes, où je suis aujourd’hui en master. Mon objectif est de pouvoir gérer toute la chaîne d’un projet, de la donnée aux modèles et aux applications qui les utilisent.',
};

// Chronological order
export const education: Education[] = [
  { degree: 'Licence Informatique · Web et Design', school: 'IT University, Madagascar', dates: '2016 à 2020' },
  { degree: 'MSc BIHAR (Big Data Intelligence for Human Augmented Reality)', school: 'ESTIA, France', dates: '2021 à 2023' },
  { degree: 'MSc Intelligence Artificielle et Machine Learning', school: 'University of Technology Mauritius (UTM)', dates: '2025 à 2026' },
  { degree: 'MSc Big Data', school: 'Epitech Rennes', dates: 'Depuis 2026', note: 'En cours.' },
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
        image: imgCyclone, figures: [{ src: figCycloneSamples, caption: 'Échantillons de cyclones de l’océan Indien, sur les quatre canaux : infrarouge, vapeur d’eau, visible et micro-ondes.' }, { src: figCycloneEval, caption: 'Évaluation sur le jeu de test : prédictions contre vitesses réelles (corrélation 0,94), distribution des erreurs et erreur par catégorie de cyclone.' }, { src: figCycloneTraining, caption: 'Courbes d’entraînement : perte, RMSE et temps par époque.' }],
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
        image: imgShapLime, figures: [{ src: figShapPipeline, caption: 'Pipeline : CICIDS2017, prétraitement, Random Forest et autoencodeur, explications SHAP et LIME, puis rejeu de trafic.' }, { src: figShapLimeImportance, caption: 'Les 20 variables les plus importantes selon SHAP et selon LIME.' }, { src: figShapRanking, caption: 'Classement SHAP des variables sur l’analyse d’origine et sur les flux rejoués (corrélation de Spearman 0,97).' }],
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
        image: imgToxicite, figures: [{ src: figToxTsne, caption: 'Projection t-SNE des embeddings DistilBERT, colorée par niveau de toxicité.' }, { src: figToxMetrics, caption: 'TF-IDF avec régression logistique contre DistilBERT : accuracy, F1, précision et rappel macro.' }, { src: figToxConfusion, caption: 'Matrices de confusion des deux modèles.' }],
        title: 'Classification de messages toxiques dans les jeux en ligne', label: 'NLP', team: 'Binôme',
        summary: 'Classer des messages de chat de Dota 2 selon leur niveau de toxicité, en combinant trois jeux de données pour en tirer assez d’exemples.',
        keyFigures: ['41 700 messages', 'F1 macro 0,79'],
        context: 'Trois niveaux de classement : propre, toxicité modérée ou forte. Un sujet choisi en tant que joueur.',
        approach: 'Environ 41 700 messages issus de trois jeux de données combinés, le premier comptant beaucoup moins de lignes que prévu. Référence TF-IDF et régression logistique, puis DistilBERT affiné, avec pondération des classes (environ 77 % de messages propres).',
        results: ['F1 macro d’environ 0,75 avec TF-IDF et régression logistique', 'F1 macro d’environ 0,79 avec DistilBERT'],
        role: 'Toute l’implémentation technique (code, entraînement, évaluation) et la section méthodologie.',
        tools: ['Python', 'pandas', 'scikit-learn', 'PyTorch', 'Hugging Face Transformers'],
      },
      {
        image: imgFpGrowth, figures: [{ src: figFpTopItems, caption: 'Les 15 produits les plus fréquents dans les transactions.' }, { src: figFpTime, caption: 'Répartition du temps d’exécution de FP-Growth (39 s au total).' }],
        title: 'Règles d’association avec Spark, FP-Growth contre Apriori', label: 'Big Data', team: 'Binôme',
        summary: 'Trouver quels produits s’achètent ensemble à partir de transactions e-commerce, avec FP-Growth sur Spark et un stockage HDFS.',
        keyFigures: ['18 319 transactions', '2 155 règles en 39 s'],
        context: 'Comparaison de FP-Growth et Apriori dans un environnement distribué Hadoop et PySpark. FP-Growth était ma partie.',
        approach: 'Données brutes dans HDFS, nettoyage (factures annulées, quantités et prix invalides, paniers de moins de deux articles), sortie en Parquet, puis FP-Growth de Spark MLlib sur 18 319 transactions.',
        results: ['2 405 itemsets fréquents et 2 155 règles en environ 39 secondes', 'Des articles d’une même famille achetés ensemble avec 92 à 95 % de confiance'],
        role: 'Contrat de données, ingestion et stockage HDFS, nettoyage, profilage, entraînement FP-Growth, mesures de performance et exploration des règles.',
        tools: ['PySpark', 'Spark SQL', 'HDFS', 'Parquet', 'Jupyter'],
      },
      {
        image: imgSpotify, figures: [{ src: figSpotifyTsne, caption: 'Clusters K-Means projetés en t-SNE.' }, { src: figSpotifySilhouette, caption: 'Score de silhouette des trois méthodes de clustering.' }],
        title: 'Clustering de morceaux Spotify', label: 'Apprentissage non supervisé', team: 'Individuel, 8 jours',
        summary: 'Regrouper environ 90 000 morceaux en catégories à partir des seules caractéristiques audio, et comparer trois algorithmes de clustering.',
        keyFigures: ['89 741 morceaux', '3 algorithmes comparés'],
        context: 'Les genres sont mis de côté pendant le clustering et servent seulement à valider les groupes obtenus. L’objectif est d’identifier l’algorithme le plus adapté.',
        approach: 'K-Means, classification hiérarchique et DBSCAN sur 15 variables standardisées, visualisés par ACP et t-SNE, et comparés par silhouette, Davies-Bouldin, Calinski-Harabasz et temps d’exécution.',
        results: ['K-Means avec k=3 en tête (silhouette 0,196, calcul en 0,5 s), devant le hiérarchique (0,150) et DBSCAN (0,034)', 'Les caractéristiques musicales forment plutôt un continuum que des groupes nets, d’où une silhouette faible'],
        role: 'Choix du sujet et des données, exécution et analyse, choix de k=3, validation avec les vrais genres, rapport et présentation. Une partie du code a été écrite avec des outils d’IA, que j’ai dirigés, vérifiés et débogués.',
        tools: ['Python', 'pandas', 'scikit-learn', 'scipy', 'seaborn'],
      },
      {
        image: imgAstar, figures: [{ src: figAstarGrid, caption: 'Le visualiseur : la grille, les obstacles et le trajet de chaque agent.' }, { src: figAstarResults, caption: 'A* indépendant contre A* coopératif : makespan, nombre de pas, collisions et taux de réussite.' }, { src: figAstarCompletion, caption: 'Nombre de pas de chaque agent pour atteindre son objectif.' }],
        title: 'Planification multi-agents, A* contre A* coopératif', label: 'Recherche heuristique', team: 'Binôme',
        summary: 'Comparer l’A* indépendant et l’A* coopératif avec sept agents sur une grille partagée, pour voir si le second évite les collisions sans ralentir la flotte.',
        keyFigures: ['0 collision contre 4', 'Même durée totale'],
        context: 'Sept agents partagent une grille de 30 par 30 et doivent atteindre leur but sans collision. L’A* coopératif planifie dans l’espace et le temps, en réservant les cases occupées à chaque pas.',
        approach: 'A* indépendant en référence contre A* coopératif avec table de réservation, priorités fixes, détection des échanges de places et réservation des buts, avec une visualisation en temps réel.',
        results: ['0 collision contre 4 pour l’A* indépendant', 'Même durée totale (54 pas), avec 210 pas cumulés contre 216', 'Mesuré sur un seul scénario'],
        role: 'Tout le code et les simulations, l’architecture, le débogage et la présentation. Une grande partie du code a été produite avec des outils d’IA, que j’ai dirigés, compris, débogués et complétés.',
        tools: ['Python', 'NumPy', 'Pygame', 'Matplotlib'],
      },
    ],
  },
  {
    name: 'Développement', subtitle: 'Projets de développement réalisés à IT University, Madagascar.',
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
  status: 'Accepté à NMITCON 2026 (IEEE, Bengaluru, Inde)',
  url: 'https://ieeexplore.ieee.org/document/11754383',
  summary: 'Les systèmes de détection d’intrusion à base de machine learning restent difficiles à interpréter. L’article compare SHAP et LIME sur un Random Forest et un autoencodeur entraînés sur CICIDS2017 : accord des classements, temps de calcul et stabilité. Aucune des deux méthodes n’est meilleure partout. Sur du trafic réseau rejoué, les prédictions s’effondrent alors que les explications restent presque identiques : une explication stable ne garantit donc pas que le modèle fonctionne encore.',
};

// Most recent first
export const experience: Experience[] = [
  {
    role: 'Développeur Full-Stack', company: 'Sezwan Technologies', place: 'Maurice', dates: 'Août 2025 à oct. 2026',
    summary: 'Démarré en stage, devenu un poste à temps plein de plus d’un an.',
    points: ['Participation au développement et maintenance d’Easypay, solution SaaS RH et paie multi-tenant utilisée par plusieurs entreprises (automatisation des salaires, gestion des employés, conformité NPF/CSG).', 'Implémentation de fonctionnalités front-end et back-end à partir des demandes clients.', 'Participation en équipe à la migration d’Easypay d’une architecture ASP.NET legacy vers des microservices .NET Core, avec le découpage du monolithe en modules indépendants, l’individualisation des connexions aux bases de données et la séparation du code en contrôleurs et services par domaine.'],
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

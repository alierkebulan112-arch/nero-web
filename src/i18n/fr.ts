import type { Dictionary } from "./en";

const fr: Dictionary = {
  tagline: "Agent IA pour Windows",
  ui: {
    language: "Langue",
    skip: "Aller au contenu",
    menu: "Ouvrir le menu",
    close: "Fermer",
    pause: "Mettre la vidéo en pause",
    play: "Lire la vidéo",
  },
  nav: {
    how: "Fonctionnement",
    safety: "Sécurité",
    pricing: "Tarifs",
    about: "À propos",
    faq: "FAQ",
  },
  actions: {
    download: "Télécharger Nero",
    send: "Envoyer le lien vers mon ordinateur",
    seeHow: "Voir comment ça marche",
  },
  hero: {
    titleA: "Dites l’objectif.",
    titleB: "Nero s’en charge.",
    body: "Un agent IA pour votre ordinateur Windows. Il travaille avec vos fichiers, vos applications et votre code, et demande avant toute action risquée.",
    film: "Démonstration scénarisée, accélérée. Le résultat dépend du modèle d’IA que vous choisissez.",
  },
  examples: {
    label: "Ce que vous pouvez demander",
    items: [
      ["Faire une présentation", "Donnez le sujet. Nero rédige les diapositives et vous remet un vrai fichier PowerPoint."],
      ["Corriger un bug", "Nero trouve la ligne fautive, vous montre la modification et lance les vérifications."],
      ["Expliquer ce qui est à l’écran", "Sélectionnez un texte et appuyez sur Alt+G. Nero l’explique, le traduit ou le raccourcit sur place."],
    ],
  },
  how: {
    label: "Fonctionnement",
    title: "Vous demandez, Nero travaille, vous décidez",
    items: [
      ["Dites ce qu’il vous faut", "Écrivez comme vous le diriez à un collègue. Aucune commande à apprendre."],
      ["Voyez d’abord le plan", "Nero découpe la tâche en étapes et montre celle qui est en cours."],
      ["Validez ce qui est risqué", "Supprimer, envoyer, installer ou lancer une commande : Nero attend votre clic. Stop ou Échap arrête tout immédiatement."],
      ["Vérifiez ou annulez", "Nero enregistre un point de retour avant de modifier les fichiers, puis vérifie le résultat. Un seul geste suffit pour revenir en arrière."],
    ],
  },
  code: {
    title: "Fichiers, code et agent dans une seule fenêtre",
    body: "Nero Code ouvre votre projet, le lit, modifie les bonnes lignes et exécute les commandes. La page que vous construisez reste juste à côté du chat.",
    points: [
      ["Liste des fichiers", "Tout le projet sous les yeux, chaque fichier à un clic."],
      ["Éditeur", "Chaque ligne modifiée par l’agent est signalée."],
      ["Terminal", "Nero demande avant de lancer une commande."],
      ["Résultat", "La page terminée s’affiche dans la même fenêtre."],
    ],
    cli: ["Dans tout terminal aussi", "Tapez nero dans VS Code ou dans n’importe quel terminal : l’agent démarre dans le dossier où vous êtes."],
    connect: ["Avec vos services", "Connectez GitHub, Notion, Slack, des bases de données et vos propres serveurs MCP."],
  },
  browser: {
    title: "Un navigateur Windows basé sur Chromium",
    body: "Nero Browser utilise le même moteur que Chrome et Edge : vos sites habituels s’ouvrent comme d’habitude. C’est une application à part, installée en même temps que Nero AI.",
  },
  safety: {
    title: "Où vont vos données",
    items: [
      ["Modèle local", "Avec Ollama, tout est traité sur votre propre ordinateur."],
      ["Modèle en ligne", "Votre demande va uniquement au fournisseur que vous avez choisi, et seulement après l’ajout d’une clé."],
      ["Mots de passe et clés", "Les clés SSH, les fichiers d’identifiants et les champs de mot de passe sont fermés à l’agent."],
      ["Isolation", "Si vous le souhaitez, les commandes s’exécutent dans un espace isolé : sans réseau et sans sortir du dossier du projet."],
    ],
  },
  setup: {
    title: "Démarrez en trois étapes",
    steps: [
      ["Téléchargez et installez", "Nero et Nero Browser sont réunis dans un seul programme d’installation Windows."],
      ["Connectez un modèle", "Installez Ollama et téléchargez un modèle, ou collez votre propre clé API."],
      ["Donnez une tâche", "Ouvrez Chat ou Agent et écrivez ce qu’il vous faut."],
    ],
    note: "Les modèles d’IA ne sont pas inclus dans le programme d’installation. Les fournisseurs en ligne peuvent facturer les leurs.",
    youtube: "Voir Nero à l’œuvre sur YouTube",
  },
  pricing: {
    title: "Commencez gratuitement",
    soonBody: "Nero est gratuit aujourd’hui. L’offre Pro ouvre bientôt.",
    freePoints: ["Chat, agent et widget", "Un modèle local ou votre propre clé API", "Nero Browser s’installe avec"],
    proPoints: ["Tout ce qui est dans Free", "Nero Code : l’éditeur (IDE) et le terminal", "Vous soutenez le développement de Nero"],
    per: "par mois",
    soon: "Bientôt disponible",
    soonNote: "Le paiement de Pro n’est pas encore ouvert. Il se fera avec Kaspi ; rien n’est prélevé automatiquement.",
    soonAnswer:
      "Oui, Nero est aujourd’hui gratuit à télécharger et à utiliser. Une offre Pro à {price} par mois arrive bientôt. Les modèles d’IA et les API tierces peuvent avoir leur propre coût.",
  },
  about: {
    title: "Nous créons un agent qui fait le travail sur l’ordinateur",
    body: "Nero ne se contente pas de répondre : il travaille avec les fichiers, le terminal et les applications, et demande avant une action risquée. L’interface est en kazakh, en russe et en anglais.",
    cards: [
      ["Objectif", "Un assistant à qui chacun peut confier une tâche dans sa langue et qui rend un résultat fini."],
      ["Modèle économique", "Le téléchargement et les fonctions principales sont gratuits. L’offre Pro coûte {price} par mois."],
      ["Aujourd’hui", "La démo Nero 1.0.0 pour Windows est disponible au téléchargement sur ce site."],
      ["Ensuite", "Un modèle utilisable sans clé dès la connexion, les documents bureautiques et une version web."],
    ],
    team: "Équipe",
    founder: "Fondateur",
    contact: "Contact",
  },
  faq: {
    title: "Questions et réponses",
    free: "Nero est-il gratuit ?",
    terminal: ["Puis-je l’utiliser dans un terminal ?", "Oui. Après l’installation, ouvrez un nouveau terminal ou une fenêtre VS Code et tapez nero."],
    items: [
      ["Fonctionne-t-il sans internet ?", "Oui, avec un modèle local dans Ollama. La recherche web et les modèles en ligne ont besoin d’une connexion."],
      ["Les modèles d’IA sont-ils inclus ?", "Non. Installez Ollama et téléchargez un modèle, ou connectez un fournisseur en ligne avec votre propre clé."],
      ["Quelle version de Windows faut-il ?", "Windows 10 ou 11 en 64 bits. Il n’y a pas encore de version Mac ou Linux."],
      [
        "Pourquoi Windows affiche-t-il un avertissement à l’installation ?",
        "Le programme d’installation n’a pas encore de signature numérique, donc Windows ne le reconnaît pas. Téléchargez-le uniquement depuis ce site ou notre page GitHub et comparez son code SHA-256 à celui publié là-bas.",
      ],
      [
        "Nero peut-il agir sans mon autorisation ?",
        "Par défaut, il demande avant de supprimer, d’envoyer, d’installer et de lancer des commandes. Il existe aussi un interrupteur Auto-approve, que vous seul pouvez activer.",
      ],
      ["Quelles langues sont proposées ?", "Ce site existe en 27 langues. L’interface de Nero 1.0.0 est en kazakh, en russe et en anglais."],
      ["Où sont conservées mes clés API ?", "Sur votre ordinateur, séparément des réglages du chat."],
    ],
  },
  final: "Confiez à Nero sa première tâche",
  footer: {
    follow: "Suivez-nous",
    privacy: "Confidentialité",
  },
  privacy: {
    app: "Dans Nero : avec un modèle local, tout est traité sur votre ordinateur. La recherche web et les modèles en ligne ne fonctionnent qu’une fois que vous les avez activés. Les clés API sont conservées séparément des réglages du chat.",
    site: "Sur ce site : aucune analyse d’audience et aucune publicité. Votre choix de langue est conservé dans votre navigateur et les polices sont chargées depuis Google Fonts.",
  },
  alt: {
    film: "Court film : Nero crée le site d’un fleuriste, prépare des diapositives, corrige un bug et fait une capture d’écran",
    slides: "Diapositives du plan d’affaires d’un fleuriste, créées par Nero",
    fix: "Une correction de code dans Nero : une ligne retirée, une ligne ajoutée, vérifications réussies",
    explain: "Le panneau de Nero explique une ligne sélectionnée dans un rapport trimestriel",
    goal: "Une demande écrite à Nero : crée un site pour ma boutique de fleurs",
    plan: "Le plan de Nero pour le site, en quatre étapes",
    approval: "Nero demande à contrôler l’ordinateur, avec les boutons Approve et Reject",
    checks: "Un fichier modifié et une vérification réussie dans Nero",
    window: "La fenêtre de Nero Code : le chat, le site de café créé et la liste des fichiers",
    cli: "Nero, dans un terminal, coupe le son de l’ordinateur portable sur demande",
    browser: "Un nouvel onglet dans Nero Browser",
  },
};

export default fr;

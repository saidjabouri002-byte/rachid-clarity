// Source unique de tout le texte de la page — texte fourni, mot pour mot.

export const brand = {
  name: "The Business Clarity & Growth System",
  wordmark: "clarity",
  price: "200 $",
  checkoutUrl: process.env.NEXT_PUBLIC_CHECKOUT_URL ?? "#offre",
};

export const nav = {
  links: [
    { label: "Méthode", href: "#methode" },
    { label: "Programme", href: "#programme" },
    { label: "Feuille de route", href: "#roadmap" },
    { label: "Offre", href: "#offre" },
    { label: "FAQ", href: "#faq" },
  ],
  cta: "Rejoindre — 200 $",
};

export const hero = {
  badge: "Une méthode en 4 phases · 90 jours",
  titleA: "Arrêtez de travailler sans",
  titleTileWord: "direction.",
  titleB: "Construisez enfin un business qui",
  titleGradient: "avance.",
  // Vidéo VSL : mettez un lien YouTube / Vimeo, ou un fichier placé dans /public (ex. "/vsl.mp4").
  // Tant que `src` est vide, un emplacement avec bouton lecture s'affiche.
  vsl: {
    src: "",
    poster: "",
    label: "Regardez la présentation",
    duration: "",
    placeholder: "Vidéo bientôt disponible",
  },
  subtitle:
    "En 90 jours, passez d'une activité désorganisée à un business structuré, avec une offre qui se démarque, un système pour attirer des clients et une stratégie claire pour développer votre croissance.",
  cta: "JE VEUX STRUCTURER MON BUSINESS",
  bullets: [
    "Une méthode structurée, étape par étape.",
    "Des outils concrets à appliquer à votre activité.",
    "Une feuille de route sur 90 jours.",
    "Adapté aux entrepreneurs débutants comme aux professionnels déjà actifs.",
  ],
  leftChips: ["Idées dispersées", "Sans direction", "Doutes", "Prospection irrégulière"],
  rightChips: ["Offre claire", "Nouveau client", "Priorités définies", "Croissance"],
  body: [
    "Vous avez l'ambition. Vous avez les idées. Vous êtes prêt à faire les efforts nécessaires.",
    "Mais travailler davantage ne suffit pas lorsque vous ne savez pas exactement quelles actions produisent des résultats.",
    "Imaginez avoir une direction claire, savoir quoi faire chaque semaine et disposer d'un véritable système pour transformer vos efforts en opportunités commerciales.",
  ],
  bodyStrongPrefix: "C'est précisément l'objectif de ",
  bodyStrong: "The Business Clarity & Growth System.",
  bodyEnd:
    "Une méthode pratique en 4 phases pour clarifier votre business, construire une offre convaincante, développer votre acquisition de clients et organiser votre croissance.",
};

export const problem = {
  label: "Le constat",
  titleBefore: "Vous donnez beaucoup à votre business. Mais obtenez-vous vraiment les",
  titleHighlight: "résultats",
  titleAfter: "que vous méritez ?",
  subtitle: [
    "Vous travaillez. Vous cherchez des solutions. Vous essayez de nouvelles stratégies.",
    "Pourtant, malgré tous vos efforts, votre activité ne progresse pas comme vous le souhaitez.",
  ],
  question: "Vous vous reconnaissez dans ces situations ?",
  items: [
    {
      n: "01",
      title: "Vous avancez sans véritable direction.",
      text: "Vous avez beaucoup d'idées, mais vous ne savez pas lesquelles prioriser. Vous passez d'un projet à l'autre sans construire une stratégie cohérente.",
    },
    {
      n: "02",
      title: "Trouver de nouveaux clients reste imprévisible.",
      text: "Un mois, les opportunités arrivent. Le suivant, tout ralentit. Vous dépendez encore trop des recommandations ou d'une prospection irrégulière.",
    },
    {
      n: "03",
      title: "Vous travaillez beaucoup, mais vos revenus ne suivent pas.",
      text: "Vos journées sont bien remplies, pourtant votre activité ne se développe pas au rythme de vos efforts.",
    },
    {
      n: "04",
      title: "Vous avez du mal à vous différencier.",
      text: "Vos prospects comparent vos services à ceux de vos concurrents. Vous savez que vous apportez de la valeur, mais vous avez du mal à la communiquer.",
    },
    {
      n: "05",
      title: "Chaque décision devient une source de doute.",
      text: "Faut-il investir en publicité ? Changer son offre ? Publier davantage ? Vous hésitez constamment, avec la peur de perdre du temps et de l'argent.",
    },
    {
      n: "06",
      title: "Vous portez toute votre activité sur vos épaules.",
      text: "Marketing, vente, stratégie, organisation : tout dépend de vous, sans véritable système pour structurer vos actions.",
    },
  ],
  conclusionTitle: "Le véritable problème n'est pas votre manque d'efforts.",
  conclusionText: [
    "C'est l'absence d'un système clair qui transforme vos efforts en actions stratégiques et mesurables.",
    "Et tant que ce système n'existe pas, travailler davantage risque simplement de vous fatiguer davantage.",
  ],
  conclusionCta: "Découvrir la méthode",
};

export const bigIdea = {
  label: "La big idea",
  titleBefore: "Votre business n'a pas besoin de plus d'efforts. Il a besoin d'un meilleur",
  titleHighlight: "système.",
  paragraphs: [
    "Beaucoup d'entrepreneurs pensent que la prochaine stratégie marketing, une nouvelle publicité ou davantage de contenu suffiront à débloquer leur croissance.",
    "Mais si votre positionnement manque de clarté, si votre offre ne convainc pas et si votre acquisition de clients n'est pas structurée, multiplier les actions ne résoudra pas le problème de fond.",
  ],
  strong: "La vraie croissance commence par les bonnes fondations.",
  imagineTitle: "Imaginez un business dans lequel :",
  imagine: [
    "Vous savez précisément qui vous voulez attirer.",
    "Votre offre communique clairement sa valeur.",
    "Vous disposez d'un processus pour générer des opportunités commerciales.",
    "Vous connaissez vos priorités chaque semaine.",
    "Vous prenez vos décisions à partir d'indicateurs concrets.",
    "Vous améliorez progressivement ce qui fonctionne.",
  ],
  footer: "Vous ne travaillez plus simplement pour faire avancer votre activité.",
  footerStrong: "Vous construisez un système qui donne une direction à chaque effort.",
};

export const solution = {
  label: "La solution",
  titleBefore: "Découvrez The Business Clarity & Growth",
  titleHighlight: "System",
  tagline: "De la confusion à la clarté. De la clarté à l'action. De l'action à la croissance.",
  subtitle:
    "Un programme pratique conçu pour vous aider à structurer votre activité et développer votre stratégie commerciale, sans vous perdre dans des dizaines de méthodes contradictoires.",
  intro: "L'approche repose sur quatre étapes complémentaires :",
  steps: [
    {
      title: "Clarifier votre business.",
      text: "Comprendre votre situation, identifier vos blocages et définir votre direction.",
    },
    {
      title: "Construire une offre convaincante.",
      text: "Transformer votre expertise ou votre activité en une proposition de valeur claire et différenciée.",
    },
    {
      title: "Développer votre acquisition de clients.",
      text: "Mettre en place un processus concret pour attirer des prospects et créer des opportunités de vente.",
    },
    {
      title: "Organiser votre croissance.",
      text: "Mesurer vos actions, identifier vos améliorations et préparer les prochaines étapes.",
    },
  ],
  lines: [
    "Pas de théorie interminable à accumuler.",
    "Pas de stratégies compliquées à suivre aveuglément.",
  ],
  lineStrong: "Une méthode structurée pour savoir quoi faire, pourquoi le faire et dans quel ordre.",
  cta: "DÉCOUVRIR LA MÉTHODE",
};

export const beforeAfter = {
  label: "Avant / Après",
  titleBefore: "Et si, dans 90 jours, votre business fonctionnait avec beaucoup plus de",
  titleHighlight: "clarté ?",
  todayTag: "AUJOURD'HUI",
  todayTitle: "Votre situation actuelle",
  today: [
    "Vous avancez sans stratégie précise.",
    "Vous cherchez constamment de nouvelles façons d'attirer des clients.",
    "Vous avez du mal à présenter ce qui rend votre offre différente.",
    "Vous consacrez du temps à des actions sans connaître leur impact.",
    "Vous ne savez pas toujours quelle décision prendre ensuite.",
    "Votre activité repose fortement sur vos efforts quotidiens.",
  ],
  goalTag: "VOTRE OBJECTIF",
  goalTitle: "Ce que vous allez construire",
  goal: [
    "Une direction commerciale claire et des objectifs définis.",
    "Une offre structurée qui met en avant votre valeur.",
    "Un système d'acquisition adapté à votre activité.",
    "Une feuille de route pour avancer avec méthode.",
    "Des indicateurs simples pour suivre vos performances.",
    "Des processus mieux organisés pour faire évoluer votre business.",
  ],
  footer: "Votre objectif n'est pas simplement d'en savoir davantage sur le business.",
  footerStrong: "C'est de disposer d'une structure concrète que vous pouvez appliquer, mesurer et améliorer.",
};

export const mechanism = {
  label: "Le mécanisme unique",
  titleBefore: "4 phases. Une seule direction : construire les fondations d'un business capable de",
  titleHighlight: "progresser.",
  subtitle:
    "Chaque phase répond à un blocage précis et vous permet de construire un élément essentiel de votre activité.",
  phases: [
    {
      n: "01",
      name: "BUSINESS CLARITY",
      title: "Arrêtez de deviner vos prochaines actions. Donnez enfin une direction claire à votre business.",
      intro: [
        "Avant de vouloir attirer davantage de clients, vous devez comprendre votre situation et identifier les véritables obstacles à votre progression.",
      ],
      listIntro: "Dans cette phase, vous allez :",
      items: [
        "Analyser votre activité et ses blocages.",
        "Définir vos objectifs commerciaux.",
        "Clarifier votre positionnement.",
        "Identifier précisément votre client idéal.",
        "Déterminer les actions prioritaires.",
        "Construire une direction stratégique cohérente.",
      ],
      deliverable:
        "une analyse claire de votre business et une feuille de route pour avancer sans vous disperser.",
    },
    {
      n: "02",
      name: "IRRESISTIBLE OFFER",
      title: "Ne vendez plus simplement un service. Construisez une offre qui donne envie d'acheter.",
      intro: [
        "Vous pouvez avoir une excellente compétence et malgré tout rencontrer des difficultés à vendre.",
        "La différence se joue souvent dans la manière dont vous présentez votre valeur.",
      ],
      listIntro: "Dans cette phase, vous allez :",
      items: [
        "Identifier les problèmes que vos prospects cherchent réellement à résoudre.",
        "Comprendre les résultats qu'ils désirent.",
        "Construire une proposition de valeur convaincante.",
        "Mettre en avant votre différenciation.",
        "Structurer votre tarification.",
        "Préparer une présentation commerciale claire.",
      ],
      deliverable: "une offre structurée et différenciée, prête à être présentée à vos prospects.",
    },
    {
      n: "03",
      name: "CLIENT ACQUISITION SYSTEM",
      title: "Ne laissez plus l'arrivée de vos prochains clients dépendre uniquement du hasard.",
      intro: [
        "Avoir une bonne offre est essentiel. Mais encore faut-il qu'elle atteigne les bonnes personnes.",
        "L'objectif de cette phase est de construire un processus concret pour développer vos opportunités commerciales.",
      ],
      listIntro: "Vous allez :",
      items: [
        "Identifier les meilleurs canaux d'acquisition pour votre activité.",
        "Définir votre stratégie de prospection.",
        "Organiser votre génération de prospects.",
        "Structurer le suivi de vos contacts.",
        "Améliorer la présentation de votre offre.",
        "Construire un processus de vente plus clair.",
      ],
      deliverable: "un système d'acquisition prêt à être testé, mesuré et progressivement amélioré.",
    },
    {
      n: "04",
      name: "BUSINESS GROWTH & OPTIMIZATION",
      title: "Passez d'une succession d'actions à une stratégie de croissance mieux maîtrisée.",
      intro: [
        "Une fois votre activité structurée et votre système d'acquisition lancé, la prochaine étape consiste à comprendre ce qui fonctionne réellement.",
      ],
      listIntro: "Vous allez :",
      items: [
        "Suivre les indicateurs essentiels de votre activité.",
        "Identifier les actions les plus efficaces.",
        "Repérer les points qui freinent vos conversions.",
        "Améliorer vos processus commerciaux.",
        "Organiser vos priorités de croissance.",
        "Construire votre plan d'optimisation continue.",
      ],
      deliverable: "une stratégie d'amélioration fondée sur vos performances et vos priorités réelles.",
    },
  ],
  cta: "JE VEUX CONSTRUIRE MON SYSTÈME",
};

export const whatYouGet = {
  label: "Ce que vous obtenez",
  titleBefore: "Vous n'obtenez pas seulement une méthode. Vous obtenez les",
  titleHighlight: "ressources",
  titleAfter: "pour la mettre en pratique.",
  subtitle:
    "The Business Clarity & Growth System réunit les outils essentiels pour vous aider à avancer avec une structure claire.",
  items: [
    {
      n: "01",
      title: "Business Clarity Framework",
      text: "Un cadre pour analyser votre activité, comprendre ce qui freine votre progression et identifier vos priorités stratégiques.",
    },
    {
      n: "02",
      title: "90-Day Business Roadmap",
      text: "Une feuille de route pour organiser votre travail sur 90 jours et savoir sur quelles actions vous concentrer.",
    },
    {
      n: "03",
      title: "Irresistible Offer Blueprint",
      text: "Une méthode de construction d'offre pour clarifier votre proposition de valeur, votre différenciation et votre tarification.",
    },
    {
      n: "04",
      title: "Client Acquisition Playbook",
      text: "Un guide pratique pour identifier vos canaux d'acquisition, organiser votre prospection et développer vos opportunités commerciales.",
    },
    {
      n: "05",
      title: "Ready-to-Use Business Templates",
      text: "Des modèles prêts à adapter à votre activité pour vous aider à structurer votre travail et gagner du temps.",
    },
    {
      n: "06",
      title: "Growth Tracking Scorecard",
      text: "Un tableau de suivi pour mesurer vos actions, observer votre progression et identifier les améliorations prioritaires.",
    },
  ],
  bonusTag: "BONUS",
  bonusTitle: "QUICK START CHECKLIST",
  bonusText: [
    "Ne perdez pas vos premières semaines à vous demander par où commencer.",
    "Une checklist simple pour identifier vos premières actions et passer rapidement de la réflexion à l'exécution.",
  ],
  advantageTitle: "Le véritable avantage ?",
  advantageText:
    "Vous ne repartez pas uniquement avec des connaissances. Vous disposez de cadres, de modèles et d'une méthode pour les appliquer directement à votre propre activité.",
};

export const forWho = {
  label: "Pour qui ?",
  titleBefore:
    "Que vous démarriez ou que vous soyez déjà entrepreneur, le problème reste souvent le même : comment construire une activité qui progresse avec",
  titleHighlight: "méthode ?",
  profiles: [
    {
      q: "Vous démarrez votre activité ?",
      a: "Vous voulez éviter de perdre des mois à tester des idées sans direction et poser les bonnes fondations dès le départ.",
      emoji: "🧑‍🚀",
      bg: "#FFE6C7",
    },
    {
      q: "Vous êtes freelance ou indépendant ?",
      a: "Vous avez des compétences, mais vous souhaitez mieux présenter votre valeur et développer votre acquisition de clients.",
      emoji: "👩‍💻",
      bg: "#DCEBFF",
    },
    {
      q: "Vous dirigez une petite entreprise ?",
      a: "Vous avez déjà une activité, mais vous voulez structurer vos opérations commerciales et organiser votre croissance.",
      emoji: "🧑‍💼",
      bg: "#E4F7E9",
    },
    {
      q: "Vous êtes consultant ou prestataire de services ?",
      a: "Vous souhaitez différencier votre expertise, améliorer votre offre et développer un processus d'acquisition plus clair.",
      emoji: "👨‍🏫",
      bg: "#EEE4FF",
    },
    {
      q: "Vous êtes entrepreneur, mais vous avez l'impression de stagner ?",
      a: "Vous êtes prêt à agir, mais vous cherchez une méthode pour concentrer vos efforts sur les bonnes priorités.",
      emoji: "🧔",
      bg: "#FFE3EA",
    },
  ],
  notForTitle: "Ce programme n'est pas fait pour vous si…",
  notForText:
    "Vous cherchez une promesse de revenus faciles, une méthode magique ou des résultats sans application.",
  forText:
    "Il s'adresse aux entrepreneurs qui veulent arrêter d'improviser et commencer à construire avec méthode.",
};

export const whyDifferent = {
  label: "Pourquoi c'est différent",
  titleBefore: "Encore une formation business à regarder et à oublier ? Ce n'est pas",
  titleHighlight: "l'objectif.",
  traditionalTitle: "L'approche traditionnelle",
  traditional: [
    "Vous consommez des heures de vidéos, découvrez de nouvelles stratégies et accumulez des informations.",
    "Mais lorsque vous revenez à votre activité, une question reste sans réponse :",
  ],
  quote: "« Concrètement, qu'est-ce que je dois faire maintenant ? »",
  cta: "Commencer",
  colOthers: "Formation classique",
  ourTitle: "L'approche Business Clarity & Growth System",
  rows: [
    { label: "Vous partez de votre situation réelle.", others: false },
    { label: "Vous identifiez vos blocages.", others: false },
    { label: "Vous clarifiez votre direction.", others: false },
    { label: "Vous construisez votre offre.", others: true },
    { label: "Vous organisez votre acquisition de clients.", others: false },
    { label: "Puis vous mesurez et améliorez vos actions.", others: false },
  ],
  differenceLabel: "La différence :",
  difference:
    "vous ne cherchez pas seulement à apprendre comment développer un business. Vous travaillez à construire votre propre système de développement.",
  strong: "Moins de dispersion. Plus de clarté. Des actions mieux structurées.",
};

export const roadmap = {
  label: "Feuille de route",
  titleBefore: "Votre feuille de route sur 90 jours : de la clarté à",
  titleHighlight: "l'exécution.",
  steps: [
    {
      days: "JOURS 01 À 30",
      milestone: "J30",
      name: "CLARIFY & BUILD",
      title: "Construisez les fondations.",
      text: "Pendant cette première étape, vous travaillez sur votre positionnement, votre client idéal, vos objectifs et votre offre.",
      goalLabel: "Votre objectif au jour 30 :",
      goal: "disposer d'une direction stratégique claire et d'une offre structurée, prête à être présentée.",
    },
    {
      days: "JOURS 31 À 60",
      milestone: "J60",
      name: "LAUNCH & ACQUIRE",
      title: "Transformez votre stratégie en actions commerciales.",
      text: "Vous commencez à déployer votre système d'acquisition, à prospecter, à présenter votre offre et à observer les premières réactions de votre marché.",
      goalLabel: "Votre objectif au jour 60 :",
      goal: "disposer d'un processus d'acquisition actif, avec des premières données à analyser.",
    },
    {
      days: "JOURS 61 À 90",
      milestone: "J90",
      name: "OPTIMIZE & GROW",
      title: "Mesurez, améliorez et préparez la suite.",
      text: "Vous analysez vos actions, identifiez les blocages et définissez vos prochaines priorités.",
      goalLabel: "Votre objectif au jour 90 :",
      goal: "disposer d'un business mieux structuré, d'un système d'acquisition que vous pouvez continuer à améliorer et d'un plan concret pour la suite.",
    },
  ],
  footer: "90 jours pour construire vos fondations. Pas simplement pour accumuler des informations.",
};

export const about = {
  label: "À propos",
  titleBefore: "Pourquoi j'ai créé The Business Clarity & Growth",
  titleHighlight: "System",
  badge: "Créateur du programme",
  paragraphs: [
    "Je suis Rachid.",
    "Au fil de mon parcours professionnel, j'ai constaté un problème fréquent chez les entrepreneurs.",
    "Beaucoup ont des compétences. Beaucoup travaillent dur. Beaucoup possèdent des idées et de véritables ambitions.",
    "Pourtant, ils rencontrent les mêmes obstacles : ils ne savent pas toujours comment structurer leur activité, quelles actions prioriser ou comment développer leurs opportunités commerciales.",
  ],
  quote:
    "Le problème n'est pas toujours le manque de motivation ou de connaissances. C'est souvent le manque de clarté et de méthode.",
  paragraphs2: [
    "C'est ce constat qui m'a poussé à développer The Business Clarity & Growth System.",
    "Mon objectif est de rendre la structuration et le développement d'un business plus accessibles, à travers une approche pratique, organisée et adaptée à la réalité des entrepreneurs.",
    "Je veux vous aider à passer d'une multitude d'idées et d'actions dispersées à une stratégie que vous comprenez et pouvez appliquer.",
    "Parce qu'un entrepreneur qui sait où il va peut prendre des décisions plus éclairées et concentrer ses efforts sur ce qui compte réellement.",
  ],
  signName: "Rachid",
  signRole: "Fondateur, The Business Clarity & Growth System",
};

export const offer = {
  label: "L'offre",
  titleBefore:
    "Combien de temps allez-vous encore avancer sans savoir exactement ce qui fait progresser votre",
  titleHighlight: "business ?",
  paragraphs: [
    "Vous pouvez continuer à tester de nouvelles stratégies, chercher des conseils et multiplier les actions sans véritable direction.",
    "Ou décider de poser des fondations plus solides.",
  ],
  quote: [
    "Ce n'est pas simplement un investissement dans de nouvelles informations.",
    "C'est un investissement dans une méthode, des outils et une structure que vous pourrez appliquer pour prendre de meilleures décisions et développer votre activité.",
  ],
  productTitle: "THE BUSINESS CLARITY & GROWTH SYSTEM",
  productText:
    "Un système pratique pour clarifier votre stratégie, construire une offre convaincante, développer votre acquisition de clients et organiser votre croissance.",
  includesTitle: "Voici ce que comprend votre accès :",
  includes: [
    "Le programme complet Business Clarity & Growth System.",
    "La méthode structurée en 4 phases.",
    "Votre feuille de route Business sur 90 jours.",
    "Le Business Clarity Framework.",
    "L'Irresistible Offer Blueprint.",
    "Le Client Acquisition Playbook.",
    "Les Business Templates prêts à adapter.",
    "Le Growth Tracking Scorecard.",
    "Le bonus Quick Start Checklist.",
  ],
  includesFooter:
    "Un ensemble de ressources pensées pour vous aider à passer de la confusion à une exécution plus structurée.",
  tabs: ["Paiement unique", "2 paiements"],
  investLabel: "Votre investissement",
  priceFull: "200 $",
  priceSplit: "2 × 100 $",
  splitNote: "Ou 2 paiements de 100 $.",
  cta: "OUI, JE VEUX STRUCTURER MON BUSINESS",
  micro: "Commencez à construire vos fondations avec une direction claire.",
};

export const guarantee = {
  badge: "7 JOURS",
  title: "Découvrez le programme avec davantage de sérénité.",
  paragraphs: [
    "Investir dans une nouvelle méthode peut soulever des questions, et c'est normal.",
    "Notre objectif est que vous puissiez découvrir un programme conforme à ce qui vous a été présenté.",
  ],
  strong: "Garantie de satisfaction de 7 jours.",
  conditions:
    "Si le contenu du programme ne correspond pas à sa description, vous pouvez demander un remboursement pendant les sept premiers jours, conformément aux conditions de remboursement applicables.",
  footer: "Votre décision doit reposer sur une présentation claire de ce que comprend le programme.",
};

export const faq = {
  label: "FAQ",
  titleBefore: "Vos",
  titleHighlight: "questions",
  subtitle: "Tout ce que vous devez savoir avant de rejoindre le programme.",
  items: [
    {
      q: "Et si je débute complètement ?",
      a: "La méthode commence par les fondations. Vous pourrez travailler sur votre cible, votre positionnement et votre offre, même si votre activité est encore en construction.",
    },
    {
      q: "J'ai déjà un business. Est-ce que ce programme peut m'aider ?",
      a: "Oui. Vous pourrez vous appuyer sur votre situation actuelle pour identifier vos blocages, revoir votre offre et structurer davantage votre acquisition de clients.",
    },
    {
      q: "Dois-je maîtriser le marketing ou la vente ?",
      a: "Non. La méthode aborde les éléments essentiels de manière structurée. L'important est d'être prêt à apprendre et à appliquer les exercices.",
    },
    {
      q: "Est-ce que je vais réellement pouvoir appliquer ce que j'apprends ?",
      a: "C'est l'objectif central du programme. Chaque phase est orientée vers la construction d'un élément concret de votre activité, avec des cadres et des outils pratiques.",
    },
    {
      q: "Combien de temps faut-il pour obtenir des résultats ?",
      a: "Vous pouvez commencer à clarifier votre stratégie et vos priorités dès les premiers jours. Les résultats commerciaux dépendront de votre activité, de votre marché et de la qualité de votre exécution.",
    },
    {
      q: "Les résultats commerciaux sont-ils garantis ?",
      a: "Non. Le programme fournit une méthode pour construire et améliorer votre stratégie, sans garantir un chiffre d'affaires ou un nombre précis de clients.",
    },
    {
      q: "Dois-je investir dans des publicités ou des outils supplémentaires ?",
      a: "Pas nécessairement pour démarrer. Les stratégies doivent être adaptées à votre activité et aux ressources dont vous disposez.",
    },
    {
      q: "Comment fonctionne le programme sur 90 jours ?",
      a: "La méthode suit une feuille de route de 90 jours, avec des objectifs de progression. Les modalités exactes d'accès et le rythme de formation seront précisés lors de l'inscription.",
    },
    {
      q: "Comment rejoindre le programme ?",
      a: "Cliquez sur le bouton d'inscription, choisissez votre option de paiement et suivez les étapes indiquées pour accéder au programme.",
    },
  ],
  contactTitle: "Vous ne trouvez pas votre réponse ?",
  contactCta: "Nous contacter",
};

export const finalCta = {
  badge: "The Business Clarity & Growth System",
  titleBefore:
    "Dans 90 jours, votre business pourrait toujours manquer de direction. Ou vous pourriez avoir construit les fondations de sa prochaine étape de",
  titleHighlight: "croissance.",
  paragraphs: [
    "Le temps passera dans les deux cas.",
    "Vous pouvez continuer à multiplier les actions, chercher de nouvelles stratégies et essayer de comprendre pourquoi votre activité ne progresse pas comme vous le souhaitez.",
    "Ou choisir de commencer à travailler avec une méthode plus claire.",
  ],
  chips: ["Une direction.", "Une offre structurée.", "Un système d'acquisition.", "Un plan de croissance."],
  after: "C'est ce que The Business Clarity & Growth System vous aide à construire, étape par étape.",
  lines: [
    "Vous n'avez pas besoin d'avoir toutes les réponses aujourd'hui.",
    "Vous avez besoin de savoir par où commencer et quelles actions réaliser ensuite.",
  ],
  question: "Prêt à donner une véritable direction à votre business ?",
  cta: "JE REJOINS LE PROGRAMME — 200 $",
  micro: "Arrêtez d'avancer au hasard. Commencez à construire avec méthode.",
};

export const footer = {
  social: "Réseaux",
  contactTitle: "Nous écrire",
  contactText: "Une question avant de rejoindre ? Écrivez-nous.",
  columns: [
    {
      title: "Programme",
      links: [
        { label: "Méthode", href: "#methode" },
        { label: "Phases", href: "#mecanisme" },
        { label: "Ressources", href: "#programme" },
      ],
    },
    {
      title: "Explorer",
      links: [
        { label: "Feuille de route", href: "#roadmap" },
        { label: "Offre", href: "#offre" },
        { label: "Garantie", href: "#garantie" },
      ],
    },
    {
      title: "Aide",
      links: [
        { label: "FAQ", href: "#faq" },
        { label: "Contact", href: "#faq" },
        { label: "Conditions de remboursement", href: "#garantie" },
      ],
    },
  ],
  copyright: "© 2026 The Business Clarity & Growth System. Tous droits réservés.",
  legal: ["Mentions légales", "Confidentialité", "Cookies"],
};

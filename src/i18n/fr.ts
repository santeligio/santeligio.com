import type { it } from './it';

// French copy, translated from the Italian source. Piedmontese and historical
// terms are deliberately left in the original — Baja, Abbà, Cartunè, Priore,
// ciuchinere, "La Mandoulera" — and glossed on first use, because they name
// specific local things that have no French equivalent. Needs review by
// someone who knows the tradition.
export const fr: typeof it = {
  code: 'fr',
  label: 'Français',
  htmlLang: 'fr',
  ogLocale: 'fr_FR',
  dateLocale: 'fr-FR',

  siteDescription:
    "Site officiel de la Compagnia di Sant'Eligio de Vernante : l'histoire des charretiers de la vallée de la Vermenagna, ses membres et ses actualités.",

  nav: {
    home: 'Accueil',
    storia: 'Histoire',
    baja: 'La Baja',
    news: 'Actualités',
    galleria: 'Galerie',
    contatti: 'Contact',
  },

  ui: {
    skipToContent: 'Aller au contenu',
    mainNav: 'Navigation principale',
    footerNav: 'Navigation du pied de page',
    menu: 'Menu',
    close: 'Fermer',
    language: 'Langue',
    footerTagline:
      'Vernante (CN), Italie — une longue histoire que nous aimons rappeler.',
    footerPages: 'Pages',
    footerContacts: 'Contact',
    rightsReserved: 'Tous droits réservés.',
    privacy: 'Confidentialité',
    accessibility: 'Accessibilité',
    siteMap: 'Plan du site',
    credits: 'Crédits',
  },

  hint: {
    fallback:
      "This site is written in Italian. Use your browser's built-in translation to read it in your language.",
    available: 'Ce site est également disponible en {lang}.',
    switchTo: 'Lire en {lang}',
  },

  home: {
    heroTitle: "Compagnia di Sant'Eligio",
    heroSubtitle: 'Une longue histoire que nous aimons rappeler',
    heroAlt: "La Compagnia à la fête de Sant'Eligio, Vernante, 9 juillet 1922",
    cta: "Découvrir l'histoire",
    quote:
      '« Nous voulons poursuivre une tradition qui se répète depuis deux cents ans. »',
    sociTitle: 'Les membres de la Compagnia',
    sociAlt: 'Photo de groupe des membres de la Compagnia, juillet 2024',
    sociCta: 'Voir la liste des membres',
    bajaCta: 'Découvrir la Baja',
    convenzioneCta: 'Lire la Convention',
  },

  storia: {
    metaTitle: 'Histoire',
    metaDescription:
      "L'histoire de la Compagnia di Sant'Eligio de Vernante, des charretiers de 1858 aux membres d'aujourd'hui.",
    heroTitle: "Compagnia di Sant'Eligio — Qui sommes-nous",
    heroAlt: 'Page de la Convention de 1858',
    sectionsNav: 'Sections de la page',
    linkStoria: 'Histoire',
    linkPriori: 'Liste des Priori',
    body: [
      "Le plus ancien témoignage de la Compagnia di Sant'Eligio de Vernante remonte au 5 avril 1858, date de la Convention signée par une vingtaine de membres qui exerçaient le métier de charretier — « Cartunè » dans le dialecte de Vernante.",
      "Le métier de « Cartunè » — que l'on pourrait comparer à celui de routier aujourd'hui — était un métier très lucratif dans la vallée de la Vermenagna, qui a toujours été une voie de liaison entre la province de Cuneo et la mer.",
      "La Compagnia di Sant'Eligio se transmet par tradition au sein des familles de ses membres.",
    ],
    convenzioneCta: 'Lire le texte complet de la Convention de 1858',
    photoAlt: 'Photo de groupe des membres de la Compagnia, juillet 2026',
    cappellaTitle: "L'ancienne chapelle",
    cappellaBody: [
      "L'ancienne chapelle de Sant'Eligio se trouvait sur la route de Limone. La Convention de 1858 engageait déjà les membres à contribuer à sa restauration et à son agrandissement.",
      "Le 13 juillet 1947, la fête y fut célébrée pour la dernière fois. Comme le raconte le bulletin paroissial de Vernante, la chapelle était démolie à la suite d'accords entre l'autorité ecclésiastique et l'administration de la verrerie, et devait être reconstruite « un peu plus en amont, dans les mêmes formes ».",
      "Contrairement à ces accords, la chapelle n'a jamais été reconstruite. En compensation partielle, la chapelle de la Residenza Sacro Cuore de Vernante abrite un vitrail représentant Sant'Eligio. On lit dans le registre de la Compagnia, à l'année 1999 :",
    ],
    cappellaQuote:
      "Les membres de la Compagnia ont décidé de verser une obole pour le paiement du vitrail de Sant'Eligio, situé dans la chapelle de la maison de retraite « Sacro Cuore » de Vernante. Coût du vitrail : 1 220 000 lires. […] Les 300 000 manquantes ont été prélevées sur le livret le 20-04-2000.",
    cappellaCta:
      'Lire la page du bulletin paroissial de 1947, traduite en français',
    prioriTitle: 'Liste des Priori',
    prioriIntro:
      'Les Priori de la Compagnia depuis 1913, année où commence le registre conservé.',
    prioriMissing: 'Priore non documenté',
    prioriUnnamed: 'Nom non publié',
    prioriRegister: 'Registre {year}',
    prioriDeduced:
      "Nom déduit de l'ordre des membres dans le registre, qui exercent la charge à tour de rôle : le Priore n'est pas expressément indiqué pour cette année.",
  },

  convenzione: {
    metaTitle: 'La Convention de 1858',
    metaDescription:
      "Le texte complet de la Convention du 5 avril 1858, par laquelle les membres de la Compagnia di Sant'Eligio de Vernante fixèrent leurs règles, et sa mise à jour de 1973.",
    heroTitle: 'La Convention de 1858',
    intro: [
      "Le 5 avril 1858, les membres de la Compagnia di Sant'Eligio mirent par écrit les règles de la Compagnia : comment on y entrait, comment se partageaient les frais de la fête, comment la chapelle serait restaurée et comment se prenaient les décisions.",
      'Le 15 août 1973, les membres confirmèrent ces règles, en actualisant la cotisation et en précisant quelques points. Les deux textes sont reproduits ci-dessous.',
    ],
    photoAlt: 'Les premières lignes manuscrites de la Convention de 1858',
    photoCaption: 'Le début de la Convention dans le manuscrit original.',
    sourceNote:
      'Le texte provient de la transcription du livre des membres réalisée en 2014 par Maurizia Bertaina et Loretta Macario.',
    translationNote: 'Ceci est une traduction française du texte italien.',
    documents: [
      {
        title: 'Convention, 5 avril 1858',
        opening: [
          "L'an mille huit cent cinquante-huit, le cinq avril, à Vernante.",
          "Les personnes soussignées, réunies de leur plein gré afin de mieux régler le service de la vénérable Compagnia di Sant'Eligio, établie dans l'église du même nom en ce lieu de Vernante, ont d'un commun accord convenu et arrêté ce qui suit :",
        ],
        articles: [
          "Toutes les personnes qui ont signé le présent acte, ou qui à l'avenir le signeraient ou y apposeraient leur marque en présence de deux témoins, sont et seront sans autre formalité considérées comme membres de ladite vénérable Compagnia di Sant'Eligio.",
          "Tous les membres sont tenus de contribuer, chaque année et ponctuellement, aux dépenses habituelles de la fête de Sant'Eligio, ainsi qu'à celles de la musique et du dîner, comme cela s'est pratiqué jusqu'à présent.",
          "La Compagnia désirant faire restaurer et agrandir la chapelle de Sant'Eligio, tous les membres seront tenus d'y contribuer, sur simple demande, pour la somme de dix lires chacun, ainsi que pour le transport des matériaux nécessaires.",
          "Les membres devront assister, selon l'usage, aux offices sacrés et aux solennités de la fête de Sant'Eligio, sauf empêchement légitime, lequel ne dispensera toutefois jamais du paiement de la quote-part de chacun.",
          "Si l'un des membres entendait démissionner, c'est-à-dire se retirer de la société, il devra en faire la déclaration verbale, en présence de deux témoins, au Priore ou Abbà de la Compagnia, trois mois au moins avant la fête de Sant'Eligio, et devra entre-temps payer, une fois pour toutes, dix lires, qui serviront à contribuer aux dépenses de la fête suivante.",
          "Enfin, en cas de contestation entre les membres, ou s'il fallait pourvoir à quelque autre besoin ou urgence touchant la bonne marche de la société, tous devront être personnellement invités à se réunir à un jour et à une heure fixés ; si les deux tiers au moins des membres sont présents, ils pourront délibérer à la majorité des voix, et les décisions prises seront obligatoires pour tous les membres.",
        ],
        closing: [
          "Les soussignés promettent d'observer et d'exécuter ce qui précède, sous peine, dans le cas contraire, de répondre des dommages et des frais.",
          "Et comme la chapelle de Sant'Eligio est propriété communale, la société se réserve de solliciter l'assistance et la coopération de cette administration pour les travaux de restauration nécessaires au bâtiment de ladite église.",
          'Et le présent acte sera déposé aux archives de la commune, afin de pouvoir y recourir dûment en cas de besoin.',
          "N.B. L'Abbà sera toujours nommé à tour de rôle, et celui qui refuserait devra payer une amende de vingt lires au profit de la société ; cette condition est de rigueur.",
          '[Suivent les signatures des membres]',
        ],
      },
      {
        title: 'Complément et mise à jour, 15 août 1973',
        opening: [
          'Complément et mise à jour de la convention écrite « Compagnia di S. Eligio ».',
          "L'an 1973, le 15 août, au domicile du Priore en exercice, le géomètre Aldo Macario, après expression des différents avis, il est décidé ce qui suit :",
        ],
        articles: [
          "L'entrée de nouveaux membres est admise. Toutes les conditions de l'acte précédent, du 5 avril 1858, restent en vigueur ; seule la cotisation est actualisée, de 10 à 10 000 lires, soit une revalorisation de 1 000 fois.",
          'Pour la cavalcade lors de la fête, le membre le plus ancien, ou la personne qui le remplace, aura droit de préséance.',
          'Le Priore ou Abbà dont vient le tour devra (sauf empêchement) être présent au moins pour le passage de témoin.',
        ],
        closing: ['Lu, confirmé et signé.', 'Vernante, le 15 août 1973'],
      },
    ],
    backLink: "Retour à l'histoire de la Compagnia",
  },

  bollettino1947: {
    metaTitle: 'Le bulletin paroissial de 1947',
    metaDescription:
      "La traduction française de la page du bulletin paroissial de Vernante sur la fête de Sant'Eligio du 13 juillet 1947, la dernière dans l'ancienne chapelle.",
    heroTitle: 'Le bulletin paroissial de 1947',
    intro: [
      "Cette page du bulletin paroissial de Vernante raconte la fête de Sant'Eligio du 13 juillet 1947, la dernière célébrée dans l'ancienne chapelle, et la bénédiction de la verrerie.",
      'Le texte de toute la page est reproduit ci-dessous, y compris les nouvelles qui ne concernent pas la Compagnia.',
    ],
    photoAlt:
      'La page imprimée du bulletin paroissial, en italien, traduite ci-dessous',
    photoCaption: 'La page originale du bulletin.',
    sourceNote:
      "Page fournie par Maurizio Macario (Mitto). Elle n'indique pas l'année : nous l'avons déduite du calendrier, car le 13 juillet 1947 était un dimanche, et des autres nouvelles.",
    translationNote: 'Ceci est une traduction française du texte italien.',
    articles: [
      {
        title: "[Fin d'un article commencé à la page précédente]",
        body: [
          "succession d'œuvres bonnes et saintes. La seule recommandation qu'il fit fut celle-ci : PRÆDICATE EVANGELIUM (Prêchez l'Évangile).",
          "Pour notre part, si nous avons des rétractations à faire, des scandales à réparer, des affaires importantes à régler avec notre prochain, n'attendons pas l'article de la mort pour y pourvoir. Sommes-nous certains d'en avoir encore le temps, ou les forces, ou la possibilité ?",
          "La Très Sainte Vierge Marie, élevée au Ciel, fut couronnée reine de tous les Anges et de tous les Saints. Rappelons-nous que, si nous voulons nous aussi arriver un jour au Ciel et y demeurer avec la Vierge dans les splendeurs de la gloire éternelle, nous devons être dévots à Marie, l'imiter dans ses vertus et suivre les enseignements qu'Elle nous a laissés, spécialement l'humilité, la pureté des mœurs et l'amour de notre Seigneur Jésus-Christ.",
        ],
        note: '',
      },
      {
        title: 'Fête de S. Eligio et bénédiction de la Verrerie',
        body: [
          "Le dimanche 13 juillet dernier, l'ancienne chapelle de S. Eligio, située sur la route de Limone, a écrit la dernière page de sa longue histoire. Tout le monde sait en effet qu'elle est démolie à la suite d'accords entre l'autorité ecclésiastique et l'administration de la Verrerie, et qu'elle sera reconstruite un peu plus en amont dans les mêmes formes. De nombreux fidèles assistèrent aux offices du matin et de l'après-midi, en se tenant aux abords de la petite chapelle, trop étroite pour les accueillir tous. Après les offices de l'après-midi, le curé procéda à la bénédiction du four de la Verrerie, en présence du président, M. Picco Pietro, de l'administrateur délégué, M. Ravera Giacomo, du directeur général, l'ingénieur Schiavo, de l'administrateur en chef, le comptable Lerda, du conseiller Pessina, maître maçon, du directeur, M. Giuseppe Vallais, du comptable Moresco et de M. Dutto, de l'entreprise de construction, et de beaucoup d'autres dont le nom nous échappe. Après la cérémonie, le Rév. Don Pepino, venu spécialement de Cuneo, parla à la foule massée devant l'établissement, en montrant combien l'Église a toujours eu, et a encore aujourd'hui, à cœur la protection et le bien-être des classes laborieuses. Le Rév. Don Pepino expliqua ensuite clairement le but et le fonctionnement des A.C.L.I. (les associations chrétiennes des travailleurs italiens), qui réunissent aujourd'hui en un faisceau puissant les travailleurs chrétiens. L'orateur fut vivement applaudi. Pendant toute la journée de fête, la fanfare prêta son concours ; elle montre une préparation et une cohésion toujours meilleures.",
        ],
        note: 'Finalement, la chapelle ne fut pas reconstruite.',
      },
      {
        title: "Grains d'encens",
        body: [
          "Le 29 juin dernier, à Novare, le Rév. Don Vallauri Donato, d'une famille de Vernante résidant dans cette ville, a été ordonné prêtre. Au nouveau prêtre, félicitations et meilleurs vœux.",
        ],
        note: '',
      },
      {
        title: 'Le départ du prévôt de Limone',
        body: [
          "Le 20 juin dernier, solennité de saint Pierre, le Rév. Pietro Falco, théologien et Cavaliere, prévôt de Limone depuis 43 ans, prenait congé de ses paroissiens pour se retirer dans un repos mérité au Sanctuaire de la Reine de la Paix à Fontanelle di Boves. À cette occasion, l'autorité ecclésiastique diocésaine lui conféra la dignité de chanoine honoraire de la cathédrale de Cuneo. Les habitants de Limone participèrent en masse aux manifestations de la journée pour témoigner leurs regrets et leur gratitude à leur excellent prévôt. Notre curé, spécialement délégué par Mgr le Vicaire général, apporta au chanoine Falco les félicitations et l'hommage du clergé de Cuneo, en formulant les meilleurs vœux pour ce très digne prêtre.",
        ],
        note: "L'original indique bien « 20 juin ». La solennité de saint Pierre tombe le 29 juin : il s'agit probablement d'une erreur d'impression.",
      },
    ],
    backLink: "Retour à l'histoire de la Compagnia",
  },

  baja: {
    metaTitle: 'La Baja',
    metaDescription:
      "La Baja de Vernante et le passage de témoin de la Compagnia di Sant'Eligio : ses origines, les emblèmes des Abbà et le rite qui renouvelle chaque année la tradition.",
    heroTitle: 'La Baja de Vernante',
    heroAlt:
      'Les Abbà et les membres de la Compagnia avec les hallebardes et le drapeau',
    intro: [
      "Chaque année, sur le parvis de l'église, la Compagnia di Sant'Eligio renouvelle le rite du passage de témoin : l'Abbà sortant confie à son successeur les hallebardes et le registre de la Compagnia, et avec eux la charge de garder, pendant un an, une tradition transmise à Vernante depuis des siècles.",
      'Le texte qui suit accompagne la cérémonie : il en raconte les origines, explique ce que signifient les emblèmes des Abbà et décrit le geste par lequel la tradition change de mains.',
    ],
    textTitle: 'Le passage de témoin de la Baja de Vernante',
    byline: 'Texte de',
    author: 'Loretta Macario',
    translationNote:
      "Traduction française de l'original italien. Les termes propres à la tradition locale sont laissés dans leur langue d'origine.",
    before: [
      "Bienvenue à vous tous, citoyens et hôtes de Vernante ! Nous nous trouvons aujourd'hui au cœur battant de notre plus ancienne fête, un moment où le présent s'incline respectueusement devant l'histoire.",
      "Pour saisir pleinement la magie de ce à quoi nous allons assister, il nous faut remonter dans le temps. Tout commence avec la vénérable Compagnia di Sant'Eligio, formellement établie par une convention écrite le 5 avril 1858, mais enracinée dans un passé bien plus lointain. Fondée pour entretenir et restaurer la chapelle dédiée au Saint — patron des Cartunè, les charretiers qui commerçaient le bois et d'autres marchandises — cette association est un lien indissoluble entre les générations. Aujourd'hui encore, pour appartenir à la « Baja » placée sous la protection de Sant'Eligio, il faut descendre d'un cercle restreint de familles historiques du village — les Macario, les Bertaina, les Risso — qui pendant des siècles ont transmis l'ancien et pénible métier des « Cartunè ».",
      "Mais qu'est-ce donc, exactement, que la Baja ? C'est une reconstitution d'origine médiévale dont les racines remontent à l'an 970 environ. La légende raconte que, sous la conduite même des chefs Abbà, les habitants de la vallée de Vernante se soulevèrent avec courage contre les terribles invasions sarrasines venues d'Espagne.",
      "Aujourd'hui, les protagonistes que vous voyez devant vous sont précisément les Abbà. Il n'existe aucune hiérarchie entre eux : il y a un seul Priore en fonction pour un an, et à ses côtés ses fidèles compagnons. Vous les reconnaîtrez aussitôt à leurs fiers emblèmes distinctifs :",
    ],
    items: [
      {
        name: 'La hallebarde',
        text: "une hampe ronde en bois surmontée d'une pointe de fer fourchue et dentelée, ornée d'un ruban rouge qui pend du haut, symbole du commandement.",
      },
      {
        name: 'Le chapeau',
        text: "un couvre-chef noir orné de rubans multicolores et brodés, surmonté d'un vif bouquet de fleurs artificielles et d'un panache bigarré.",
      },
      {
        name: 'Les mulets',
        text: "que nous n'avons plus aujourd'hui, mais qui étaient autrefois les véritables compagnons de route des anciens charretiers. Les jours de fête, ils étaient parés de rubans colorés et des traditionnelles « ciuchinere », les grelots qui résonnent en fête sur le museau et le cou des animaux (chaque famille avait les siens, avec la « couverture » colorée assortie pour habiller le cheval ou le mulet)",
      },
    ],
    after: [
      "Nous voici arrivés au moment le plus important et le plus solennel de la manifestation. Sur le parvis de l'église, après la célébration de la messe, l'Abbà sortant et l'Abbà entrant se retrouvent face à face pour le passage de témoin.",
      "Ce qui passe entre les mains du nouveau Priore n'est pas un simple témoin, mais l'histoire même de Vernante. L'ancien Abbà remet officiellement au nouveau les hallebardes parées, symbole de l'autorité et de la conduite de la Compagnia, ainsi que le registre de la Compagnia, qui conserve les noms de tous ceux qui ont exercé cette charge au fil des ans. Par ce geste, le témoin de la tradition est officiellement transmis.",
      "Aussitôt après ce passage, la solennité laissait autrefois place à la pure joie populaire. De la petite place appelée « La Mandoulera » partait le traditionnel défilé des « cavaliers anciens » : une parade joyeuse et colorée qui serpentait dans les rues du village, rejouant cette ancienne « armée populaire » célébrant la victoire et la liberté retrouvée. Vive la Baja, vive la Compagnia di Sant'Eligio, et bon passage de témoin à tous !",
    ],
    closingBefore:
      "Le texte du passage de témoin est de Loretta Macario, que nous remercions. Pour en savoir plus sur l'histoire de la Compagnia et la liste des Priori, voir la page ",
    closingLink: 'Histoire',
    closingAfter: '.',
  },

  galleria: {
    metaTitle: 'Galerie',
    metaDescription:
      "Photographies historiques et récentes de la Compagnia di Sant'Eligio.",
    heroTitle: 'Galerie',
    intro:
      "Une première collection de photographies de la Compagnia. La galerie s'enrichira au fur et à mesure que d'autres documents historiques et photographiques seront disponibles.",
    enlarged: 'Image agrandie',
    prev: 'Image précédente',
    next: 'Image suivante',
    openOriginal: "Ouvrir l'image originale",
    counter: '{n} sur {total}',
    genericAlt: "Photographie des archives de la Compagnia di Sant'Eligio",
    details: {
      '1947-07-13-bollettino-festa-vetreria.jpg':
        'Le texte complet, traduit en français, est accessible depuis la page Histoire.',
      'consegne-storiche-01.jpg':
        'On reconnaît, de gauche à droite : Risso Francesco, Macario Aldo, Bertaina Claudio, Pettavino Sebastiano (Priore, sous le drapeau), Berutti Stefano, Bertaina Adriano et Bassignano Sebastiano (Nini).',
      'foto-gruppo-storica-cavalli.jpg': [
        "Sur les mulets, de gauche à droite : Macario Gianpaolo, Macario Franco, Pettavino Piero (Pieretto), Macario Giovanni (Gianni 'd Carin), (non indiqué), (non indiqué), Macario Gianmarco (Gimmi 'd Tonino).",
        "Debout, de gauche à droite : Giacu Rous, Macario Aldo (Aldo 'd Nota), (non indiqué), (non indiqué), Pettavino Sebastiano (Bastianin dal Tripoli), Bassignano Sebastiano (Nini dal Torrente), Bertaina Claudio (Claudio 'd Neta), Macario Livio, (non indiqué), Macario Antonio (Tonino 'd Carlin), Bertaina Adriano (Adriano 'd Neta).",
        'Accroupis avec les hallebardes, de gauche à droite : Macario Maurizio (Mitto), Macario Christian.',
      ].join('\n'),
    } as Record<string, string>,
    captions: {
      'santeligio_1922.jpg':
        "La Compagnia à la fête de Sant'Eligio, Vernante, 9 juillet 1922",
      '1947-07-13-bollettino-festa-vetreria.jpg':
        "La fête de Sant'Eligio du 13 juillet 1947, la dernière dans l'ancienne chapelle, et la bénédiction de la verrerie, dans le bulletin paroissial de Vernante",
      'macario-elio-priore-a-cavallo.jpg':
        "Le Priore Macario Elio à cheval avec le drapeau à la fête de Sant'Eligio ; à sa droite Levrone Ido (Ido d'la Mulinera), derrière eux Bassignano Sebastiano (Nini), probablement en 1959",
      'macario-giovanni-trattoria-anni-30.jpg':
        "Macario Giovanni (Giuanin Gros) avec un cheval paré pour la fête, devant l'entrée de la trattoria « Nazionale », fin des années 1930",
      '1949-macario-aldo-priore-a-cavallo.jpg':
        "Fête de Sant'Eligio de 1949 : le Priore Macario Aldo (Aldo 'd Nota), à cheval avec le drapeau, précède Macario Emilio (Milio dal Martinet) ; à droite, Macario Antonio (Tonino 'd Carlin)",
      'macario-aldo-via-umberto-1950.jpg':
        "Macario Aldo (Aldo 'd Nota) sur une monture parée pour la fête, devant l'ancien portique de la maison familiale, via Umberto I, à Vernante, vers 1950",
      '1977-baja-cavalieri.jpg':
        'Cavaliers en costume dans la foule à la Baja de 1977 : en selle, au premier plan, Macario Gianpaolo et, à droite, Bodino Giorgio',
      'macario-giovanni-porta-bandiera.jpg':
        "Macario Giovanni (Gianni 'd Carin) porte le drapeau en procession en tant que Priore, juillet 1980",
      'baja-storica-rinfresco.jpg':
        "Le rafraîchissement pendant la fête : on reconnaît, de gauche à droite, Bodino Giorgio, Pettavino Sebastiano (Bastianin 'd Pietru) et Macario Gianpaolo",
      'baja-storica-corteo.jpg':
        "Le cortège de la fête dans les rues de Vernante : de gauche à droite, Macario Antonio (Tonino), Bassignano Sebastiano (Nini dal Torrente), Pettavino Sebastiano (Bastianin 'd Pietru) et Macario Aldo (Aldo 'd Nota)",
      'baja-storica-cavalli-1.jpg':
        "Bodino Giorgio sur le mulet harnaché de rouge, mené à la main dans les rues du village ; à gauche, Macario Antonio (Tonino 'd Carlin)",
      'baja-storica-cavalli-2.jpg':
        'Bodino Giorgio sur le mulet paré pour la fête, conduit à la main devant la mairie de Vernante',
      'baja-storica-cavalli-3.jpg':
        "Les cavaliers sur la Piazza La Mandoulera à Vernante : Bodino Giorgio et, avec le drapeau de Sant'Eligio, Risso Francesco, qui monte à la place de son père, le Priore sortant Risso Giovanni, juillet 1983",
      'consegne-storiche-01.jpg':
        "Les membres à côté de l'église, avec le drapeau et les hallebardes, le jour du passage de témoin, juillet 1983",
      'consegne-storiche-02.jpg':
        "La messe en plein air sur le parvis, célébrée par don Francesco Silvestro avec Gilberto Sarzotti comme servant d'autel, avec le drapeau et les hallebardes, juillet 1983",
      'consegne-storiche-03.jpg':
        "Les membres debout à côté de l'église, avec le drapeau et les hallebardes, juillet 1983",
      'consegne-storiche-04.jpg':
        "Pettavino Sebastiano (Bastianin 'd Pietru) lors du passage de témoin, avec le drapeau, les hallebardes, le chapeau à plumes et le registre de la Compagnia, juillet 1983",
      'consegne-storiche-05.jpg':
        'Le passage de témoin sur le parvis : le drapeau et le chapeau devant le prêtre, juillet 1983',
      'consegne-storiche-06.jpg':
        'Le passage de témoin sur le parvis : le chapeau change de mains à côté du drapeau, juillet 1983',
      'consegne-storiche-07.jpg':
        "Le passage de témoin sur le parvis : le chapeau, avec le drapeau à l'arrière-plan, juillet 1983",
      'consegne-storiche-08.jpg':
        'Le passage de témoin sur le parvis : chapeau sur la tête et drapeau à la main, juillet 1983',
      'consegne-storiche-09.jpg':
        'Le passage de témoin sur le parvis : les membres autour du drapeau, juillet 1983',
      'consegne-storiche-10.jpg':
        "Le passage de témoin sur le parvis : les hallebardes et le drapeau devant l'église, juillet 1983",
      'consegne-storiche-11.jpg':
        "Le passage de témoin sur le parvis : le drapeau de Sant'Eligio et les chapeaux à plumes, juillet 1983",
      'foto-gruppo-storica-cavalli.jpg':
        'Photo de groupe de la Compagnia devant la maison du Priore Macario Franco (Franco dal Martinet), juillet 1988',
      '20190818-convenzione-1858-pag1.jpg': 'Page de la Convention de 1858',
      'macario-livio-priore-con-mitto.jpg':
        'Macario Livio, Priore, porte le drapeau et Macario Maurizio (Mitto) la hallebarde, juillet 1989',
      'santeligio_2023.jpg':
        'Photo de groupe des membres de la Compagnia, juillet 2023',
      '20231125-142120.jpg':
        'Le carton de vin dans lequel le drapeau historique était conservé, novembre 2023',
      '20231125-142205.jpg':
        'Le drapeau historique plié dans son carton, novembre 2023',
      'wa-2024-06-10-133426-1.jpeg':
        "Le drapeau historique à l'effigie de Sant'Eligio, avant sa restauration",
      '2024-06-10-bandiera-strappi.jpg':
        'Les déchirures du drapeau historique avant sa restauration, juin 2024',
      '2024-06-10-bandiera-volto-prima.jpg':
        "Le visage de Sant'Eligio sur le drapeau historique avant sa restauration, juin 2024",
      '2024-06-10-bandiera-spilli.jpg':
        'La restauration du drapeau historique : les bords déchirés maintenus par des épingles, juin 2024',
      '2024-06-13-bandiera-volto-dopo.jpg':
        "Le visage de Sant'Eligio sur le drapeau historique après sa restauration, juin 2024",
      '2024-06-17-bandiera-scritta-dopo.jpg':
        "L'inscription « Ora pro nobis » après la restauration, juin 2024",
      '2024-06-18-bandiera-restaurata.jpg':
        'Le drapeau historique restauré par Ines Ferrari, juin 2024',
      '2024-07-04-bandiera-cornice.jpg':
        'Le drapeau historique restauré, dans son cadre, juillet 2024',
      '2024-07-07-foto-gruppo-compagnia.jpg':
        'Photo de groupe des membres de la Compagnia, juillet 2024',
      '2025-07-13-foto-gruppo-compagnia.jpg':
        'Photo de groupe des membres de la Compagnia, juillet 2025',
      '2026-07-12-foto-gruppo-compagnia.jpg':
        'Photo de groupe des membres de la Compagnia, juillet 2026',
    } as Record<string, string>,
  },

  contatti: {
    metaTitle: 'Contact',
    metaDescription:
      "Comment contacter la Compagnia di Sant'Eligio de Vernante.",
    heroTitle: 'Contact',
    intro:
      'Pour toute information, demande ou signalement, vous pouvez nous écrire à :',
    qrTitle: 'Code QR',
    qrBody:
      "Scannez le code avec l'appareil photo de votre téléphone pour ouvrir le site, ou téléchargez-le pour l'imprimer sur des dépliants et des affiches.",
    qrAlt: 'Code QR qui ouvre www.santeligio.com',
    qrDownload: 'Télécharger au format',
    privacyTitle: 'Confidentialité',
    privacyBody:
      "Le matériel historique et archivistique publié sur ce site a un caractère documentaire. Les noms des membres vivants ne sont publiés qu'avec leur consentement. Pour toute demande concernant vos propres données, écrivez à l'adresse ci-dessus. Lisez la ",
    privacyLink: 'notice de confidentialité complète',
  },

  crediti: {
    metaTitle: 'Crédits',
    metaDescription:
      "Les personnes qui ont contribué aux textes et au site de la Compagnia di Sant'Eligio de Vernante.",
    heroTitle: 'Crédits',
    intro:
      "Ce site existe grâce à ceux qui préservent et racontent l'histoire de la Compagnia di Sant'Eligio. Nous remercions en particulier :",
    textsTitle: 'Textes',
    bajaCredit: 'texte du passage de témoin de la Baja',
    convenzioneCredit:
      'transcription de la Convention de 1858 à partir du livre des membres (2014)',
    and: 'et',
    photosTitle: 'Photographies',
    photosBody:
      'Certaines des photographies publiées sur ce site sont dues à :',
    restorationPhotos: 'photographies de la restauration du drapeau historique',
    adrianaPhotos: 'dont la Baja de 1977 et le passage de témoin',
    gianpaoloPhotos: 'dont la photo de Macario Aldo, vers 1950',
    bulletinPhoto:
      'dont la page du bulletin paroissial de 1947 et les photos historiques de Macario Giovanni, Macario Aldo et Macario Elio',
    restorationTitle: 'Restauration du drapeau historique',
    restorationCredit:
      'broderie artisanale ; a restauré le drapeau historique de la Compagnia',
    restorationLink: "Lire l'histoire de la restauration",
    siteTitle: 'Site web',
    siteAuthor: 'Réalisation :',
    siteBuilt:
      'Le site est réalisé avec Astro et publié sur Netlify. Le code source est disponible sur',
    siteLicence: 'sous licence MIT.',
    reuseTitle: 'Utilisation des textes et des photographies',
    reuseBody:
      'Les droits sur les textes et les photographies sont réservés. Pour demander la permission de les utiliser, ou pour signaler un crédit manquant, écrivez à',
  },

  privacy: {
    metaTitle: 'Confidentialité',
    metaDescription:
      "Notice de confidentialité du site de la Compagnia di Sant'Eligio de Vernante.",
    heroTitle: 'Confidentialité',
    updated: 'Dernière mise à jour : 25 juillet 2026.',
    controllerTitle: 'Responsable du traitement',
    controllerBody: "Compagnia di Sant'Eligio de Vernante — contact :",
    dataTitle: 'Données collectées',
    dataBody:
      "Ce site est statique : il ne prévoit ni inscription, ni compte utilisateur, ni formulaire d'adhésion, ni achat en ligne. Nous n'utilisons aucun cookie de profilage ou tiers, et n'affichons aucune publicité.",
    statsTitle: "Statistiques d'utilisation",
    statsBefore:
      'Pour comprendre combien de personnes visitent le site, nous utilisons',
    statsAfter:
      ", un service qui mesure les visites de façon agrégée sans utiliser de cookies et sans conserver aucune donnée permettant d'identifier ou de suivre les visiteurs individuels d'un site à l'autre.",
    archiveTitle: 'Matériel historique et noms',
    archiveBody:
      "Le matériel historique et archivistique publié sur ce site (photos, registres, listes) a un caractère documentaire. Les noms des membres vivants ne sont publiés qu'avec leur consentement.",
    rightsTitle: 'Vos droits',
    rightsBody:
      "Pour demander le retrait ou la correction d'une donnée qui vous concerne (par exemple une photo ou un nom), écrivez à l'adresse ci-dessus : nous répondrons dans les meilleurs délais.",
    changesTitle: 'Modifications de cette notice',
    changesBody:
      "Cette page pourra être mise à jour à l'avenir, par exemple en cas de changement dans les services utilisés par le site. La date de dernière mise à jour est indiquée en haut de la page.",
  },

  accessibilita: {
    metaTitle: 'Accessibilité',
    metaDescription:
      "Déclaration d'accessibilité du site de la Compagnia di Sant'Eligio de Vernante.",
    heroTitle: 'Accessibilité',
    updated: 'Dernière mise à jour : 30 décembre 2026.',
    intro:
      "Nous voulons que tout le monde puisse lire ce site, y compris les personnes qui utilisent le clavier plutôt que la souris, agrandissent le texte ou se servent d'un lecteur d'écran. Cette déclaration est volontaire.",
    statusTitle: 'État actuel',
    statusBefore: 'Notre référence est le',
    standardName: 'standard WCAG 2.2',
    statusAfter:
      ", niveau AA. D'après notre vérification, le site respecte toutes les exigences qui s'appliquent à lui.",
    limitsTitle: 'Limites connues',
    limits: [
      "Nous n'avons essayé qu'un seul lecteur d'écran, NVDA. Nous n'avons pas encore essayé VoiceOver, TalkBack et JAWS.",
      'Les légendes des photos historiques sont courtes et ne décrivent pas chaque détail.',
    ],
    checksTitle: "Comment nous l'avons vérifié",
    checksBody:
      "En décembre 2026, nous avons vérifié une à une les exigences de niveau A et AA. Nous avons contrôlé toutes les pages avec un outil automatique (axe) et par des essais dans le navigateur Chromium : utilisation au clavier, écrans étroits, texte agrandi, espacement du texte et contraste des couleurs. Nous avons aussi essayé le site avec le lecteur d'écran NVDA 2026.3.3 sous Windows 11, sans rencontrer de problème à ce jour. Nous avons fait cette vérification nous-mêmes, sans organisme extérieur.",
    contactTitle: 'Signaler un problème',
    contactBody:
      "Si quelque chose ne fonctionne pas, ou si vous avez besoin d'un contenu dans un autre format, écrivez-nous : nous répondrons dans les meilleurs délais. Adresse :",
  },

  mappa: {
    metaTitle: 'Plan du site',
    metaDescription:
      "La liste de toutes les pages du site de la Compagnia di Sant'Eligio de Vernante.",
    intro: 'Toutes les pages du site, en une seule liste.',
  },

  news: {
    metaTitle: 'Actualités',
    metaDescription:
      "Actualités et mises à jour de la Compagnia di Sant'Eligio.",
    heroTitle: 'Actualités',
    heroSubtitle: 'Les actualités de la Compagnia',
    heroAlt: 'Photo de groupe des membres de la Compagnia, 2023',
    empty: "Aucune actualité n'a été publiée pour le moment.",
    italianOnly:
      'Les registres ci-dessous sont publiés uniquement en italien : ils se composent presque entièrement de noms de membres.',
    backToNews: '← Toutes les actualités',
  },

  notFound: {
    metaTitle: 'Page non trouvée',
    title: 'Page non trouvée',
    body: "La page que vous recherchez n'existe plus ou a été déplacée.",
    cta: "Retour à l'accueil",
  },
};

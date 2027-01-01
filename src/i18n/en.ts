import type { it } from './it';

// English copy. Piedmontese and historical terms are deliberately left in the
// original — Baja, Abbà, Cartunè, Priore, ciuchinere, "La Mandoulera" — and
// glossed on first use, because they name specific local things that have no
// English equivalent. Needs review by someone who knows the tradition.
export const en: typeof it = {
  code: 'en',
  label: 'English',
  htmlLang: 'en',
  ogLocale: 'en_GB',
  dateLocale: 'en-GB',

  siteDescription:
    "Official website of the Compagnia di Sant'Eligio of Vernante: the history of the carters of the Vermenagna valley, its members and its news.",

  nav: {
    home: 'Home',
    storia: 'History',
    baja: 'The Baja',
    news: 'News',
    galleria: 'Gallery',
    contatti: 'Contact',
  },

  ui: {
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    footerNav: 'Footer navigation',
    menu: 'Menu',
    close: 'Close',
    language: 'Language',
    footerTagline: 'Vernante (CN), Italy — a long history we like to remember.',
    footerPages: 'Pages',
    footerContacts: 'Contact',
    rightsReserved: 'All rights reserved.',
    privacy: 'Privacy',
    accessibility: 'Accessibility',
    siteMap: 'Site map',
    credits: 'Credits',
  },

  hint: {
    fallback:
      "This site is written in Italian. Use your browser's built-in translation to read it in your language.",
    available: 'This site is also available in {lang}.',
    switchTo: 'Read in {lang}',
  },

  home: {
    heroTitle: "Compagnia di Sant'Eligio",
    heroSubtitle: 'A long history we like to remember',
    heroAlt: "The Compagnia at the feast of Sant'Eligio, Vernante, 9 July 1922",
    cta: 'Discover the history',
    quote:
      '"We want to carry on a tradition that has been repeating for two hundred years."',
    sociTitle: 'The members of the Compagnia',
    sociAlt: 'Group photograph of the members of the Compagnia, July 2024',
    sociCta: 'See the list of members',
    bajaCta: 'Discover the Baja',
    convenzioneCta: 'Read the Convention',
  },

  storia: {
    metaTitle: 'History',
    metaDescription:
      "The history of the Compagnia di Sant'Eligio of Vernante, from the carters of 1858 to today's members.",
    heroTitle: "Compagnia di Sant'Eligio — About us",
    heroAlt: 'Page from the 1858 Convention',
    sectionsNav: 'Page sections',
    linkStoria: 'History',
    linkPriori: 'List of Priori',
    body: [
      'The earliest record of the Compagnia di Sant\'Eligio of Vernante dates from 5 April 1858, when some twenty members who worked as carters signed the Convention — "Cartunè" in the dialect of Vernante.',
      'The trade of the "Cartunè" — comparable to that of a lorry driver today — was a very profitable one in the Vermenagna valley, which has always been a route between the province of Cuneo and the sea.',
      "The Compagnia di Sant'Eligio is handed down by tradition within the families of its members.",
    ],
    convenzioneCta: 'Read the full text of the 1858 Convention',
    photoAlt: 'Group photograph of the members of the Compagnia, July 2026',
    cappellaTitle: 'The old chapel',
    cappellaBody: [
      "The old chapel of Sant'Eligio stood on the road towards Limone. The 1858 Convention already bound the members to contribute to its restoration and enlargement.",
      'On 13 July 1947 the feast was celebrated there for the last time. As the Vernante parish bulletin reports, the chapel was being demolished under an agreement between the Church authorities and the management of the glassworks, and was to be rebuilt “a little further up the valley, in the same form”.',
      "Contrary to that agreement, the chapel was never rebuilt. In partial compensation, the chapel of the Residenza Sacro Cuore in Vernante has a stained-glass window depicting Sant'Eligio. The register of the Compagnia records, for the year 1999:",
    ],
    cappellaQuote:
      "The members of the Compagnia have decided to make a donation towards the payment of the window of Sant'Eligio, in the chapel of the “Sacro Cuore” rest home in Vernante. Cost of the window: 1,220,000 lire. […] The missing 300,000 were withdrawn from the savings book on 20-04-2000.",
    cappellaCta:
      'Read the page from the 1947 parish bulletin, translated into English',
    prioriTitle: 'List of Priori',
    prioriIntro:
      'The Priori of the Compagnia since 1913, the year in which the surviving register begins.',
    prioriMissing: 'Priore not documented',
    prioriUnnamed: 'Name not published',
    prioriRegister: '{year} register',
    prioriDeduced:
      'Name deduced from the order of the members in the register, who take turns in office: the Priore is not expressly indicated for that year.',
  },

  convenzione: {
    metaTitle: 'The 1858 Convention',
    metaDescription:
      "The full text of the Convention of 5 April 1858, in which the members of the Compagnia di Sant'Eligio of Vernante set down their rules, and its 1973 update.",
    heroTitle: 'The 1858 Convention',
    intro: [
      "On 5 April 1858 the members of the Compagnia di Sant'Eligio put its rules in writing: how to join, how the costs of the feast were shared, how the chapel would be restored and how decisions were taken.",
      'On 15 August 1973 the members confirmed those rules, updating the fee and clarifying a few points. Both texts are given below.',
    ],
    photoAlt: 'The first handwritten lines of the 1858 Convention',
    photoCaption: 'The opening of the Convention in the original manuscript.',
    sourceNote:
      "The text comes from the transcription of the members' book made in 2014 by Maurizia Bertaina and Loretta Macario.",
    translationNote: 'This is an English translation of the Italian text.',
    documents: [
      {
        title: 'Convention, 5 April 1858',
        opening: [
          'In the year one thousand eight hundred and fifty-eight, on the fifth of April, in Vernante.',
          "The individuals who have signed this document, having gathered of their own free will in order to better regulate the service of the venerable Compagnia di Sant'Eligio, established in the church of that name in this town of Vernante, have by common accord agreed and settled the following:",
        ],
        articles: [
          "All persons who have signed this document, or who may in future sign it or make their mark in the presence of two witnesses, are and shall without further formality be considered members of the said venerable Compagnia di Sant'Eligio.",
          "All members are obliged to contribute, every year and on time, to the customary expenses of the feast of Sant'Eligio, and likewise to those of the music and dinner, as has been the practice until now.",
          "As the Compagnia wishes to have the chapel of Sant'Eligio restored and enlarged, all members shall be bound to contribute, upon simple request, the sum of ten lire each, and also to help transport the necessary materials.",
          "Members shall attend, according to custom, the sacred services and solemnities of the feast of Sant'Eligio, unless legitimately prevented; this shall never, however, exempt them from paying their share.",
          "Any member who intends to resign, that is, to withdraw from the society, shall declare this verbally, in the presence of two witnesses, to the Priore or Abbà of the Compagnia at least three months before the feast of Sant'Eligio, and shall meanwhile make a single payment of ten lire, to go towards the expenses of the following feast.",
          'Finally, should any dispute arise among the members, or should some other need or emergency concerning the good running of the society have to be met, all shall be personally invited to gather on a set day and at a set time; if at least two thirds of the members are present, they may decide by majority vote, and the decisions taken shall be binding on all members.',
        ],
        closing: [
          'The undersigned promise to observe and carry out the above, on pain of otherwise having to make good any damages and expenses.',
          "And since the chapel of Sant'Eligio is the property of the municipality, the society reserves the right to request the assistance and cooperation of that administration for the restoration work the building of the said church requires.",
          'And this document shall be deposited in the municipal archives, so that it may be duly consulted there whenever necessary.',
          'N.B. The Abbà shall always be appointed by turns, and anyone who refuses shall pay a fine of twenty lire to the society; this condition is strict.',
          '[The signatures of the members follow]',
        ],
      },
      {
        title: 'Addition and update, 15 August 1973',
        opening: [
          'Addition to and update of the written convention "Compagnia di S. Eligio".',
          'In the year 1973, on 15 August, at the home of the Priore in office, the surveyor Aldo Macario, after the various opinions had been expressed, the following was resolved:',
        ],
        articles: [
          'New members may be admitted. All the conditions of the previous document, of 5 April 1858, remain in force; only the fee is updated, from 10 lire to 10,000 lire, a revaluation of 1,000 times.',
          'In the cavalcade at the feast, the most senior member, or whoever stands in for them, shall have the right of precedence.',
          'The Priore or Abbà whose turn it is shall (unless prevented) be present at least for the handover.',
        ],
        closing: ['Read, confirmed and signed.', 'Vernante, 15 August 1973'],
      },
    ],
    backLink: 'Back to the history of the Compagnia',
  },

  bollettino1947: {
    metaTitle: 'The 1947 parish bulletin',
    metaDescription:
      "An English translation of the page of the Vernante parish bulletin on the feast of Sant'Eligio of 13 July 1947, the last in the old chapel.",
    heroTitle: 'The 1947 parish bulletin',
    intro: [
      "This page of the Vernante parish bulletin reports on the feast of Sant'Eligio of 13 July 1947, the last one celebrated in the old chapel, and on the blessing of the glassworks.",
      'The text of the whole page is given below, including the news that does not concern the Compagnia.',
    ],
    photoAlt:
      'The printed page of the parish bulletin, in Italian, translated below',
    photoCaption: 'The original page of the bulletin.',
    sourceNote:
      'Page provided by Maurizio Macario (Mitto). It does not give the year: we worked it out from the calendar, because 13 July was a Sunday in 1947, and from the other news.',
    translationNote: 'This is an English translation of the Italian text.',
    articles: [
      {
        title: '[End of an article begun on the previous page]',
        body: [
          'succession of good and holy works. The only recommendation he made was this: PRÆDICATE EVANGELIUM (Preach the Gospel).',
          'For our part, if we have statements to retract, scandals to make good or important matters to settle with our neighbour, let us not wait until we are at the point of death to see to them. Are we certain that we shall still have the time, or the strength, or the opportunity?',
          'Mary Most Holy, assumed into Heaven, was crowned queen of all the Angels and all the Saints. Let us remember that if we too wish to reach Heaven one day, and to remain there with the Virgin amid the splendours of eternal glory, we must be devoted to Mary, imitate her virtues and follow the teachings she left us, especially humility, purity of morals and love for our Lord Jesus Christ.',
        ],
        note: '',
      },
      {
        title: 'Feast of S. Eligio and blessing of the Glassworks',
        body: [
          'On Sunday 13 July last, the old chapel of S. Eligio, on the road towards Limone, wrote the last page of its long history. Everyone knows that it is being demolished under an agreement between the Church authorities and the management of the Glassworks, and that it will be rebuilt a little further uphill in the same form. Many of the faithful attended the morning and afternoon services, standing around the little chapel, which was too small to hold them all. After the afternoon services the parish priest proceeded to bless the furnace of the Glassworks, in the presence of the chairman, Mr Picco Pietro; the managing director, Mr Ravera Giacomo; the general manager, Dr Schiavo, engineer; the chief administrator, Mr Lerda, accountant; the board member Pessina, master builder; the manager, Mr Giuseppe Vallais; Mr Moresco, accountant, and Mr Dutto of the building firm; and many others whose names escape us. After the ceremony the Rev. Fr Pepino, who had come specially from Cuneo, spoke to the crowd gathered in front of the works, showing how the Church has always had, and still has today, the protection and welfare of the working classes very much at heart. The Rev. Fr Pepino then clearly explained the purpose and workings of the A.C.L.I. (the Christian associations of Italian workers), which today unite Christian workers in a powerful body. The speaker was warmly applauded. Throughout the feast day the town band played, showing ever better preparation and ensemble.',
        ],
        note: 'In the end the chapel was not rebuilt.',
      },
      {
        title: 'Grains of incense',
        body: [
          'On 29 June last, in Novara, the Rev. Fr Vallauri Donato, from a Vernante family living in that city, was ordained a priest. Congratulations and best wishes to the new priest.',
        ],
        note: '',
      },
      {
        title: 'The departure of the Provost of Limone',
        body: [
          'On 20 June last, the solemnity of St Peter, the Rev. Pietro Falco, theologian and Cavaliere, provost of Limone for 43 years, took leave of his parishioners to retire to a well-earned rest at the Sanctuary of the Queen of Peace in Fontanelle di Boves. For the occasion the diocesan authorities conferred on him the dignity of honorary canon of the Cathedral of Cuneo. The people of Limone took part in the day’s events in great numbers, to show their regret and their gratitude to their excellent Provost. Our parish priest, specially delegated by the Vicar General, brought Canon Falco the praise and homage of the clergy of Cuneo, with best wishes for this most worthy priest.',
        ],
        note: 'The original does say “20 June”. The solemnity of St Peter falls on 29 June, so this is probably a misprint.',
      },
    ],
    backLink: 'Back to the history of the Compagnia',
  },

  baja: {
    metaTitle: 'The Baja',
    metaDescription:
      "The Baja of Vernante and the handover of the Compagnia di Sant'Eligio: its origins, the emblems of the Abbà, and the rite that renews the tradition each year.",
    heroTitle: 'The Baja of Vernante',
    heroAlt: 'The Abbà and members of the Compagnia with halberds and flag',
    intro: [
      "Each year, on the church forecourt, the Compagnia di Sant'Eligio renews the rite of the handover: the outgoing Abbà entrusts to his successor the halberds and the register of the Compagnia, and with them the duty of keeping, for a year, a tradition passed down in Vernante for centuries.",
      'The text below accompanies the ceremony: it recounts its origins, explains what the emblems of the Abbà mean, and describes the gesture by which the tradition changes hands.',
    ],
    textTitle: 'The Handover of the Baja of Vernante',
    byline: 'Text by',
    author: 'Loretta Macario',
    translationNote:
      'English translation of the Italian original. Terms belonging to the local tradition are left in the original language.',
    before: [
      'Welcome to you all, citizens and guests of Vernante! We find ourselves today at the beating heart of our oldest festival, a moment in which the present bows respectfully to history.',
      'To grasp fully the magic of what we are about to witness, we must step back in time. It all begins with the venerable Compagnia di Sant\'Eligio, formally set down in a written convention on 5 April 1858, but rooted in a far more distant past. Founded to care for and restore the chapel dedicated to the Saint — patron of the Cartunè, the carters who traded in timber and other goods — this association is an unbreakable bond between the generations. To this day, to belong to the "Baja" under the protection of Sant\'Eligio, one must be descended from a small circle of the village\'s historic families — the Macario, the Bertaina, the Risso — who for centuries handed down the old and arduous trade of the "Cartunè".',
      'But what exactly is the Baja? It is a re-enactment of medieval origin whose roots reach back to around the year 970. Legend tells that, under the leadership of the Abbà themselves, the people of the Vernante valley rose up with courage against the fearsome Saracen incursions from Spain.',
      'Today, the figures at the very centre of it, before your eyes, are the Abbà. There is no hierarchy among them: there is a single Priore, who holds office for one year, and at his side his loyal companions. You will know them at once by their proud emblems:',
    ],
    items: [
      {
        name: 'The Halberd',
        text: 'a round wooden shaft topped with a forked and jagged iron point, adorned with a red ribbon hanging from above: the symbol of command.',
      },
      {
        name: 'The Hat',
        text: 'a black hat trimmed with embroidered ribbons of many colours, crowned with a lively spray of artificial flowers and a brightly coloured plume.',
      },
      {
        name: 'The Mules',
        text: 'which we no longer have today, but which were once the true travelling companions of the old carters. On feast days they were decked out with coloured ribbons and the traditional "ciuchinere", the bells that ring out festively at the animals\' muzzle and neck (each family had its own, with a matching coloured "blanket" to dress the horse or mule)',
      },
    ],
    after: [
      'And so we come to the most important and most solemn moment of the celebration. On the church forecourt, after Mass has been celebrated, the outgoing Abbà and the incoming Abbà stand face to face for the handover.',
      'What passes into the hands of the new Priore is not merely a baton, but the history of Vernante itself. The old Abbà formally hands over to the new one the dressed halberds, symbol of the authority and leadership of the Compagnia, and the register of the Compagnia, which holds the names of all those who have held this office over the years. With this gesture, the tradition has officially been passed on.',
      'Immediately after this handover, solemnity once gave way to sheer popular joy. From the little square known as "La Mandoulera" the traditional parade of the "ancient horsemen" would set off: a cheerful, colourful procession winding through the streets of the village, re-enacting that old "people\'s army" celebrating victory and freedom regained. Long live the Baja, long live the Compagnia di Sant\'Eligio, and a good handover to all!',
    ],
    closingBefore:
      'The text of the handover is by Loretta Macario, whom we thank. For more on the history of the Compagnia and the list of Priori, see the ',
    closingLink: 'History',
    closingAfter: ' page.',
  },

  galleria: {
    metaTitle: 'Gallery',
    metaDescription:
      "Historic and recent photographs of the Compagnia di Sant'Eligio.",
    heroTitle: 'Gallery',
    intro:
      'A first collection of photographs of the Compagnia. The gallery will grow as more historic and photographic material becomes available.',
    enlarged: 'Enlarged image',
    prev: 'Previous image',
    next: 'Next image',
    openOriginal: 'Open the original image',
    counter: '{n} of {total}',
    genericAlt: "Photograph from the archive of the Compagnia di Sant'Eligio",
    details: {
      '1947-07-13-bollettino-festa-vetreria.jpg':
        'The full text, translated into English, is linked from the History page.',
      'consegne-storiche-01.jpg':
        'Among those present, from left: Risso Francesco, Macario Aldo, Bertaina Claudio, Pettavino Sebastiano (Priore, beneath the flag), Berutti Stefano, Bertaina Adriano and Bassignano Sebastiano (Nini).',
      'foto-gruppo-storica-cavalli.jpg': [
        "Riding the mules, from left: Macario Gianpaolo, Macario Franco, Pettavino Piero (Pieretto), Macario Giovanni (Gianni 'd Carin), (not named), (not named), Macario Gianmarco (Gimmi 'd Tonino).",
        "Standing, from left: Giacu Rous, Macario Aldo (Aldo 'd Nota), (not named), (not named), Pettavino Sebastiano (Bastianin dal Tripoli), Bassignano Sebastiano (Nini dal Torrente), Bertaina Claudio (Claudio 'd Neta), Macario Livio, (not named), Macario Antonio (Tonino 'd Carlin), Bertaina Adriano (Adriano 'd Neta).",
        'Crouching with the halberds, from left: Macario Maurizio (Mitto), Macario Christian.',
      ].join('\n'),
    } as Record<string, string>,
    captions: {
      'santeligio_1922.jpg':
        "The Compagnia at the feast of Sant'Eligio, Vernante, 9 July 1922",
      '1947-07-13-bollettino-festa-vetreria.jpg':
        "The feast of Sant'Eligio on 13 July 1947, the last in the old chapel, and the blessing of the glassworks, in the Vernante parish bulletin",
      'macario-elio-priore-a-cavallo.jpg':
        "The Priore Macario Elio on horseback with the flag at the feast of Sant'Eligio; on his right Levrone Ido (Ido d'la Mulinera), behind them Bassignano Sebastiano (Nini), probably 1959",
      'macario-giovanni-trattoria-anni-30.jpg':
        'Macario Giovanni (Giuanin Gros) with a horse decked out for the feast, outside the entrance to the trattoria “Nazionale”, late 1930s',
      '1949-macario-aldo-priore-a-cavallo.jpg':
        "Feast of Sant'Eligio, 1949: the Priore Macario Aldo (Aldo 'd Nota), on horseback with the flag, rides ahead of Macario Emilio (Milio dal Martinet); on the right, Macario Antonio (Tonino 'd Carlin)",
      'macario-aldo-via-umberto-1950.jpg':
        "Macario Aldo (Aldo 'd Nota) riding a mount decked out for the feast, in front of the old portico of the family home in via Umberto I, Vernante, about 1950",
      '1977-baja-cavalieri.jpg':
        'Riders in costume among the crowd at the 1977 Baja: in the saddle, Macario Gianpaolo in the foreground and Bodino Giorgio on the right',
      'macario-giovanni-porta-bandiera.jpg':
        "Macario Giovanni (Gianni 'd Carin) carrying the flag in the procession as Priore, July 1980",
      'baja-storica-rinfresco.jpg':
        "Refreshments during the feast; from left, Bodino Giorgio, Pettavino Sebastiano (Bastianin 'd Pietru) and Macario Gianpaolo",
      'baja-storica-corteo.jpg':
        "The feast-day procession through the streets of Vernante: from left, Macario Antonio (Tonino), Bassignano Sebastiano (Nini dal Torrente), Pettavino Sebastiano (Bastianin 'd Pietru) and Macario Aldo (Aldo 'd Nota)",
      'baja-storica-cavalli-1.jpg':
        "Bodino Giorgio on the mule in red trappings, led by hand through the village streets; on the left, Macario Antonio (Tonino 'd Carlin)",
      'baja-storica-cavalli-2.jpg':
        'Bodino Giorgio riding a mule in its festive trappings, led on foot outside the Vernante town hall',
      'baja-storica-cavalli-3.jpg':
        "The riders in Piazza La Mandoulera, Vernante: Bodino Giorgio and, with the flag of Sant'Eligio, Risso Francesco, riding in place of his father, the outgoing Priore Risso Giovanni, July 1983",
      'consegne-storiche-01.jpg':
        'The members beside the church, with the flag and the halberds, on the day of the handover, July 1983',
      'consegne-storiche-02.jpg':
        'Open-air Mass on the church forecourt, celebrated by don Francesco Silvestro with Gilberto Sarzotti as altar server, with the flag and the halberds, July 1983',
      'consegne-storiche-03.jpg':
        'The members standing beside the church, with the flag and the halberds, July 1983',
      'consegne-storiche-04.jpg':
        "Pettavino Sebastiano (Bastianin 'd Pietru) at the handover, with the flag, the halberds, the plumed hat and the register of the Compagnia, July 1983",
      'consegne-storiche-05.jpg':
        'The handover on the church forecourt: the flag and the hat in front of the priest, July 1983',
      'consegne-storiche-06.jpg':
        'The handover on the church forecourt: the hat changes hands beside the flag, July 1983',
      'consegne-storiche-07.jpg':
        'The handover on the church forecourt: the hat, with the flag in the background, July 1983',
      'consegne-storiche-08.jpg':
        'The handover on the church forecourt: hat on and flag in hand, July 1983',
      'consegne-storiche-09.jpg':
        'The handover on the church forecourt: the members around the flag, July 1983',
      'consegne-storiche-10.jpg':
        'The handover on the church forecourt: the halberds and the flag in front of the church, July 1983',
      'consegne-storiche-11.jpg':
        "The handover on the church forecourt: the flag of Sant'Eligio and the plumed hats, July 1983",
      'foto-gruppo-storica-cavalli.jpg':
        'Group photo of the Compagnia outside the house of the Priore Macario Franco (Franco dal Martinet), July 1988',
      '20190818-convenzione-1858-pag1.jpg': 'Page from the 1858 Convention',
      'macario-livio-priore-con-mitto.jpg':
        'Macario Livio, Priore, carrying the flag, and Macario Maurizio (Mitto) with the halberd, July 1989',
      'santeligio_2023.jpg':
        'Group photograph of the members of the Compagnia, July 2023',
      '20231125-142120.jpg':
        'The wine box in which the historic flag was kept, November 2023',
      '20231125-142205.jpg':
        'The historic flag folded inside its box, November 2023',
      'wa-2024-06-10-133426-1.jpeg':
        "The historic flag with the image of Sant'Eligio, before its restoration",
      '2024-06-10-bandiera-strappi.jpg':
        'The tears in the historic flag before its restoration, June 2024',
      '2024-06-10-bandiera-volto-prima.jpg':
        "The face of Sant'Eligio on the historic flag before its restoration, June 2024",
      '2024-06-10-bandiera-spilli.jpg':
        'Restoring the historic flag: the torn edges held in place with pins, June 2024',
      '2024-06-13-bandiera-volto-dopo.jpg':
        "The face of Sant'Eligio on the historic flag after its restoration, June 2024",
      '2024-06-17-bandiera-scritta-dopo.jpg':
        'The words “Ora pro nobis” after the restoration, June 2024',
      '2024-06-18-bandiera-restaurata.jpg':
        'The historic flag restored by Ines Ferrari, June 2024',
      '2024-07-04-bandiera-cornice.jpg':
        'The restored historic flag in its frame, July 2024',
      '2024-07-07-foto-gruppo-compagnia.jpg':
        'Group photograph of the members of the Compagnia, July 2024',
      '2025-07-13-foto-gruppo-compagnia.jpg':
        'Group photograph of the members of the Compagnia, July 2025',
      '2026-07-12-foto-gruppo-compagnia.jpg':
        'Group photograph of the members of the Compagnia, July 2026',
    } as Record<string, string>,
  },

  contatti: {
    metaTitle: 'Contact',
    metaDescription: "How to contact the Compagnia di Sant'Eligio of Vernante.",
    heroTitle: 'Contact',
    intro:
      'For information, enquiries or to get in touch, please write to us at:',
    qrTitle: 'QR code',
    qrBody:
      "Point your phone's camera at the code to open the site, or download it to print on leaflets and posters.",
    qrAlt: 'QR code that opens www.santeligio.com',
    qrDownload: 'Download as',
    privacyTitle: 'Privacy',
    privacyBody:
      'The historical and archival material published on this site is documentary in nature. The names of living members are published only with their consent. For requests concerning your own data, please write to the address above. Read the ',
    privacyLink: 'full privacy notice',
  },

  crediti: {
    metaTitle: 'Credits',
    metaDescription:
      "The people behind the texts and the website of the Compagnia di Sant'Eligio of Vernante.",
    heroTitle: 'Credits',
    intro:
      "This site exists thanks to those who preserve and tell the history of the Compagnia di Sant'Eligio. Our particular thanks go to:",
    textsTitle: 'Texts',
    bajaCredit: 'text of the handover of the Baja',
    convenzioneCredit:
      "transcription of the 1858 Convention from the members' book (2014)",
    and: 'and',
    photosTitle: 'Photographs',
    photosBody: 'Some of the photographs on this site are thanks to:',
    restorationPhotos: 'photographs of the restoration of the historic flag',
    adrianaPhotos: 'including the 1977 Baja and the handover ceremony',
    gianpaoloPhotos: 'including the photo of Macario Aldo from about 1950',
    bulletinPhoto:
      'including the page from the 1947 parish bulletin and the historic photos of Macario Giovanni, Macario Aldo and Macario Elio',
    restorationTitle: 'Restoration of the historic flag',
    restorationCredit:
      'craft embroidery; restored the historic flag of the Compagnia',
    restorationLink: 'Read the story of the restoration',
    siteTitle: 'Website',
    siteAuthor: 'Created by',
    siteBuilt:
      'The site is built with Astro and published on Netlify. The source code is available on',
    siteLicence: 'under the MIT licence.',
    reuseTitle: 'Use of texts and photographs',
    reuseBody:
      'All rights to the texts and photographs are reserved. To ask for permission to use them, or to report a missing credit, write to',
  },

  privacy: {
    metaTitle: 'Privacy',
    metaDescription:
      "Privacy notice for the website of the Compagnia di Sant'Eligio of Vernante.",
    heroTitle: 'Privacy',
    updated: 'Last updated: 25 July 2026.',
    controllerTitle: 'Data controller',
    controllerBody: "Compagnia di Sant'Eligio of Vernante — contact:",
    dataTitle: 'Data collected',
    dataBody:
      'This is a static site: there is no registration, no user account, no sign-up form and no online purchasing. We use no profiling or third-party cookies, and we show no advertising.',
    statsTitle: 'Usage statistics',
    statsBefore: 'To understand how many people visit the site we use',
    statsAfter:
      ', a service that measures visits in aggregate without using cookies and without storing anything that would identify or track individual visitors across sites.',
    archiveTitle: 'Historical material and names',
    archiveBody:
      'The historical and archival material published on this site (photographs, registers, lists) is documentary in nature. The names of living members are published only with their consent.',
    rightsTitle: 'Your rights',
    rightsBody:
      'To ask for the removal or correction of information concerning you — a photograph or a name, for instance — write to the address above and we will reply as soon as we can.',
    changesTitle: 'Changes to this notice',
    changesBody:
      'This page may be updated in future, for example if the services the site uses change. The date of the last update is shown at the top of the page.',
  },

  accessibilita: {
    metaTitle: 'Accessibility',
    metaDescription:
      "Accessibility statement for the website of the Compagnia di Sant'Eligio of Vernante.",
    heroTitle: 'Accessibility',
    updated: 'Last updated: 30 December 2026.',
    intro:
      'We want everyone to be able to read this site, including people who use a keyboard instead of a mouse, enlarge the text or rely on a screen reader. This statement is voluntary.',
    statusTitle: 'Current status',
    statusBefore: 'We follow the',
    standardName: 'WCAG 2.2 guidelines',
    statusAfter:
      ', level AA. According to our own checks, the site meets all the requirements that apply to it.',
    limitsTitle: 'Known limits',
    limits: [
      'We have tried only one screen reader, NVDA. We have not yet tried VoiceOver, TalkBack or JAWS.',
      'The captions of the historic photos are short and do not describe every detail.',
    ],
    checksTitle: 'How we checked it',
    checksBody:
      'In December 2026 we went through the level A and AA requirements one by one. We checked every page with an automated tool (axe) and with tests in the Chromium browser: keyboard use, narrow screens, enlarged text, text spacing and colour contrast. We also tried the site with the NVDA 2026.3.3 screen reader on Windows 11 and have found no problems so far. We did this ourselves; no outside body was involved.',
    contactTitle: 'Tell us about a problem',
    contactBody:
      'If something does not work, or you need some content in another format, write to us and we will reply as soon as we can:',
  },

  mappa: {
    metaTitle: 'Site map',
    metaDescription:
      "The list of all the pages on the website of the Compagnia di Sant'Eligio of Vernante.",
    intro: 'All the pages of the site in one list.',
  },

  news: {
    metaTitle: 'News',
    metaDescription: "News and updates from the Compagnia di Sant'Eligio.",
    heroTitle: 'News',
    heroSubtitle: 'News from the Compagnia',
    heroAlt: 'Group photograph of the members of the Compagnia, 2023',
    empty: 'No news has been published yet.',
    italianOnly:
      "The registers below are published in Italian only: they consist almost entirely of members' names.",
    backToNews: '← All news',
  },

  notFound: {
    metaTitle: 'Page not found',
    title: 'Page not found',
    body: 'The page you are looking for no longer exists or has been moved.',
    cta: 'Back to the home page',
  },
};

// Italian copy — the site's source language. The English and French files are
// typed against this one, so a missing or misspelt key is a build error rather
// than a blank spot on the page.
export const it = {
  code: 'it',
  label: 'Italiano',
  htmlLang: 'it',
  ogLocale: 'it_IT',
  dateLocale: 'it-IT',

  siteDescription:
    "Sito ufficiale della Compagnia di Sant'Eligio di Vernante: la storia dei Carrettieri della Valle Vermenagna, i soci e le novità della Compagnia.",

  nav: {
    home: 'Home',
    storia: 'Storia',
    baja: 'La Baja',
    news: 'News',
    galleria: 'Galleria',
    contatti: 'Contatti',
  },

  ui: {
    skipToContent: 'Salta al contenuto',
    mainNav: 'Navigazione principale',
    footerNav: 'Navigazione footer',
    menu: 'Menu',
    close: 'Chiudi',
    language: 'Lingua',
    footerTagline: 'Vernante (CN) — una lunga storia che ci piace ricordare.',
    footerPages: 'Pagine',
    footerContacts: 'Contatti',
    rightsReserved: 'Tutti i diritti riservati.',
    privacy: 'Privacy',
    accessibility: 'Accessibilità',
    siteMap: 'Mappa del sito',
    credits: 'Crediti',
  },

  hint: {
    // Shown when the visitor's browser language is one we do not publish.
    fallback:
      "This site is written in Italian. Use your browser's built-in translation to read it in your language.",
    // Shown when we do publish their language: {lang} is replaced with its name.
    available: 'Questo sito è disponibile anche in {lang}.',
    switchTo: 'Leggi in {lang}',
  },

  home: {
    heroTitle: "Compagnia di Sant'Eligio",
    heroSubtitle: 'Una lunga storia che ci piace ricordare',
    heroAlt: "La Compagnia alla festa di Sant'Eligio, Vernante, 9 luglio 1922",
    cta: 'Scopri la storia',
    quote:
      '"Vogliamo proseguire una tradizione che si ripete da duecento anni."',
    sociTitle: 'I soci della Compagnia',
    sociAlt: 'Foto di gruppo dei Soci della Compagnia, luglio 2024',
    sociCta: "Vedi l'elenco dei soci",
    bajaCta: 'Scopri la Baja',
    convenzioneCta: 'Leggi la Convenzione',
  },

  storia: {
    metaTitle: 'Storia',
    metaDescription:
      "La storia della Compagnia di Sant'Eligio di Vernante, dai Carrettieri del 1858 ai Soci di oggi.",
    heroTitle: "Compagnia di Sant'Eligio — Chi siamo",
    heroAlt: 'Pagina della Convenzione del 1858',
    sectionsNav: 'Sezioni della pagina',
    linkStoria: 'Storia',
    linkPriori: 'Elenco Priori',
    body: [
      'La più antica testimonianza della Compagnia di Sant\'Eligio di Vernante risale al 5 aprile 1858, data della Convenzione sottoscritta da una ventina di Soci che praticavano la professione del Carrettiere (in dialetto Vernantese, "Cartunè").',
      'La professione del "Cartunè" — che potremmo paragonare a quella del camionista dei giorni nostri — rappresentava un mestiere molto redditizio nella Valle Vermenagna, da sempre via di collegamento tra la Provincia di Cuneo e il mare.',
      "La Compagnia di Sant'Eligio si tramanda per tradizione nelle famiglie dei Soci.",
    ],
    convenzioneCta: 'Leggi il testo completo della Convenzione del 1858',
    photoAlt: 'Foto di gruppo dei Soci della Compagnia, luglio 2026',
    cappellaTitle: 'La vecchia cappella',
    cappellaBody: [
      "La vecchia cappella di Sant'Eligio sorgeva sulla via verso Limone. Già la Convenzione del 1858 impegnava i Soci a contribuire al suo restauro e ampliamento.",
      "Il 13 luglio 1947 vi si celebrò la festa per l'ultima volta. Come racconta il Bollettino Parrocchiale di Vernante, la cappella veniva demolita in seguito ad accordi fra l'Autorità Ecclesiastica e l'Amministrazione della Vetreria, e sarebbe stata ricostruita «un po' più a monte con le stesse forme».",
      "Contrariamente a quegli accordi, la cappella non è più stata ricostruita. A parziale compensazione, all'interno della cappella della Residenza Sacro Cuore di Vernante è presente una vetrata raffigurante Sant'Eligio. Nel registro della Compagnia, all'anno 1999, si legge:",
    ],
    // From the 1999 page of the register. The […] stands for the list of
    // single donations, left out because it names the members.
    cappellaQuote:
      'I Soci della Compagnia hanno deciso di versare un obolo per il pagamento della vetrata di San Eligio, situata nella cappella della casa di riposo “Sacro Cuore” di Vernante. Costo della vetrata £ 1.220.000. […] Le 300.000 mancanti sono state prelevate dal libretto in data 20-04-2000.',
    cappellaCta:
      'Leggi la trascrizione della pagina del Bollettino Parrocchiale del 1947',
    prioriTitle: 'Elenco Priori',
    prioriIntro:
      'I Priori della Compagnia dal 1913, anno in cui inizia il registro conservato.',
    prioriMissing: 'Priore non documentato',
    prioriUnnamed: 'Nome non pubblicato',
    prioriRegister: 'Registro {year}',
    prioriDeduced:
      "Nome dedotto dall'ordine dei Soci nel registro, che si alternano nella carica: per quell'anno il Priore non è indicato espressamente.",
  },

  convenzione: {
    metaTitle: 'La Convenzione del 1858',
    metaDescription:
      "Il testo completo della Convenzione del 5 aprile 1858 con cui i Soci della Compagnia di Sant'Eligio di Vernante si diedero le loro regole, e l'aggiornamento del 1973.",
    heroTitle: 'La Convenzione del 1858',
    intro: [
      "Il 5 aprile 1858 i Soci della Compagnia di Sant'Eligio misero per iscritto le regole della Compagnia: come se ne entrava a far parte, come si dividevano le spese della festa, come si sarebbe restaurata la cappella e come si prendevano le decisioni.",
      'Il 15 agosto 1973 i Soci confermarono quelle regole, aggiornando la quota e precisando alcuni punti. Di seguito riportiamo entrambi i testi.',
    ],
    photoAlt: 'Le prime righe manoscritte della Convenzione del 1858',
    photoCaption: "L'inizio della Convenzione nel manoscritto originale.",
    sourceNote:
      "Testo tratto dalla trascrizione del libro dei Soci eseguita nel 2014 da Maurizia Bertaina e Loretta Macario. La lingua dell'epoca è stata conservata; sono state corrette solo alcune sviste evidenti di battitura e le prime righe seguono il manoscritto.",
    // Only rendered in the translated versions.
    translationNote: '',
    documents: [
      {
        title: 'Convenzione, 5 aprile 1858',
        opening: [
          "L'anno mille ottocento cinquant'otto ed alli cinque di Aprile, in Vernante.",
          "Convocatisi volontariamente li individui alla presente sottoscritti ad oggetto di meglio regolarizzare il servizio della veneranda compagnia di Sant'Eligio eretta nella Chiesa di tal nome in questo luogo di Vernante, hanno di buon accordo patuito e stabilito quanto infrasegue cioè:",
        ],
        articles: [
          "Tutte le persone alla presente sottoscritte o che fossero per sottoscriversi in avvenire o sottosegnarsi in presenza di due testimoni sono e s'intenderanno senz'altro costituiti Soci della detta veneranda compagnia di Sant'Eligio.",
          "Tutti li soci sono obbligati di concorrere annualmente e puntualmente alle spese solite a farsi in occasione della festa di Sant'Eligio e così anche per la musica e cena come si è sinora praticato.",
          "Desiderando la compagnia di far ristorare ed ampliare la cappella di Sant'Eligio tutti li soci saranno tenuti a contribuirvi a semplice richiesta per la somma di Lire dieci caduno come pure pel trasporto dei materiali necessari.",
          "Dovranno li soci intervenire secondo il praticato delle Sacre Funzioni e solennità della Festa di Sant'Eligio salvo legittimo impedimento che non dispenserà però mai dal pagamento della rispettiva quota.",
          "Se qualcheduni fra i soci intendesse dismettersi ossia ritirarsi dalla società dovrà farne dichiarazione verbale in presenza di due testimoni al Sig. Priore o Abbà della compagnia tre mesi almeno prima della Festa di Sant'Eligio, ed intanto dovrà pagare per una volta tanto Lire dieci, le quali serviranno per far fronte a concorrere alle spese della successiva Festa.",
          'E finalmente occorrendo qualche contestazione fra i Soci o di provvedere per qualche altro bisogno od emergenza relativa al buon andamento della Società dovranno tutti essere personalmente invitati a radunarsi in un giorno ed ora fissa, e trovandosi almeno presenti i due terzi dei Soci potranno deliberare a pluralità di voti e le determinazioni prese saranno obbligatorie per tutti i Soci.',
        ],
        closing: [
          'Quanto sovra li sottoscritti promettono di osservare ed eseguire a pena di stare in caso contrario al ristoro dei danni e spese.',
          "E siccome la Cappella di Sant'Eligio è di proprietà Comunale la Società si riserva di implorarne l'assistenza di quell'Amministrazione e la sua cooperazione per quanto riflette le ristorazioni necessarie al fabbricato di detta Chiesa.",
          'E la presente sarà depositata negli archivi del Comune per avervi ove di uopo il debito ricorso.',
          "N.B. L'Abbà sarà sempre nominato per turno e chi si rifiutasse dovrà pagare la multa di Lire venti a favore della Società, patto questo di rigore.",
          '[Seguono le firme dei Soci]',
        ],
      },
      {
        title: 'Integrazione e aggiornamento, 15 agosto 1973',
        opening: [
          'Integrazione ed aggiornamento della scrittura di convenzione "Compagnia di S. Eligio".',
          "L'anno 1973 li 15 Agosto nella casa del Priore in carica Macario geom. Aldo, dopo espressione dei vari pareri si delibera quanto segue:",
        ],
        articles: [
          "È ammessa l'entratura di nuovi soci, restando ferme tutte le condizioni della precedente scrittura, del 5/4/1858, aggiornando solo la quota da Lire 10 a Lire 10.000, pari a 1000 volte la rivalutazione.",
          'Per quanto riguarda la cavalcata alla Festa avrà diritto di precedenza il socio più anziano o chi per esso.',
          'Il Priore o Abbà che per turno spetta dovrà (salvo casi di impedimento) presenziare almeno per il trapasso delle consegne.',
        ],
        closing: ['Letto confermato e sottoscritto.', 'Vernante, 15/8/1973'],
      },
    ],
    backLink: 'Torna alla storia della Compagnia',
  },

  bollettino1947: {
    metaTitle: 'Il Bollettino Parrocchiale del 1947',
    metaDescription:
      "La trascrizione della pagina del Bollettino Parrocchiale di Vernante sulla festa di Sant'Eligio del 13 luglio 1947, l'ultima nella vecchia cappella.",
    heroTitle: 'Il Bollettino Parrocchiale del 1947',
    intro: [
      "Questa pagina del Bollettino Parrocchiale di Vernante racconta la festa di Sant'Eligio del 13 luglio 1947, l'ultima celebrata nella vecchia cappella, e la benedizione della vetreria.",
      'Di seguito riportiamo il testo di tutta la pagina, comprese le notizie che non riguardano la Compagnia.',
    ],
    photoAlt:
      'La pagina stampata del Bollettino Parrocchiale, trascritta qui sotto',
    photoCaption: 'La pagina originale del Bollettino.',
    sourceNote:
      "Pagina fornita da Maurizio Macario (Mitto). La grafia dell'epoca è stata conservata. La pagina non riporta l'anno: lo abbiamo ricavato dal calendario, perché nel 1947 il 13 luglio era una domenica, e dalle altre notizie.",
    translationNote: '',
    articles: [
      {
        title: '[Fine di un articolo iniziato nella pagina precedente]',
        body: [
          "succedersi di opere buone e sante. L'unica raccomandazione che fece fu questa: PRÆDICATE EVANGELIUM (Predicate il Vangelo).",
          'Per parte nostra se abbiamo ritrattazioni da fare, scandali da riparare, affari importanti da sistemare col nostro prossimo, non aspettiamo a provvedervi in punto di morte. Siamo certi di averne ancora il tempo, o le forze, o la possibilità?',
          "Maria SS.ma, assunta in Cielo, fu incoronata regina di tutti gli Angeli e di tutti i Santi. Rammentiamoci che, se anche noi vogliamo giungere un giorno in Cielo e rimanere colà con la Vergine tra gli splendori dell'eterna gloria, dobbiamo essere divoti di Maria, imitarla nelle sue virtù e seguire gli insegnamenti che Ella ci ha lasciati, specialmente l'umiltà, la purezza dei costumi e l'amore al Signore nostro Gesù Cristo.",
        ],
        note: '',
      },
      {
        title: 'Festa di S. Eligio e benedizione della Vetreria',
        body: [
          "Con la Domenica 13 luglio scorso la vecchia cappella di S. Eligio, sita sulla via verso Limone, ha scritto l'ultima pagina della sua lunga storia. Tutti sanno infatti che essa viene demolita in seguito ad accordi fra l'Autorità Ecclesiastica e l'Amministrazione della Vetreria e che verrà ricostruita un po' più a monte con le stesse forme. Molti fedeli assistettero alle funzioni del mattino e del pomeriggio, sostando nelle adiacenze della Cappelletta, troppo ristretta per accoglierli tutti. Dopo le funzioni del pomeriggio il Pievano procedette alla benedizione del forno della Vetreria, presenti il presidente sig. Picco Pietro, l'amministratore delegato sig. Ravera Giacomo, il direttore generale ing. Dott. Schiavo, l'amministratore capo rag. Lerda, il consigliere capomastro Pessina, il direttore sig. Giuseppe Vallais, il rag. Moresco e sig. Dutto dell'impresa costruttrice e molti altri di cui ci sfugge il nome. Dopo la cerimonia il Rev. D. Pepino venuto appositamente da Cuneo, parlò alla folla ammassatasi davanti allo stabilimento, dimostrando come la Chiesa abbia sempre avuto ed abbia anche oggi molto a cuore la tutela e il benessere delle classi lavoratrici. Il Rev. D. Pepino illustrò poi chiaramente la finalità e il funzionamento delle A. C. L. I. che riuniscono oggi in fascio potente i lavoratori cristiani. L'oratore fu vivamente applaudito. Durante l'intiera giornata festiva prestò servizio la Banda musicale, che va dimostrando una preparazione e un affiatamento sempre migliori.",
        ],
        note: 'La cappella non fu poi ricostruita.',
      },
      {
        title: "Grani d'incenso",
        body: [
          'Il 29 giugno scorso a Novara è stato ordinato sacerdote il Rev. D. Vallauri Donato, di famiglia vernantese residente in quella città. Al novello levita congratulazioni ed auguri.',
        ],
        note: '',
      },
      {
        title: 'La partenza del Prevosto di Limone',
        body: [
          "Il 20 giugno scorso, solennità di S. Pietro, il Rev. Teol. Cav. Pietro Falco, da 43 anni prevosto di Limone, si congedava dai suoi parrocchiani per ritirarsi a meritato riposo presso il Santuario della Regina della Pace in Fontanelle di Boves. Per l'occasione l'Autorità ecclesiastica diocesana conferì al Teol. Falco la dignità di canonico onorario della Cattedrale di Cuneo. I Limonesi parteciparono in massa alle manifestazioni della giornata per dimostrare il loro rincrescimento e la loro gratitudine all'ottimo Sig. Prevosto. Il nostro Pievano, appositamente delegato da Mons. Vicario Generale, portò al Can. Falco il plauso e l'omaggio del Clero cuneese, formulando i migliori auguri per il degnissimo Sacerdote.",
        ],
        note: "«20 giugno» è scritto così nell'originale. La solennità di San Pietro cade il 29 giugno: probabilmente è un errore di stampa.",
      },
    ],
    backLink: 'Torna alla storia della Compagnia',
  },

  baja: {
    metaTitle: 'La Baja',
    metaDescription:
      "La Baja di Vernante e il passaggio delle consegne della Compagnia di Sant'Eligio: le origini, i simboli degli Abbà e il rito che ogni anno rinnova la tradizione.",
    heroTitle: 'La Baja di Vernante',
    heroAlt: 'Gli Abbà e i Soci della Compagnia con le alabarde e la bandiera',
    intro: [
      "Ogni anno, sul sagrato della chiesa, la Compagnia di Sant'Eligio rinnova il rito del passaggio delle consegne: l'Abbà uscente affida al successore le alabarde e il registro della Compagnia, e con essi il compito di custodire per un anno una tradizione che a Vernante si tramanda da secoli.",
      'Il testo che segue accompagna la cerimonia: ne racconta le origini, spiega il significato dei simboli degli Abbà e descrive il gesto con cui il testimone passa di mano.',
    ],
    textTitle: 'Il Passaggio delle Consegne della Baja di Vernante',
    byline: 'Testo di',
    author: 'Loretta Macario',
    // Only rendered in the translated versions.
    translationNote: '',
    before: [
      'Benvenuti a tutti voi, cittadini e ospiti di Vernante! Ci troviamo oggi nel cuore pulsante della nostra festa più antica, un momento in cui il presente si inchina rispettosamente alla storia.',
      'Per comprendere appieno la magia di ciò a cui stiamo per assistere, dobbiamo fare un passo indietro nel tempo. Tutto ha inizio con la veneranda Compagnia di Sant\'Eligio, formalmente regolarizzata con una convenzione scritta il 5 aprile 1858, ma radicata in un passato ben più remoto. Nata per curare il servizio e il restauro della cappella dedicata al Santo, patrono dei Cartunè (Carrettieri ovvero commercianti di legname e altri beni) questa associazione è un legame indissolubile che unisce le generazioni. Ancora oggi, infatti, per far parte della "Baja" protetta da Sant\'Eligio, occorre essere discendenti di una ristretta cerchia di storiche famiglie del paese – come i Macario, i Bertaina, i Risso – che per secoli hanno tramandato l\'antico e faticoso mestiere dei "Cartunè".',
      "Ma cos'è, esattamente, la Baja? È una rievocazione di origine medievale che affonda le sue radici intorno all'anno 970. La leggenda narra che, proprio sotto la guida dei capi Abbà, i valligiani di Vernante si sollevarono con coraggio contro le terribili invasioni dei Saraceni provenienti dalla Spagna.",
      'Oggi, i protagonisti assoluti che vedete davanti a voi sono proprio gli Abbà. Non esiste gerarchia tra loro: vi è un unico Priore in carica per un anno e, al suo fianco, i fedeli gregari. Li riconoscete subito dai loro fieri elementi distintivi:',
    ],
    items: [
      {
        name: "L'Alabarda",
        text: "un'asta rotonda in legno sormontata da una punta di ferro biforcuta e frastagliata, ornata da un nastro rosso che pende dall'alto, simbolo del comando.",
      },
      {
        name: 'Il Cappello',
        text: 'un copricapo nero arricchito da nastri multicolori e ricamati, sormontato da un vivace mazzetto di fiori finti e un pennacchio variopinto.',
      },
      {
        name: 'I Muli',
        text: 'che oggi non abbiamo più, ma un tempo erano i veri compagni di viaggio dei vecchi carrettieri, che nelle giornate di festa erano bardati con nastri colorati e le storiche "ciuchinere", i sonagli che risuonano a festa sul muso e sul collo degli animali (Ogni famiglia aveva le proprie con relativa "coperta" colorata per "vestire" il cavallo/mulo)',
      },
    ],
    after: [
      "Ed eccoci giunti al momento più importante e sacro della manifestazione. Sul sagrato della Chiesa, dopo la celebrazione della Messa, l'Abbà uscente e l'Abbà entrante si trovano faccia a faccia per il trapasso delle consegne.",
      "Nelle mani del nuovo Priore non passa solo un testimone, ma la storia stessa di Vernante. L'Abbà vecchio consegna ufficialmente al nuovo: le alabarde guarnite, simbolo dell'autorità e della guida della compagnia ed il registro della Compagnia, che custodisce i nomi di tutti coloro che hanno onorato questa carica negli anni. Con questo gesto, il testimone della tradizione è ufficialmente passato.",
      'Subito dopo questo passaggio, un tempo la solennità lasciava spazio alla pura gioia popolare. Dalla piazzetta "La Mandoulera" prendeva il via la tradizionale sfilata dei "cavalieri antichi". Un\'allegra e colorata parata che si snodava per le vie del paese, simulando quell\'antico "esercito popolare" che festeggiava la vittoria e la libertà ritrovata. Viva la Baja, viva la Compagnia di Sant\'Eligio e buon passaggio delle consegne a tutti!',
    ],
    closingBefore:
      "Il testo del passaggio delle consegne è di Loretta Macario, che ringraziamo. Per approfondire la storia della Compagnia e l'elenco dei Priori si veda la pagina ",
    closingLink: 'Storia',
    closingAfter: '.',
  },

  galleria: {
    metaTitle: 'Galleria',
    metaDescription:
      "Fotografie storiche e recenti della Compagnia di Sant'Eligio.",
    heroTitle: 'Galleria',
    intro:
      'Una prima raccolta di fotografie della Compagnia. La galleria verrà ampliata con altro materiale storico e fotografico man mano che sarà disponibile.',
    enlarged: 'Immagine ingrandita',
    prev: 'Immagine precedente',
    next: 'Immagine successiva',
    openOriginal: "Apri l'immagine originale",
    counter: '{n} di {total}',
    genericAlt: "Fotografia dell'archivio della Compagnia di Sant'Eligio",
    // Keyed by file name under public/santeligio/. A photo without an entry
    // falls back to genericAlt rather than being dropped.
    // Shown with the caption in the enlarged view only.
    details: {
      '1947-07-13-bollettino-festa-vetreria.jpg':
        'La trascrizione completa si apre dalla pagina Storia.',
      'consegne-storiche-01.jpg':
        'Si riconoscono, da sinistra: Risso Francesco, Macario Aldo, Bertaina Claudio, Pettavino Sebastiano (Priore, sotto la bandiera), Berutti Stefano, Bertaina Adriano e Bassignano Sebastiano (Nini).',
      'foto-gruppo-storica-cavalli.jpg': [
        "In sella ai muli, da sinistra: Macario Gianpaolo, Macario Franco, Pettavino Piero (Pieretto), Macario Giovanni (Gianni 'd Carin), (non indicato), (non indicato), Macario Gianmarco (Gimmi 'd Tonino).",
        "In piedi, da sinistra: Giacu Rous, Macario Aldo (Aldo 'd Nota), (non indicato), (non indicato), Pettavino Sebastiano (Bastianin dal Tripoli), Bassignano Sebastiano (Nini dal Torrente), Bertaina Claudio (Claudio 'd Neta), Macario Livio, (non indicato), Macario Antonio (Tonino 'd Carlin), Bertaina Adriano (Adriano 'd Neta).",
        'Accovacciati con le alabarde, da sinistra: Macario Maurizio (Mitto), Macario Christian.',
      ].join('\n'),
    } as Record<string, string>,
    captions: {
      // Dated by the inscription on another print of the same photograph:
      // "Festa di S. Eligio - Ricordo - Vernante 9 luglio 1922"
      // (https://youtu.be/3LCcDtl8UHE?t=49).
      'santeligio_1922.jpg':
        "La Compagnia alla festa di Sant'Eligio, Vernante, 9 luglio 1922",
      // The page gives no year. It is 1947: 13 July was a Sunday, and the same
      // page reports the farewell of don Pietro Falco, parish priest of Limone
      // from 1904 to 1947.
      '1947-07-13-bollettino-festa-vetreria.jpg':
        "La festa di Sant'Eligio del 13 luglio 1947, l'ultima nella vecchia cappella, e la benedizione della vetreria, nel bollettino parrocchiale di Vernante",
      // Names from a handwritten note under the print, which calls Elio the
      // Priore. The register has him in office only in 1959, but lists no
      // payment to a band that year, and the photo shows one.
      'macario-elio-priore-a-cavallo.jpg':
        "Il Priore Macario Elio a cavallo con la bandiera alla festa di Sant'Eligio; alla sua destra Levrone Ido (Ido d'la Mulinera), dietro Bassignano Sebastiano (Nini), probabilmente 1959",
      'macario-giovanni-trattoria-anni-30.jpg':
        "Macario Giovanni (Giuanin Gros) con un cavallo bardato a festa davanti all'ingresso della trattoria «Nazionale», fine anni Trenta",
      '1949-macario-aldo-priore-a-cavallo.jpg':
        "Festa di Sant'Eligio del 1949: il Priore Macario Aldo (Aldo 'd Nota), a cavallo con la bandiera, precede Macario Emilio (Milio dal Martinet); a destra Macario Antonio (Tonino 'd Carlin)",
      'macario-aldo-via-umberto-1950.jpg':
        "Macario Aldo (Aldo 'd Nota) in sella a una cavalcatura bardata a festa, davanti al vecchio portico della casa di famiglia in via Umberto I a Vernante, 1950 circa",
      // From Adriana Pettavino's scans. Only the first print carries a date
      // ("Abaya 1977"). The handover and the third horse photo are from one
      // feast, in July 1983: the register has Risso Giovanni, the outgoing
      // Priore, in 1982 and Pettavino Sebastiano in 1983. The Compagnia dated the
      // group photo to 1988; the others are undated.
      '1977-baja-cavalieri.jpg':
        'Cavalieri in costume tra la folla alla Baja del 1977: in sella, in primo piano, Macario Gianpaolo e, a destra, Bodino Giorgio',
      // Dated by the Compagnia from the year he was Priore.
      'macario-giovanni-porta-bandiera.jpg':
        "Macario Giovanni (Gianni 'd Carin) porta la bandiera in processione come Priore, luglio 1980",
      'baja-storica-rinfresco.jpg':
        "Il rinfresco durante la festa: si riconoscono, da sinistra, Bodino Giorgio, Pettavino Sebastiano (Bastianin 'd Pietru) e Macario Gianpaolo",
      'baja-storica-corteo.jpg':
        "Il corteo della festa per le vie di Vernante: da sinistra, Macario Antonio (Tonino), Bassignano Sebastiano (Nini dal Torrente), Pettavino Sebastiano (Bastianin 'd Pietru) e Macario Aldo (Aldo 'd Nota)",
      'baja-storica-cavalli-1.jpg':
        "Bodino Giorgio sul mulo bardato di rosso, condotto a mano per le vie del paese; a sinistra, Macario Antonio (Tonino 'd Carlin)",
      'baja-storica-cavalli-2.jpg':
        'Bodino Giorgio in sella al mulo bardato a festa, condotto a mano davanti al Municipio di Vernante',
      'baja-storica-cavalli-3.jpg':
        "I cavalieri in Piazza La Mandoulera a Vernante: in sella Bodino Giorgio e, con la bandiera di Sant'Eligio, Risso Francesco, che monta al posto del padre, il Priore uscente Risso Giovanni, luglio 1983",
      'consegne-storiche-01.jpg':
        'I Soci accanto alla chiesa, con la bandiera e le alabarde, il giorno del passaggio delle consegne, luglio 1983',
      'consegne-storiche-02.jpg':
        "La Messa all'aperto sul sagrato, celebrata da don Francesco Silvestro con Gilberto Sarzotti come chierichetto, con la bandiera e le alabarde, luglio 1983",
      'consegne-storiche-03.jpg':
        'I Soci in piedi accanto alla chiesa, con la bandiera e le alabarde, luglio 1983',
      'consegne-storiche-04.jpg':
        "Pettavino Sebastiano (Bastianin 'd Pietru) al passaggio delle consegne, con la bandiera, le alabarde, il cappello piumato e il registro della Compagnia, luglio 1983",
      'consegne-storiche-05.jpg':
        'Passaggio delle consegne sul sagrato: la bandiera e il cappello davanti al celebrante, luglio 1983',
      'consegne-storiche-06.jpg':
        'Passaggio delle consegne sul sagrato: il cappello passa di mano accanto alla bandiera, luglio 1983',
      'consegne-storiche-07.jpg':
        'Passaggio delle consegne sul sagrato: il cappello, con la bandiera sullo sfondo, luglio 1983',
      'consegne-storiche-08.jpg':
        'Passaggio delle consegne sul sagrato: con il cappello in testa e la bandiera in mano, luglio 1983',
      'consegne-storiche-09.jpg':
        'Passaggio delle consegne sul sagrato: i Soci intorno alla bandiera, luglio 1983',
      'consegne-storiche-10.jpg':
        'Passaggio delle consegne sul sagrato: le alabarde e la bandiera davanti alla chiesa, luglio 1983',
      'consegne-storiche-11.jpg':
        "Passaggio delle consegne sul sagrato: la bandiera di Sant'Eligio e i cappelli piumati, luglio 1983",
      'foto-gruppo-storica-cavalli.jpg':
        'Foto di gruppo della Compagnia davanti alla casa del Priore Macario Franco (Franco dal Martinet), luglio 1988',
      '20190818-convenzione-1858-pag1.jpg': 'Pagina della Convenzione del 1858',
      // Year confirmed by the Compagnia: Livio was Priore in 1978, 1989, 1999 and later, and in the
      // album this print is on the same page as the 1988 group photo.
      'macario-livio-priore-con-mitto.jpg':
        "Macario Livio, Priore, porta la bandiera e Macario Maurizio (Mitto) l'alabarda, luglio 1989",
      'santeligio_2023.jpg':
        'Foto di gruppo dei Soci della Compagnia, luglio 2023',
      '20231125-142120.jpg':
        "La scatola di vini in cui era conservata l'Antica Bandiera, novembre 2023",
      '20231125-142205.jpg':
        "L'Antica Bandiera ripiegata nella scatola, novembre 2023",
      'wa-2024-06-10-133426-1.jpeg':
        "L'Antica Bandiera con l'effigie di Sant'Eligio prima del restauro",
      '2024-06-10-bandiera-strappi.jpg':
        "Gli strappi dell'Antica Bandiera prima del restauro, giugno 2024",
      '2024-06-10-bandiera-volto-prima.jpg':
        "Il volto di Sant'Eligio sull'Antica Bandiera prima del restauro, giugno 2024",
      '2024-06-10-bandiera-spilli.jpg':
        "Il restauro dell'Antica Bandiera: i lembi fermati con gli spilli, giugno 2024",
      '2024-06-13-bandiera-volto-dopo.jpg':
        "Il volto di Sant'Eligio sull'Antica Bandiera dopo il restauro, giugno 2024",
      '2024-06-17-bandiera-scritta-dopo.jpg':
        'La scritta «Ora pro nobis» dopo il restauro, giugno 2024',
      '2024-06-18-bandiera-restaurata.jpg':
        "L'Antica Bandiera restaurata da Ines Ferrari, giugno 2024",
      '2024-07-04-bandiera-cornice.jpg':
        "L'Antica Bandiera restaurata, nella sua cornice, luglio 2024",
      '2024-07-07-foto-gruppo-compagnia.jpg':
        'Foto di gruppo dei Soci della Compagnia, luglio 2024',
      '2025-07-13-foto-gruppo-compagnia.jpg':
        'Foto di gruppo dei Soci della Compagnia, luglio 2025',
      '2026-07-12-foto-gruppo-compagnia.jpg':
        'Foto di gruppo dei Soci della Compagnia, luglio 2026',
    } as Record<string, string>,
  },

  contatti: {
    metaTitle: 'Contatti',
    metaDescription: "Come contattare la Compagnia di Sant'Eligio di Vernante.",
    heroTitle: 'Contatti',
    intro:
      "Per informazioni, richieste o segnalazioni potete scriverci all'indirizzo:",
    qrTitle: 'Codice QR',
    qrBody:
      'Inquadrate il codice con la fotocamera del telefono per aprire il sito, oppure scaricatelo per stamparlo su volantini e locandine.',
    qrAlt: 'Codice QR che apre www.santeligio.com',
    qrDownload: 'Scarica in formato',
    privacyTitle: 'Privacy',
    privacyBody:
      "Il materiale storico e archivistico pubblicato su questo sito è di natura documentaria. I nominativi dei Soci viventi sono pubblicati solo con il loro consenso. Per richieste relative ai propri dati, scrivete all'indirizzo sopra indicato. Leggi l'",
    privacyLink: 'informativa completa sulla privacy',
  },

  crediti: {
    metaTitle: 'Crediti',
    metaDescription:
      "Chi ha contribuito ai testi e al sito della Compagnia di Sant'Eligio di Vernante.",
    heroTitle: 'Crediti',
    intro:
      "Questo sito esiste grazie a chi custodisce e racconta la storia della Compagnia di Sant'Eligio. Ringraziamo in particolare:",
    textsTitle: 'Testi',
    bajaCredit: 'testo del passaggio delle consegne della Baja',
    convenzioneCredit:
      'trascrizione della Convenzione del 1858 dal libro dei Soci (2014)',
    and: 'e',
    photosTitle: 'Fotografie',
    photosBody:
      'Alcune delle fotografie pubblicate su questo sito si devono a:',
    restorationPhotos: "fotografie del restauro dell'Antica Bandiera",
    adrianaPhotos: 'tra cui la Baja del 1977 e il passaggio delle consegne',
    gianpaoloPhotos: 'tra cui la foto di Macario Aldo del 1950 circa',
    bulletinPhoto:
      'tra cui la pagina del bollettino parrocchiale del 1947 e le foto storiche di Macario Giovanni, Macario Aldo e Macario Elio',
    restorationTitle: "Restauro dell'Antica Bandiera",
    restorationCredit:
      "ricamo artigianale; ha restaurato l'Antica Bandiera della Compagnia",
    restorationLink: 'Leggi la storia del restauro',
    siteTitle: 'Sito web',
    siteAuthor: 'Realizzazione:',
    siteBuilt:
      'Il sito è realizzato con Astro e pubblicato su Netlify. Il codice sorgente è disponibile su',
    siteLicence: 'con licenza MIT.',
    reuseTitle: 'Uso dei testi e delle fotografie',
    reuseBody:
      'I diritti sui testi e sulle fotografie sono riservati. Per chiedere il permesso di utilizzarli, o per segnalare un credito mancante, scrivi a',
  },

  privacy: {
    metaTitle: 'Privacy',
    metaDescription:
      "Informativa sulla privacy del sito della Compagnia di Sant'Eligio di Vernante.",
    heroTitle: 'Privacy',
    updated: 'Ultimo aggiornamento: 25 luglio 2026.',
    controllerTitle: 'Titolare del trattamento',
    controllerBody: "Compagnia di Sant'Eligio di Vernante — contatti:",
    dataTitle: 'Dati raccolti',
    dataBody:
      'Questo sito è statico: non prevede registrazione, account utente, moduli di iscrizione o acquisti online. Non utilizziamo cookie di profilazione o di terze parti, né mostriamo pubblicità.',
    statsTitle: 'Statistiche di utilizzo',
    statsBefore: 'Per capire quante persone visitano il sito usiamo',
    statsAfter:
      ', un servizio che misura le visite in forma aggregata senza utilizzare cookie e senza salvare alcun dato che permetta di identificare o tracciare i singoli visitatori tra siti diversi.',
    archiveTitle: 'Materiale storico e nominativi',
    archiveBody:
      'Il materiale storico e archivistico pubblicato su questo sito (foto, registri, elenchi) è di natura documentaria. I nominativi dei Soci viventi sono pubblicati solo con il loro consenso.',
    rightsTitle: 'I tuoi diritti',
    rightsBody:
      "Per richiedere la rimozione o la correzione di un dato che ti riguarda (ad esempio una foto o un nominativo), scrivi all'indirizzo indicato sopra: risponderemo il prima possibile.",
    changesTitle: 'Modifiche a questa informativa',
    changesBody:
      'Questa pagina potrà essere aggiornata in futuro, ad esempio in caso di variazioni nei servizi utilizzati dal sito. La data di ultimo aggiornamento è indicata in cima alla pagina.',
  },

  accessibilita: {
    metaTitle: 'Accessibilità',
    metaDescription:
      "Dichiarazione di accessibilità del sito della Compagnia di Sant'Eligio di Vernante.",
    heroTitle: 'Accessibilità',
    updated: 'Ultimo aggiornamento: 30 dicembre 2026.',
    intro:
      'Vogliamo che tutti possano leggere questo sito, anche chi usa la tastiera al posto del mouse, ingrandisce il testo o si serve di un lettore di schermo. Questa dichiarazione è volontaria.',
    statusTitle: 'Stato attuale',
    statusBefore: 'Il nostro riferimento sono le',
    standardName: 'linee guida WCAG 2.2',
    statusAfter:
      ', livello AA. In base alla nostra verifica, il sito ne rispetta tutti i requisiti applicabili.',
    limitsTitle: 'Limiti conosciuti',
    limits: [
      'Abbiamo provato un solo lettore di schermo, NVDA. Non abbiamo ancora provato VoiceOver, TalkBack e JAWS.',
      'Le didascalie delle foto storiche sono brevi e non descrivono ogni dettaglio.',
    ],
    checksTitle: 'Come lo abbiamo verificato',
    checksBody:
      'Nel dicembre 2026 abbiamo verificato uno per uno i requisiti di livello A e AA. Abbiamo controllato tutte le pagine con uno strumento automatico (axe) e con prove nel browser Chromium: uso da tastiera, schermi stretti, testo ingrandito, spaziatura del testo e contrasto dei colori. Abbiamo anche provato il sito con il lettore di schermo NVDA 2026.3.3 su Windows 11, senza trovare finora problemi. È una verifica fatta da noi, non da un ente esterno.',
    contactTitle: 'Segnalaci un problema',
    contactBody:
      'Se qualcosa non funziona, o se ti serve un contenuto in un altro formato, scrivici: risponderemo il prima possibile. Indirizzo:',
  },

  mappa: {
    metaTitle: 'Mappa del sito',
    metaDescription:
      "L'elenco di tutte le pagine del sito della Compagnia di Sant'Eligio di Vernante.",
    intro: 'Tutte le pagine del sito, in un solo elenco.',
  },

  news: {
    metaTitle: 'News',
    metaDescription:
      "Le novità e gli aggiornamenti della Compagnia di Sant'Eligio.",
    heroTitle: 'News',
    heroSubtitle: 'Le novità della Compagnia',
    heroAlt: 'Foto di gruppo dei Soci della Compagnia, 2023',
    empty: 'Nessuna novità pubblicata al momento.',
    // Only rendered in the translated versions: the registers are largely
    // lists of names and stay in Italian.
    italianOnly: '',
    backToNews: '← Tutte le news',
  },

  notFound: {
    metaTitle: 'Pagina non trovata',
    title: 'Pagina non trovata',
    body: 'La pagina che cercate non esiste più o è stata spostata.',
    cta: 'Torna alla home',
  },
};

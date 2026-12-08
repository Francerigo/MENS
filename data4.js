/* Orbis v4: scienza, arte, cinema e letteratura ampliati */
(function (O) {
  /* ---------- SCIENZA ---------- */
  O.elements = "H,Idrogeno,nm|He,Elio,ng|Li,Litio,am|Be,Berillio,ae|B,Boro,md|C,Carbonio,nm|N,Azoto,nm|O,Ossigeno,nm|F,Fluoro,ha|Ne,Neon,ng|Na,Sodio,am|Mg,Magnesio,ae|Al,Alluminio,pt|Si,Silicio,md|P,Fosforo,nm|S,Zolfo,nm|Cl,Cloro,ha|Ar,Argon,ng|K,Potassio,am|Ca,Calcio,ae|Sc,Scandio,tm|Ti,Titanio,tm|V,Vanadio,tm|Cr,Cromo,tm|Mn,Manganese,tm|Fe,Ferro,tm|Co,Cobalto,tm|Ni,Nichel,tm|Cu,Rame,tm|Zn,Zinco,tm|Ga,Gallio,pt|Ge,Germanio,md|As,Arsenico,md|Se,Selenio,nm|Br,Bromo,ha|Kr,Kripton,ng|Rb,Rubidio,am|Sr,Stronzio,ae|Y,Ittrio,tm|Zr,Zirconio,tm|Nb,Niobio,tm|Mo,Molibdeno,tm|Tc,Tecnezio,tm|Ru,Rutenio,tm|Rh,Rodio,tm|Pd,Palladio,tm|Ag,Argento,tm|Cd,Cadmio,tm|In,Indio,pt|Sn,Stagno,pt|Sb,Antimonio,md|Te,Tellurio,md|I,Iodio,ha|Xe,Xeno,ng|Cs,Cesio,am|Ba,Bario,ae|La,Lantanio,la|Ce,Cerio,la|Pr,Praseodimio,la|Nd,Neodimio,la|Pm,Promezio,la|Sm,Samario,la|Eu,Europio,la|Gd,Gadolinio,la|Tb,Terbio,la|Dy,Disprosio,la|Ho,Olmio,la|Er,Erbio,la|Tm,Tulio,la|Yb,Itterbio,la|Lu,Lutezio,la|Hf,Afnio,tm|Ta,Tantalio,tm|W,Tungsteno,tm|Re,Renio,tm|Os,Osmio,tm|Ir,Iridio,tm|Pt,Platino,tm|Au,Oro,tm|Hg,Mercurio,tm|Tl,Tallio,pt|Pb,Piombo,pt|Bi,Bismuto,pt|Po,Polonio,pt|At,Astato,ha|Rn,Radon,ng|Fr,Francio,am|Ra,Radio,ae|Ac,Attinio,ac|Th,Torio,ac|Pa,Protoattinio,ac|U,Uranio,ac|Np,Nettunio,ac|Pu,Plutonio,ac|Am,Americio,ac|Cm,Curio,ac|Bk,Berkelio,ac|Cf,Californio,ac|Es,Einsteinio,ac|Fm,Fermio,ac|Md,Mendelevio,ac|No,Nobelio,ac|Lr,Laurenzio,ac|Rf,Rutherfordio,tm|Db,Dubnio,tm|Sg,Seaborgio,tm|Bh,Bohrio,tm|Hs,Hassio,tm|Mt,Meitnerio,tm|Ds,Darmstadtio,tm|Rg,Roentgenio,tm|Cn,Copernicio,tm|Nh,Nihonio,pt|Fl,Flerovio,pt|Mc,Moscovio,pt|Lv,Livermorio,pt|Ts,Tennesso,ha|Og,Oganesson,ng".split("|").map((s, i) => { const [sym, n, c] = s.split(","); return { z: i + 1, sym, n, c }; });
  O.elCats = { am: ["Metalli alcalini", "#ff8a65"], ae: ["Metalli alcalino-terrosi", "#ffb74d"], tm: ["Metalli di transizione", "#90a4d4"], pt: ["Altri metalli", "#9ccc9c"], md: ["Semimetalli", "#4dd0b4"], nm: ["Non metalli", "#7ec8ff"], ha: ["Alogeni", "#f48fb1"], ng: ["Gas nobili", "#b39ddb"], la: ["Lantanidi", "#e6c86e"], ac: ["Attinidi", "#d4a373"] };
  O.elFacts = {
    1: "L'elemento più leggero e più abbondante dell'universo: circa tre atomi su quattro sono di idrogeno. Le stelle brillano fondendolo in elio.",
    2: "Fu scoperto prima nel Sole (1868, osservando la luce solare) che sulla Terra. Il nome viene dal greco hélios, sole.",
    6: "La base della vita: tutte le molecole organiche contengono carbonio. Diamante e grafite sono fatti dello stesso elemento.",
    7: "Circa il 78% dell'aria che respiriamo. È essenziale per proteine e DNA.",
    8: "Il 21% dell'atmosfera e l'elemento più abbondante nella crosta terrestre e nel corpo umano (circa il 65% della massa).",
    10: "Le insegne al neon brillano di rosso-arancio quando una corrente elettrica attraversa il gas.",
    11: "Con il cloro forma il sale da cucina (cloruro di sodio). Il metallo puro reagisce violentemente con l'acqua.",
    13: "Il metallo più abbondante nella crosta terrestre. Nell'Ottocento era più prezioso dell'oro: Napoleone III lo usava per le posate degli ospiti importanti.",
    14: "Il cuore dell'elettronica: i microchip sono fatti di silicio. Dà il nome alla Silicon Valley.",
    20: "Il minerale principale di ossa e denti. Il corpo umano ne contiene circa un chilo.",
    22: "Leggero e resistentissimo, si usa per aerei, protesi e impianti dentali perché il corpo lo tollera bene.",
    26: "Il nucleo della Terra è fatto soprattutto di ferro. Nel sangue l'emoglobina usa il ferro per trasportare l'ossigeno.",
    29: "Uno dei primi metalli usati dall'uomo. Con lo stagno forma il bronzo, che ha dato nome a un'età della preistoria.",
    47: "Il miglior conduttore di elettricità e calore tra tutti i metalli.",
    79: "Non si ossida mai: le monete d'oro antiche brillano ancora. Tutto l'oro estratto nella storia starebbe in un cubo di circa 22 metri di lato.",
    80: "L'unico metallo liquido a temperatura ambiente. Il nome latino hydrargyrum significa 'argento d'acqua'.",
    82: "Pesante e malleabile, i Romani lo usavano per le tubature: la parola 'idraulico' in inglese, plumber, viene dal latino plumbum.",
    84: "Scoperto da Marie Curie nel 1898 e chiamato così in onore della sua patria, la Polonia.",
    88: "Scoperto dai coniugi Curie nel 1898. Brilla debolmente al buio per la sua radioattività.",
    92: "Il combustibile delle centrali nucleari. Un chilo di uranio-235 libera l'energia di circa 2700 tonnellate di carbone.",
    94: "Prodotto artificialmente per la prima volta nel 1940. Le sonde Voyager, ancora attive dopo quasi cinquant'anni, sono alimentate dal calore del plutonio.",
    99: "Chiamato così in onore di Albert Einstein, fu scoperto nel 1952 tra i residui della prima bomba all'idrogeno.",
    100: "Dedicato al fisico italiano Enrico Fermi, che costruì il primo reattore nucleare.",
    101: "In onore di Dmitrij Mendeleev, l'inventore della tavola periodica.",
    112: "Dedicato a Niccolò Copernico, il padre dell'eliocentrismo.",
    118: "L'elemento più pesante mai creato: i suoi atomi durano meno di un millesimo di secondo."
  };

  O.body = [
    { n: "Il cuore", k: "100.000 battiti al giorno", d: "Pompa circa 7000 litri di sangue al giorno. In una vita batte quasi tre miliardi di volte." },
    { n: "Il cervello", k: "86 miliardi di neuroni", d: "Pesa circa 1,4 kg, il 2% del corpo, ma consuma circa il 20% dell'energia." },
    { n: "Il sangue", k: "5 litri", d: "Un globulo rosso fa il giro completo del corpo in circa un minuto. I vasi sanguigni, messi in fila, sarebbero lunghi circa 100.000 km." },
    { n: "Lo scheletro", k: "206 ossa", d: "Più della metà sono in mani e piedi. L'osso più piccolo, la staffa, è nell'orecchio e misura circa 3 mm." },
    { n: "I polmoni", k: "20.000 respiri al giorno", d: "Gli alveoli polmonari, distesi, coprirebbero circa 70 metri quadrati, metà di un campo da tennis." },
    { n: "Il DNA", k: "3 miliardi di lettere", d: "Il DNA di una sola cellula, srotolato, è lungo circa 2 metri. Condividiamo circa il 98% del DNA con gli scimpanzé." },
    { n: "Gli occhi", k: "Circa 10 milioni di colori", d: "La retina ha circa 120 milioni di bastoncelli per la visione al buio e 6 milioni di coni per i colori." },
    { n: "I batteri amici", k: "Circa 38.000 miliardi", d: "Nel nostro corpo ci sono più o meno tante cellule batteriche quante cellule umane, soprattutto nell'intestino." }
  ];

  O.earth = [
    { n: "Crosta", k: "da 5 a 70 km", d: "Lo strato sottile su cui viviamo: sottile sotto gli oceani, spesso sotto le montagne. È divisa in placche che si muovono di pochi centimetri all'anno.", c: "#8d6e4f", r: 1 },
    { n: "Mantello", k: "fino a 2900 km", d: "Roccia calda che scorre lentissimamente come un fluido viscoso. I suoi movimenti spostano i continenti.", c: "#d9653b", r: 0.98 },
    { n: "Nucleo esterno", k: "da 2900 a 5100 km", d: "Ferro e nichel liquidi. I loro movimenti generano il campo magnetico terrestre, che ci protegge dal vento solare.", c: "#f2a33a", r: 0.55 },
    { n: "Nucleo interno", k: "fino a 6371 km", d: "Una sfera solida di ferro a circa 5400 °C, calda quasi come la superficie del Sole, ma solida per l'enorme pressione.", c: "#ffe08a", r: 0.19 }
  ];

  O.scientists = [
    { n: "Archimede", y: "287–212 a.C.", f: "Siracusa", d: "Il principio dei corpi galleggianti, la leva ('datemi un punto d'appoggio e solleverò il mondo') e un calcolo sorprendente di pi greco." },
    { n: "Ipazia", y: "circa 360–415", f: "Alessandria d'Egitto", d: "Matematica, astronoma e filosofa, insegnò ad Alessandria. Fu uccisa da una folla di fanatici: è diventata un simbolo della libertà di pensiero." },
    { n: "Leonardo da Vinci", y: "1452–1519", f: "Vinci", d: "Oltre che pittore fu anatomista, ingegnere e inventore: i suoi taccuini contengono macchine volanti, studi del corpo umano e dell'acqua." },
    { n: "Galileo Galilei", y: "1564–1642", f: "Pisa", d: "Padre del metodo scientifico: osservazioni ed esperimenti. Con il cannocchiale scoprì le lune di Giove e difese l'eliocentrismo." },
    { n: "Isaac Newton", y: "1643–1727", f: "Inghilterra", d: "Le tre leggi del moto e la gravitazione universale. Inventò anche il calcolo infinitesimale (in parallelo con Leibniz) e studiò la luce." },
    { n: "Alessandro Volta", y: "1745–1827", f: "Como", d: "Inventò la pila elettrica nel 1799. L'unità di misura della tensione, il volt, porta il suo nome." },
    { n: "Charles Darwin", y: "1809–1882", f: "Inghilterra", d: "Il viaggio sul Beagle e le Galápagos lo portarono alla teoria dell'evoluzione per selezione naturale." },
    { n: "Marie Curie", y: "1867–1934", f: "Varsavia", d: "Studiò la radioattività e scoprì polonio e radio. È l'unica persona premiata con il Nobel in due scienze diverse: fisica e chimica." },
    { n: "Albert Einstein", y: "1879–1955", f: "Germania", d: "Relatività ristretta e generale, E = mc². Vinse il Nobel per la spiegazione dell'effetto fotoelettrico." },
    { n: "Guglielmo Marconi", y: "1874–1937", f: "Bologna", d: "Pioniere della radio: nel 1901 trasmise un segnale attraverso l'Atlantico. Nobel per la fisica nel 1909." },
    { n: "Enrico Fermi", y: "1901–1954", f: "Roma", d: "Con i 'ragazzi di via Panisperna' studiò i neutroni; nel 1942 a Chicago costruì il primo reattore nucleare." },
    { n: "Rita Levi-Montalcini", y: "1909–2012", f: "Torino", d: "Scoprì il fattore di crescita nervoso (NGF). Nobel per la medicina nel 1986 e senatrice a vita." },
    { n: "Rosalind Franklin", y: "1920–1958", f: "Londra", d: "Le sue immagini a raggi X, come la celebre 'Foto 51', furono decisive per scoprire la doppia elica del DNA." },
    { n: "Margherita Hack", y: "1922–2013", f: "Firenze", d: "Astrofisica, prima donna a dirigere un osservatorio astronomico in Italia, a Trieste. Grande divulgatrice." },
    { n: "Stephen Hawking", y: "1942–2018", f: "Oxford", d: "Studiò i buchi neri e scoprì che emettono radiazione (radiazione di Hawking), pur vivendo decenni con la SLA." },
    { n: "Samantha Cristoforetti", y: "1977", f: "Milano", d: "Astronauta dell'ESA: nel 2022 è stata la prima donna europea a comandare la Stazione spaziale internazionale." }
  ];

  O.discoveries.push(
    { y: "1610", n: "Le lune di Giove", who: "Galileo Galilei", d: "Il cannocchiale mostra quattro satelliti attorno a Giove: non tutto gira intorno alla Terra." },
    { y: "1796", n: "Il primo vaccino", who: "Edward Jenner", d: "Il vaiolo bovino protegge dal vaiolo umano: nasce la vaccinazione. Il vaiolo sarà dichiarato eradicato nel 1980." },
    { y: "1799", n: "La pila elettrica", who: "Alessandro Volta", d: "Dischi di metalli diversi separati da panni imbevuti producono corrente continua: inizia l'era dell'elettricità." },
    { y: "1865", n: "Le leggi dell'ereditarietà", who: "Gregor Mendel", d: "Incrociando piante di piselli il monaco scopre come si trasmettono i caratteri: è la nascita della genetica." },
    { y: "1895", n: "I raggi X", who: "Wilhelm Röntgen", d: "Una radiazione invisibile attraversa i tessuti: la prima radiografia mostra la mano della moglie con l'anello." },
    { y: "1912", n: "La deriva dei continenti", who: "Alfred Wegener", d: "I continenti un tempo erano uniti nella Pangea. L'idea, derisa all'inizio, sarà confermata dalla tettonica delle placche." },
    { y: "1929", n: "L'universo in espansione", who: "Edwin Hubble", d: "Le galassie si allontanano: l'universo si espande. È l'indizio da cui nasce la teoria del Big Bang." },
    { y: "2015", n: "Le onde gravitazionali", who: "LIGO e Virgo", d: "Gli strumenti rilevano le increspature dello spazio-tempo prodotte dalla fusione di due buchi neri, previste da Einstein un secolo prima." },
    { y: "2019", n: "La prima foto di un buco nero", who: "Event Horizon Telescope", d: "Una rete di radiotelescopi in tutto il mondo fotografa l'ombra del buco nero al centro della galassia M87." }
  );
  O.discoveries.sort((a, b) => +a.y - +b.y);

  /* ---------- ARTE ---------- */
  const addArt = (before, items) => { const i = O.art.findIndex(a => a.n === before); O.art.splice(i < 0 ? O.art.length : i, 0, ...items); };
  addArt("Arte greca classica", [
    { y: "3000–30 a.C.", n: "Arte egizia", who: "Piramidi, Tutankhamon, Nefertiti", d: "Un'arte fatta per l'eternità: figure di profilo con occhi e spalle di fronte, colori simbolici e regole rimaste quasi uguali per tremila anni.", c: ["#d9a441", "#1f4e79"] }
  ]);
  addArt("Gotico", [
    { y: "I sec. a.C.–V sec.", n: "Arte romana", who: "Pantheon, Colosseo, Ara Pacis", d: "Ingegneria e realismo: archi, volte e calcestruzzo per edifici enormi, ritratti fedelissimi e affreschi come quelli di Pompei.", c: ["#a33b2b", "#e8d5b5"] },
    { y: "V–XV sec.", n: "Arte bizantina", who: "Mosaici di Ravenna, Santa Sofia", d: "Fondi d'oro e figure solenni nei mosaici: l'arte diventa una finestra sul divino.", c: ["#c9a227", "#2b4c7e"] },
    { y: "XI–XII sec.", n: "Romanico", who: "Sant'Ambrogio a Milano, Duomo di Modena", d: "Chiese massicce in pietra, archi a tutto sesto e sculture che raccontano la Bibbia a chi non sapeva leggere.", c: ["#8a6a4f", "#d8c7a8"] }
  ]);
  addArt("Rinascimento", [
    { y: "1300", n: "Giotto e la svolta", who: "Giotto, Cimabue", d: "Negli affreschi della Cappella degli Scrovegni a Padova le figure hanno corpo, peso ed emozioni: è l'inizio della pittura moderna.", c: ["#3a5fa8", "#e6c27a"] }
  ]);
  addArt("Romanticismo", [
    { y: "1750–1820", n: "Neoclassicismo", who: "Antonio Canova, Jacques-Louis David", d: "Dopo la scoperta di Pompei si torna all'antico: bellezza ideale, equilibrio e marmo candido, come in Amore e Psiche di Canova.", c: ["#e8e4dc", "#7a8a99"] }
  ]);
  addArt("Impressionismo", [
    { y: "1840–1870", n: "Realismo e Macchiaioli", who: "Courbet, Millet, Fattori", d: "Contadini, operai e la vita di ogni giorno entrano nei quadri. In Toscana i Macchiaioli dipingono a macchie di colore all'aperto.", c: ["#5a6b3a", "#c9b48a"] }
  ]);
  addArt("Espressionismo", [
    { y: "1890–1910", n: "Art Nouveau e Liberty", who: "Gustav Klimt, Antoni Gaudí, Alfons Mucha", d: "Linee curve ispirate alla natura in quadri, palazzi, gioielli e manifesti. Il Bacio di Klimt è ricoperto di foglia d'oro.", c: ["#c9a227", "#3d6b4f"] }
  ]);
  addArt("Astrattismo", [
    { y: "1909", n: "Futurismo", who: "Boccioni, Balla, Marinetti", d: "Movimento nato in Italia: velocità, macchine e città moderne. Forme uniche della continuità nello spazio di Boccioni è sulla moneta da 20 centesimi.", c: ["#d9342b", "#1f1f1f"] },
    { y: "1910–1920", n: "Metafisica", who: "Giorgio de Chirico, Carlo Carrà", d: "Piazze deserte, ombre lunghe e manichini: un mondo immobile e misterioso che anticipa il Surrealismo.", c: ["#2b6b5a", "#e8a33a"] }
  ]);
  O.art.push(
    { y: "Dagli anni '70", n: "Arte contemporanea", who: "Marina Abramović, Banksy, Maurizio Cattelan", d: "Performance, installazioni, street art e video: l'opera può essere un'azione, un'idea o un muro della città.", c: ["#1f1f1f", "#ff5c8a"] }
  );

  O.works = [
    { t: "Gioconda", a: "Leonardo da Vinci", y: "1503–1519", w: "Louvre, Parigi" },
    { t: "Ultima cena", a: "Leonardo da Vinci", y: "1495–1498", w: "Santa Maria delle Grazie, Milano" },
    { t: "Nascita di Venere", a: "Sandro Botticelli", y: "circa 1485", w: "Uffizi, Firenze" },
    { t: "David", a: "Michelangelo", y: "1501–1504", w: "Galleria dell'Accademia, Firenze" },
    { t: "Volta della Cappella Sistina", a: "Michelangelo", y: "1508–1512", w: "Musei Vaticani, Roma" },
    { t: "Scuola di Atene", a: "Raffaello", y: "1509–1511", w: "Musei Vaticani, Roma" },
    { t: "Venere di Urbino", a: "Tiziano", y: "1538", w: "Uffizi, Firenze" },
    { t: "Vocazione di San Matteo", a: "Caravaggio", y: "1599–1600", w: "San Luigi dei Francesi, Roma" },
    { t: "Ronda di notte", a: "Rembrandt", y: "1642", w: "Rijksmuseum, Amsterdam" },
    { t: "Las Meninas", a: "Diego Velázquez", y: "1656", w: "Museo del Prado, Madrid" },
    { t: "Ragazza con l'orecchino di perla", a: "Johannes Vermeer", y: "circa 1665", w: "Mauritshuis, L'Aia" },
    { t: "Amore e Psiche", a: "Antonio Canova", y: "1787–1793", w: "Louvre, Parigi" },
    { t: "La libertà che guida il popolo", a: "Eugène Delacroix", y: "1830", w: "Louvre, Parigi" },
    { t: "Il Quarto Stato", a: "Giuseppe Pellizza da Volpedo", y: "1901", w: "Museo del Novecento, Milano" },
    { t: "Impressione, levar del sole", a: "Claude Monet", y: "1872", w: "Musée Marmottan Monet, Parigi" },
    { t: "Notte stellata", a: "Vincent van Gogh", y: "1889", w: "MoMA, New York" },
    { t: "Il bacio", a: "Gustav Klimt", y: "1907–1908", w: "Belvedere, Vienna" },
    { t: "Guernica", a: "Pablo Picasso", y: "1937", w: "Museo Reina Sofía, Madrid" },
    { t: "La persistenza della memoria", a: "Salvador Dalí", y: "1931", w: "MoMA, New York" },
    { t: "Marilyn Diptych", a: "Andy Warhol", y: "1962", w: "Tate Modern, Londra" }
  ];

  O.artists = [
    { n: "Giotto", y: "circa 1267–1337", d: "Rivoluziona la pittura con figure vere e solide. Capolavoro: la Cappella degli Scrovegni a Padova. Progettò anche il campanile del Duomo di Firenze." },
    { n: "Sandro Botticelli", y: "1445–1510", d: "Il pittore della Firenze dei Medici: la Primavera e la Nascita di Venere, eleganti e piene di simboli mitologici." },
    { n: "Leonardo da Vinci", y: "1452–1519", d: "Il genio universale: la Gioconda, l'Ultima cena, l'Uomo vitruviano. Inventò lo sfumato, che rende i contorni morbidi come nella realtà." },
    { n: "Michelangelo Buonarroti", y: "1475–1564", d: "Scultore, pittore e architetto: il David, la Pietà, la Cappella Sistina e la cupola di San Pietro." },
    { n: "Raffaello Sanzio", y: "1483–1520", d: "Armonia ed eleganza: le Stanze vaticane con la Scuola di Atene e le sue Madonne. Morì a soli 37 anni." },
    { n: "Tiziano Vecellio", y: "circa 1488–1576", d: "Il maestro del colore della scuola veneziana: ritratti di papi e imperatori, come Carlo V." },
    { n: "Caravaggio", y: "1571–1610", d: "Luce violenta e ombre profonde, santi con i volti della gente di strada. La sua vita fu avventurosa quanto i suoi quadri." },
    { n: "Gian Lorenzo Bernini", y: "1598–1680", d: "Il genio del Barocco romano: il colonnato di San Pietro, la Fontana dei Quattro Fiumi, l'Apollo e Dafne." },
    { n: "Antonio Canova", y: "1757–1822", d: "Il più grande scultore neoclassico: Amore e Psiche, Paolina Borghese. Lavorò per riportare in Italia le opere portate via da Napoleone." },
    { n: "Amedeo Modigliani", y: "1884–1920", d: "Livornese trasferito a Parigi, famoso per i ritratti con colli e volti allungati e occhi senza pupille." }
  ];

  /* ---------- CINEMA ---------- */
  O.directors = [
    { n: "Charlie Chaplin", y: "1889–1977", k: "Il monello, Tempi moderni, Il grande dittatore", d: "Attore, regista e compositore: il suo Charlot è il personaggio più famoso del cinema muto." },
    { n: "Alfred Hitchcock", y: "1899–1980", k: "La finestra sul cortile, La donna che visse due volte, Psycho", d: "Il maestro della suspense. Compare per pochi secondi in quasi tutti i suoi film." },
    { n: "Akira Kurosawa", y: "1910–1998", k: "Rashomon, I sette samurai, Ran", d: "Il grande regista giapponese: i suoi samurai hanno ispirato western e Guerre stellari." },
    { n: "Federico Fellini", y: "1920–1993", k: "La strada, La dolce vita, 8½, Amarcord", d: "Sogno, memoria e circo: ha vinto quattro Oscar per il miglior film straniero più uno alla carriera. 'Felliniano' è diventato un aggettivo." },
    { n: "Stanley Kubrick", y: "1928–1999", k: "2001: Odissea nello spazio, Arancia meccanica, Shining", d: "Perfezionista estremo: ogni suo film ha reinventato un genere diverso." },
    { n: "Sergio Leone", y: "1929–1989", k: "Il buono, il brutto, il cattivo; C'era una volta il West", d: "Inventore dello 'spaghetti western', con primi piani estremi e le musiche di Ennio Morricone." },
    { n: "Martin Scorsese", y: "1942", k: "Taxi Driver, Quei bravi ragazzi, The Departed", d: "Racconta New York, la mafia e i suoi antieroi. È anche un grande restauratore di film del passato." },
    { n: "Steven Spielberg", y: "1946", k: "Lo squalo, E.T., Jurassic Park, Schindler's List", d: "Il regista con più incassi della storia: ha inventato il blockbuster moderno." },
    { n: "Hayao Miyazaki", y: "1941", k: "Il mio vicino Totoro, La città incantata", d: "Il maestro dell'animazione giapponese dello Studio Ghibli. La città incantata ha vinto l'Oscar nel 2003." },
    { n: "Quentin Tarantino", y: "1963", k: "Pulp Fiction, Kill Bill, Bastardi senza gloria", d: "Dialoghi brillanti, storie a incastro e citazioni di cinema di genere, compreso quello italiano." },
    { n: "Christopher Nolan", y: "1970", k: "Inception, Interstellar, Oppenheimer", d: "Gioca con tempo e memoria. Oppenheimer ha vinto 7 Oscar nel 2024." },
    { n: "Paolo Sorrentino", y: "1970", k: "Il divo, La grande bellezza, È stata la mano di Dio", d: "La grande bellezza ha vinto l'Oscar per il miglior film straniero nel 2014." }
  ];
  O.italianCinema = [
    { y: "1914", n: "Cabiria", d: "Il kolossal di Giovanni Pastrone, con didascalie di D'Annunzio, influenza anche Hollywood: introduce il carrello, la macchina da presa in movimento." },
    { y: "1937", n: "Nasce Cinecittà", d: "A Roma vengono inaugurati gli studi di Cinecittà, che negli anni '50 diventeranno la 'Hollywood sul Tevere'." },
    { y: "1945–1952", n: "Il Neorealismo", d: "Roma città aperta (Rossellini), Ladri di biciclette e Umberto D. (De Sica): attori presi dalla strada e l'Italia vera del dopoguerra." },
    { y: "1958–1975", n: "La commedia all'italiana", d: "I soliti ignoti, Il sorpasso, Amici miei: si ride dei vizi degli italiani con Sordi, Gassman, Tognazzi, Manfredi e Mastroianni." },
    { y: "1960", n: "Fellini e Antonioni", d: "La dolce vita vince la Palma d'oro; Antonioni con L'avventura racconta l'incomunicabilità. Il cinema d'autore italiano è il più ammirato del mondo." },
    { y: "1964–1968", n: "Lo spaghetti western", d: "Sergio Leone e Ennio Morricone reinventano il western; Clint Eastwood diventa una star." },
    { y: "1988", n: "L'ultimo imperatore", d: "Il film di Bernardo Bertolucci vince 9 Oscar, compreso miglior film e regia." },
    { y: "1990", n: "Nuovo Cinema Paradiso", d: "Il film di Giuseppe Tornatore, omaggio all'amore per il cinema, vince l'Oscar per il miglior film straniero." },
    { y: "1999", n: "La vita è bella", d: "Roberto Benigni vince tre Oscar, tra cui miglior attore: è il primo uomo a vincere l'Oscar come attore protagonista recitando in una lingua diversa dall'inglese." },
    { y: "2014", n: "La grande bellezza", d: "Paolo Sorrentino riporta l'Oscar per il miglior film straniero in Italia, raccontando una Roma decadente e magnifica." }
  ];
  O.mustWatch = [
    ["Metropolis", 1927, "Fritz Lang"], ["Tempi moderni", 1936, "Charlie Chaplin"], ["Via col vento", 1939, "Victor Fleming"], ["Quarto potere", 1941, "Orson Welles"], ["Casablanca", 1942, "Michael Curtiz"],
    ["Ladri di biciclette", 1948, "Vittorio De Sica"], ["Rashomon", 1950, "Akira Kurosawa"], ["I sette samurai", 1954, "Akira Kurosawa"], ["La strada", 1954, "Federico Fellini"], ["La donna che visse due volte", 1958, "Alfred Hitchcock"],
    ["La dolce vita", 1960, "Federico Fellini"], ["Psycho", 1960, "Alfred Hitchcock"], ["Il Gattopardo", 1963, "Luchino Visconti"], ["Il buono, il brutto, il cattivo", 1966, "Sergio Leone"], ["2001: Odissea nello spazio", 1968, "Stanley Kubrick"],
    ["Il padrino", 1972, "Francis Ford Coppola"], ["Lo squalo", 1975, "Steven Spielberg"], ["Taxi Driver", 1976, "Martin Scorsese"], ["Guerre stellari", 1977, "George Lucas"], ["Apocalypse Now", 1979, "Francis Ford Coppola"],
    ["Blade Runner", 1982, "Ridley Scott"], ["Ritorno al futuro", 1985, "Robert Zemeckis"], ["Nuovo Cinema Paradiso", 1988, "Giuseppe Tornatore"], ["Pulp Fiction", 1994, "Quentin Tarantino"], ["Toy Story", 1995, "John Lasseter"],
    ["La vita è bella", 1997, "Roberto Benigni"], ["Matrix", 1999, "Lana e Lilly Wachowski"], ["La città incantata", 2001, "Hayao Miyazaki"], ["Il Signore degli Anelli: Il ritorno del re", 2003, "Peter Jackson"], ["Il cavaliere oscuro", 2008, "Christopher Nolan"],
    ["Inception", 2010, "Christopher Nolan"], ["La grande bellezza", 2013, "Paolo Sorrentino"], ["Parasite", 2019, "Bong Joon-ho"], ["Oppenheimer", 2023, "Christopher Nolan"]
  ];

  /* ---------- LETTERATURA ---------- */
  const B = O.books;
  const addBook = b => B.push(b);
  [
    { y: "VII sec. a.C.", a: "Saffo", t: "Liriche", c: "#a35c8a", d: "La poetessa di Lesbo canta l'amore e la gelosia con una intensità che ci emoziona ancora dopo 2600 anni.", it: 0 },
    { y: "V sec. a.C.", a: "Sofocle", t: "Edipo re", c: "#6b4a2a", d: "Il re che scopre di aver ucciso il padre e sposato la madre: la tragedia greca per eccellenza.", it: 0 },
    { y: "8 d.C.", a: "Ovidio", t: "Metamorfosi", c: "#3a6b5a", d: "Oltre 250 miti di trasformazioni, da Apollo e Dafne a Narciso: una miniera di storie per l'arte di tutti i tempi.", it: 1 },
    { y: "1374", a: "Francesco Petrarca", t: "Canzoniere", c: "#7a2a3a", d: "366 componimenti per Laura: il modello della poesia d'amore europea per tre secoli.", it: 1 },
    { y: "1516", a: "Ludovico Ariosto", t: "Orlando furioso", c: "#b5532c", d: "Cavalieri, maghe e un viaggio sulla Luna per recuperare il senno di Orlando: il poema dell'avventura e dell'ironia.", it: 1 },
    { y: "1581", a: "Torquato Tasso", t: "Gerusalemme liberata", c: "#2a4a6b", d: "La prima crociata tra battaglie, incantesimi e amori impossibili come quello di Tancredi e Clorinda.", it: 1 },
    { y: "1753", a: "Carlo Goldoni", t: "La locandiera", c: "#c08a2a", d: "Mirandolina, padrona di una locanda fiorentina, conquista e beffa i suoi clienti: la commedia dei caratteri.", it: 1 },
    { y: "1807", a: "Ugo Foscolo", t: "Dei Sepolcri", c: "#4a4a5a", d: "Il carme sulla memoria dei grandi e sul valore delle tombe, scritto contro un editto napoleonico.", it: 1 },
    { y: "1831", a: "Giacomo Leopardi", t: "Canti", c: "#2f5f7a", d: "L'infinito, A Silvia, La ginestra: il poeta di Recanati riflette sul dolore e sulla bellezza con una lingua limpidissima.", it: 1 },
    { y: "1831", a: "Victor Hugo", t: "Notre-Dame de Paris", c: "#5a3a2a", d: "Quasimodo, Esmeralda e la cattedrale come protagonista. Il romanzo spinse a restaurare Notre-Dame.", it: 0 },
    { y: "1851", a: "Herman Melville", t: "Moby Dick", c: "#1f4e79", d: "Il capitano Achab insegue la balena bianca fino alla rovina: avventura, filosofia e ossessione.", it: 0 },
    { y: "1857", a: "Gustave Flaubert", t: "Madame Bovary", c: "#7a5a8a", d: "Emma sogna una vita da romanzo e si scontra con la provincia: il modello del romanzo realista.", it: 0 },
    { y: "1865", a: "Lewis Carroll", t: "Alice nel paese delle meraviglie", c: "#3a8ac0", d: "Una bambina segue un coniglio bianco in un mondo di nonsense, logica rovesciata e personaggi indimenticabili.", it: 0 },
    { y: "1883", a: "Carlo Collodi", t: "Le avventure di Pinocchio", c: "#c0392b", d: "Il burattino di legno che vuole diventare un bambino vero: uno dei libri più tradotti al mondo.", it: 1 },
    { y: "1881", a: "Giovanni Verga", t: "I Malavoglia", c: "#6b5a3a", d: "Una famiglia di pescatori siciliani di Aci Trezza contro la miseria: il capolavoro del Verismo.", it: 1 },
    { y: "1904", a: "Luigi Pirandello", t: "Il fu Mattia Pascal", c: "#4a6b3a", d: "Creduto morto, Mattia prova a vivere un'altra vita e scopre che senza identità non si può vivere. Pirandello vincerà il Nobel nel 1934.", it: 1 },
    { y: "1923", a: "Italo Svevo", t: "La coscienza di Zeno", c: "#5a5a3a", d: "Zeno racconta la sua vita al suo psicanalista, tra l'ultima sigaretta e mille buoni propositi: il romanzo dell'inettitudine moderna.", it: 1 },
    { y: "1925", a: "Francis Scott Fitzgerald", t: "Il grande Gatsby", c: "#c9a227", d: "Feste sfarzose a Long Island e un amore impossibile: il sogno americano dei ruggenti anni Venti.", it: 0 },
    { y: "1927", a: "Marcel Proust", t: "Alla ricerca del tempo perduto", c: "#8a6a9a", d: "Sette volumi sulla memoria: basta il sapore di una madeleine nel tè per far riaffiorare un'intera infanzia.", it: 0 },
    { y: "1949", a: "George Orwell", t: "1984", c: "#2a2a2a", d: "Il Grande Fratello ti guarda: il romanzo distopico che ha dato nome alla sorveglianza totale.", it: 0 },
    { y: "1958", a: "Giuseppe Tomasi di Lampedusa", t: "Il Gattopardo", c: "#8c5a2b", d: "Il principe di Salina assiste al tramonto dell'aristocrazia siciliana durante l'Unità: 'Se vogliamo che tutto rimanga com'è, bisogna che tutto cambi'.", it: 1 },
    { y: "1961", a: "Leonardo Sciascia", t: "Il giorno della civetta", c: "#3a3a3a", d: "Uno dei primi romanzi a raccontare la mafia siciliana, attraverso l'indagine del capitano Bellodi.", it: 1 },
    { y: "1980", a: "Umberto Eco", t: "Il nome della rosa", c: "#5a2a2a", d: "Un giallo in un'abbazia medievale del 1327: il frate Guglielmo da Baskerville indaga su una serie di morti misteriose.", it: 1 },
    { y: "1997", a: "J. K. Rowling", t: "Harry Potter e la pietra filosofale", c: "#7a1f2a", d: "Il primo libro della saga del maghetto di Hogwarts, con oltre 500 milioni di copie vendute per l'intera serie.", it: 0 },
    { y: "2011", a: "Elena Ferrante", t: "L'amica geniale", c: "#d97a4a", d: "L'amicizia tra Lila e Lenù nella Napoli del dopoguerra: un successo mondiale scritto da un'autrice che ha scelto l'anonimato.", it: 1 }
  ].forEach(addBook);
  const ITA = ["Virgilio", "Dante Alighieri", "Giovanni Boccaccio", "Niccolò Machiavelli", "Alessandro Manzoni", "Primo Levi", "Italo Calvino"];
  B.forEach(b => { if (b.it === undefined) b.it = ITA.includes(b.a) ? 1 : 0; const ys = String(b.y), neg = /a\.C\./.test(ys) ? -1 : 1, rm = ys.match(/^([IVXL]+) sec/), dg = ys.match(/\d+/);
    const rv = r => [...r].reduce((t, ch, i, arr) => { const v = { I: 1, V: 5, X: 10, L: 50 }[ch], nx = { I: 1, V: 5, X: 10, L: 50 }[arr[i + 1]] || 0; return t + (v < nx ? -v : v); }, 0);
    b.n = rm ? neg * (rv(rm[1]) * 100 - 50) : neg * (dg ? +dg[0] : 0); });
  B.sort((a, b) => a.n - b.n);

  O.nobelIt = [
    { y: 1906, n: "Giosuè Carducci", d: "Poeta delle Odi barbare e di Pianto antico." },
    { y: 1926, n: "Grazia Deledda", d: "Unica donna italiana premiata, raccontò la Sardegna in romanzi come Canne al vento." },
    { y: 1934, n: "Luigi Pirandello", d: "Romanzi e teatro sulla maschera e l'identità: Sei personaggi in cerca d'autore." },
    { y: 1959, n: "Salvatore Quasimodo", d: "Poeta ermetico: 'Ed è subito sera'." },
    { y: 1975, n: "Eugenio Montale", d: "Ossi di seppia, la poesia del 'male di vivere'." },
    { y: 1997, n: "Dario Fo", d: "Attore e drammaturgo di Mistero buffo, erede dei giullari medievali." }
  ];
  O.movements = [
    { y: "XIII sec.", n: "Dolce stil novo", who: "Guinizzelli, Cavalcanti, Dante", d: "La donna-angelo e l'amore come elevazione spirituale, in un volgare raffinato." },
    { y: "XIV–XVI sec.", n: "Umanesimo e Rinascimento", who: "Petrarca, Poliziano, Ariosto", d: "Si riscoprono i classici latini e greci e si mette l'uomo al centro." },
    { y: "XVIII sec.", n: "Illuminismo", who: "Voltaire, Beccaria, Parini", d: "La ragione contro superstizione e ingiustizia. Dei delitti e delle pene di Cesare Beccaria (1764) chiede l'abolizione della tortura e della pena di morte." },
    { y: "1800–1850", n: "Romanticismo", who: "Goethe, Byron, Foscolo, Leopardi, Manzoni", d: "Sentimento, natura, storia e identità nazionale: la letteratura accompagna il Risorgimento." },
    { y: "1870–1900", n: "Realismo e Verismo", who: "Flaubert, Zola, Verga", d: "Raccontare la realtà così com'è, anche la più povera, con l'autore che si 'eclissa'." },
    { y: "1890–1920", n: "Decadentismo", who: "Pascoli, D'Annunzio, Wilde", d: "L'arte per l'arte, il mistero, l'estetismo: il poeta come veggente o come esteta." },
    { y: "1920–1940", n: "Ermetismo", who: "Ungaretti, Montale, Quasimodo", d: "Poesie brevi ed essenziali: 'M'illumino d'immenso' di Ungaretti è composta da tre parole." },
    { y: "1945–1955", n: "Neorealismo", who: "Pavese, Vittorini, Calvino, Fenoglio", d: "La guerra, la Resistenza e la ricostruzione raccontate in modo diretto." }
  ];
})(window.ORBIS);

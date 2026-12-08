/* Orbis: livelli di difficoltà dei quiz (1 facile, 2 media, 3 difficile) e nuove domande */
(function (O) {
  const lv = "11212131211112121222221311213222111312311223221223322223221121231121122122231233".split("");
  O.quiz.forEach((q, i) => { q.d = +(lv[i] || 2); });
  const add = (d, c, q, a, x) => O.quiz.push({ d, c, q, a, x });

  /* storia */
  add(1, "storia", "Quale civiltà costruì le piramidi di Giza?", ["Gli antichi Egizi", "I Romani", "I Maya", "I Greci"], "Intorno al 2500 a.C., durante l'Antico Regno.");
  add(1, "storia", "In che anno finì la Seconda guerra mondiale?", ["1945", "1918", "1939", "1950"], "In Europa a maggio, in Asia a settembre del 1945.");
  add(1, "storia", "Quale città romana fu sepolta dall'eruzione del Vesuvio nel 79 d.C.?", ["Pompei", "Ostia", "Paestum", "Siracusa"], "Insieme a Ercolano e Stabia.");
  add(2, "storia", "Chi fu incoronato imperatore a Roma la notte di Natale dell'800?", ["Carlo Magno", "Ottone I", "Clodoveo", "Federico Barbarossa"], "Lo incoronò papa Leone III in San Pietro.");
  add(2, "storia", "In che anno iniziò la Prima guerra mondiale?", ["1914", "1912", "1915", "1918"], "Dopo l'attentato di Sarajevo del 28 giugno 1914. L'Italia entrò in guerra nel 1915.");
  add(2, "storia", "Quale nave portò i Padri Pellegrini in America nel 1620?", ["Mayflower", "Santa Maria", "Endeavour", "Victory"], "Sbarcarono a Plymouth, nell'attuale Massachusetts.");
  add(3, "storia", "In che anno Costantinopoli fu conquistata dagli Ottomani?", ["1453", "1204", "1492", "1571"], "Il sultano Maometto II la conquistò il 29 maggio 1453.");
  add(3, "storia", "Quale pace pose fine alla Guerra dei trent'anni nel 1648?", ["La pace di Vestfalia", "La pace di Utrecht", "La pace di Augusta", "Il Congresso di Vienna"], "Firmata tra Münster e Osnabrück.");
  add(3, "storia", "Chi fu l'ultimo imperatore romano d'Occidente?", ["Romolo Augustolo", "Odoacre", "Teodosio", "Giustiniano"], "Fu deposto da Odoacre nel 476.");
  add(3, "storia", "Sotto quale dinastia cinese fu costruita gran parte della Grande Muraglia che vediamo oggi?", ["Ming", "Han", "Qin", "Tang"], "I tratti in mattoni più famosi risalgono ai Ming (1368-1644).");
  add(3, "storia", "In quale città furono firmati nel 1957 i trattati che crearono la Comunità economica europea?", ["Roma", "Parigi", "Bruxelles", "Maastricht"], "I Trattati di Roma, firmati il 25 marzo 1957.");
  add(3, "storia", "Quale re babilonese è famoso per il suo codice di leggi?", ["Hammurabi", "Nabucodonosor II", "Sargon di Akkad", "Ciro il Grande"], "Il codice è inciso su una stele oggi al Louvre.");
  add(3, "storia", "Quale generale cartaginese attraversò le Alpi con gli elefanti?", ["Annibale", "Amilcare", "Asdrubale", "Scipione"], "Nel 218 a.C., durante la seconda guerra punica.");
  add(3, "storia", "In che anno si combatté la battaglia di Lepanto?", ["1571", "1453", "1683", "1527"], "La Lega Santa sconfisse la flotta ottomana il 7 ottobre 1571.");

  /* geografia */
  add(1, "geografia", "Qual è la capitale della Spagna?", ["Madrid", "Barcellona", "Siviglia", "Lisbona"], "Si trova al centro della penisola iberica.");
  add(1, "geografia", "In quale continente si trova l'Egitto?", ["Africa", "Asia", "Europa", "Oceania"], "Solo la penisola del Sinai si trova in Asia.");
  add(1, "geografia", "Qual è la montagna più alta del mondo?", ["Everest", "K2", "Monte Bianco", "Kilimangiaro"], "Circa 8.849 metri, al confine tra Nepal e Cina.");
  add(1, "geografia", "Quale fiume attraversa Roma?", ["Tevere", "Arno", "Po", "Adige"], "Nasce sul monte Fumaiolo, in Emilia-Romagna.");
  add(1, "geografia", "Qual è il continente più grande?", ["Asia", "Africa", "America", "Europa"], "Copre circa un terzo delle terre emerse.");
  add(2, "geografia", "Qual è il fiume più lungo d'Italia?", ["Po", "Tevere", "Adige", "Arno"], "Circa 650 km, dal Monviso all'Adriatico.");
  add(2, "geografia", "Qual è la capitale del Canada?", ["Ottawa", "Toronto", "Montréal", "Vancouver"], "Si trova nell'Ontario, al confine con il Québec.");
  add(3, "geografia", "Qual è lo stato più piccolo dell'Africa continentale?", ["Gambia", "Gibuti", "Eswatini", "Ruanda"], "È una sottile striscia di terra lungo il fiume Gambia.");
  add(3, "geografia", "Qual è la capitale del Kazakistan?", ["Astana", "Almaty", "Tashkent", "Biškek"], "Almaty è la città più grande, ma la capitale è Astana dal 1997.");
  add(3, "geografia", "Di quale paese è capitale Ulan Bator?", ["Mongolia", "Kirghizistan", "Nepal", "Bhutan"], "È una delle capitali più fredde del mondo.");
  add(3, "geografia", "Dove si trova il punto più basso delle terre emerse?", ["Sulle rive del Mar Morto", "Nella Death Valley", "Nella depressione di Qattara", "Sul lago Assal"], "Oltre 430 metri sotto il livello del mare.");
  add(3, "geografia", "Con quanti stati confina l'Italia?", ["6", "4", "5", "7"], "Francia, Svizzera, Austria, Slovenia, San Marino e Città del Vaticano.");
  add(3, "geografia", "Qual è la capitale della Nuova Zelanda?", ["Wellington", "Auckland", "Christchurch", "Sydney"], "Auckland è la città più grande, ma la capitale è Wellington.");
  add(3, "geografia", "Su quale fiume si trova Baghdad?", ["Tigri", "Eufrate", "Giordano", "Nilo"], "Tigri ed Eufrate delimitano l'antica Mesopotamia.");

  /* scienza */
  add(1, "scienza", "Qual è il pianeta più vicino al Sole?", ["Mercurio", "Venere", "Marte", "Terra"], "Compie un giro attorno al Sole in 88 giorni.");
  add(1, "scienza", "Quale gas assorbono le piante con la fotosintesi?", ["Anidride carbonica", "Ossigeno", "Azoto", "Elio"], "E rilasciano ossigeno.");
  add(1, "scienza", "Quante zampe ha un insetto?", ["6", "4", "8", "10"], "I ragni, che ne hanno 8, non sono insetti.");
  add(1, "scienza", "A quale temperatura bolle l'acqua al livello del mare?", ["100 °C", "90 °C", "120 °C", "80 °C"], "In alta montagna bolle a temperature più basse.");
  add(1, "scienza", "Quale organo pompa il sangue in tutto il corpo?", ["Il cuore", "I polmoni", "Il fegato", "I reni"], "Batte circa 100.000 volte al giorno.");
  add(2, "scienza", "Chi formulò le tre leggi della dinamica?", ["Isaac Newton", "Galileo Galilei", "Giovanni Keplero", "Albert Einstein"], "Nei Principia, pubblicati nel 1687.");
  add(3, "scienza", "Qual è l'unico metallo liquido a temperatura ambiente?", ["Mercurio", "Gallio", "Sodio", "Piombo"], "Il gallio fonde a circa 30 °C, poco sopra la temperatura ambiente.");
  add(3, "scienza", "Quale particella fu scoperta al CERN nel 2012?", ["Il bosone di Higgs", "Il neutrino", "Il quark top", "Il gravitone"], "Spiega come le altre particelle acquistano massa.");
  add(3, "scienza", "Chi formulò il principio di indeterminazione?", ["Werner Heisenberg", "Niels Bohr", "Erwin Schrödinger", "Max Planck"], "Nel 1927: non si possono conoscere insieme con precisione posizione e velocità di una particella.");
  add(3, "scienza", "Su quale pianeta un giorno dura più di un anno?", ["Venere", "Mercurio", "Marte", "Nettuno"], "Venere ruota su se stessa in 243 giorni terrestri e gira attorno al Sole in 225.");
  add(3, "scienza", "Qual è l'osso più piccolo del corpo umano?", ["La staffa", "Il martello", "Il coccige", "La rotula"], "Si trova nell'orecchio medio ed è lunga circa 3 millimetri.");
  add(3, "scienza", "Chi sviluppò il primo vaccino, contro il vaiolo?", ["Edward Jenner", "Louis Pasteur", "Robert Koch", "Alexander Fleming"], "Nel 1796, usando il vaiolo bovino.");
  add(3, "scienza", "Quale elemento ha numero atomico 6?", ["Carbonio", "Azoto", "Ossigeno", "Boro"], "È la base di tutte le molecole della vita.");
  add(3, "scienza", "Qual è la grande galassia a spirale più vicina alla Via Lattea?", ["Andromeda", "La galassia del Triangolo", "La galassia Sombrero", "La galassia Vortice"], "Dista circa 2,5 milioni di anni luce.");

  /* cinema e musica */
  add(1, "cinema", "In quale città si svolge il Festival della canzone italiana?", ["Sanremo", "Napoli", "Milano", "Venezia"], "Si tiene dal 1951.");
  add(1, "cinema", "Quale strumento suonava Jimi Hendrix?", ["La chitarra elettrica", "La batteria", "Il basso", "Il pianoforte"], "È considerato uno dei più grandi chitarristi della storia.");
  add(2, "cinema", "Chi ha diretto Il Padrino?", ["Francis Ford Coppola", "Martin Scorsese", "Sergio Leone", "Brian De Palma"], "Uscito nel 1972, con Marlon Brando e Al Pacino.");
  add(2, "cinema", "Chi ha diretto Il buono, il brutto, il cattivo?", ["Sergio Leone", "Sergio Corbucci", "Federico Fellini", "Clint Eastwood"], "Del 1966, con le musiche di Ennio Morricone.");
  add(2, "cinema", "Chi ha composto l'opera Madama Butterfly?", ["Giacomo Puccini", "Giuseppe Verdi", "Gioachino Rossini", "Gaetano Donizetti"], "Debuttò alla Scala nel 1904.");
  add(3, "cinema", "Quale film del 1927 è ricordato come il primo grande successo del cinema sonoro?", ["Il cantante di jazz", "Metropolis", "Luci della città", "Nosferatu"], "Con Al Jolson: le prime battute parlate sincronizzate in un lungometraggio.");
  add(3, "cinema", "Chi ha diretto Ladri di biciclette?", ["Vittorio De Sica", "Roberto Rossellini", "Luchino Visconti", "Pier Paolo Pasolini"], "Del 1948, capolavoro del neorealismo.");
  add(3, "cinema", "Quale film di Fellini, ambientato nella sua Rimini, vinse l'Oscar al miglior film straniero?", ["Amarcord", "La dolce vita", "8½", "I vitelloni"], "Il titolo viene dal romagnolo «a m'arcord», «mi ricordo».");
  add(3, "cinema", "Chi ha diretto 2001: Odissea nello spazio?", ["Stanley Kubrick", "Ridley Scott", "George Lucas", "Andrej Tarkovskij"], "Uscito nel 1968, un anno prima dello sbarco sulla Luna.");
  add(3, "cinema", "Quale regista giapponese ha diretto I sette samurai?", ["Akira Kurosawa", "Yasujirō Ozu", "Hayao Miyazaki", "Kenji Mizoguchi"], "Del 1954, ha ispirato I magnifici sette.");
  add(3, "cinema", "Quale film vinse il primo Oscar come miglior film?", ["Ali", "Via col vento", "Metropolis", "Il cantante di jazz"], "Ali (Wings), film muto sui piloti della Prima guerra mondiale, premiato nel 1929.");
  add(3, "cinema", "Chi ha composto Il barbiere di Siviglia del 1816?", ["Gioachino Rossini", "Wolfgang Amadeus Mozart", "Giuseppe Verdi", "Vincenzo Bellini"], "Debuttò a Roma, al Teatro Argentina.");
  add(3, "cinema", "Quale gruppo ha pubblicato l'album The Dark Side of the Moon?", ["Pink Floyd", "Led Zeppelin", "The Who", "Genesis"], "Uscito nel 1973, è uno degli album più venduti di sempre.");
  add(3, "cinema", "Quale attrice italiana vinse l'Oscar per La ciociara?", ["Sophia Loren", "Anna Magnani", "Gina Lollobrigida", "Claudia Cardinale"], "Il primo Oscar per un'interpretazione non in lingua inglese.");

  /* arte e letteratura */
  add(1, "arte", "Chi ha dipinto la Gioconda?", ["Leonardo da Vinci", "Raffaello", "Michelangelo", "Sandro Botticelli"], "È esposta al Louvre di Parigi.");
  add(1, "arte", "Chi ha scritto Le avventure di Pinocchio?", ["Carlo Collodi", "Gianni Rodari", "Edmondo De Amicis", "Italo Calvino"], "Pubblicato in volume nel 1883.");
  add(1, "arte", "Quale artista spagnolo ha dipinto Guernica?", ["Pablo Picasso", "Salvador Dalí", "Joan Miró", "Francisco Goya"], "Nel 1937, dopo il bombardamento della città basca.");
  add(1, "arte", "A chi la tradizione attribuisce l'Odissea?", ["Omero", "Virgilio", "Sofocle", "Esiodo"], "Racconta il ritorno di Ulisse a Itaca.");
  add(2, "arte", "Chi ha dipinto La nascita di Venere?", ["Sandro Botticelli", "Tiziano", "Raffaello", "Giotto"], "È agli Uffizi di Firenze.");
  add(2, "arte", "Chi ha scritto Il nome della rosa?", ["Umberto Eco", "Italo Calvino", "Leonardo Sciascia", "Alberto Moravia"], "Pubblicato nel 1980, ambientato in un'abbazia medievale.");
  add(2, "arte", "In quale città si trova il Museo del Prado?", ["Madrid", "Barcellona", "Lisbona", "Siviglia"], "Custodisce capolavori di Velázquez, Goya ed El Greco.");
  add(2, "arte", "Chi ha scritto 1984?", ["George Orwell", "Aldous Huxley", "Ray Bradbury", "H. G. Wells"], "Pubblicato nel 1949: da qui viene il Grande Fratello.");
  add(2, "arte", "Chi ha dipinto La persistenza della memoria, con gli orologi molli?", ["Salvador Dalí", "René Magritte", "Max Ernst", "Joan Miró"], "Del 1931, simbolo del Surrealismo.");
  add(3, "arte", "Chi ha affrescato la Cappella degli Scrovegni a Padova?", ["Giotto", "Cimabue", "Masaccio", "Duccio di Buoninsegna"], "All'inizio del Trecento.");
  add(3, "arte", "Chi ha scritto Il Gattopardo?", ["Giuseppe Tomasi di Lampedusa", "Luigi Pirandello", "Giovanni Verga", "Leonardo Sciascia"], "Uscito postumo nel 1958.");
  add(3, "arte", "Quale pittore olandese ha dipinto La ragazza con l'orecchino di perla?", ["Jan Vermeer", "Rembrandt", "Frans Hals", "Pieter Bruegel il Vecchio"], "Intorno al 1665, oggi all'Aia.");
  add(3, "arte", "Chi ha scritto Cent'anni di solitudine?", ["Gabriel García Márquez", "Jorge Luis Borges", "Mario Vargas Llosa", "Isabel Allende"], "Del 1967, ambientato nel villaggio immaginario di Macondo.");
  add(3, "arte", "Quale architetto ha progettato il Museo Guggenheim di Bilbao?", ["Frank Gehry", "Renzo Piano", "Zaha Hadid", "Santiago Calatrava"], "Inaugurato nel 1997, rivestito di titanio.");
})(window.ORBIS);

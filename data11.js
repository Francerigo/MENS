/* Scienza per temi: spazio, materia (materia ed energia), terra, vita (corpo e vita) */
(function (O) {
  const T = { spazio: [0, 1, 12, 15, 16], materia: [2, 4, 7, 8, 9, 14], terra: [10], vita: [3, 5, 6, 11, 13] };
  for (const [t, ix] of Object.entries(T)) ix.forEach(i => O.discoveries[i] && (O.discoveries[i].t = t));
  const S = { spazio: [1, 3, 13, 14, 15], materia: [0, 4, 5, 7, 8, 9, 10], vita: [2, 6, 11, 12] };
  for (const [t, ix] of Object.entries(S)) ix.forEach(i => O.scientists[i] && (O.scientists[i].t = t));
  O.discoveries.push(
    { t: "spazio", y: "1781", n: "Urano", who: "William Herschel", d: "Il primo pianeta scoperto con il telescopio: il sistema solare, di colpo, raddoppia le sue dimensioni conosciute." },
    { t: "spazio", y: "1957", n: "Il primo satellite", who: "Sputnik 1, Unione Sovietica", d: "Una sfera di 58 cm con quattro antenne: il suo bip radio inaugura l'era spaziale." },
    { t: "spazio", y: "1995", n: "Il primo pianeta attorno a un'altra stella", who: "Michel Mayor e Didier Queloz", d: "51 Pegasi b dimostra che esistono altri sistemi planetari. Oggi se ne conoscono migliaia." },
    { t: "materia", y: "1911", n: "Il nucleo dell'atomo", who: "Ernest Rutherford", d: "Bombardando una lamina d'oro scopre che l'atomo è quasi vuoto, con un minuscolo nucleo al centro." },
    { t: "materia", y: "1942", n: "La prima reazione nucleare controllata", who: "Enrico Fermi, Chicago", d: "La pila atomica sotto lo stadio dell'università apre la strada all'energia nucleare." },
    { t: "terra", y: "1896", n: "L'effetto serra", who: "Svante Arrhenius", d: "Calcola per la prima volta che più anidride carbonica nell'aria significa un pianeta più caldo." },
    { t: "terra", y: "1935", n: "La scala Richter", who: "Charles Richter", d: "Un numero per misurare l'energia dei terremoti: ogni grado in più vale circa 32 volte più energia." },
    { t: "terra", y: "1936", n: "Il nucleo interno solido", who: "Inge Lehmann", d: "Studiando le onde dei terremoti capisce che al centro della Terra c'è una sfera solida dentro un nucleo liquido." },
    { t: "terra", y: "1960", n: "La tettonica delle placche", who: "Harry Hess e altri", d: "I fondali oceanici si allargano dalle dorsali: è il motore che sposta i continenti immaginato da Wegener." },
    { t: "terra", y: "1980", n: "L'asteroide dei dinosauri", who: "Luis e Walter Alvarez", d: "Uno strato ricco di iridio, raro sulla Terra ma comune negli asteroidi, indica un impatto 66 milioni di anni fa." },
    { t: "vita", y: "1665", n: "La cellula", who: "Robert Hooke", d: "Osservando il sughero al microscopio vede piccole celle, e dà loro il nome che usiamo ancora." },
    { t: "vita", y: "1885", n: "Il vaccino contro la rabbia", who: "Louis Pasteur", d: "Salva un bambino morso da un cane rabbioso. Pasteur dimostra anche che sono i microbi a causare molte malattie." },
    { t: "vita", y: "2003", n: "Il genoma umano", who: "Progetto Genoma Umano", d: "Dopo 13 anni di lavoro internazionale viene letta quasi tutta la sequenza del nostro DNA: circa 3 miliardi di lettere." }
  );
  O.discoveries.sort((a, b) => parseInt(a.y) - parseInt(b.y));
  O.scientists.push(
    { t: "terra", n: "Alfred Wegener", y: "1880–1930", f: "Berlino", d: "Meteorologo, nel 1912 propose la deriva dei continenti: per decenni fu deriso, poi la tettonica delle placche gli diede ragione." },
    { t: "terra", n: "Inge Lehmann", y: "1888–1993", f: "Copenaghen", d: "Sismologa danese, nel 1936 scoprì che il nucleo della Terra ha una parte interna solida. Visse fino a 104 anni." },
    { t: "terra", n: "Charles Lyell", y: "1797–1875", f: "Scozia", d: "Con i Principi di geologia mostrò che la Terra è antichissima, modellata lentamente da forze che agiscono ancora oggi." },
    { t: "vita", n: "Louis Pasteur", y: "1822–1895", f: "Dole, Francia", d: "Dimostrò che i microbi causano fermentazioni e malattie, inventò la pastorizzazione e il vaccino contro la rabbia." }
  );
})(window.ORBIS);
/* Storie della scienza: piccole linee del tempo per disciplina. m = [anno (numero, negativo a.C.), etichetta data, titolo, testo] */
window.ORBIS.sciStories = [
  { id: "astro", n: "Storia dell'astronomia", s: "Da Eratostene al telescopio James Webb", c: "#5b7cfa", m: [
    [-1600, "circa 1600 a.C.", "I Babilonesi e Venere", "Sacerdoti babilonesi registrano per anni i movimenti di Venere su tavolette d'argilla: tra le più antiche osservazioni astronomiche."],
    [-240, "circa 240 a.C.", "Eratostene misura la Terra", "Confrontando le ombre a mezzogiorno a Siene e ad Alessandria calcola la circonferenza terrestre con un errore piccolissimo."],
    [150, "circa 150", "L'Almagesto di Tolomeo", "Il modello con la Terra al centro e i pianeti su cerchi dentro cerchi: resterà il riferimento per 1.400 anni."],
    [1543, "1543", "Copernico", "Nel De revolutionibus mette il Sole al centro. Il libro esce nell'anno della sua morte."],
    [1609, "1609", "Le orbite ellittiche", "Keplero scopre che i pianeti non girano in cerchio ma su ellissi, più veloci quando sono vicini al Sole."],
    [1610, "1610", "Il cannocchiale di Galileo", "Montagne sulla Luna, quattro lune intorno a Giove, la Via Lattea fatta di stelle: il cielo non è più perfetto e immutabile."],
    [1687, "1687", "La gravità di Newton", "Una sola legge spiega la mela che cade e i pianeti che orbitano."],
    [1846, "1846", "Nettuno trovato con i calcoli", "Le Verrier calcola dove deve trovarsi un pianeta sconosciuto; Galle lo vede la sera stessa in cui riceve la lettera."],
    [1929, "1929", "L'universo si espande", "Hubble mostra che le galassie si allontanano tanto più velocemente quanto più sono lontane."],
    [1965, "1965", "L'eco del Big Bang", "Penzias e Wilson captano un fruscio che arriva da ogni direzione: è la radiazione rimasta dall'universo appena nato."],
    [1969, "1969", "L'uomo sulla Luna", "Apollo 11 riporta a Terra 21 kg di rocce lunari."],
    [1990, "1990", "Il telescopio Hubble", "Un telescopio in orbita, sopra l'atmosfera, cambia le immagini dell'universo che conosciamo."],
    [1995, "1995", "Pianeti di altre stelle", "Scoperto il primo pianeta attorno a una stella simile al Sole: oggi ne conosciamo migliaia."],
    [2019, "2019", "La foto di un buco nero", "Una rete di radiotelescopi grande come la Terra fotografa l'ombra del buco nero della galassia M87."],
    [2021, "2021", "Il James Webb", "Il più grande telescopio spaziale mai costruito osserva le prime galassie nate dopo il Big Bang."]
  ] },
  { id: "tech", n: "Storia della tecnologia", s: "Dalla pietra scheggiata all'intelligenza artificiale", c: "#e3832d", m: [
    [-3300000, "3,3 milioni di anni fa", "I primi utensili", "In Kenya sono stati trovati utensili di pietra più antichi del genere Homo."],
    [-400000, "almeno 400.000 anni fa", "Il fuoco", "I nostri antenati usano il fuoco in modo regolare: cucinare cambia anche il nostro corpo."],
    [-3500, "circa 3500 a.C.", "La ruota", "Prima come ruota del vasaio, poi sotto i carri, in Mesopotamia e in Europa."],
    [-1200, "circa 1200 a.C.", "Il ferro", "Inizia l'età del ferro: un metallo più comune del bronzo, che diffonde attrezzi e armi."],
    [105, "105", "La carta", "In Cina il funzionario Cai Lun perfeziona la carta, fatta con fibre vegetali e stracci."],
    [1450, "circa 1450", "La stampa a caratteri mobili", "Gutenberg rende i libri molto più economici: le idee viaggiano come mai prima."],
    [1769, "1769", "La macchina a vapore", "James Watt perfeziona il motore a vapore: è la scintilla della rivoluzione industriale."],
    [1876, "1876", "Il telefono", "Bell ottiene il brevetto; l'italiano Antonio Meucci aveva sviluppato un apparecchio simile anni prima."],
    [1879, "1879", "La lampadina", "Edison crea una lampadina a incandescenza abbastanza durevole da essere venduta a tutti."],
    [1903, "1903", "Il primo volo a motore", "I fratelli Wright volano per 12 secondi: 66 anni dopo l'uomo sbarcherà sulla Luna."],
    [1947, "1947", "Il transistor", "Un minuscolo interruttore elettronico: oggi un telefono ne contiene miliardi."],
    [1969, "1969", "ARPANET", "Due computer di università californiane si scambiano il primo messaggio: è l'antenato di internet."],
    [1991, "1991", "Il World Wide Web", "Al CERN di Ginevra Tim Berners-Lee pubblica il primo sito web."],
    [2007, "2007", "Lo smartphone", "Il telefono diventa un computer da tasca con schermo tattile e internet sempre con sé."],
    [2022, "2022", "L'intelligenza artificiale per tutti", "Gli assistenti basati su grandi modelli linguistici arrivano al grande pubblico."]
  ] },
  { id: "med", n: "Storia della medicina", s: "Da Ippocrate ai vaccini a mRNA", c: "#e0457b", m: [
    [-1600, "circa 1600 a.C.", "Il papiro Edwin Smith", "Il più antico trattato di chirurgia conosciuto descrive ferite, fratture e come curarle."],
    [-400, "circa 400 a.C.", "Ippocrate", "Le malattie hanno cause naturali, non divine. Il suo nome resta nel giuramento dei medici."],
    [1025, "1025", "Il Canone di Avicenna", "L'enciclopedia medica del medico persiano sarà studiata nelle università europee per secoli."],
    [1543, "1543", "Vesalio e l'anatomia", "Il De humani corporis fabrica mostra il corpo umano com'è davvero, correggendo errori vecchi di 1.300 anni."],
    [1628, "1628", "La circolazione del sangue", "William Harvey dimostra che il cuore pompa il sangue in un circuito chiuso."],
    [1796, "1796", "Il primo vaccino", "Edward Jenner protegge un bambino dal vaiolo usando il vaiolo delle mucche."],
    [1846, "1846", "L'anestesia", "A Boston un intervento viene eseguito su un paziente addormentato con l'etere: la chirurgia smette di essere una tortura."],
    [1847, "1847", "Lavarsi le mani", "Ignaz Semmelweis scopre che lavarsi le mani riduce drasticamente le morti delle partorienti. All'inizio non gli crede nessuno."],
    [1882, "1882", "Il bacillo della tubercolosi", "Robert Koch identifica il batterio che causa una delle malattie più letali della storia."],
    [1895, "1895", "I raggi X", "Per la prima volta si può guardare dentro il corpo senza aprirlo."],
    [1928, "1928", "La penicillina", "Il primo antibiotico, scoperto per caso da Fleming, salverà centinaia di milioni di vite."],
    [1954, "1954", "Il primo trapianto riuscito", "A Boston un rene passa da un gemello all'altro: il paziente vivrà altri otto anni."],
    [1967, "1967", "Il trapianto di cuore", "A Città del Capo Christiaan Barnard esegue il primo trapianto di cuore da uomo a uomo."],
    [1980, "1980", "Addio al vaiolo", "L'Organizzazione mondiale della sanità dichiara il vaiolo eradicato."],
    [2020, "2020", "I vaccini a mRNA", "In meno di un anno vengono approvati i primi vaccini a mRNA contro il Covid-19."]
  ] },
  { id: "math", n: "Storia della matematica", s: "Dalle tavolette babilonesi a Fermat", c: "#14a06a", m: [
    [-1800, "circa 1800 a.C.", "I numeri babilonesi", "I Babilonesi contano in base 60: per questo un'ora ha 60 minuti e un cerchio 360 gradi."],
    [-300, "circa 300 a.C.", "Gli Elementi di Euclide", "Il libro di geometria più usato della storia: per oltre duemila anni si studia su di lui."],
    [-250, "circa 250 a.C.", "Archimede e pi greco", "Con poligoni di 96 lati dimostra che pi greco sta tra 3,1408 e 3,1429."],
    [628, "628", "Le regole dello zero", "In India Brahmagupta scrive come sommare, sottrarre e moltiplicare con lo zero e i numeri negativi."],
    [820, "circa 820", "L'algebra", "A Baghdad al-Khwarizmi scrive il trattato da cui viene la parola algebra; dal suo nome viene algoritmo."],
    [1202, "1202", "Fibonacci", "Con il Liber abaci il pisano porta in Europa i numeri indo-arabici, quelli che usiamo oggi."],
    [1545, "1545", "Le equazioni di terzo grado", "L'Ars Magna di Cardano pubblica le formule risolutive, dopo una famosa lite con Tartaglia."],
    [1637, "1637", "Il piano cartesiano", "Cartesio unisce algebra e geometria: una curva si può descrivere con un'equazione."],
    [1680, "1670–1680", "Il calcolo infinitesimale", "Newton e Leibniz, ognuno per conto suo, inventano derivate e integrali. Ne nasce una lunga disputa."],
    [1736, "1736", "I ponti di Königsberg", "Eulero dimostra che non si possono attraversare tutti i sette ponti una volta sola: nasce la teoria dei grafi."],
    [1936, "1936", "La macchina di Turing", "Alan Turing descrive una macchina ideale capace di eseguire qualunque calcolo: la base teorica del computer."],
    [1994, "1994", "L'ultimo teorema di Fermat", "Andrew Wiles dimostra un enunciato rimasto senza prova per oltre 350 anni."]
  ] },
  { id: "info", n: "Storia dell'informatica", s: "Dagli ingranaggi greci allo smartphone", c: "#7d4dff", m: [
    [-150, "II secolo a.C.", "Il meccanismo di Anticitera", "Un calcolatore greco a ingranaggi, ritrovato in un relitto, prevedeva eclissi e posizioni dei pianeti."],
    [1642, "1642", "La Pascalina", "Il giovane Blaise Pascal costruisce una macchina per fare le addizioni, per aiutare il padre esattore."],
    [1804, "1804", "Il telaio Jacquard", "Un telaio programmato con schede perforate: la stessa idea servirà ai primi computer."],
    [1843, "1843", "Ada Lovelace", "Scrive il primo algoritmo pensato per una macchina, la macchina analitica di Babbage, mai costruita."],
    [1946, "1946", "L'ENIAC", "Uno dei primi computer elettronici: 30 tonnellate e circa 18.000 valvole."],
    [1958, "1958", "Il circuito integrato", "Più componenti su un'unica piastrina: i computer cominciano a rimpicciolire."],
    [1965, "1965", "La Programma 101", "L'Olivetti presenta a New York uno dei primi computer da scrivania: la NASA la userà per le missioni Apollo."],
    [1971, "1971", "Il microprocessore", "L'Intel 4004, progettato dall'italiano Federico Faggin, mette un intero processore su un chip."],
    [1981, "1981", "Il personal computer", "L'IBM PC porta il computer negli uffici; nel 1984 il Macintosh rende popolari mouse e finestre."],
    [1991, "1991", "Il Web", "Tim Berners-Lee rende internet navigabile con pagine e link."],
    [1998, "1998", "Google", "Due studenti di Stanford inventano un motore di ricerca che ordina le pagine per importanza."],
    [2007, "2007", "Il computer in tasca", "Lo smartphone con schermo tattile porta internet ovunque."]
  ] },
  { id: "chem", n: "Storia della chimica", s: "Dagli alchimisti alla plastica", c: "#d08a00", m: [
    [-3300, "circa 3300 a.C.", "Il bronzo", "Mescolando rame e stagno si ottiene un metallo più duro: è la prima lega della storia."],
    [-400, "circa 400 a.C.", "Gli atomi di Democrito", "Il filosofo greco immagina che tutto sia fatto di particelle indivisibili: atomos."],
    [800, "VIII–X secolo", "Gli alchimisti arabi", "Perfezionano la distillazione: parole come alcol, alambicco ed elisir vengono dall'arabo."],
    [1661, "1661", "Il chimico scettico", "Robert Boyle invita a fidarsi degli esperimenti più che degli antichi: la chimica si separa dall'alchimia."],
    [1789, "1789", "Lavoisier", "Nulla si crea, nulla si distrugge, tutto si trasforma: la massa si conserva nelle reazioni chimiche."],
    [1808, "1808", "La teoria atomica di Dalton", "Ogni elemento è fatto di atomi tutti uguali, con un peso preciso."],
    [1828, "1828", "L'urea in laboratorio", "Friedrich Wöhler produce una sostanza degli esseri viventi da sostanze minerali: nasce la chimica organica."],
    [1869, "1869", "La tavola periodica", "Mendeleev ordina gli elementi e lascia caselle vuote per quelli ancora da scoprire."],
    [1898, "1898", "Polonio e radio", "Marie e Pierre Curie scoprono due nuovi elementi radioattivi."],
    [1909, "1909", "L'ammoniaca di Haber", "Produrre ammoniaca dall'aria permette i fertilizzanti chimici: oggi sfamano miliardi di persone."],
    [1954, "1954", "Il polipropilene", "Al Politecnico di Milano Giulio Natta crea una nuova plastica. Nel 1963 vincerà il Nobel."],
    [1985, "1985", "I fullereni", "Si scopre una nuova forma del carbonio: molecole a forma di pallone da calcio."]
  ] }
];

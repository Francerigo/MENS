/* MENS: letteratura, musica e scienza, approfondimenti */
(function (O) {
  /* ---------- LETTERATURA ---------- */
  const B = (n, y, a, t, c, it, d) => O.books.push({ y, a, t, c, d, it, n });
  B(-2000, "circa 2000 a.C.", "Anonimo", "Epopea di Gilgamesh", "#7a5a2c", 0, "Il poema più antico che conosciamo, inciso su tavolette d'argilla in Mesopotamia. Un re cerca l'immortalità dopo la morte dell'amico Enkidu, e trova il racconto di un diluvio.");
  B(1008, "circa 1008", "Murasaki Shikibu", "La storia di Genji", "#8a3f6b", 0, "Amori e malinconie alla corte imperiale giapponese, scritti da una dama di corte. Per molti è il primo romanzo della storia.");
  B(1601, "1601", "William Shakespeare", "Amleto", "#2f3b52", 0, "Il fantasma del padre chiede vendetta e il principe di Danimarca esita. «Essere o non essere» è la battuta più citata del teatro.");
  B(1704, "1704", "Anonimo", "Le mille e una notte", "#1f6f78", 0, "Sherazade salva la propria vita raccontando ogni notte una storia lasciata a metà. Racconti persiani, arabi e indiani antichissimi, arrivati in Europa con la traduzione francese del 1704.");
  B(1818, "1818", "Mary Shelley", "Frankenstein", "#3f5b3a", 0, "A diciotto anni Mary Shelley immagina uno scienziato che crea la vita e poi la abbandona. Frankenstein è il nome del dottore, non del mostro.");
  B(1859, "1859", "Charles Dickens", "Le due città", "#7b2d26", 0, "Londra e Parigi durante la Rivoluzione francese, con uno dei sacrifici più famosi della letteratura.");
  B(1862, "1862", "Victor Hugo", "I miserabili", "#364f7a", 0, "Jean Valjean, condannato per aver rubato un pane, cerca di rifarsi una vita inseguito dall'ispettore Javert.");
  B(1877, "1877", "Lev Tolstoj", "Anna Karenina", "#6d2440", 0, "Una donna sposata sfida le regole dell'alta società russa per amore, e ne paga tutto il prezzo.");
  B(1887, "1887", "Arthur Conan Doyle", "Uno studio in rosso", "#8f2020", 0, "La prima indagine di Sherlock Holmes e del dottor Watson, che qui si conoscono e vanno a vivere al 221B di Baker Street.");
  B(1890, "1890", "Oscar Wilde", "Il ritratto di Dorian Gray", "#4b3f72", 0, "Dorian resta giovane e bello mentre il suo ritratto invecchia e si riempie delle sue colpe.");
  B(1915, "1915", "Franz Kafka", "La metamorfosi", "#4a4f2a", 0, "Gregor Samsa si sveglia trasformato in un enorme insetto, e la famiglia si preoccupa soprattutto dello stipendio.");
  B(1927, "1927", "Virginia Woolf", "Gita al faro", "#2f7f93", 0, "Una famiglia in vacanza e una gita sempre rimandata: la vera storia si svolge nei pensieri dei personaggi.");
  B(1943, "1943", "Antoine de Saint-Exupéry", "Il piccolo principe", "#c08a1e", 0, "Un pilota nel deserto incontra un bambino venuto da un asteroide. Un libro per piccoli che parla soprattutto ai grandi.");
  B(1947, "1947", "Anna Frank", "Diario", "#b0563b", 0, "I pensieri di una ragazza ebrea nascosta per due anni in una casa di Amsterdam. Il padre lo pubblicò dopo la guerra.");
  B(1952, "1952", "Ernest Hemingway", "Il vecchio e il mare", "#1f5f8a", 0, "Un vecchio pescatore cubano lotta da solo per tre giorni con un pesce enorme.");
  B(1954, "1954–1955", "J. R. R. Tolkien", "Il Signore degli Anelli", "#3c6b3f", 0, "Un piccolo hobbit deve distruggere un anello potentissimo. Tolkien, professore di lingue antiche, inventò anche le lingue degli elfi.");
  B(1958, "1958", "Chinua Achebe", "Il crollo", "#a8551c", 0, "L'arrivo dei colonizzatori in un villaggio nigeriano, visto finalmente da chi ci abitava. È il romanzo africano più letto.");
  B(1960, "1960", "Harper Lee", "Il buio oltre la siepe", "#5a4632", 0, "Nell'Alabama della segregazione l'avvocato Atticus Finch difende un uomo nero innocente. Lo racconta sua figlia Scout.");
  B(1974, "1974", "Elsa Morante", "La Storia", "#7a3348", 1, "La maestra Ida e il piccolo Useppe nella Roma della Seconda guerra mondiale: la grande Storia vista da chi la subisce.");
  B(1982, "1982", "Isabel Allende", "La casa degli spiriti", "#2d7a68", 0, "Quattro generazioni di donne in un paese che somiglia al Cile, tra spiriti, passioni e colpo di stato.");
  B(1987, "1987", "Toni Morrison", "Amatissima", "#5d2f2a", 0, "Una donna fuggita dalla schiavitù è perseguitata dal fantasma della figlia. L'autrice vinse il Nobel nel 1993.");
  O.books.sort((a, b) => a.n - b.n);

  O.movements.unshift({ y: "VIII–V sec. a.C.", n: "Epica e tragedia greca", who: "Omero, Eschilo, Sofocle, Euripide", d: "Eroi, dei e destino. Con la tragedia nasce il teatro, a cui tutta la città partecipa." });
  const at = (n, m) => O.movements.splice(O.movements.findIndex(x => x.n === n), 0, m);
  at("Illuminismo", { y: "XVII sec.", n: "Barocco letterario", who: "Marino, Góngora, Calderón de la Barca", d: "Metafore sorprendenti e il mondo visto come un teatro: lo scopo del poeta è la meraviglia." });
  at("Ermetismo", { y: "1910–1940", n: "Modernismo", who: "Joyce, Woolf, Proust, Svevo", d: "La trama conta meno della mente: monologo interiore, flusso di coscienza e tempo della memoria." });
  O.movements.push({ y: "1945–1960", n: "Beat Generation", who: "Kerouac, Ginsberg, Burroughs", d: "Viaggi, jazz e ribellione nell'America del dopoguerra: Sulla strada (1957) diventa un manifesto." },
    { y: "1950–1990", n: "Realismo magico", who: "García Márquez, Borges, Allende", d: "In America Latina il meraviglioso entra nella vita quotidiana e nessuno se ne stupisce." });

  /* incipit: [frase, titolo del libro] */
  O.incipit = [
    ["Nel mezzo del cammin di nostra vita mi ritrovai per una selva oscura, ché la diritta via era smarrita.", "Divina Commedia"],
    ["Quel ramo del lago di Como, che volge a mezzogiorno, tra due catene non interrotte di monti…", "I promessi sposi"],
    ["Chiamatemi Ismaele.", "Moby Dick"],
    ["Tutte le famiglie felici si somigliano; ogni famiglia infelice è infelice a modo suo.", "Anna Karenina"],
    ["È verità universalmente riconosciuta che uno scapolo provvisto di un buon patrimonio debba essere in cerca di moglie.", "Orgoglio e pregiudizio"],
    ["Cantami, o Diva, del Pelide Achille l'ira funesta.", "Iliade e Odissea"],
    ["In un villaggio della Mancia, di cui non voglio ricordare il nome…", "Don Chisciotte"],
    ["C'era una volta… «Un re!» diranno subito i miei piccoli lettori. No, ragazzi, avete sbagliato. C'era una volta un pezzo di legno.", "Le avventure di Pinocchio"],
    ["Era il tempo migliore, era il tempo peggiore.", "Le due città"],
    ["Una mattina, svegliandosi da sogni inquieti, Gregor Samsa si trovò trasformato nel suo letto in un enorme insetto.", "La metamorfosi"],
    ["Era una fredda e limpida giornata d'aprile e gli orologi battevano le tredici.", "1984"],
    ["A lungo mi sono coricato presto la sera.", "Alla ricerca del tempo perduto"],
    ["Canto le armi e l'uomo che per primo dalle rive di Troia venne in Italia.", "Eneide"],
    ["Qualcuno doveva aver calunniato Josef K., perché una mattina, senza che avesse fatto nulla di male, fu arrestato.", "Il processo"]
  ];

  /* Divina Commedia: tre regni */
  O.dante = [
    { id: "inf", n: "Inferno", c: "#c0392b", d: "Una voragine a forma di imbuto sotto Gerusalemme: più si scende, più la colpa è grave. La pena somiglia al peccato o lo rovescia: è il contrappasso.", l: [
      ["1° cerchio", "Limbo", "Chi è vissuto senza battesimo: nessuna pena, solo desiderio. Qui stanno Omero, Aristotele e la guida di Dante, Virgilio."],
      ["2° cerchio", "Lussuriosi", "Trascinati da una bufera che non si ferma mai, come la passione in vita. Paolo e Francesca volano insieme."],
      ["3° cerchio", "Golosi", "Distesi nel fango sotto una pioggia gelida, straziati da Cerbero, il cane a tre teste."],
      ["4° cerchio", "Avari e prodighi", "Spingono enormi massi e si insultano: «Perché tieni?», «Perché butti?»."],
      ["5° cerchio", "Iracondi e accidiosi", "Immersi nella palude dello Stige, si azzuffano o gorgogliano sotto l'acqua."],
      ["6° cerchio", "Eretici", "Chiusi in tombe infuocate. Da una si alza Farinata degli Uberti, nemico politico di Dante."],
      ["7° cerchio", "Violenti", "Un fiume di sangue bollente, una selva di suicidi trasformati in alberi e un deserto di fuoco."],
      ["8° cerchio", "Fraudolenti", "Dieci fosse, le Malebolge: ladri, ipocriti, consiglieri di inganni. In una fiamma parla Ulisse."],
      ["9° cerchio", "Traditori", "Non fuoco ma ghiaccio: il lago Cocito. Il conte Ugolino, e in fondo Lucifero che mastica Giuda, Bruto e Cassio."]] },
    { id: "purg", n: "Purgatorio", c: "#2f7f93", d: "Una montagna in mezzo all'oceano, dall'altra parte del mondo. Si sale una cornice alla volta e la fatica diminuisce salendo: qui c'è la speranza.", l: [
      ["Spiaggia", "Antipurgatorio", "Chi si è pentito all'ultimo momento aspetta il suo turno. Dante incontra l'amico Casella, che canta per lui."],
      ["1ª cornice", "Superbi", "Camminano piegati sotto pesanti massi. Oderisi ricorda quanto dura poco la fama."],
      ["2ª cornice", "Invidiosi", "Hanno le palpebre cucite con il fil di ferro: in vita guardavano con rabbia la felicità altrui."],
      ["3ª cornice", "Iracondi", "Avvolti da un fumo nero, perché l'ira acceca. Marco Lombardo parla del libero arbitrio."],
      ["4ª cornice", "Accidiosi", "Corrono senza sosta, loro che in vita furono pigri nel bene."],
      ["5ª cornice", "Avari e prodighi", "Distesi a faccia in giù, legati a quella terra che hanno amato troppo."],
      ["6ª cornice", "Golosi", "Magrissimi, tra alberi pieni di frutti profumati che non possono toccare."],
      ["7ª cornice", "Lussuriosi", "Camminano dentro un muro di fuoco. Anche Dante deve attraversarlo per arrivare in cima."],
      ["Cima", "Paradiso terrestre", "Il giardino dell'Eden. Virgilio scompare e arriva Beatrice."]] },
    { id: "par", n: "Paradiso", c: "#c79a1e", d: "Nove cieli che girano attorno alla Terra, come nell'astronomia di Tolomeo. Dante sale guardando gli occhi di Beatrice, sempre più luminosi.", l: [
      ["1° cielo", "Luna", "Chi non poté mantenere i propri voti: Piccarda Donati fu strappata al convento dal fratello."],
      ["2° cielo", "Mercurio", "Chi fece il bene per la gloria. L'imperatore Giustiniano racconta la storia di Roma."],
      ["3° cielo", "Venere", "Gli spiriti che amarono, tra cui Carlo Martello, giovane re e amico di Dante."],
      ["4° cielo", "Sole", "I sapienti danzano in cerchio: Tommaso d'Aquino elogia san Francesco."],
      ["5° cielo", "Marte", "Chi combatté per la fede. Cacciaguida, antenato di Dante, gli predice l'esilio."],
      ["6° cielo", "Giove", "I giusti formano nel cielo la figura di un'aquila fatta di luci."],
      ["7° cielo", "Saturno", "Gli spiriti contemplativi salgono e scendono una scala d'oro senza fine."],
      ["8° cielo", "Stelle fisse", "San Pietro, san Giacomo e san Giovanni interrogano Dante su fede, speranza e carità."],
      ["9° cielo", "Primo Mobile", "Il cielo che mette in moto tutti gli altri, spinto dagli angeli."],
      ["Oltre lo spazio", "Empireo", "La rosa dei beati e la visione di Dio: «l'amor che move il sole e l'altre stelle»."]] }
  ];
  O.figures = [
    ["Metafora", "Un paragone senza «come».", "Sei un fulmine!"], ["Similitudine", "Un paragone dichiarato con «come».", "Forte come un leone."], ["Ossimoro", "Due parole opposte messe vicine.", "Un silenzio assordante."], ["Iperbole", "Un'esagerazione voluta.", "Te l'ho detto mille volte!"], ["Metonimia", "Una cosa al posto di un'altra legata a lei.", "Bere un bicchiere, leggere Dante."],
    ["Sinestesia", "Mescola sensi diversi.", "Una voce calda, un colore freddo."], ["Anafora", "La stessa parola all'inizio di più frasi.", "Per me si va nella città dolente, per me si va nell'eterno dolore."], ["Personificazione", "Cose e animali che agiscono come persone.", "Il vento bussa alla porta."], ["Ironia", "Dire il contrario di ciò che si pensa.", "Complimenti, bel lavoro!"], ["Climax", "Parole in ordine crescente di forza.", "Corro, volo, sparisco."]
  ];

  /* ---------- MUSICA ---------- */
  /* melodie di pubblico dominio: nota:durata in pulsazioni, R pausa; b = basso */
  O.tunes = [
    { t: "Inno alla gioia", a: "Ludwig van Beethoven", y: "1824", bpm: 126, c: "#3a6bb5", d: "Dal finale della Nona sinfonia, scritta quando Beethoven era ormai sordo. Oggi è l'inno dell'Unione Europea.", m: "E4:1 E4:1 F4:1 G4:1 G4:1 F4:1 E4:1 D4:1 C4:1 C4:1 D4:1 E4:1 E4:1.5 D4:.5 D4:2 E4:1 E4:1 F4:1 G4:1 G4:1 F4:1 E4:1 D4:1 C4:1 C4:1 D4:1 E4:1 D4:1.5 C4:.5 C4:2", b: "C3:4 G2:4 C3:4 G2:4 C3:4 G2:4 C3:4 G2:2 C3:2" },
    { t: "Quinta sinfonia", a: "Ludwig van Beethoven", y: "1808", bpm: 108, c: "#8c1c2c", d: "Le quattro note più famose della musica: tre brevi e una lunga. Durante la Seconda guerra mondiale Radio Londra le usava perché in codice Morse sono la V di vittoria.", m: "R:.5 G4:.5 G4:.5 G4:.5 Eb4:3 R:.5 F4:.5 F4:.5 F4:.5 D4:4 R:.5 G4:.5 G4:.5 G4:.5 Eb4:.5 Ab4:.5 Ab4:.5 Ab4:.5 G4:.5 Eb5:.5 Eb5:.5 Eb5:.5 C5:2", b: "R:2 Eb3:3 R:2 D3:4 R:2 C3:4 C3:2" },
    { t: "Per Elisa", a: "Ludwig van Beethoven", y: "1810", bpm: 132, c: "#7a3a6b", d: "Il primo brano di chi studia pianoforte. Nessuno sa con certezza chi fosse Elisa.", m: "E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:1.5 C4:.5 E4:.5 A4:.5 B4:1.5 E4:.5 G#4:.5 B4:.5 C5:1.5 E4:.5 E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:1.5 C4:.5 E4:.5 A4:.5 B4:1.5 E4:.5 C5:.5 B4:.5 A4:2", b: "R:4 A2:3 E2:3 A2:2 R:4 A2:3 E2:3 A2:2" },
    { t: "Piccola serenata notturna", a: "Wolfgang Amadeus Mozart", y: "1787", bpm: 132, c: "#d9942b", d: "Allegra ed elegante, è il suono del Settecento. Mozart la annotò nel suo catalogo e non fu mai pubblicata mentre era in vita.", m: "G4:1 R:.5 D4:.5 G4:1 R:.5 D4:.5 G4:.5 D4:.5 G4:.5 B4:.5 D5:1 R:1 C5:1 R:.5 A4:.5 C5:1 R:.5 A4:.5 C5:.5 A4:.5 F#4:.5 A4:.5 D4:1 R:1", b: "G2:2 G2:2 G2:3 R:1 D3:2 D3:2 D3:3" },
    { t: "Marcia alla turca", a: "Wolfgang Amadeus Mozart", y: "circa 1783", bpm: 126, c: "#b5532c", d: "A Vienna erano di moda le bande militari ottomane: Mozart ne imita i tamburi e i piatti al pianoforte.", m: "B4:.25 A4:.25 G#4:.25 A4:.25 C5:.5 R:.5 D5:.25 C5:.25 B4:.25 C5:.25 E5:.5 R:.5 F5:.25 E5:.25 D#5:.25 E5:.25 B5:.25 A5:.25 G#5:.25 A5:.25 B5:.25 A5:.25 G#5:.25 A5:.25 C6:1 A5:.5 C6:.5 B5:.5 A5:.5 G5:.5 A5:.5 B5:.5 A5:.5 G5:.5 A5:.5 B5:.5 A5:.5 G5:.5 F#5:.5 E5:1", b: "R:1 A2:1 R:1 A2:1 R:1 A2:1 R:1 A2:1 E3:2 E3:2 E3:2 B2:1 E3:1" },
    { t: "La primavera", a: "Antonio Vivaldi", y: "1725", bpm: 104, c: "#2f8f5b", d: "Il primo concerto delle Quattro stagioni. Vivaldi fece stampare dei sonetti con la musica: qui cantano gli uccelli e poi arriva un temporale.", m: "E5:.5 G#5:.5 G#5:.5 G#5:.5 F#5:.25 E5:.25 B5:1.5 B5:.25 A5:.25 G#5:.5 G#5:.5 G#5:.5 F#5:.25 E5:.25 B5:1.5 B5:.25 A5:.25 G#5:.5 A5:.25 B5:.25 A5:.5 G#5:.5 F#5:1", b: "R:.5 E3:1 E3:1 E3:1 E3:.5 E3:1 E3:1 E3:1 E3:.5 E3:1 A3:1 B2:1" },
    { t: "Toccata e fuga in re minore", a: "Johann Sebastian Bach", y: "circa 1704", bpm: 84, c: "#4a4a8c", d: "L'organo che tutti associano ai film di paura. Alcuni studiosi dubitano perfino che sia davvero di Bach.", m: "A5:.15 G5:.15 A5:1.7 R:.4 G5:.2 F5:.2 E5:.2 D5:.2 C#5:.6 D5:1.6 R:.6 A4:.15 G4:.15 A4:1.7 R:.4 E4:.4 F4:.4 C#4:.5 D4:2", b: "R:9.7 D2:2", o: 1 },
    { t: "Canone", a: "Johann Pachelbel", y: "circa 1690", bpm: 84, c: "#5b7a3a", d: "Otto note di basso ripetute per tutto il brano. Lo stesso giro di accordi si ritrova in decine di canzoni pop.", m: "F#5:2 E5:2 D5:2 C#5:2 B4:2 A4:2 B4:2 C#5:2 D5:1 F#5:1 A5:1 G5:1 F#5:1 D5:1 F#5:1 E5:1 D5:1 B4:1 D5:1 A5:1 G5:1 B5:1 A5:1 G5:1", b: "D3:2 A2:2 B2:2 F#2:2 G2:2 D2:2 G2:2 A2:2 D3:2 A2:2 B2:2 F#2:2 G2:2 D2:2 G2:2 A2:2" },
    { t: "La donna è mobile", a: "Giuseppe Verdi", y: "1851", bpm: 152, c: "#8c1c2c", d: "Dal Rigoletto. Verdi era così sicuro del successo che vietò al tenore di cantarla in giro prima del debutto.", m: "D#5:1 D#5:1 D#5:1 F#5:1.5 E5:.5 C#5:1 C#5:1 C#5:1 C#5:1 E5:1.5 D#5:.5 B4:1 D#5:1 D#5:1 D#5:1 F#5:1.5 E5:.5 C#5:1 C#5:1 C#5:1 C#5:1 E5:1.5 D#5:.5 B4:2", b: "B2:3 F#2:3 F#2:3 B2:3 B2:3 F#2:3 F#2:3 B2:4" },
    { t: "Habanera", a: "Georges Bizet", y: "1875", bpm: 76, c: "#b3261e", d: "Dalla Carmen: «L'amore è un uccello ribelle». Alla prima fu un fiasco e Bizet morì tre mesi dopo, senza sapere che sarebbe diventata una delle opere più amate.", m: "D5:.5 C#5:.25 C5:.25 C5:.5 B4:.25 B4:.25 Bb4:.5 A4:.25 A4:.25 A4:.25 G#4:.25 G4:.5 F4:.5 G4:.167 A4:.167 G4:.166 F4:.5 E4:.5 D4:1.5", b: "D3:.75 A3:.25 F3:.5 A3:.5 D3:.75 A3:.25 F3:.5 A3:.5 D3:.75 A3:.25 F3:.5 A3:.5 D3:1" },
    { t: "Sul bel Danubio blu", a: "Johann Strauss figlio", y: "1866", bpm: 168, c: "#1f6fa8", d: "Il valzer più famoso del mondo chiude ogni Concerto di Capodanno a Vienna. Kubrick lo usò per far danzare le astronavi.", m: "D4:1 D4:1 F#4:1 A4:1 A4:2 A5:1 A5:1 R:1 F#5:1 F#5:1 R:1 D4:1 D4:1 F#4:1 A4:1 A4:2 A5:1 A5:1 R:1 G5:1 G5:2", b: "R:1 D3:3 D3:3 D3:3 D3:3 D3:3 A2:3 A2:3 A2:2" },
    { t: "Il lago dei cigni", a: "Pëtr Čajkovskij", y: "1877", bpm: 92, c: "#5a6fa0", d: "Una principessa trasformata in cigno: il balletto classico per eccellenza, con lo stesso autore dello Schiaccianoci.", m: "F#5:2 B4:.5 C#5:.5 D5:.5 E5:.5 F#5:1.5 D5:.5 F#5:1.5 D5:.5 F#5:1.5 B4:.5 D5:.5 B4:.5 G4:.5 D5:.5 B4:3", b: "B2:4 B2:4 G2:4 B2:3" },
    { t: "Nell'antro del re della montagna", a: "Edvard Grieg", y: "1875", bpm: 138, c: "#4d5b3a", d: "Un ragazzo scappa dai troll: la stessa melodia si ripete sempre più forte e più veloce.", m: "B3:.5 C#4:.5 D4:.5 E4:.5 F#4:.5 D4:.5 F#4:1 F4:.5 C#4:.5 F4:1 E4:.5 C4:.5 E4:1 B3:.5 C#4:.5 D4:.5 E4:.5 F#4:.5 D4:.5 F#4:.5 B4:.5 A4:.5 F#4:.5 D4:.5 F#4:.5 A4:2", b: "B2:1 F#3:1 B2:1 F#3:1 B2:1 F#3:1 B2:1 F#3:1 B2:1 F#3:1 B2:1 F#3:1 D3:1 A3:1 D3:2" },
    { t: "The Entertainer", a: "Scott Joplin", y: "1902", bpm: 88, c: "#a8782a", d: "È il ragtime, l'antenato del jazz: la mano sinistra marcia, la destra balla fuori tempo. Tornò celebre nel 1973 con il film La stangata.", m: "D4:.25 D#4:.25 E4:.25 C5:.5 E4:.25 C5:.5 E4:.25 C5:1.25 C5:.25 D5:.25 D#5:.25 E5:.25 C5:.25 D5:.25 E5:.5 B4:.25 D5:.5 C5:1", b: "R:.5 C3:.5 G3:.5 C3:.5 G3:.5 C3:.5 G3:.5 C3:.5 G3:.5 C3:.5 G3:.5 G2:.5 G3:.5 C3:1" }
  ];
  /* ritmi: 16 passi (12 per il valzer). k cassa, s rullante, h piatto, b basso (note) */
  O.beats = [
    { n: "Valzer", y: "dal 1780 circa", bpm: 90, c: "#3a6bb5", k: "x...........", s: "....x...x...", h: "x...x...x...", b: "C2:0 E3:4 G3:4 E3:8 G3:8", d: "Tre tempi: uno forte e due leggeri. Conta «un-due-tre» e ti verrà da girare." },
    { n: "Tango", y: "dal 1880 circa", bpm: 62, c: "#8c1c2c", k: "x.....x.x...x...", s: "............x.x.", h: "................", b: "A2:0 E3:6 A2:8 C3:12", d: "Nasce nei porti di Buenos Aires e Montevideo. Accenti netti e pause improvvise." },
    { n: "Swing", y: "dal 1930", bpm: 140, c: "#c08a2a", sw: 1, k: "x...x...x...x...", s: "....x.......x...", h: "x...x..xx...x..x", b: "C2:0 E2:4 G2:4 A2:8 G2:12", d: "Le note non sono tutte uguali: una lunga e una corta. È quello che fa muovere il piede." },
    { n: "Rock", y: "dal 1950", bpm: 120, c: "#d9542b", k: "x.......x.x.....", s: "....x.......x...", h: "x.x.x.x.x.x.x.x.", b: "E2:0 E2:2 E2:4 E2:6 A2:8 A2:10 B2:12 B2:14", d: "Il rullante batte forte sul due e sul quattro: è il punto in cui il pubblico applaude." },
    { n: "Bossa nova", y: "dal 1958", bpm: 132, c: "#2f8f5b", k: "x..xx..xx..xx..x", s: "x..x..x...x..x..", h: "x.x.x.x.x.x.x.x.", b: "D2:0 A2:6 D2:8 A2:14", d: "Il samba sussurrato delle spiagge di Rio: morbido, con colpi leggeri sempre fuori dal tempo." },
    { n: "Reggae", y: "dal 1968", bpm: 74, c: "#c79a1e", k: "........x.......", s: "........x.......", h: "..x...x...x...x.", ch: 1, b: "A2:0 C3:3 E3:6 A2:10", d: "Il primo tempo resta vuoto e la chitarra suona in levare, dove non te l'aspetti." },
    { n: "Disco", y: "dal 1974", bpm: 120, c: "#7d4dff", k: "x...x...x...x...", s: "....x.......x...", h: "..x...x...x...x.", b: "A2:0 A3:2 A2:4 A3:6 F2:8 F3:10 G2:12 G3:14", d: "Cassa su tutti e quattro i tempi: impossibile stare fermi. Da qui nascono house e techno." },
    { n: "Hip hop", y: "dal 1979", bpm: 90, c: "#4a5568", k: "x..x......x.....", s: "....x.......x...", h: "x.x.x.x.x.x.x.xx", b: "C2:0 C2:3 Eb2:10 G2:13", d: "I DJ del Bronx allungavano la parte più ritmata dei dischi funk, il «break», per farci ballare e rappare sopra." }
  ];
  const P = (n, y, k, d, c) => O.musicians.push({ n, y, k, d, c });
  O.musicians = [];
  P("Claudio Monteverdi", "1567–1643", "L'Orfeo", "Mette la musica al servizio delle parole e delle emozioni: con lui l'opera diventa grande.", "cl");
  P("Antonio Vivaldi", "1678–1741", "Le quattro stagioni", "Il «prete rosso» di Venezia insegnava violino alle orfane della Pietà. Scrisse circa 500 concerti.", "cl");
  P("Johann Sebastian Bach", "1685–1750", "Concerti brandeburghesi, Variazioni Goldberg", "Il punto di riferimento di tutti i musicisti. Ebbe venti figli, e quattro divennero compositori.", "cl");
  P("Wolfgang Amadeus Mozart", "1756–1791", "Il flauto magico, Requiem", "Componeva già a cinque anni. In 35 anni di vita lasciò più di 600 opere.", "cl");
  P("Ludwig van Beethoven", "1770–1827", "Quinta e Nona sinfonia, Chiaro di luna", "Perse l'udito ma non smise di comporre. Porta la musica dal Classicismo al Romanticismo.", "cl");
  P("Gioachino Rossini", "1792–1868", "Il barbiere di Siviglia, Guglielmo Tell", "Scrisse 39 opere prima dei quarant'anni, poi quasi si ritirò e si dedicò anche alla buona cucina.", "cl");
  P("Niccolò Paganini", "1782–1840", "24 capricci", "Il violinista che sembrava avere un patto col diavolo: la prima rockstar della storia.", "cl");
  P("Fryderyk Chopin", "1810–1849", "Notturni, Polacche", "Il poeta del pianoforte: polacco esule a Parigi, scrisse quasi solo per questo strumento.", "cl");
  P("Clara Schumann", "1819–1896", "Concerto per pianoforte op. 7", "Tra le più grandi pianiste dell'Ottocento, suonò in tutta Europa e compose da quando era bambina.", "cl");
  P("Giuseppe Verdi", "1813–1901", "Nabucco, Rigoletto, La traviata, Aida", "La voce del Risorgimento: «Viva Verdi» sui muri voleva dire anche «Viva Vittorio Emanuele Re d'Italia».", "cl");
  P("Giacomo Puccini", "1858–1924", "La bohème, Tosca, Madama Butterfly, Turandot", "Melodie che commuovono in pochi secondi. Morì prima di finire Turandot, l'opera di Nessun dorma.", "cl");
  P("Igor' Stravinskij", "1882–1971", "La sagra della primavera", "Alla prima del 1913 a Parigi il pubblico litigò in sala: quei ritmi selvaggi cambiarono il Novecento.", "cl");
  P("Louis Armstrong", "1901–1971", "What a Wonderful World, West End Blues", "La tromba e la voce rauca del jazz: ha reso protagonista chi improvvisa.", "mo");
  P("Miles Davis", "1926–1991", "Kind of Blue", "Ha cambiato il jazz almeno quattro volte. Kind of Blue è il disco jazz più amato di sempre.", "mo");
  P("Aretha Franklin", "1942–2018", "Respect, Think", "La regina del soul: Respect divenne un inno per i diritti civili e per le donne.", "mo");
  P("The Beatles", "1960–1970", "Yesterday, Hey Jude, Let It Be", "In meno di dieci anni di dischi quattro ragazzi di Liverpool hanno reinventato la canzone pop.", "mo");
  P("Bob Dylan", "1941", "Blowin' in the Wind, Like a Rolling Stone", "Ha portato la poesia nella canzone. Nel 2016 ha vinto il Nobel per la letteratura.", "mo");
  P("Fabrizio De André", "1940–1999", "Bocca di rosa, Il pescatore, Crêuza de mä", "Il cantautore degli ultimi, che ha scritto anche un capolavoro in genovese.", "mo");
  P("Ennio Morricone", "1928–2020", "Il buono, il brutto, il cattivo, Mission", "Oltre 400 colonne sonore: fischi, fruste e carillon diventano orchestra.", "mo");
  P("David Bowie", "1947–2016", "Space Oddity, Heroes", "Ha cambiato personaggio a ogni disco: Ziggy Stardust, il Duca Bianco, fino all'addio di Blackstar.", "mo");
  P("Queen", "dal 1970", "Bohemian Rhapsody, We Will Rock You", "Rock e opera insieme, con la voce di Freddie Mercury. Il loro Live Aid del 1985 è leggenda.", "mo");
  P("Michael Jackson", "1958–2009", "Billie Jean, Thriller", "Il re del pop: Thriller è l'album più venduto della storia e ha trasformato i videoclip in piccoli film.", "mo");
  O.orchestra = [
    { id: "ar", n: "Archi", c: "#c08a2a", k: "Violini, viole, violoncelli, contrabbassi", d: "Il cuore dell'orchestra: più di metà dei musicisti. Più lo strumento è grande, più il suono è grave." },
    { id: "le", n: "Legni", c: "#2f8f5b", k: "Flauti, oboi, clarinetti, fagotti", d: "Ognuno ha una voce riconoscibile. Il flauto è tra i legni anche se oggi è di metallo. È l'oboe a dare il la per accordarsi." },
    { id: "ot", n: "Ottoni", c: "#d9542b", k: "Corni, trombe, tromboni, tuba", d: "Il suono nasce dalle labbra che vibrano. Siedono in fondo perché sono i più potenti." },
    { id: "pe", n: "Percussioni", c: "#7d4dff", k: "Timpani, piatti, tamburi, triangolo", d: "Danno ritmo e colpi di scena. A volte il triangolo aspetta mezz'ora per una nota sola." }
  ];

  /* ---------- SCIENZA ---------- */
  O.discoveries.push(
    { y: "1628", n: "La circolazione del sangue", who: "William Harvey", d: "Il cuore è una pompa e il sangue gira in un circuito chiuso: prima si pensava che venisse consumato dal corpo.", t: "vita" },
    { y: "1669", n: "Gli strati della Terra", who: "Niccolò Stenone", d: "Osservando le rocce della Toscana capisce che gli strati più bassi sono i più antichi: nasce la geologia.", t: "terra" },
    { y: "1774", n: "L'ossigeno", who: "Joseph Priestley", d: "Isola un gas in cui le candele brillano di più. Lavoisier capirà che è la chiave della combustione e del respiro.", t: "materia" },
    { y: "1831", n: "L'induzione elettromagnetica", who: "Michael Faraday", d: "Un magnete in movimento genera corrente: è il principio di quasi tutte le centrali elettriche.", t: "materia" },
    { y: "1842", n: "I dinosauri", who: "Richard Owen", d: "Capisce che alcuni fossili enormi appartengono a un gruppo a parte e inventa la parola: «lucertole terribili».", t: "terra" },
    { y: "1846", n: "Nettuno", who: "Urbain Le Verrier", d: "Trovato con la matematica: fu calcolato dalle irregolarità di Urano, e il telescopio lo vide proprio dove doveva essere.", t: "spazio" },
    { y: "1898", n: "Il polonio e il radio", who: "Marie e Pierre Curie", d: "Da tonnellate di minerale isolano elementi che emettono energia da soli. È di Marie la parola radioattività.", t: "materia" },
    { y: "1900", n: "I quanti", who: "Max Planck", d: "L'energia non è continua ma arriva in pacchetti: è l'inizio della fisica quantistica, senza cui non avremmo computer e laser.", t: "materia" },
    { y: "1909", n: "Il confine tra crosta e mantello", who: "Andrija Mohorovičić", d: "Studiando le onde di un terremoto vicino a Zagabria scopre che sotto la crosta le rocce cambiano.", t: "terra" },
    { y: "1965", n: "L'eco del Big Bang", who: "Arno Penzias e Robert Wilson", d: "Un fruscio di fondo in un'antenna, che attribuivano ai piccioni, era la luce più antica dell'universo.", t: "spazio" },
    { y: "1967", n: "Il primo trapianto di cuore", who: "Christiaan Barnard", d: "A Città del Capo un paziente riceve il cuore di una donatrice e vive diciotto giorni.", t: "vita" },
    { y: "1985", n: "Il buco nell'ozono", who: "Joseph Farman", d: "Sopra l'Antartide lo scudo contro i raggi ultravioletti si assottiglia. Il mondo vieta i gas responsabili e oggi si sta richiudendo.", t: "terra" },
    { y: "2012", n: "Le forbici del DNA", who: "Emmanuelle Charpentier e Jennifer Doudna", d: "La tecnica CRISPR permette di tagliare e correggere i geni con precisione. Dal 2023 cura malattie del sangue.", t: "vita" });
  O.discoveries.sort((a, b) => +a.y - +b.y);
  const S = (n, y, f, t, d) => O.scientists.push({ n, y, f, d, t });
  S("Eratostene", "circa 276–194 a.C.", "Cirene", "terra", "Misurò la circonferenza della Terra con un bastone, un'ombra e un po' di geometria, sbagliando di pochissimo.");
  S("Muhammad al-Khwarizmi", "circa 780–850", "Baghdad", "materia", "Dal suo nome viene «algoritmo», dal titolo di un suo libro «algebra». Fece conoscere i numeri indiani.");
  S("Giovanni Keplero", "1571–1630", "Germania", "spazio", "Scoprì che le orbite dei pianeti sono ellissi e non cerchi perfetti.");
  S("Carlo Linneo", "1707–1778", "Svezia", "vita", "Diede a ogni essere vivente un nome doppio in latino, come Homo sapiens. Lo usiamo ancora.");
  S("Mary Anning", "1799–1847", "Inghilterra", "terra", "Figlia di un falegname, cercava fossili sulle scogliere: a dodici anni portò alla luce un ittiosauro.");
  S("Ada Lovelace", "1815–1852", "Inghilterra", "materia", "Figlia di Lord Byron, scrisse il primo algoritmo pensato per una macchina, cent'anni prima dei computer.");
  S("Gregor Mendel", "1822–1884", "Moravia", "vita", "Un monaco, un orto e migliaia di piante di piselli: così scoprì le regole dell'ereditarietà.");
  S("Dmitrij Mendeleev", "1834–1907", "Russia", "materia", "Ordinò gli elementi in una tavola e lasciò caselle vuote per quelli ancora da scoprire. Aveva ragione.");
  S("Nikola Tesla", "1856–1943", "Serbia e Stati Uniti", "materia", "La corrente alternata che arriva nelle nostre case deve moltissimo ai suoi motori.");
  S("Alan Turing", "1912–1954", "Inghilterra", "materia", "Padre dell'informatica, aiutò a decifrare Enigma. Fu condannato perché omosessuale; la grazia arrivò solo nel 2013.");
  S("Marie Tharp", "1920–2006", "Stati Uniti", "terra", "Disegnò la mappa dei fondali oceanici e riconobbe la grande spaccatura al centro dell'Atlantico.");
  S("Vera Rubin", "1928–2016", "Stati Uniti", "spazio", "Le stelle ai bordi delle galassie girano troppo in fretta: le sue misure sono la prova più forte della materia oscura.");
  S("Tu Youyou", "1930", "Cina", "vita", "In un antico testo di medicina trovò l'indizio per l'artemisinina, il farmaco che ha salvato milioni di persone dalla malaria.");
  S("Jane Goodall", "1934–2025", "Inghilterra", "vita", "Visse tra gli scimpanzé della Tanzania e scoprì che anche loro costruiscono e usano attrezzi.");
  S("Giorgio Parisi", "1948", "Roma", "materia", "Nobel nel 2021: ha trovato ordine nel disordine, dal vetro ai voli degli storni.");
  /* scala dell'universo: [esponente in metri, nome, misura, descrizione, disegno] */
  O.scale = [
    [-15, "Protone", "0,000000000000001 m", "Dentro ogni atomo. Se fosse grande come una biglia, l'atomo sarebbe largo più di mezzo chilometro.", "p"],
    [-10, "Atomo", "0,1 nanometri", "In un granello di sabbia ce ne sono decine di miliardi di miliardi.", "a"],
    [-8.7, "DNA", "2 nanometri", "La doppia elica è larga così poco, ma srotolando quella di una sola cellula si arriva a circa due metri.", "d"],
    [-7, "Virus", "100 nanometri", "Troppo piccolo per i microscopi normali: serve quello elettronico.", "v"],
    [-5.7, "Batterio", "2 micrometri", "Nel tuo corpo ce ne sono tanti quante le cellule, forse di più.", "b"],
    [-5.1, "Globulo rosso", "8 micrometri", "Ne produci circa due milioni al secondo.", "g"],
    [-4, "Capello", "0,1 millimetri", "È lo spessore più piccolo che si vede bene a occhio nudo.", "h"],
    [-2.3, "Formica", "5 millimetri", "Solleva decine di volte il suo peso.", "f"],
    [0.23, "Essere umano", "1,7 metri", "Siamo più o meno a metà strada, in potenze di dieci, tra una cellula e una montagna.", "u"],
    [1.5, "Balenottera azzurra", "30 metri", "L'animale più grande mai esistito: il cuore pesa come una piccola moto.", "w"],
    [2.5, "Torre Eiffel", "330 metri", "D'estate cresce di qualche centimetro, perché il ferro si dilata.", "t"],
    [3.95, "Everest", "8849 metri", "La montagna più alta sul livello del mare, e cresce ancora.", "e"],
    [6.1, "Italia", "1200 chilometri", "Dalle Alpi alla Sicilia: la luce la attraversa in quattro millesimi di secondo.", "i"],
    [6.54, "Luna", "3500 chilometri", "Tra la Terra e la Luna ci starebbero tutti gli altri pianeti in fila.", "m"],
    [7.1, "Terra", "12.700 chilometri", "Un aereo di linea impiega circa due giorni a farne il giro.", "T"],
    [9.15, "Sole", "1,4 milioni di chilometri", "Da solo ha il 99,8% della massa del sistema solare.", "S"],
    [11.2, "Distanza Terra–Sole", "150 milioni di chilometri", "La luce ci mette otto minuti: vediamo il Sole com'era otto minuti fa.", "o"],
    [13, "Sistema solare", "9 miliardi di chilometri", "La larghezza dell'orbita di Nettuno. Voyager 1 ci ha messo dodici anni ad arrivare fin lì.", "O"],
    [16.6, "Stella più vicina", "4,2 anni luce", "Proxima Centauri. Con la sonda più veloce di oggi servirebbero migliaia di anni.", "s"],
    [21, "Via Lattea", "100.000 anni luce", "La nostra galassia ha almeno cento miliardi di stelle.", "G"],
    [22.4, "Andromeda", "2,5 milioni di anni luce", "La cosa più lontana che si vede a occhio nudo: la sua luce è partita quando nascevano i primi umani.", "A"],
    [26.9, "Universo osservabile", "93 miliardi di anni luce", "Il limite di ciò che possiamo vedere. Oltre c'è altro, ma la sua luce non è ancora arrivata.", "U"]
  ];
  /* storia della Terra in 24 ore: [milioni di anni fa, titolo, descrizione, colore] */
  O.earthDay = [
    [4540, "Nasce la Terra", "Polvere e rocce si scontrano e si fondono in una palla incandescente.", "#d9542b"], [4500, "Nasce la Luna", "Probabilmente dai detriti di uno scontro con un corpo grande come Marte.", "#9aa2ae"], [3800, "Le prime forme di vita", "Microbi negli oceani. Per miliardi di anni saranno gli unici abitanti.", "#2f8f5b"], [2400, "L'ossigeno riempie l'aria", "Lo producono i cianobatteri: per molti microbi di allora era un veleno.", "#3a8fd6"], [1800, "Cellule con il nucleo", "Una cellula ne ingloba un'altra: da questa alleanza veniamo tutti.", "#7d4dff"],
    [540, "Esplosione della vita", "In poco tempo compaiono occhi, gusci e zampe: quasi tutti i gruppi di animali di oggi.", "#ef427c"], [470, "Le piante sulla terraferma", "Prima muschi, poi foreste: il suolo diventa verde.", "#5aa02c"], [230, "I primi dinosauri", "Domineranno per oltre 160 milioni di anni.", "#a8782a"], [66, "Cade l'asteroide", "Spariscono i dinosauri, tranne quelli che oggi chiamiamo uccelli.", "#c0392b"], [7, "I primi antenati dell'uomo", "La nostra linea si separa da quella degli scimpanzé.", "#c79a1e"], [0.3, "Homo sapiens", "La nostra specie appare a pochi secondi dalla mezzanotte.", "#2f6bf0"], [0.005, "Tutta la storia scritta", "Dalle piramidi a oggi: un decimo di secondo.", "#14161b"]
  ];
  O.why = [
    ["spazio", "Perché il cielo è blu?", "L'aria devia la luce blu molto più di quella rossa, e così il blu ci arriva da ogni direzione. Al tramonto la luce attraversa più aria, il blu si perde per strada e resta il rosso."],
    ["spazio", "Perché vediamo sempre la stessa faccia della Luna?", "Perché gira su se stessa nello stesso tempo in cui gira attorno a noi, circa 27 giorni. È stata la gravità terrestre a frenarla."],
    ["spazio", "Perché di notte il cielo è buio, se è pieno di stelle?", "Perché l'universo ha un'età: la luce delle stelle più lontane non ha ancora avuto il tempo di arrivare fin qui."],
    ["spazio", "Perché gli astronauti galleggiano?", "Non perché manchi la gravità: sulla Stazione spaziale è quasi il 90% della nostra. Cadono di continuo attorno alla Terra, insieme alla loro nave."],
    ["spazio", "Perché ci sono le stagioni?", "Non dipende dalla distanza dal Sole: a gennaio siamo più vicini. È l'asse della Terra a essere inclinato, e i raggi arrivano più o meno diritti."],
    ["materia", "Perché il ghiaccio galleggia?", "Congelando, le molecole d'acqua si dispongono in una struttura con più spazi vuoti: il ghiaccio è circa il 9% meno denso. Per questo i laghi gelano solo in superficie."],
    ["materia", "Perché il metallo sembra più freddo del legno?", "Hanno la stessa temperatura, ma il metallo porta via il calore dalla mano molto più in fretta."],
    ["materia", "Perché prima vediamo il lampo e poi sentiamo il tuono?", "La luce arriva quasi subito, il suono fa circa un chilometro ogni tre secondi. Conta i secondi, dividi per tre e sai quanto è lontano il fulmine."],
    ["materia", "Perché il sapone lava?", "Le sue molecole hanno una parte che ama l'acqua e una che ama il grasso: circondano lo sporco e lo portano via."],
    ["terra", "Perché il mare è salato?", "I fiumi sciolgono i sali delle rocce e li portano al mare. L'acqua evapora, il sale resta: da miliardi di anni."],
    ["terra", "Perché ci sono le maree?", "La Luna attira l'acqua dalla sua parte, e un secondo rigonfiamento si forma dal lato opposto. La Terra ci gira sotto: due alte maree al giorno."],
    ["terra", "Perché l'Italia ha tanti terremoti?", "Si trova dove la placca africana spinge contro quella europea: le rocce accumulano tensione e ogni tanto cedono."],
    ["terra", "Clima e tempo sono la stessa cosa?", "No. Il tempo è l'umore di oggi, il clima è il carattere: la media di almeno trent'anni. Un inverno freddo non smentisce il riscaldamento globale."],
    ["vita", "Perché sbadigliamo?", "Non lo sappiamo ancora con certezza: forse per raffreddare il cervello e restare attenti. È sicuramente contagioso, magari anche leggendo."],
    ["vita", "Perché le foglie cambiano colore?", "In autunno l'albero recupera la clorofilla verde e si vedono i gialli e gli arancioni che c'erano già. Il rosso invece viene prodotto apposta."],
    ["vita", "Perché ci viene la pelle d'oca?", "È un ricordo di quando avevamo la pelliccia: i peli dritti trattengono il calore e fanno sembrare più grandi."],
    ["vita", "Perché gli antibiotici non curano l'influenza?", "L'influenza è causata da un virus, e gli antibiotici colpiscono solo i batteri. Usarli a caso rende i batteri resistenti."],
    ["vita", "Usiamo solo il 10% del cervello?", "No, è un mito. Lo usiamo tutto, anche se non tutte le zone insieme, e anche mentre dormiamo."]
  ];
})(window.MENS);

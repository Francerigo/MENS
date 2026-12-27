/* MENS: contatti storici tra paesi (guerre, alleanze, trattati, scambi). Codici ISO dei paesi di oggi. */
(function (O) {
  const R = [];
  const r = (y, c, k, t, d) => R.push({ y, c: c.split(" "), k, t, d });
  /* k: g guerra, a alleanza, t trattato o pace, d dominio, s scambi e cultura, m migrazioni, c crisi */

  /* Antichità */
  r(-814, "LB TN", "s", "I Fenici fondano Cartagine", "Secondo la tradizione, coloni partiti da Tiro, nell'attuale Libano, fondano Cartagine sulla costa della Tunisia.");
  r(-539, "IR IQ", "g", "Ciro il Grande conquista Babilonia", "Il re persiano entra a Babilonia e fa della Mesopotamia una provincia del suo impero.");
  r(-490, "IR GR", "g", "Le guerre persiane", "I Greci respingono i Persiani a Maratona (490 a.C.) e a Salamina (480 a.C.), salvando l'indipendenza delle loro città.");
  r(-334, "GR TR IR EG IQ IN", "g", "Le conquiste di Alessandro Magno", "In dieci anni il re macedone conquista l'Impero persiano, l'Egitto e arriva fino all'India. La cultura greca si diffonde in tutto il Medio Oriente.");
  r(-264, "IT TN", "g", "Le guerre puniche", "Roma e Cartagine si scontrano per oltre un secolo. Annibale attraversa le Alpi, ma nel 146 a.C. Cartagine viene distrutta.");
  r(-218, "IT ES PT", "d", "Roma in Spagna", "Durante la seconda guerra punica i Romani sbarcano nella penisola iberica, che conquisteranno del tutto nel 19 a.C.");
  r(-146, "IT GR", "d", "Roma conquista la Grecia", "Con la distruzione di Corinto la Grecia diventa romana. Ma la cultura greca conquista i vincitori: «la Grecia conquistata conquistò il fiero vincitore», scrive Orazio.");
  r(-58, "IT FR", "d", "Cesare conquista la Gallia", "Tra il 58 e il 50 a.C. Giulio Cesare sottomette la Gallia, l'attuale Francia, che resterà romana per cinque secoli.");
  r(-30, "IT EG", "d", "L'Egitto diventa romano", "Dopo la sconfitta di Antonio e Cleopatra, Ottaviano fa dell'Egitto una provincia romana e il granaio di Roma.");
  r(43, "IT GB", "d", "Roma conquista la Britannia", "L'imperatore Claudio invade la Britannia. Il Vallo di Adriano, costruito dal 122, segna il confine settentrionale dell'impero.");
  r(70, "IT IL", "g", "La distruzione del Tempio di Gerusalemme", "Il futuro imperatore Tito soffoca la rivolta giudaica e distrugge il Tempio. Inizia la diaspora del popolo ebraico.");
  r(65, "IN CN", "s", "Il buddhismo arriva in Cina", "Monaci e mercanti portano il buddhismo dall'India alla Cina lungo la Via della seta, nel I secolo d.C.");
  r(330, "IT TR", "s", "Costantinopoli nuova capitale", "L'imperatore Costantino trasferisce la capitale da Roma a Bisanzio, rinominata Costantinopoli, l'attuale Istanbul.");

  /* Medioevo */
  r(632, "SA IQ IR EG SY MA ES", "g", "Le conquiste arabe", "Dopo la morte di Maometto, in meno di un secolo gli eserciti arabi partiti dall'Arabia conquistano dalla Persia alla Spagna.");
  r(711, "MA ES PT", "g", "Gli Arabi e i Berberi in Spagna", "Tariq attraversa lo stretto che da lui prende il nome, Gibilterra (Jabal Tariq). Al-Andalus durerà fino al 1492.");
  r(607, "JP CN", "s", "Il Giappone impara dalla Cina", "Nel VII secolo il Giappone manda ambascerie alla corte cinese e ne adotta scrittura, buddhismo e modello di stato.");
  r(843, "FR DE IT", "t", "Il Trattato di Verdun", "I nipoti di Carlo Magno si dividono l'impero: dalla parte occidentale e da quella orientale nasceranno Francia e Germania.");
  r(938, "VN CN", "g", "Il Vietnam si libera dalla Cina", "Dopo mille anni di dominio cinese, Ngô Quyền vince sul fiume Bạch Đằng e il Vietnam diventa indipendente.");
  r(988, "UA RU", "s", "Il battesimo della Rus' di Kiev", "Il principe Vladimir di Kiev si converte al cristianesimo ortodosso. Russi, Ucraini e Bielorussi considerano la Rus' di Kiev la propria culla.");
  r(1066, "FR GB", "g", "La conquista normanna", "Guglielmo, duca di Normandia, vince a Hastings e diventa re d'Inghilterra. Il francese sarà per secoli la lingua della corte inglese.");
  r(1096, "FR IL TR IT DE SY", "g", "La prima crociata", "Cavalieri soprattutto francesi, tedeschi e italiani marciano verso la Terra Santa e conquistano Gerusalemme nel 1099.");
  r(1169, "GB IE", "d", "Gli Anglo-normanni in Irlanda", "Inizia la presenza inglese in Irlanda, che durerà più di sette secoli.");
  r(1206, "MN CN RU UA IR IQ PL HU", "g", "L'Impero mongolo", "Gengis Khan e i suoi successori creano il più grande impero contiguo della storia. Kiev cade nel 1240, Baghdad nel 1258.");
  r(1271, "IT CN", "s", "Marco Polo in Cina", "Il mercante veneziano parte per la corte di Kublai Khan. Il suo Milione farà sognare l'Europa per secoli.");
  r(1337, "FR GB", "g", "La guerra dei cent'anni", "Dal 1337 al 1453 Inghilterra e Francia si contendono il trono francese. Giovanna d'Arco guida la riscossa francese.");
  r(1386, "PT GB", "a", "L'alleanza più antica del mondo", "Con il Trattato di Windsor Portogallo e Inghilterra stringono un'alleanza che è ancora in vigore.");
  r(1442, "IT ES", "d", "Gli Aragonesi a Napoli", "Alfonso V d'Aragona conquista il Regno di Napoli: inizia la lunga presenza spagnola nel Sud Italia.");
  r(1453, "TR GR IT", "g", "La caduta di Costantinopoli", "Il sultano Maometto II conquista la capitale bizantina. Veneziani e Genovesi sono tra gli ultimi difensori.");

  /* Età moderna */
  r(1492, "ES MA", "g", "La presa di Granada", "I Re Cattolici conquistano l'ultimo regno musulmano della penisola iberica.");
  r(1494, "ES PT", "t", "Il Trattato di Tordesillas", "Spagna e Portogallo si dividono il mondo da esplorare con una linea nell'Atlantico. Per questo in Brasile si parla portoghese.");
  r(1494, "FR IT ES", "g", "Le guerre d'Italia", "Carlo VIII di Francia scende in Italia per conquistare Napoli. Per sessant'anni Francia e Spagna si combattono nella penisola.");
  r(1498, "PT IN", "s", "Vasco da Gama a Calicut", "Il navigatore portoghese raggiunge l'India circumnavigando l'Africa. Nel 1510 il Portogallo conquista Goa.");
  r(1500, "PT BR", "d", "Cabral arriva in Brasile", "Pedro Álvares Cabral prende possesso del Brasile per il Portogallo.");
  r(1519, "ES MX", "g", "Cortés conquista gli Aztechi", "Tra il 1519 e il 1521 Hernán Cortés, con migliaia di alleati indigeni, conquista Tenochtitlán. Nasce la Nuova Spagna.");
  r(1529, "TR AT", "g", "Il primo assedio di Vienna", "Solimano il Magnifico arriva alle porte di Vienna, ma deve ritirarsi.");
  r(1526, "TR HU", "g", "La battaglia di Mohács", "Gli Ottomani sconfiggono il re d'Ungheria, che muore in battaglia. Gran parte del paese resterà ottomana per 150 anni.");
  r(1532, "ES PE", "g", "Pizarro conquista gli Inca", "Francisco Pizarro cattura l'imperatore Atahualpa a Cajamarca. Il Perù diventa il cuore dell'impero spagnolo in Sud America.");
  r(1543, "PT JP", "s", "I Portoghesi in Giappone", "Mercanti portoghesi naufragano a Tanegashima e introducono gli archibugi. Seguono i missionari gesuiti.");
  r(1557, "PT CN", "s", "Macao portoghese", "La Cina concede ai Portoghesi di stabilirsi a Macao, che tornerà cinese solo nel 1999.");
  r(1559, "ES FR IT", "t", "La pace di Cateau-Cambrésis", "Finiscono le guerre d'Italia: la Spagna domina Milano, Napoli, la Sicilia e la Sardegna per un secolo e mezzo.");
  r(1568, "ES NL", "g", "La guerra degli ottant'anni", "Le Province Unite si ribellano alla Spagna. L'indipendenza dei Paesi Bassi sarà riconosciuta nel 1648.");
  r(1571, "TR IT ES", "g", "La battaglia di Lepanto", "La Lega Santa di Venezia, Spagna e Papato sconfigge la flotta ottomana nel golfo di Patrasso.");
  r(1580, "ES PT", "d", "L'Unione iberica", "Filippo II di Spagna diventa anche re del Portogallo. L'unione durerà fino al 1640.");
  r(1588, "ES GB", "g", "L'Invincibile Armata", "La grande flotta di Filippo II, partita per invadere l'Inghilterra di Elisabetta I, viene sconfitta e dispersa dalle tempeste.");
  r(1592, "JP KR CN", "g", "Il Giappone invade la Corea", "Toyotomi Hideyoshi invade la Corea per arrivare in Cina. L'ammiraglio coreano Yi Sun-sin e gli aiuti cinesi lo respingono.");
  r(1602, "NL ID", "d", "La Compagnia olandese delle Indie orientali", "Gli Olandesi fondano la VOC e prendono il controllo delle isole delle spezie. L'Indonesia resterà olandese per oltre tre secoli.");
  r(1608, "FR CA", "d", "Champlain fonda Québec", "Nasce la Nuova Francia. Per questo ancora oggi in Canada si parla francese.");
  r(1626, "NL US", "s", "Nuova Amsterdam", "Gli Olandesi acquistano Manhattan dai nativi e fondano Nuova Amsterdam, che nel 1664 diventerà la New York inglese.");
  r(1641, "NL JP", "s", "Gli Olandesi a Dejima", "Durante la chiusura del Giappone, gli Olandesi sono gli unici europei ammessi a commerciare, sull'isolotto di Dejima a Nagasaki.");
  r(1652, "NL ZA", "d", "Gli Olandesi al Capo", "Jan van Riebeeck fonda Città del Capo come scalo per le navi della VOC. Dai coloni olandesi nascono i Boeri.");
  r(1654, "UA RU", "t", "Il Trattato di Perejaslav", "I Cosacchi ucraini di Bohdan Chmel'nyc'kyj si mettono sotto la protezione dello zar di Mosca, in lotta contro la Polonia.");
  r(1683, "TR AT PL", "g", "Il secondo assedio di Vienna", "Il re polacco Giovanni III Sobieski guida la cavalleria che spezza l'assedio ottomano. Inizia il declino ottomano in Europa.");
  r(1689, "RU CN", "t", "Il Trattato di Nerčinsk", "Russia e Cina fissano per la prima volta il loro confine in Siberia.");
  r(1700, "RU SE", "g", "La grande guerra del Nord", "Pietro il Grande sconfigge Carlo XII di Svezia a Poltava (1709). La Russia diventa la potenza del Baltico.");
  r(1713, "ES GB", "t", "Gibilterra ai Britannici", "Con la pace di Utrecht la Spagna cede Gibilterra alla Gran Bretagna, che la controlla ancora oggi.");
  r(1756, "FR GB CA IN", "g", "La guerra dei sette anni", "Con la pace del 1763 la Francia perde il Canada e gran parte delle sue posizioni in India a favore della Gran Bretagna.");
  r(1757, "GB IN", "d", "La battaglia di Plassey", "La Compagnia britannica delle Indie orientali vince in Bengala e inizia la conquista dell'India.");
  r(1772, "PL RU AT DE", "d", "Le spartizioni della Polonia", "Russia, Prussia e Austria si dividono la Polonia in tre volte, fino a cancellarla dalla carta nel 1795.");
  r(1775, "US GB", "g", "La Rivoluzione americana", "Le tredici colonie si ribellano alla Gran Bretagna e dichiarano l'indipendenza nel 1776. La guerra finisce nel 1783.");
  r(1778, "FR US", "a", "La Francia aiuta l'indipendenza americana", "La Francia si allea con i ribelli americani. La flotta francese è decisiva nella vittoria di Yorktown (1781).");
  r(1788, "GB AU", "d", "La Prima flotta a Sydney", "Undici navi britanniche sbarcano a Sydney con circa 1.400 persone, molte delle quali detenuti. Inizia la colonizzazione dell'Australia.");

  /* Ottocento */
  r(1796, "FR IT AT", "g", "Napoleone in Italia", "La campagna d'Italia del giovane Bonaparte sconfigge gli Austriaci e crea repubbliche sorelle. Nel 1805 si incorona re d'Italia a Milano.");
  r(1798, "FR EG GB", "g", "Napoleone in Egitto", "La spedizione francese porta con sé scienziati: nasce l'egittologia e viene trovata la Stele di Rosetta. Nelson distrugge la flotta francese ad Abukir.");
  r(1801, "GB IE", "t", "L'Atto di Unione", "L'Irlanda viene unita alla Gran Bretagna nel Regno Unito.");
  r(1803, "FR US", "s", "L'acquisto della Louisiana", "Napoleone vende agli Stati Uniti un enorme territorio a ovest del Mississippi, raddoppiandone la superficie.");
  r(1805, "FR GB ES", "g", "Trafalgar e Waterloo", "Nelson distrugge la flotta franco-spagnola a Trafalgar (1805). Dieci anni dopo Wellington e i Prussiani sconfiggono Napoleone a Waterloo.");
  r(1808, "FR ES PT GB", "g", "La guerra d'indipendenza spagnola", "Napoleone invade la Spagna e il Portogallo. Guerriglia e truppe britanniche lo logorano per sei anni: Goya ne dipinge gli orrori.");
  r(1808, "PT BR", "s", "La corte portoghese a Rio", "In fuga da Napoleone, la famiglia reale portoghese si trasferisce in Brasile. Nel 1822 il Brasile diventa indipendente.");
  r(1809, "SE FI RU", "t", "La Finlandia passa alla Russia", "Dopo sei secoli sotto la Svezia, la Finlandia diventa un granducato dell'Impero russo.");
  r(1810, "ES MX AR CL CO PE VE BO", "g", "Le guerre d'indipendenza ispanoamericane", "Tra il 1810 e il 1825, guidate da Bolívar, San Martín e altri, le colonie spagnole del continente americano diventano indipendenti.");
  r(1812, "FR RU", "g", "La campagna di Russia", "Napoleone entra a Mosca con oltre mezzo milione di uomini, ma la ritirata nell'inverno russo distrugge la sua Grande Armée.");
  r(1812, "US GB CA", "g", "La guerra anglo-americana", "Stati Uniti e Regno Unito si combattono fino al 1815. I Britannici bruciano Washington, gli Americani falliscono l'invasione del Canada.");
  r(1815, "CH AT FR GB RU DE", "t", "Il Congresso di Vienna", "Le potenze ridisegnano l'Europa dopo Napoleone e riconoscono la neutralità perpetua della Svizzera.");
  r(1821, "GR TR GB FR RU", "g", "L'indipendenza greca", "I Greci si ribellano agli Ottomani. La vittoria navale anglo-franco-russa a Navarino (1827) apre la strada all'indipendenza nel 1830.");
  r(1830, "FR DZ", "d", "La Francia conquista l'Algeria", "Inizia una colonizzazione che durerà 132 anni.");
  r(1839, "GB CN", "g", "Le guerre dell'oppio", "Il Regno Unito impone alla Cina il commercio dell'oppio con le armi. Con il trattato di Nanchino (1842) ottiene Hong Kong.");
  r(1840, "GB NZ", "t", "Il Trattato di Waitangi", "Capi maori e Corona britannica firmano il trattato fondativo della Nuova Zelanda, ancora oggi al centro del dibattito sui diritti maori.");
  r(1845, "IE GB US", "m", "La grande carestia irlandese", "Una malattia della patata provoca circa un milione di morti. Un altro milione di Irlandesi emigra, soprattutto negli Stati Uniti.");
  r(1846, "US MX", "g", "La guerra messicano-statunitense", "Con la pace del 1848 il Messico perde circa metà del suo territorio, tra cui California, Nevada, Utah e gran parte di Arizona e Nuovo Messico.");
  r(1848, "IT AT", "g", "La prima guerra d'indipendenza", "Dopo le Cinque giornate di Milano il Piemonte attacca l'Austria, ma viene sconfitto a Custoza e Novara.");
  r(1853, "US JP", "s", "Il commodoro Perry apre il Giappone", "Le «navi nere» americane costringono il Giappone ad aprirsi al commercio dopo due secoli di isolamento.");
  r(1853, "RU TR GB FR IT", "g", "La guerra di Crimea", "Britannici, Francesi e Piemontesi si alleano con gli Ottomani contro la Russia. Cavour ottiene così un posto al tavolo delle grandi potenze.");
  r(1857, "GB IN", "g", "La rivolta dei sipahi", "I soldati indiani si ribellano alla Compagnia delle Indie. Dopo la repressione, l'India passa sotto il governo diretto della Corona britannica.");
  r(1859, "IT FR AT", "g", "La seconda guerra d'indipendenza", "Grazie all'alleanza con la Francia di Napoleone III, il Piemonte vince a Magenta e Solferino e ottiene la Lombardia. In cambio la Francia riceve Nizza e la Savoia.");
  r(1862, "FR MX AT", "g", "L'intervento francese in Messico", "Napoleone III mette sul trono messicano Massimiliano d'Asburgo, fucilato nel 1867. La vittoria messicana di Puebla si festeggia ogni 5 maggio.");
  r(1864, "PY BR AR UY", "g", "La guerra della Triplice alleanza", "Il Paraguay combatte contro Brasile, Argentina e Uruguay e perde gran parte della sua popolazione.");
  r(1866, "IT AT DE", "g", "La terza guerra d'indipendenza", "Alleata con la Prussia contro l'Austria, l'Italia ottiene il Veneto, nonostante le sconfitte di Custoza e Lissa.");
  r(1867, "RU US", "s", "L'acquisto dell'Alaska", "La Russia vende l'Alaska agli Stati Uniti per 7,2 milioni di dollari.");
  r(1869, "EG FR GB", "s", "Il canale di Suez", "Progettato da Ferdinand de Lesseps, collega il Mediterraneo al Mar Rosso. Nel 1875 il Regno Unito ne compra le quote egiziane.");
  r(1870, "FR DE", "g", "La guerra franco-prussiana", "La Prussia sconfigge Napoleone III a Sedan. L'Impero tedesco viene proclamato a Versailles nel 1871 e la Francia perde l'Alsazia-Lorena.");
  r(1877, "RU TR", "g", "La guerra russo-turca", "La Russia sconfigge gli Ottomani: Romania, Serbia e Montenegro diventano indipendenti e nasce la Bulgaria autonoma.");
  r(1879, "CL PE BO", "g", "La guerra del Pacifico", "Il Cile sconfigge Perù e Bolivia e conquista le regioni ricche di nitrati. La Bolivia perde l'accesso al mare.");
  r(1880, "IT US AR BR", "m", "La grande emigrazione italiana", "Tra il 1880 e il 1915 oltre 13 milioni di Italiani partono, soprattutto verso Stati Uniti, Argentina e Brasile.");
  r(1882, "IT DE AT", "a", "La Triplice alleanza", "Italia, Germania e Austria-Ungheria firmano un'alleanza difensiva. Nel 1915 l'Italia la abbandonerà per schierarsi con l'Intesa.");
  r(1887, "FR VN", "d", "L'Indocina francese", "Vietnam e Cambogia, poi il Laos, diventano colonie e protettorati francesi.");
  r(1892, "FR RU", "a", "L'alleanza franco-russa", "Francia e Russia si alleano per difendersi dalla Germania: è uno dei pilastri dei blocchi della Prima guerra mondiale.");
  r(1894, "JP CN KR", "g", "La prima guerra sino-giapponese", "Il Giappone sconfigge la Cina, ottiene Taiwan e allontana la Corea dall'influenza cinese.");
  r(1896, "IT ET", "g", "La battaglia di Adua", "L'esercito etiope di Menelik II sconfigge gli Italiani: l'Etiopia resta uno dei pochi paesi africani indipendenti.");
  r(1898, "ES US CU PH", "g", "La guerra ispano-americana", "Gli Stati Uniti sconfiggono la Spagna, che perde Cuba, Porto Rico e le Filippine.");
  r(1899, "GB ZA", "g", "La guerra anglo-boera", "Il Regno Unito combatte fino al 1902 contro le repubbliche boere per il controllo delle miniere d'oro e di diamanti.");

  /* Novecento */
  r(1903, "CO PA US", "c", "Panama si separa dalla Colombia", "Con l'appoggio degli Stati Uniti, Panama diventa indipendente. Gli Americani costruiscono il canale, aperto nel 1914 e restituito nel 1999.");
  r(1904, "FR GB", "a", "L'Entente cordiale", "Francia e Regno Unito, rivali da secoli, risolvono le loro dispute coloniali e si avvicinano contro la Germania.");
  r(1904, "RU JP", "g", "La guerra russo-giapponese", "Il Giappone sconfigge la Russia a Tsushima: è la prima vittoria moderna di una potenza asiatica su una europea.");
  r(1910, "JP KR", "d", "Il Giappone annette la Corea", "La Corea resta colonia giapponese fino al 1945.");
  r(1911, "IT TR LY", "g", "La guerra italo-turca", "L'Italia strappa la Libia e il Dodecaneso all'Impero ottomano.");
  r(1912, "FR MA ES", "d", "Il protettorato sul Marocco", "Il Marocco viene diviso tra Francia e Spagna. Tornerà indipendente nel 1956.");
  r(1914, "AT RS DE RU FR GB BE", "g", "Scoppia la Prima guerra mondiale", "Dopo l'attentato di Sarajevo l'Austria-Ungheria attacca la Serbia. In pochi giorni Germania, Russia, Francia e Regno Unito sono in guerra.");
  r(1915, "IT AT", "g", "L'Italia contro l'Austria", "Con il Patto di Londra l'Italia entra in guerra. Dopo l'Isonzo, Caporetto e il Piave, vince a Vittorio Veneto nel 1918.");
  r(1915, "AU NZ TR GB", "g", "Gallipoli", "Le truppe australiane e neozelandesi dell'ANZAC sbarcano nei Dardanelli e vengono respinte. Mustafa Kemal, il futuro Atatürk, si distingue nella difesa.");
  r(1915, "TR AM", "c", "Il genocidio armeno", "Nell'Impero ottomano circa un milione di Armeni muore in deportazioni e massacri.");
  r(1916, "TR SA GB", "g", "La rivolta araba", "Con l'aiuto britannico, raccontato da Lawrence d'Arabia, le tribù arabe si ribellano agli Ottomani.");
  r(1917, "US DE", "g", "Gli Stati Uniti nella Grande guerra", "La guerra sottomarina tedesca spinge gli Stati Uniti a entrare nel conflitto: è la svolta decisiva.");
  r(1917, "GB IL PS", "c", "La Dichiarazione Balfour", "Il Regno Unito si dice favorevole a un «focolare nazionale ebraico» in Palestina, dove dal 1920 governerà con un mandato.");
  r(1919, "DE FR GB US IT", "t", "Il Trattato di Versailles", "La Germania perde territori e colonie e deve pagare enormi riparazioni. Il malcontento aiuterà l'ascesa di Hitler.");
  r(1920, "PL RU", "g", "La guerra polacco-sovietica", "La Polonia ferma l'Armata rossa davanti a Varsavia e conserva l'indipendenza appena riconquistata.");
  r(1921, "GB IE", "t", "Il Trattato anglo-irlandese", "Nasce lo Stato libero d'Irlanda. L'Irlanda del Nord resta nel Regno Unito.");
  r(1923, "TR GR", "t", "Lo scambio di popolazioni", "Con il Trattato di Losanna circa 1,2 milioni di Greci e 400.000 Turchi musulmani sono costretti a cambiare paese.");
  r(1931, "JP CN", "g", "Il Giappone in Manciuria", "Il Giappone occupa la Manciuria. Nel 1937 inizia la guerra totale con la Cina, segnata dal massacro di Nanchino.");
  r(1932, "UA RU", "c", "L'Holodomor", "La carestia provocata dalle politiche di Stalin uccide milioni di Ucraini tra il 1932 e il 1933.");
  r(1935, "IT ET", "g", "L'invasione dell'Etiopia", "Mussolini conquista l'Etiopia usando anche gas tossici. Nel 1941 il paese viene liberato con l'aiuto britannico.");
  r(1936, "IT ES DE", "g", "La guerra civile spagnola", "L'Italia fascista e la Germania nazista inviano truppe e aerei a sostegno di Franco. I tedeschi bombardano Guernica.");
  r(1938, "DE AT", "d", "L'Anschluss", "La Germania di Hitler annette l'Austria.");
  r(1938, "DE CZ GB FR IT", "t", "Gli accordi di Monaco", "Regno Unito e Francia accettano che Hitler annetta i Sudeti cecoslovacchi, sperando di evitare la guerra.");
  r(1939, "DE RU PL", "t", "Il patto Molotov-Ribbentrop", "Germania e Unione Sovietica firmano un patto di non aggressione con un protocollo segreto per spartirsi la Polonia e l'Europa orientale.");
  r(1939, "DE PL GB FR", "g", "Inizia la Seconda guerra mondiale", "Il 1° settembre la Germania invade la Polonia. Regno Unito e Francia le dichiarano guerra.");
  r(1939, "RU FI", "g", "La guerra d'inverno", "L'Unione Sovietica attacca la Finlandia, che resiste a lungo ma deve cedere parte della Carelia.");
  r(1940, "DE FR NL BE", "g", "La Germania travolge l'Europa occidentale", "In sei settimane la Germania occupa Paesi Bassi, Belgio e Francia.");
  r(1940, "IT FR GB", "g", "L'Italia entra in guerra", "Il 10 giugno 1940 Mussolini dichiara guerra a Francia e Regno Unito.");
  r(1940, "IT GR", "g", "L'attacco alla Grecia", "Il 28 ottobre l'Italia attacca la Grecia, che risponde «Oxi», no, e respinge l'invasione. Nel 1941 interviene la Germania.");
  r(1940, "DE GB", "g", "La battaglia d'Inghilterra", "La Royal Air Force respinge gli attacchi della Luftwaffe e impedisce l'invasione tedesca.");
  r(1941, "DE RU", "g", "L'operazione Barbarossa", "La Germania invade l'Unione Sovietica. A Stalingrado (1942-1943) subisce la sconfitta che cambia il corso della guerra.");
  r(1941, "US JP", "g", "Pearl Harbor", "L'attacco giapponese alla flotta americana alle Hawaii porta gli Stati Uniti in guerra.");
  r(1941, "DE PL", "c", "La Shoah", "La Germania nazista stermina sei milioni di Ebrei. I principali campi di sterminio, come Auschwitz, sono nella Polonia occupata.");
  r(1943, "IT US GB DE", "g", "Dallo sbarco in Sicilia alla Liberazione", "Gli Alleati sbarcano in Sicilia a luglio. Dopo l'8 settembre la Germania occupa il Centro-Nord; la guerra in Italia finisce nell'aprile 1945.");
  r(1944, "US GB CA FR DE", "g", "Lo sbarco in Normandia", "Il 6 giugno gli Alleati sbarcano in Francia e liberano Parigi ad agosto.");
  r(1945, "US GB RU", "t", "La conferenza di Jalta", "Roosevelt, Churchill e Stalin decidono l'assetto del mondo del dopoguerra.");
  r(1945, "US JP", "g", "Hiroshima e Nagasaki", "Gli Stati Uniti sganciano due bombe atomiche. Il Giappone si arrende il 2 settembre 1945.");
  r(1945, "NL ID", "g", "L'indipendenza dell'Indonesia", "Sukarno proclama l'indipendenza. I Paesi Bassi la riconoscono nel 1949, dopo quattro anni di guerra.");
  r(1947, "IN PK GB", "t", "Indipendenza e partizione dell'India", "Il Regno Unito lascia l'India, divisa in India e Pakistan. La partizione provoca milioni di profughi e centinaia di migliaia di morti.");
  r(1947, "IN PK", "g", "Le guerre per il Kashmir", "India e Pakistan si combattono nel 1947, nel 1965, nel 1971 (che porta alla nascita del Bangladesh) e nel 1999.");
  r(1948, "IL PS EG JO SY IQ LB", "g", "La nascita di Israele e la Nakba", "Israele proclama l'indipendenza e i paesi arabi lo attaccano. Circa 700.000 Palestinesi fuggono o vengono espulsi: è la Nakba, la «catastrofe».");
  r(1948, "US RU DE GB FR", "c", "Il ponte aereo di Berlino", "I Sovietici bloccano Berlino Ovest. Per quasi un anno gli Alleati la riforniscono per via aerea.");
  r(1948, "US IT FR DE GB", "s", "Il Piano Marshall", "Gli Stati Uniti finanziano la ricostruzione dell'Europa occidentale.");
  r(1949, "US CA GB FR IT NL BE PT", "a", "Nasce la NATO", "Dodici paesi firmano a Washington il Patto atlantico, un'alleanza militare contro la minaccia sovietica.");
  r(1950, "KR US CN", "g", "La guerra di Corea", "La Corea del Nord invade il Sud. Intervengono gli Stati Uniti con l'ONU e la Cina. L'armistizio del 1953 lascia la penisola divisa.");
  r(1951, "FR DE IT BE NL", "t", "Nasce l'Europa unita", "Con la CECA (1951) e i Trattati di Roma (1957) sei paesi, tra cui Francia, Germania e Italia, avviano l'integrazione europea.");
  r(1953, "US GB IR", "c", "Il colpo di stato contro Mossadeq", "Servizi segreti americani e britannici rovesciano il premier iraniano che aveva nazionalizzato il petrolio.");
  r(1954, "FR VN", "g", "Dien Bien Phu", "I Vietnamiti di Ho Chi Minh sconfiggono i Francesi. Il Vietnam viene diviso in due.");
  r(1954, "FR DZ", "g", "La guerra d'Algeria", "Otto anni di guerra portano all'indipendenza dell'Algeria nel 1962.");
  r(1955, "IT DE", "m", "Gli Italiani in Germania", "Un accordo tra i due governi apre la strada a centinaia di migliaia di lavoratori italiani nelle fabbriche tedesche.");
  r(1956, "EG GB FR IL", "c", "La crisi di Suez", "Nasser nazionalizza il canale. Regno Unito, Francia e Israele attaccano l'Egitto, ma devono ritirarsi sotto pressione di Stati Uniti e Unione Sovietica.");
  r(1957, "RU US", "c", "La corsa allo spazio", "Lo Sputnik sovietico (1957) e Gagarin (1961) sorprendono l'America, che risponde portando l'uomo sulla Luna nel 1969.");
  r(1961, "DE TR", "m", "I lavoratori turchi in Germania", "Un accordo porta in Germania centinaia di migliaia di lavoratori turchi: oggi la comunità di origine turca conta circa tre milioni di persone.");
  r(1961, "US CU", "g", "La baia dei Porci", "Esuli cubani addestrati dalla CIA tentano di rovesciare Fidel Castro e falliscono. Segue un embargo che dura ancora.");
  r(1962, "US RU CU", "c", "La crisi dei missili di Cuba", "I missili sovietici a Cuba portano il mondo sull'orlo della guerra nucleare per tredici giorni.");
  r(1962, "IN CN", "g", "La guerra sino-indiana", "Cina e India si scontrano sull'Himalaya per i confini. La tensione si è riaccesa nel 2020 nella valle di Galwan.");
  r(1963, "FR DE", "t", "Il Trattato dell'Eliseo", "De Gaulle e Adenauer sanciscono la riconciliazione tra Francia e Germania, motore dell'Europa.");
  r(1965, "US VN", "g", "La guerra del Vietnam", "Gli Stati Uniti inviano truppe di terra per sostenere il Sud. Si ritirano nel 1973; nel 1975 il Vietnam viene riunificato dal Nord.");
  r(1965, "JP KR", "t", "La normalizzazione nippo-coreana", "Giappone e Corea del Sud stabiliscono relazioni diplomatiche vent'anni dopo la fine del dominio coloniale.");
  r(1967, "IL EG SY JO PS", "g", "La guerra dei sei giorni", "Israele occupa Sinai, Gaza, Cisgiordania, Gerusalemme Est e alture del Golan.");
  r(1969, "RU CN", "c", "Gli scontri sull'Ussuri", "Cina e Unione Sovietica, ex alleati comunisti, si scontrano al confine. Poco dopo la Cina si avvicina agli Stati Uniti.");
  r(1970, "DE PL", "t", "L'inginocchiamento di Brandt", "Il cancelliere tedesco si inginocchia davanti al monumento del ghetto di Varsavia e firma un trattato che riconosce i confini della Polonia.");
  r(1972, "US CN", "s", "Nixon in Cina", "Il presidente americano incontra Mao a Pechino. Le relazioni diplomatiche arriveranno nel 1979.");
  r(1972, "JP CN", "t", "Giappone e Cina riallacciano i rapporti", "I due paesi stabiliscono relazioni diplomatiche; il trattato di pace e amicizia segue nel 1978.");
  r(1973, "IL EG SY", "g", "La guerra del Kippur", "Egitto e Siria attaccano Israele nel giorno più sacro del calendario ebraico. I paesi arabi rispondono con l'embargo petrolifero.");
  r(1974, "TR GR CY", "c", "La divisione di Cipro", "Dopo un colpo di stato filo-greco la Turchia invade il nord dell'isola, che resta divisa ancora oggi.");
  r(1978, "US EG IL", "t", "Camp David", "Con la mediazione di Carter, Egitto e Israele firmano la pace (1979). Il Sinai torna all'Egitto.");
  r(1979, "IR US", "c", "La crisi degli ostaggi", "Dopo la rivoluzione islamica, studenti iraniani tengono in ostaggio 52 diplomatici americani per 444 giorni.");
  r(1979, "RU AF", "g", "L'invasione sovietica dell'Afghanistan", "Dieci anni di guerra contro i mujaheddin, sostenuti da Stati Uniti e Pakistan, logorano l'Unione Sovietica.");
  r(1979, "CN VN", "g", "La guerra sino-vietnamita", "La Cina attacca il Vietnam per punirlo dell'invasione della Cambogia. Il conflitto dura poche settimane.");
  r(1980, "IR IQ", "g", "La guerra Iran-Iraq", "Saddam Hussein attacca l'Iran. Otto anni di guerra e centinaia di migliaia di morti, senza vincitori.");
  r(1982, "GB AR", "g", "La guerra delle Falkland", "L'Argentina occupa le isole Malvine/Falkland. Il Regno Unito le riconquista in dieci settimane.");
  r(1987, "IL PS", "c", "La prima Intifada", "Rivolta palestinese nei territori occupati, che durerà fino ai primi anni Novanta.");
  r(1991, "US IQ KW GB SA FR", "g", "La guerra del Golfo", "Una coalizione guidata dagli Stati Uniti libera il Kuwait, invaso dall'Iraq nel 1990.");
  r(1991, "UA RU", "t", "La fine dell'Unione Sovietica", "L'Ucraina vota l'indipendenza con oltre il 90% dei voti. A dicembre l'URSS si dissolve.");
  r(1991, "BR AR UY PY", "s", "Nasce il Mercosur", "Brasile, Argentina, Uruguay e Paraguay creano un mercato comune sudamericano.");
  r(1993, "IL PS US", "t", "Gli accordi di Oslo", "Israele e l'OLP si riconoscono a vicenda. Nasce l'Autorità nazionale palestinese, ma la pace definitiva non arriva.");
  r(1994, "UA RU US GB", "t", "Il Memorandum di Budapest", "L'Ucraina rinuncia alle armi nucleari ex sovietiche. In cambio Russia, Stati Uniti e Regno Unito si impegnano a rispettarne i confini.");
  r(1994, "US MX CA", "s", "Il NAFTA", "Stati Uniti, Canada e Messico creano un'area di libero scambio. Dal 2020 è sostituita dall'accordo USMCA.");
  r(1997, "GB CN", "t", "Hong Kong torna alla Cina", "Dopo 156 anni il Regno Unito restituisce Hong Kong, con la formula «un paese, due sistemi».");
  r(1998, "GB IE", "t", "L'accordo del Venerdì santo", "Mette fine a trent'anni di violenze in Irlanda del Nord.");

  /* XXI secolo */
  r(2001, "US AF", "g", "La guerra in Afghanistan", "Dopo l'11 settembre gli Stati Uniti rovesciano il regime talebano. Dopo vent'anni si ritirano nel 2021 e i talebani tornano al potere.");
  r(2003, "US GB IQ", "g", "La guerra in Iraq", "Una coalizione guidata da Stati Uniti e Regno Unito rovescia Saddam Hussein. Seguono anni di guerra civile.");
  r(2008, "IT LY", "t", "Il trattato di amicizia Italia-Libia", "L'Italia si impegna a investire in Libia come risarcimento per il periodo coloniale.");
  r(2008, "RU GE", "g", "La guerra in Georgia", "In cinque giorni la Russia sconfigge la Georgia e riconosce l'indipendenza di Abcasia e Ossezia del Sud.");
  r(2014, "UA RU", "g", "La Crimea e il Donbass", "Dopo la rivoluzione di Maidan la Russia annette la Crimea e sostiene i separatisti armati nell'est dell'Ucraina.");
  r(2015, "IR US GB FR DE RU CN", "t", "L'accordo sul nucleare iraniano", "L'Iran limita il suo programma nucleare in cambio della fine delle sanzioni. Nel 2018 gli Stati Uniti si ritirano dall'accordo.");
  r(2015, "US CU", "t", "Il disgelo tra Stati Uniti e Cuba", "I due paesi riaprono le ambasciate dopo 54 anni. L'embargo però resta.");
  r(2022, "UA RU", "g", "L'invasione su larga scala", "Il 24 febbraio 2022 la Russia invade l'Ucraina. È la più grande guerra in Europa dalla Seconda guerra mondiale.");
  r(2023, "SA IR CN", "t", "Arabia Saudita e Iran riallacciano i rapporti", "Con la mediazione della Cina, le due potenze rivali del Golfo riaprono le ambasciate dopo sette anni.");
  r(2023, "IL PS", "g", "Il 7 ottobre e la guerra di Gaza", "L'attacco di Hamas uccide circa 1.200 persone in Israele. Segue una guerra a Gaza con decine di migliaia di morti palestinesi e una grave crisi umanitaria.");

  O.rel = R;

  /* nomi e aggettivi per riconoscere i paesi nei testi (senza accenti) */
  O.relAlias = {
    IT: "italia|italian\\w*|roma|roman[oiae]|venezia|venezian\\w*|genova|genoves\\w*|piemont\\w*|savoia|mussolini|garibaldi|cavour",
    FR: "francia|frances(?!c)\\w*|franchi|gallia|napoleon\\w*|bonaparte|parigi|normann\\w*|de gaulle",
    ES: "spagna|spagnol\\w*|castiglia|aragon\\w*|madrid|conquistador\\w*",
    PT: "portogallo|portoghes\\w*|lisbona",
    GB: "regno unito|inghilterra|ingles\\w*|britannic\\w*|britannia|gran bretagna|londra|scozia|scozzes\\w*|churchill",
    IE: "irlanda|irlandes\\w*",
    DE: "germania|tedesc\\w*|prussia|prussian\\w*|nazist\\w*|hitler|berlino|bismarck",
    NL: "paesi bassi|olanda|olandes\\w*|amsterdam",
    BE: "belgio|belga|belgi",
    CH: "svizzera|svizzer\\w*",
    AT: "austria|austriac\\w*|asburg\\w*|vienna|austro-ungaric\\w*",
    HU: "ungheria|ungheres\\w*",
    CZ: "cechia|cecoslovacc\\w*|praga|boemia",
    PL: "polonia|polacc\\w*|varsavia",
    RU: "russia|russ[oiae]|sovietic\\w*|urss|mosca|stalin|putin",
    UA: "ucraina|ucrain\\w*|kiev|kyiv",
    TR: "turchia|turc[oh]i?|turca|turche|ottoman\\w*|istanbul|costantinopoli|anatolia",
    GR: "grecia|grec[oaih]|greche|atene|ateniesi|sparta",
    SE: "svezia|svedes\\w*",
    FI: "finlandia|finlandes\\w*",
    RS: "serbia|serb[oiae]",
    EG: "egitto|egizi\\w*|egizian\\w*|faraon\\w*|cairo|cleopatra",
    MA: "marocco|marocchin\\w*",
    DZ: "algeria|algerin\\w*",
    TN: "tunisia|cartagin\\w*",
    LY: "libia|libic\\w*",
    ET: "etiopia|etiop\\w*|abissinia",
    NG: "nigeria",
    ZA: "sudafrica\\w*|boer\\w*",
    KE: "kenya",
    GH: "ghana",
    SA: "arabia saudita|saudit\\w*|la mecca",
    IR: "iran|iranian\\w*|persia|persian\\w*|teheran",
    IQ: "iraq|irachen\\w*|baghdad|babilon\\w*|mesopotamia",
    SY: "siria|sirian\\w*|damasco",
    LB: "libano|fenici\\w*",
    IL: "israele|israelian\\w*|gerusalemme",
    PS: "palestin\\w*|gaza|cisgiordania",
    AF: "afghanistan|afghan\\w*",
    IN: "india|delhi|moghul|gandhi|bengala",
    PK: "pakistan\\w*",
    CN: "cina|cines\\w*|pechino|mao",
    JP: "giappone|giappones\\w*|tokyo|samurai|shogun\\w*",
    KR: "corea(?! del nord)|corean\\w*|seul",
    KP: "corea del nord|nordcorean\\w*|pyongyang",
    VN: "vietnam|vietnamit\\w*|indocina",
    ID: "indonesia|indonesian\\w*|giava|batavia",
    TH: "thailandia|siam",
    MN: "mongol\\w*|gengis",
    AU: "australia|australian\\w*",
    NZ: "nuova zelanda|neozelandes\\w*|maori",
    US: "stati uniti|statunitens\\w*|washington",
    CA: "canada|canades\\w*|quebec",
    MX: "messico|messican\\w*|aztec\\w*",
    CU: "cuba|cuban\\w*|castro",
    BR: "brasile|brasilian\\w*",
    AR: "argentina|argentin[oi]|buenos aires|malvine|falkland",
    PE: "peru|peruvian\\w*|inca|cuzco",
    CL: "cile|cilen\\w*",
    CO: "colombia|colombian\\w*",
    VE: "venezuela",
    BO: "bolivia",
    PA: "panama"
  };
})(window.MENS);

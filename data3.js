/* Orbis: storia dei singoli paesi. Ogni tappa: [anno, titolo, descrizione] */
(function (O) {
  O.hist = {
    IT: { i: "Culla di Roma e del Rinascimento, per quattordici secoli l'Italia è stata divisa in tanti stati prima di unirsi nel 1861.", e: [
      [-800, "Etruschi, Greci e Italici", "La penisola è un mosaico di popoli: Etruschi in Toscana e Lazio, colonie greche al Sud (la Magna Grecia), Sanniti, Latini e molti altri."],
      [-753, "Nasce Roma", "Secondo la tradizione Romolo fonda Roma. Da monarchia diventa repubblica (509 a.C.) e conquista tutta la penisola entro il III secolo a.C."],
      [-27, "L'Impero romano", "Con Augusto l'Italia è il cuore di un impero che va dalla Britannia all'Egitto. Roma arriva a circa un milione di abitanti."],
      [476, "Fine dell'Impero d'Occidente", "Arrivano Ostrogoti, poi Bizantini e Longobardi (568). La penisola si divide e resterà frammentata fino all'Ottocento."],
      [1000, "Comuni e Repubbliche marinare", "Città come Milano, Firenze e Bologna si governano da sole. Venezia, Genova, Pisa e Amalfi dominano i commerci nel Mediterraneo."],
      [1450, "Il Rinascimento", "Firenze dei Medici, la Roma dei papi, Milano degli Sforza: Leonardo, Michelangelo e Raffaello rendono l'Italia il centro artistico d'Europa."],
      [1559, "Il dominio straniero", "Dopo le guerre d'Italia gran parte della penisola passa sotto la Spagna, poi nel Settecento sotto l'Austria. Restano indipendenti Venezia, il Papato, i Savoia."],
      [1861, "L'Unità d'Italia", "Con Cavour, Garibaldi e Vittorio Emanuele II nasce il Regno d'Italia. Venezia si aggiunge nel 1866, Roma nel 1870 e diventa capitale."],
      [1922, "Il fascismo e la guerra", "Mussolini instaura la dittatura e porta l'Italia nella Seconda guerra mondiale accanto a Hitler. Dal 1943 al 1945 la Resistenza combatte contro i nazifascisti."],
      [1946, "La Repubblica", "Il 2 giugno gli italiani scelgono la repubblica. Seguono il boom economico degli anni '50 e '60 e la fondazione della Comunità europea, di cui l'Italia è tra i sei paesi fondatori."]
    ] },
    FR: { i: "Dai Galli a Napoleone, la Francia è uno degli stati più antichi d'Europa e la patria della Rivoluzione del 1789.", e: [
      [-52, "La Gallia romana", "Giulio Cesare sconfigge Vercingetorige ad Alesia. La Gallia diventa romana e il latino darà origine al francese."],
      [486, "I Franchi di Clodoveo", "Il re franco Clodoveo unifica gran parte della Gallia e si converte al cattolicesimo. Il paese prenderà il nome dai Franchi."],
      [800, "Carlo Magno", "Il re dei Franchi viene incoronato imperatore e regna su gran parte dell'Europa occidentale."],
      [1337, "La guerra dei cent'anni", "Francia e Inghilterra combattono per oltre un secolo. Giovanna d'Arco guida la riscossa francese e viene bruciata sul rogo nel 1431."],
      [1643, "Luigi XIV, il Re Sole", "La monarchia assoluta raggiunge il suo apice: Luigi XIV regna per 72 anni e costruisce la reggia di Versailles."],
      [1789, "La Rivoluzione", "La presa della Bastiglia rovescia l'Antico regime. Nel 1792 nasce la Repubblica e nel 1793 il re Luigi XVI viene ghigliottinato."],
      [1804, "Napoleone", "Napoleone si fa imperatore, conquista mezza Europa e scrive il Codice civile, ancora alla base di molte leggi europee."],
      [1870, "La Terza Repubblica", "Dopo la sconfitta contro la Prussia nasce la repubblica che costruirà un vasto impero coloniale in Africa e in Asia."],
      [1940, "Occupazione e Liberazione", "La Germania occupa la Francia; il generale de Gaulle guida la Francia libera da Londra. Parigi è liberata nell'agosto 1944."],
      [1958, "La Quinta Repubblica", "De Gaulle fonda l'attuale repubblica presidenziale. Negli stessi anni finisce l'impero coloniale, con la dolorosa guerra d'Algeria (1954–1962)."]
    ] },
    ES: { i: "Crocevia tra Europa e Africa, la Spagna è stata romana, visigota, araba e poi il primo impero globale della storia.", e: [
      [-218, "La Hispania romana", "Durante la seconda guerra punica Roma sbarca nella penisola iberica. Dalla Spagna romana vengono imperatori come Traiano e Adriano."],
      [711, "Al-Andalus", "Arabi e Berberi conquistano quasi tutta la penisola. Cordova diventa una delle città più grandi e colte d'Europa."],
      [1492, "Fine della Reconquista", "Ferdinando d'Aragona e Isabella di Castiglia conquistano Granada, l'ultimo regno musulmano. Nello stesso anno finanziano il viaggio di Colombo e cacciano gli ebrei."],
      [1519, "L'impero dove non tramonta il sole", "Con Carlo V e Filippo II la Spagna controlla gran parte delle Americhe, le Filippine e mezza Europa. È il Siglo de Oro di Cervantes e Velázquez."],
      [1588, "L'Invencible Armada", "La flotta spagnola fallisce l'invasione dell'Inghilterra. Nel Seicento inizia un lento declino."],
      [1810, "Perdita delle colonie", "Tra il 1810 e il 1825 quasi tutta l'America Latina diventa indipendente. Nel 1898 la Spagna perde anche Cuba e le Filippine."],
      [1936, "La guerra civile", "Repubblicani e nazionalisti si combattono per tre anni. Vince il generale Franco, che governa da dittatore fino alla morte, nel 1975."],
      [1978, "La democrazia", "Con re Juan Carlos e la Costituzione del 1978 la Spagna torna democratica. Nel 1986 entra nella Comunità europea."]
    ] },
    PT: { i: "Piccolo paese affacciato sull'Atlantico, il Portogallo aprì le grandi rotte oceaniche e creò un impero su quattro continenti.", e: [
      [1139, "Nasce il regno", "Afonso Henriques si proclama re del Portogallo, indipendente dal regno di León. I confini attuali sono tra i più antichi d'Europa."],
      [1415, "Enrico il Navigatore", "La conquista di Ceuta apre l'epoca delle esplorazioni. Le caravelle portoghesi scendono lungo le coste africane."],
      [1498, "La rotta per l'India", "Vasco da Gama raggiunge l'India. Nel 1500 Cabral arriva in Brasile: nasce un impero commerciale dalle Americhe a Macao."],
      [1580, "Unione con la Spagna", "Per sessant'anni il Portogallo è unito alla corona spagnola. Recupera l'indipendenza nel 1640."],
      [1755, "Il terremoto di Lisbona", "Un terremoto, uno tsunami e gli incendi distruggono la capitale. Il marchese di Pombal la ricostruisce con criteri antisismici moderni."],
      [1822, "Indipendenza del Brasile", "Il Brasile, la colonia più ricca, si separa dal Portogallo."],
      [1926, "La dittatura di Salazar", "L'Estado Novo dura quasi cinquant'anni, con lunghe guerre coloniali in Angola, Mozambico e Guinea."],
      [1974, "La Rivoluzione dei garofani", "Un colpo di stato quasi senza spargimento di sangue riporta la democrazia. Le colonie africane diventano indipendenti."]
    ] },
    GB: { i: "Un'isola che ha dato al mondo il parlamentarismo, la rivoluzione industriale e il più grande impero della storia.", e: [
      [43, "La Britannia romana", "L'imperatore Claudio conquista l'isola. Adriano costruisce il suo vallo per difendere il confine con la Caledonia (Scozia)."],
      [450, "Angli e Sassoni", "Dopo la partenza dei Romani arrivano popoli germanici che fondano i regni anglosassoni. Da 'Angli' viene il nome England."],
      [1066, "La conquista normanna", "Guglielmo di Normandia vince a Hastings. Il francese dei Normanni si mescola all'inglese antico."],
      [1215, "La Magna Carta", "Re Giovanni accetta limiti al proprio potere: è l'inizio della tradizione parlamentare inglese."],
      [1588, "Elisabetta I e l'Armada", "L'Inghilterra sconfigge la flotta spagnola. È l'epoca di Shakespeare e delle prime colonie."],
      [1707, "Nasce la Gran Bretagna", "Inghilterra e Scozia si uniscono in un unico regno. Nel 1801 si aggiunge l'Irlanda."],
      [1760, "La rivoluzione industriale", "Macchine a vapore, ferrovie e fabbriche: la Gran Bretagna diventa 'l'officina del mondo'."],
      [1900, "L'impero più grande della storia", "Al suo apice l'impero britannico governa circa un quarto delle terre emerse e della popolazione mondiale."],
      [1940, "Churchill e la Battaglia d'Inghilterra", "Rimasta sola contro la Germania nazista, la Gran Bretagna resiste ai bombardamenti grazie alla RAF."],
      [2020, "La Brexit", "Dopo il referendum del 2016 il Regno Unito lascia l'Unione europea il 31 gennaio 2020."]
    ] },
    IE: { i: "Isola di monaci e poeti, l'Irlanda ha conquistato l'indipendenza dopo secoli di dominio inglese.", e: [
      [432, "San Patrizio", "Secondo la tradizione San Patrizio porta il cristianesimo. I monasteri irlandesi custodiscono la cultura latina durante l'alto Medioevo."],
      [1169, "Arrivano i Normanni", "Inizia la lunga presenza inglese sull'isola."],
      [1845, "La Grande carestia", "Una malattia della patata provoca circa un milione di morti; oltre un milione di persone emigra, soprattutto negli Stati Uniti."],
      [1916, "La Rivolta di Pasqua", "A Dublino i nazionalisti proclamano la repubblica. La rivolta è repressa, ma segna l'inizio della lotta per l'indipendenza."],
      [1922, "Lo Stato libero d'Irlanda", "Dopo la guerra d'indipendenza nasce lo stato irlandese; l'Irlanda del Nord resta al Regno Unito. Nel 1949 diventa repubblica."],
      [1998, "L'accordo del Venerdì santo", "Finisce il conflitto nordirlandese (i 'Troubles'), che dal 1968 aveva causato oltre 3500 morti."]
    ] },
    DE: { i: "Per secoli un mosaico di principati sotto il Sacro Romano Impero, la Germania si è unita solo nel 1871 e di nuovo nel 1990.", e: [
      [9, "Teutoburgo", "Le tribù germaniche di Arminio distruggono tre legioni romane: il Reno resterà il confine dell'impero."],
      [962, "Il Sacro Romano Impero", "Ottone I viene incoronato imperatore. L'impero, una confederazione di centinaia di stati, durerà fino al 1806."],
      [1517, "La Riforma protestante", "Lutero a Wittenberg dà inizio alla Riforma. Seguono guerre di religione, fino alla devastante guerra dei trent'anni (1618–1648)."],
      [1871, "L'Impero tedesco", "Bismarck unifica la Germania sotto la Prussia. Il paese diventa in pochi decenni una potenza industriale."],
      [1918, "Sconfitta e Repubblica di Weimar", "Dopo la Prima guerra mondiale nasce una fragile democrazia, colpita da iperinflazione e crisi del 1929."],
      [1933, "Il nazismo", "Hitler prende il potere, scatena la Seconda guerra mondiale e organizza la Shoah, lo sterminio di sei milioni di ebrei."],
      [1949, "Due Germanie", "Il paese è diviso tra Repubblica federale (Ovest) e Repubblica democratica (Est, comunista). Nel 1961 sorge il Muro di Berlino."],
      [1990, "La riunificazione", "Dopo la caduta del Muro (1989), il 3 ottobre 1990 la Germania torna unita. Oggi è la prima economia europea."]
    ] },
    NL: { i: "Strappati al mare e alla Spagna, i Paesi Bassi divennero nel Seicento la potenza commerciale più ricca del mondo.", e: [
      [1568, "La rivolta contro la Spagna", "Guidate da Guglielmo d'Orange, le province del Nord si ribellano a Filippo II. L'indipendenza è riconosciuta nel 1648."],
      [1602, "La Compagnia delle Indie orientali", "Nasce la VOC, considerata la prima multinazionale della storia: commerci di spezie dall'Indonesia al Giappone."],
      [1650, "Il secolo d'oro", "Amsterdam è il centro finanziario del mondo. Rembrandt e Vermeer dipingono i loro capolavori."],
      [1815, "Il Regno dei Paesi Bassi", "Dopo Napoleone nasce il regno, che comprende anche il Belgio fino al 1830."],
      [1953, "L'alluvione e il Piano Delta", "Una tempesta nel Mare del Nord provoca oltre 1800 morti. Il paese costruisce il sistema di dighe più avanzato del mondo."]
    ] },
    GR: { i: "Patria della democrazia, della filosofia e delle Olimpiadi, la Grecia moderna è nata nel 1830 dopo quasi quattro secoli di dominio ottomano.", e: [
      [-1600, "Minoici e Micenei", "A Creta fiorisce la civiltà minoica, sul continente quella micenea, il mondo degli eroi di Omero."],
      [-508, "La democrazia ateniese", "Clistene introduce ad Atene il governo del popolo. Nel V secolo vivono Pericle, Socrate, Sofocle e Fidia."],
      [-336, "Alessandro Magno", "Il re macedone porta la cultura greca fino all'India. Nasce il mondo ellenistico."],
      [-146, "La Grecia romana", "Roma conquista la Grecia, ma ne adotta la cultura: 'la Grecia conquistata conquistò il fiero vincitore', scrisse Orazio."],
      [330, "L'Impero bizantino", "Per mille anni il mondo greco è il cuore dell'Impero romano d'Oriente, con capitale Costantinopoli."],
      [1453, "Il dominio ottomano", "Con la caduta di Costantinopoli la Grecia passa agli Ottomani per quasi quattro secoli."],
      [1821, "La guerra d'indipendenza", "La rivolta, sostenuta da volontari europei come Lord Byron, porta alla nascita del Regno di Grecia nel 1830."],
      [1974, "La Terza Repubblica", "Finisce la dittatura dei colonnelli. Nel 1981 la Grecia entra nella Comunità europea."]
    ] },
    PL: { i: "Grande regno nel Cinquecento, cancellata dalle mappe per 123 anni, la Polonia è risorta più volte.", e: [
      [966, "Il battesimo di Mieszko I", "Il primo sovrano storico della Polonia si converte al cristianesimo: è considerata la nascita dello stato polacco."],
      [1569, "La Confederazione polacco-lituana", "Polonia e Lituania si uniscono in uno degli stati più grandi d'Europa, con un re eletto dalla nobiltà."],
      [1795, "Le spartizioni", "Russia, Prussia e Austria si dividono la Polonia, che scompare dalle carte geografiche fino al 1918."],
      [1918, "La rinascita", "Dopo la Prima guerra mondiale la Polonia torna indipendente."],
      [1939, "L'invasione e la Shoah", "Il 1° settembre la Germania invade la Polonia. Durante l'occupazione muoiono circa sei milioni di cittadini polacchi; ad Auschwitz e negli altri campi i nazisti sterminano gli ebrei d'Europa."],
      [1980, "Solidarność", "Il sindacato libero di Lech Wałęsa sfida il regime comunista. Nel 1989 la Polonia è la prima del blocco sovietico a tenere elezioni semi-libere."]
    ] },
    RU: { i: "Dalla Rus' di Kiev all'URSS, la Russia è diventata in mille anni il paese più grande del mondo.", e: [
      [882, "La Rus' di Kiev", "Principi di origine variaga fondano uno stato con capitale Kiev. Nel 988 Vladimir si converte al cristianesimo ortodosso."],
      [1240, "I Mongoli", "L'invasione mongola distrugge Kiev. Per due secoli i principati russi pagano tributo all'Orda d'oro."],
      [1547, "Ivan il Terribile, primo zar", "Mosca diventa il centro di un nuovo stato che si espande verso la Siberia."],
      [1703, "Pietro il Grande e San Pietroburgo", "Lo zar modernizza il paese sul modello europeo e fonda una nuova capitale sul Baltico."],
      [1812, "La campagna di Napoleone", "L'esercito francese arriva a Mosca, ma l'inverno e la resistenza russa lo costringono a una ritirata disastrosa."],
      [1917, "La Rivoluzione", "Cade lo zar e i bolscevichi di Lenin prendono il potere. Nel 1922 nasce l'Unione Sovietica."],
      [1941, "La Grande guerra patriottica", "L'URSS respinge l'invasione nazista al prezzo di circa 27 milioni di morti. Stalingrado (1943) è la svolta della guerra."],
      [1957, "La corsa allo spazio", "Lo Sputnik (1957) e Gagarin (1961) portano i sovietici per primi nello spazio. È il pieno della guerra fredda con gli Stati Uniti."],
      [1991, "La Federazione Russa", "L'URSS si dissolve e la Russia diventa uno stato indipendente. Dal 2000 il paese è guidato da Vladimir Putin."]
    ] },
    UA: { i: "Culla della Rus' di Kiev e granaio d'Europa, l'Ucraina è indipendente dal 1991.", e: [
      [882, "La Rus' di Kiev", "Kiev diventa la capitale del primo grande stato slavo orientale, da cui discendono Ucraina, Bielorussia e Russia."],
      [1648, "I cosacchi", "Il condottiero Bohdan Chmel'nyc'kyj guida la rivolta dei cosacchi contro la Polonia. In seguito il territorio finirà sotto l'impero russo."],
      [1932, "L'Holodomor", "La carestia provocata dalle politiche di Stalin uccide milioni di ucraini."],
      [1986, "Černobyl'", "L'esplosione di un reattore della centrale nucleare provoca il peggior disastro nucleare della storia."],
      [1991, "L'indipendenza", "Con la dissoluzione dell'URSS l'Ucraina diventa indipendente."],
      [2014, "Crimea e Donbas", "Dopo la rivoluzione di Maidan la Russia annette la Crimea e sostiene i separatisti nell'est del paese."],
      [2022, "L'invasione russa", "Il 24 febbraio la Russia lancia un'invasione su larga scala. La guerra è ancora in corso."]
    ] },
    TR: { i: "Ponte tra Europa e Asia, l'Anatolia ha visto Ittiti, Greci, Romani, Bizantini e Ottomani prima della repubblica di Atatürk.", e: [
      [-9500, "Göbekli Tepe", "Cacciatori-raccoglitori costruiscono il più antico complesso monumentale conosciuto."],
      [-1600, "Gli Ittiti", "In Anatolia nasce un grande impero che contende la Siria all'Egitto. Troia sorge sulla costa egea."],
      [330, "Costantinopoli", "La città di Costantino diventa capitale dell'impero romano d'Oriente per oltre mille anni."],
      [1071, "Arrivano i Turchi", "I Turchi selgiuchidi vincono i Bizantini a Manzicerta e si stabiliscono in Anatolia."],
      [1453, "L'Impero ottomano", "Maometto II conquista Costantinopoli. Sotto Solimano il Magnifico (1520–1566) l'impero arriva da Vienna al Golfo Persico."],
      [1923, "La Repubblica di Atatürk", "Dopo la Prima guerra mondiale Mustafa Kemal fonda la Turchia moderna: stato laico, alfabeto latino, voto alle donne (1934)."]
    ] },
    SE: { i: "Terra di Vichinghi, potenza militare nel Seicento, la Svezia è diventata un modello di stato sociale.", e: [
      [800, "I Vichinghi svedesi", "I Variaghi navigano lungo i fiumi russi fino a Costantinopoli e Baghdad."],
      [1523, "Gustavo Vasa", "La Svezia lascia l'Unione di Kalmar con la Danimarca e diventa un regno indipendente e protestante."],
      [1630, "La grande potenza", "Con Gustavo II Adolfo la Svezia domina il Baltico e interviene nella guerra dei trent'anni."],
      [1814, "La lunga pace", "Dall'ultima guerra, contro la Norvegia, la Svezia non combatte più conflitti: oltre duecento anni di pace."],
      [1901, "I premi Nobel", "Vengono assegnati i primi premi Nobel, voluti da Alfred Nobel, l'inventore della dinamite."],
      [2024, "L'ingresso nella NATO", "Dopo l'invasione russa dell'Ucraina la Svezia abbandona la neutralità ed entra nell'Alleanza atlantica."]
    ] },
    EG: { i: "Una delle prime civiltà della storia, l'Egitto ha avuto faraoni per tremila anni, poi Greci, Romani, Arabi, Ottomani e Britannici.", e: [
      [-3100, "L'unificazione", "Il re Narmer unisce Alto e Basso Egitto. Inizia l'epoca dei faraoni."],
      [-2560, "Le piramidi", "Nell'Antico Regno si costruiscono le piramidi di Giza e la Sfinge."],
      [-1279, "Il Nuovo Regno", "Con faraoni come Hatshepsut, Thutmose III e Ramses II l'Egitto diventa un impero dalla Nubia alla Siria."],
      [-332, "Alessandro e i Tolomei", "Alessandro Magno conquista l'Egitto e fonda Alessandria, con la sua celebre biblioteca. L'ultima regina tolemaica è Cleopatra."],
      [-30, "La provincia romana", "Dopo la morte di Cleopatra l'Egitto diventa il granaio di Roma."],
      [641, "La conquista araba", "Gli Arabi conquistano l'Egitto, che diventa arabo e in gran parte musulmano. Il Cairo, fondato nel 969, diventa una grande capitale."],
      [1517, "Gli Ottomani", "L'Egitto passa all'Impero ottomano, pur restando a lungo semi-autonomo."],
      [1869, "Il canale di Suez", "L'apertura del canale aumenta l'importanza strategica del paese, che nel 1882 finisce sotto controllo britannico."],
      [1952, "La rivoluzione di Nasser", "Gli Ufficiali liberi rovesciano il re. Nasser nazionalizza il canale di Suez (1956) e diventa leader del mondo arabo."],
      [2011, "La rivoluzione di piazza Tahrir", "Le proteste della Primavera araba costringono Mubarak, al potere da trent'anni, alle dimissioni."]
    ] },
    MA: { i: "Regno tra Africa, Europa e mondo arabo, il Marocco ha una monarchia che risale al Seicento.", e: [
      [-40, "La Mauretania", "Il regno berbero di Mauretania diventa provincia romana. Volubilis è la sua città più importante."],
      [788, "La dinastia degli Idrisidi", "Idris I fonda il primo stato musulmano marocchino; Fès diventa un grande centro religioso e culturale."],
      [1060, "Almoravidi e Almohadi", "Dinastie berbere creano imperi dal Sahara alla Spagna. Marrakech viene fondata intorno al 1070."],
      [1666, "La dinastia alawita", "Sale al trono la dinastia che regna ancora oggi."],
      [1912, "Il protettorato", "Il paese viene diviso tra Francia e Spagna."],
      [1956, "L'indipendenza", "Il Marocco torna indipendente con il re Mohammed V."]
    ] },
    ET: { i: "Uno degli stati più antichi del mondo, l'Etiopia è l'unico paese africano mai colonizzato stabilmente.", e: [
      [-3200000, "Lucy", "Nella regione di Afar è stata trovata Lucy, un australopiteco di 3,2 milioni di anni: l'Etiopia è una delle culle dell'umanità."],
      [100, "Il regno di Aksum", "Aksum controlla il commercio tra Roma, Arabia e India, conia monete proprie ed erige obelischi giganteschi."],
      [350, "Il cristianesimo", "Il re Ezana si converte: la Chiesa ortodossa etiope è tra le più antiche del mondo."],
      [1200, "Le chiese di Lalibela", "Il re Lalibela fa scavare nella roccia undici chiese monolitiche."],
      [1896, "La battaglia di Adua", "Menelik II sconfigge l'esercito italiano: l'Etiopia resta indipendente."],
      [1936, "L'occupazione italiana", "L'Italia fascista invade il paese, ma l'occupazione finisce nel 1941. L'imperatore Hailé Selassié torna sul trono."],
      [1974, "La fine dell'impero", "Un regime militare comunista, il Derg, depone l'imperatore. Seguono carestie e guerre; l'Eritrea diventa indipendente nel 1993."]
    ] },
    NG: { i: "Il paese più popoloso dell'Africa nasce nel 1914 dall'unione di regioni con storie, lingue e religioni molto diverse.", e: [
      [-500, "La cultura Nok", "Gli artigiani Nok realizzano le più antiche sculture in terracotta dell'Africa subsahariana e lavorano il ferro."],
      [1100, "Ife e il regno del Benin", "Gli Yoruba di Ife creano teste in bronzo di straordinario realismo; il regno del Benin diventa famoso per i suoi bronzi."],
      [1804, "Il califfato di Sokoto", "Nel Nord il leader religioso Usman dan Fodio fonda uno dei più grandi stati africani dell'Ottocento."],
      [1914, "La colonia britannica", "I Britannici uniscono Nord e Sud in un'unica colonia chiamata Nigeria."],
      [1960, "L'indipendenza", "La Nigeria diventa indipendente il 1° ottobre."],
      [1967, "La guerra del Biafra", "La secessione del Sud-est provoca una guerra civile e una carestia con oltre un milione di morti."],
      [1999, "Il ritorno della democrazia", "Dopo decenni di colpi di stato e regimi militari si torna a elezioni civili."]
    ] },
    ZA: { i: "Dalle prime tracce dell'umanità all'apartheid, il Sudafrica è oggi la 'nazione arcobaleno' di Mandela.", e: [
      [-2000000, "La Culla dell'umanità", "Nelle grotte di Sterkfontein sono stati trovati fossili di ominidi di oltre due milioni di anni."],
      [1652, "La colonia del Capo", "La Compagnia olandese delle Indie fonda Città del Capo come stazione di rifornimento. I coloni diventeranno i Boeri (Afrikaner)."],
      [1806, "Arrivano i Britannici", "Il Capo passa alla Gran Bretagna. I Boeri migrano verso l'interno nel 'Grande Trek'."],
      [1886, "Oro e diamanti", "La scoperta dell'oro nel Witwatersrand fa nascere Johannesburg. Seguono le guerre anglo-boere (1899–1902)."],
      [1948, "L'apartheid", "Il governo istituisce la segregazione razziale per legge: i neri perdono diritti politici e sono costretti in zone separate."],
      [1994, "La democrazia", "Dopo la liberazione di Mandela nel 1990, le prime elezioni libere lo portano alla presidenza."]
    ] },
    KE: { i: "Terra di antichissimi fossili umani e di città swahili sulla costa, il Kenya è indipendente dal 1963.", e: [
      [-1600000, "Il ragazzo del Turkana", "Sulle rive del lago Turkana è stato trovato uno degli scheletri di Homo erectus più completi mai scoperti."],
      [1000, "Le città swahili", "Sulla costa fioriscono porti come Mombasa e Malindi, che commerciano con Arabia, India e Cina."],
      [1895, "L'Africa orientale britannica", "Il territorio diventa un protettorato britannico; i coloni si prendono le terre migliori degli altopiani."],
      [1952, "La rivolta dei Mau Mau", "Una ribellione armata contro il dominio coloniale viene repressa duramente, ma accelera la fine della colonia."],
      [1963, "L'indipendenza", "Il Kenya diventa indipendente con Jomo Kenyatta come primo leader."]
    ] },
    GH: { i: "Erede del nome di un antico impero, il Ghana è stato il primo paese dell'Africa subsahariana a liberarsi dal colonialismo.", e: [
      [1670, "L'impero Ashanti", "Gli Ashanti creano un potente regno basato sull'oro; il Trono d'oro ne è il simbolo sacro."],
      [1482, "La Costa d'Oro", "I Portoghesi costruiscono il castello di Elmina. La costa diventa centrale nel commercio di oro e poi di schiavi."],
      [1874, "La colonia britannica", "La Gran Bretagna crea la colonia della Costa d'Oro e conquista gli Ashanti nel 1901."],
      [1957, "L'indipendenza", "Kwame Nkrumah guida il paese all'indipendenza e lo chiama Ghana, come l'antico impero dell'Africa occidentale."]
    ] },
    SA: { i: "Culla dell'Islam, la penisola arabica è diventata uno stato unito solo nel 1932, poi trasformato dal petrolio.", e: [
      [570, "Nascita di Maometto", "Il profeta dell'Islam nasce alla Mecca; nel 622 si trasferisce a Medina."],
      [632, "L'espansione dell'Islam", "Alla morte di Maometto la penisola è unita sotto l'Islam, che in un secolo si diffonde dalla Spagna all'India."],
      [1744, "L'alleanza saudita-wahhabita", "Il capo locale Muhammad ibn Saud si allea con il predicatore Muhammad ibn Abd al-Wahhab: nasce il primo stato saudita."],
      [1932, "Il regno dell'Arabia Saudita", "Abd al-Aziz ibn Saud unifica la penisola e proclama il regno."],
      [1938, "Il petrolio", "La scoperta di enormi giacimenti trasforma il paese in uno dei più ricchi al mondo."]
    ] },
    IR: { i: "L'antica Persia è una delle civiltà più antiche e continue della storia, oggi repubblica islamica.", e: [
      [-550, "L'impero achemenide", "Ciro il Grande crea il più vasto impero dell'antichità. Dario costruisce Persepoli."],
      [-330, "Alessandro Magno", "Alessandro sconfigge Dario III e conquista la Persia."],
      [224, "I Sasanidi", "Un nuovo impero persiano rivaleggia con Roma e Bisanzio per quattro secoli."],
      [651, "La conquista araba", "La Persia diventa musulmana ma conserva la sua lingua: il persiano produrrà poeti come Firdusi, Hafez e Rumi."],
      [1501, "I Safavidi", "Lo sciismo diventa religione di stato. Isfahan, la capitale, è una delle città più belle del mondo."],
      [1979, "La rivoluzione islamica", "Lo scià viene rovesciato e l'ayatollah Khomeini fonda la Repubblica islamica. Segue la lunga guerra con l'Iraq (1980–1988)."]
    ] },
    IQ: { i: "La Mesopotamia, tra Tigri ed Eufrate, è il luogo dove sono nate le città, la scrittura e le leggi scritte.", e: [
      [-3200, "Sumeri e scrittura", "A Uruk e Ur i Sumeri creano le prime città e la scrittura cuneiforme."],
      [-1754, "Babilonia", "Il re Hammurabi fa di Babilonia una grande capitale e scrive il suo codice di leggi."],
      [-605, "Nabucodonosor II", "Babilonia vive il suo massimo splendore: la Porta di Ishtar, i leggendari Giardini pensili."],
      [762, "Baghdad abbaside", "La nuova capitale del califfato diventa la città più grande e colta del mondo."],
      [1258, "La distruzione mongola", "I Mongoli saccheggiano Baghdad. In seguito il territorio sarà a lungo ottomano."],
      [1932, "L'indipendenza", "Dopo il mandato britannico l'Iraq diventa un regno indipendente, poi repubblica nel 1958."],
      [2003, "La guerra e la caduta di Saddam", "Un'invasione guidata dagli Stati Uniti rovescia Saddam Hussein. Seguono anni di violenze e la guerra contro l'ISIS."]
    ] },
    IL: { i: "Terra sacra per tre religioni, Israele è nato nel 1948 in un territorio conteso con i palestinesi.", e: [
      [-1000, "Il regno di Davide", "Secondo la Bibbia Davide fa di Gerusalemme la capitale; Salomone vi costruisce il Tempio."],
      [70, "La distruzione del Tempio", "I Romani distruggono il Secondo Tempio dopo una rivolta. Inizia la diaspora ebraica."],
      [1517, "Il dominio ottomano", "La regione fa parte dell'Impero ottomano per quattro secoli."],
      [1917, "Il mandato britannico", "La Gran Bretagna promette un 'focolare nazionale' per gli ebrei (dichiarazione Balfour) e governa la Palestina fino al 1948."],
      [1948, "La nascita di Israele", "Lo stato viene proclamato il 14 maggio. Nella guerra che segue centinaia di migliaia di palestinesi perdono le loro case (la Nakba)."],
      [1967, "La guerra dei sei giorni", "Israele occupa Cisgiordania, Gaza, Gerusalemme Est, Golan e Sinai (restituito all'Egitto nel 1982)."],
      [2023, "La guerra di Gaza", "Dopo l'attacco di Hamas del 7 ottobre, in cui muoiono circa 1200 persone in Israele, inizia una guerra che causa decine di migliaia di morti a Gaza."]
    ] },
    IN: { i: "Una delle civiltà più antiche del mondo, l'India è stata patria di grandi imperi e di quattro religioni, prima di diventare la democrazia più popolosa della Terra.", e: [
      [-2600, "La civiltà dell'Indo", "Città come Harappa e Mohenjo-daro hanno strade a griglia e fognature."],
      [-1500, "L'età vedica", "Si compongono i Veda, i testi sacri dell'induismo, e si sviluppa il sanscrito."],
      [-480, "Buddha e Mahavira", "Nascono il buddhismo e il giainismo, nella pianura del Gange."],
      [-268, "Ashoka", "L'imperatore Maurya unifica quasi tutto il subcontinente e diffonde il buddhismo."],
      [320, "L'età d'oro Gupta", "Matematici indiani sviluppano il sistema decimale e lo zero; Aryabhata calcola con precisione il pi greco."],
      [1526, "L'impero Moghul", "Babur fonda l'impero; con Akbar e Shah Jahan l'India è tra i paesi più ricchi del mondo. Si costruisce il Taj Mahal."],
      [1757, "La Compagnia delle Indie", "Con la battaglia di Plassey la Compagnia britannica delle Indie orientali inizia a conquistare il paese. Dal 1858 l'India è governata direttamente dalla Corona."],
      [1947, "Indipendenza e Partizione", "Grazie alla lotta di Gandhi e Nehru l'India diventa indipendente, ma viene divisa dal Pakistan: milioni di profughi e centinaia di migliaia di morti."],
      [2023, "Il paese più popoloso", "L'India supera la Cina per numero di abitanti e fa atterrare una sonda vicino al polo sud della Luna (Chandrayaan-3)."]
    ] },
    CN: { i: "Con oltre tremila anni di storia scritta, la Cina è la civiltà continua più antica del mondo.", e: [
      [-1600, "La dinastia Shang", "Prime iscrizioni in caratteri cinesi su ossa oracolari e grandi bronzi rituali."],
      [-551, "Confucio", "Il pensiero di Confucio e quello di Laozi (taoismo) plasmano la cultura cinese."],
      [-221, "Il primo imperatore", "Qin Shi Huang unifica la Cina, standardizza scrittura e misure e avvia la Grande Muraglia."],
      [-206, "La dinastia Han", "Quattro secoli di stabilità: si apre la Via della seta e si inventa la carta. Ancora oggi i cinesi si chiamano 'popolo Han'."],
      [618, "Tang e Song", "Le dinastie Tang e Song portano poesia, stampa, bussola e polvere da sparo. La Cina è l'economia più grande del mondo."],
      [1271, "I Mongoli", "Kublai Khan fonda la dinastia Yuan e accoglie a corte Marco Polo."],
      [1368, "Ming e Qing", "I Ming costruiscono la Città proibita; dal 1644 governano i Qing, l'ultima dinastia imperiale."],
      [1839, "Il secolo dell'umiliazione", "Le guerre dell'oppio e le potenze straniere indeboliscono l'impero, che crolla nel 1911–1912."],
      [1949, "La Repubblica popolare", "Mao Zedong vince la guerra civile. Seguono il Grande balzo in avanti, con una carestia da decine di milioni di morti, e la Rivoluzione culturale."],
      [1978, "Le riforme", "Deng Xiaoping apre l'economia al mercato: la Cina diventa la 'fabbrica del mondo' e la seconda economia del pianeta."]
    ] },
    JP: { i: "Arcipelago a lungo isolato, il Giappone è passato dai samurai a potenza industriale in pochi decenni.", e: [
      [-10000, "La cultura Jōmon", "Gli abitanti dell'arcipelago producono alcune delle più antiche ceramiche del mondo."],
      [538, "Buddhismo e influenza cinese", "Dalla Corea e dalla Cina arrivano buddhismo, scrittura e modelli di governo."],
      [794, "Il periodo Heian", "La corte imperiale si stabilisce a Kyoto. Murasaki Shikibu scrive il Genji monogatari, considerato uno dei primi romanzi."],
      [1185, "Gli shogun e i samurai", "Il potere reale passa agli shogun, capi militari. L'imperatore resta una figura simbolica."],
      [1603, "Lo shogunato Tokugawa", "Il paese è unificato e si chiude al mondo per oltre due secoli: è l'epoca di Edo, l'attuale Tokyo."],
      [1868, "La Restaurazione Meiji", "Il Giappone si apre e si modernizza a grande velocità, fino a sconfiggere la Russia nel 1905."],
      [1941, "La guerra del Pacifico", "Dopo aver invaso la Cina, il Giappone attacca Pearl Harbor. La guerra finisce nel 1945 dopo le bombe di Hiroshima e Nagasaki."],
      [1964, "Il miracolo economico", "Con le Olimpiadi di Tokyo e lo Shinkansen il Giappone mostra la sua rinascita: diventerà la seconda economia del mondo."]
    ] },
    KR: { i: "Penisola contesa tra Cina e Giappone, la Corea è divisa in due stati dal 1945.", e: [
      [-57, "I Tre Regni", "Goguryeo, Baekje e Silla si contendono la penisola per sette secoli."],
      [918, "Goryeo", "Il regno da cui deriva il nome 'Corea'. Nel 1377 vi si stampa con caratteri mobili di metallo il libro più antico conosciuto stampato così."],
      [1392, "La dinastia Joseon", "Per oltre cinque secoli governa la dinastia Joseon; re Sejong crea l'alfabeto hangul (1443)."],
      [1910, "L'annessione giapponese", "Il Giappone annette la Corea e la governa duramente fino al 1945."],
      [1950, "La guerra di Corea", "Nord e Sud si combattono per tre anni: la penisola resta divisa lungo il 38° parallelo."],
      [1988, "Il Sud democratico", "Dopo decenni di regimi autoritari e una crescita rapidissima, le Olimpiadi di Seul segnano la nuova Corea del Sud democratica."]
    ] },
    VN: { i: "Per mille anni sotto la Cina e poi colonia francese, il Vietnam ha combattuto a lungo per la propria indipendenza.", e: [
      [-111, "Il dominio cinese", "Gli Han conquistano il Nord del Vietnam, che resterà sotto la Cina per circa mille anni."],
      [938, "L'indipendenza", "Ngô Quyền sconfigge i Cinesi nella battaglia del fiume Bạch Đằng."],
      [1887, "L'Indocina francese", "La Francia unisce Vietnam, Cambogia e Laos nella sua colonia."],
      [1954, "Dien Bien Phu", "I Viet Minh di Ho Chi Minh sconfiggono i Francesi. Il paese viene diviso tra Nord e Sud."],
      [1975, "La riunificazione", "Dopo la guerra con gli Stati Uniti il Nord conquista Saigon, ribattezzata Ho Chi Minh."],
      [1986, "Il Đổi Mới", "Le riforme economiche aprono il paese al mercato e lo rendono uno dei più dinamici dell'Asia."]
    ] },
    ID: { i: "Il più grande arcipelago del mondo, unito sotto il dominio olandese, è diventato indipendente nel 1945.", e: [
      [-1800000, "L'uomo di Giava", "Sull'isola di Giava sono stati trovati fossili di Homo erectus tra i più antichi fuori dall'Africa."],
      [650, "Srivijaya", "Un impero marittimo buddhista con base a Sumatra controlla lo stretto di Malacca."],
      [800, "Borobudur", "Su Giava si costruisce Borobudur, il più grande tempio buddhista del mondo."],
      [1293, "Majapahit", "Un impero induista unisce gran parte dell'arcipelago. Nei secoli seguenti si diffonde l'Islam."],
      [1602, "Gli Olandesi", "La Compagnia olandese delle Indie orientali conquista gradualmente l'arcipelago."],
      [1945, "L'indipendenza", "Sukarno proclama l'indipendenza il 17 agosto; i Paesi Bassi la riconoscono nel 1949."]
    ] },
    TH: { i: "L'antico Siam è l'unico paese del Sud-est asiatico a non essere mai stato colonizzato dagli Europei.", e: [
      [1238, "Il regno di Sukhothai", "Nasce il primo regno thai; re Ramkhamhaeng crea l'alfabeto thailandese."],
      [1351, "Ayutthaya", "Per quattro secoli Ayutthaya è una delle città più ricche dell'Asia, distrutta dai Birmani nel 1767."],
      [1782, "Bangkok e la dinastia Chakri", "Rama I fonda Bangkok; la sua dinastia regna ancora oggi."],
      [1868, "Re Chulalongkorn", "Il re modernizza il paese e, con abile diplomazia, evita la colonizzazione da parte di Francia e Gran Bretagna."],
      [1932, "La monarchia costituzionale", "Un colpo di stato pone fine alla monarchia assoluta; nel 1939 il Siam prende il nome di Thailandia."]
    ] },
    AU: { i: "Abitata dagli Aborigeni da oltre 50.000 anni, l'Australia è diventata una nazione dopo la colonizzazione britannica.", e: [
      [-50000, "I primi australiani", "Gli antenati degli Aborigeni arrivano dal mare: è una delle più antiche culture ancora viventi."],
      [1606, "Gli esploratori olandesi", "Willem Janszoon è il primo europeo documentato a sbarcare; gli Olandesi la chiamano Nuova Olanda."],
      [1788, "La colonia penale", "La Prima flotta britannica arriva a Sydney con circa 750 detenuti. Per gli Aborigeni inizia un'epoca di malattie ed espropri."],
      [1851, "La corsa all'oro", "La scoperta dell'oro attira centinaia di migliaia di immigrati."],
      [1901, "La federazione", "Le sei colonie si uniscono nel Commonwealth of Australia."],
      [1967, "Il referendum sugli Aborigeni", "Con un voto quasi unanime gli Aborigeni vengono inclusi nel censimento della popolazione. Nel 2008 il governo chiede scusa per le 'generazioni rubate'."]
    ] },
    NZ: { i: "Ultima grande terra raggiunta dall'uomo, la Nuova Zelanda unisce cultura maori e britannica.", e: [
      [1300, "L'arrivo dei Maori", "Navigatori polinesiani raggiungono le isole, che chiamano Aotearoa."],
      [1642, "Abel Tasman", "L'esploratore olandese avvista le isole; James Cook le mapperà nel 1769."],
      [1840, "Il trattato di Waitangi", "Capi maori e Corona britannica firmano il trattato fondativo del paese, interpretato in modo diverso nelle due lingue."],
      [1893, "Il voto alle donne", "La Nuova Zelanda è il primo paese al mondo a concedere il voto alle donne."],
      [1947, "La piena indipendenza", "Il paese adotta lo statuto di Westminster e diventa pienamente sovrano."]
    ] },
    US: { i: "Nati come tredici colonie britanniche, gli Stati Uniti sono diventati in due secoli la prima potenza mondiale.", e: [
      [1100, "Le civiltà native", "Prima degli Europei il Nord America ospita centinaia di popoli: a Cahokia, vicino all'attuale St. Louis, sorge una città di forse 15.000 abitanti."],
      [1607, "Le colonie", "Gli Inglesi fondano Jamestown in Virginia; nel 1620 arrivano i Padri pellegrini del Mayflower."],
      [1776, "L'indipendenza", "Le tredici colonie dichiarano l'indipendenza e vincono la guerra contro la Gran Bretagna. Nel 1787 nasce la Costituzione."],
      [1803, "L'espansione a ovest", "Con l'acquisto della Louisiana, la guerra con il Messico e la conquista del West, gli Stati Uniti arrivano al Pacifico, a spese dei nativi americani."],
      [1861, "La guerra civile", "Nord e Sud si combattono soprattutto sulla schiavitù. Lincoln la abolisce; la guerra fa circa 620.000 morti."],
      [1917, "Potenza mondiale", "Gli Stati Uniti entrano nella Prima guerra mondiale e diventano la prima economia del pianeta."],
      [1941, "La Seconda guerra mondiale", "Dopo Pearl Harbor entrano in guerra; ne escono come superpotenza, in competizione con l'URSS nella guerra fredda."],
      [1964, "I diritti civili", "Il movimento di Martin Luther King ottiene la fine della segregazione razziale per legge."],
      [1969, "La Luna", "L'Apollo 11 porta i primi uomini sulla Luna."],
      [2001, "L'11 settembre", "Gli attentati di al-Qaida portano alle guerre in Afghanistan e in Iraq."]
    ] },
    CA: { i: "Terra di popoli nativi, colonizzata da Francesi e Britannici, il Canada è diventato indipendente in modo graduale e pacifico.", e: [
      [1000, "I Vichinghi", "A L'Anse aux Meadows, in Terranova, Leif Erikson fonda un breve insediamento."],
      [1608, "La Nuova Francia", "Samuel de Champlain fonda Québec. Il francese è ancora oggi una delle due lingue ufficiali."],
      [1763, "Il dominio britannico", "Dopo la guerra dei sette anni la Francia cede il Canada alla Gran Bretagna."],
      [1867, "La Confederazione", "Nasce il Dominion del Canada, che si estenderà fino al Pacifico con la ferrovia transcontinentale (1885)."],
      [1982, "La Costituzione", "Il Canada ottiene la piena sovranità costituzionale e una Carta dei diritti."]
    ] },
    MX: { i: "Erede di Olmechi, Maya e Aztechi, il Messico unisce una grande cultura indigena e tre secoli di dominio spagnolo.", e: [
      [-1200, "Gli Olmechi", "Nel golfo del Messico nasce la prima grande civiltà mesoamericana."],
      [100, "Teotihuacan", "Una metropoli con le piramidi del Sole e della Luna arriva a forse 100.000 abitanti."],
      [600, "I Maya", "Nello Yucatán e nel Chiapas fioriscono città come Palenque e, più tardi, Chichén Itzá."],
      [1325, "Gli Aztechi", "Fondano Tenochtitlán e creano un impero che domina il Messico centrale."],
      [1521, "La Nuova Spagna", "Cortés conquista gli Aztechi. Il Messico diventa il cuore dell'impero spagnolo in America."],
      [1821, "L'indipendenza", "Dopo una guerra iniziata nel 1810 dal sacerdote Miguel Hidalgo, il Messico diventa indipendente."],
      [1848, "La guerra con gli Stati Uniti", "Il Messico perde circa metà del suo territorio, compresi California e Texas."],
      [1910, "La rivoluzione messicana", "Dieci anni di guerra civile con leader come Pancho Villa ed Emiliano Zapata portano alla Costituzione del 1917."]
    ] },
    CU: { i: "Prima colonia spagnola, poi repubblica sotto l'influenza americana, Cuba è stata trasformata dalla rivoluzione del 1959.", e: [
      [1492, "Colombo", "Colombo sbarca a Cuba durante il primo viaggio. I nativi Taíno vengono decimati in pochi decenni."],
      [1800, "Lo zucchero e la schiavitù", "Cuba diventa il primo produttore mondiale di zucchero, grazie al lavoro di centinaia di migliaia di schiavi africani."],
      [1898, "L'indipendenza dalla Spagna", "Con l'intervento degli Stati Uniti la Spagna perde l'isola, che diventa repubblica nel 1902."],
      [1959, "La rivoluzione", "Fidel Castro e Che Guevara rovesciano il dittatore Batista. Cuba diventa uno stato comunista alleato dell'URSS."],
      [1962, "La crisi dei missili", "I missili sovietici sull'isola portano il mondo sull'orlo della guerra nucleare."]
    ] },
    BR: { i: "Colonia portoghese, poi impero e infine repubblica, il Brasile è il paese più grande del Sud America.", e: [
      [1500, "Cabral", "Il navigatore portoghese Pedro Álvares Cabral raggiunge la costa brasiliana."],
      [1550, "Zucchero e schiavitù", "Le piantagioni di canna da zucchero usano milioni di schiavi africani: il Brasile ne riceverà più di qualsiasi altro paese."],
      [1808, "La corte a Rio", "In fuga da Napoleone, la famiglia reale portoghese si trasferisce a Rio de Janeiro."],
      [1822, "L'Impero del Brasile", "Il principe Pedro proclama l'indipendenza e diventa imperatore."],
      [1888, "L'abolizione della schiavitù", "Il Brasile è l'ultimo paese delle Americhe ad abolire la schiavitù. L'anno dopo diventa repubblica."],
      [1960, "Brasília", "Viene inaugurata la nuova capitale, progettata da Lúcio Costa e Oscar Niemeyer nel cuore del paese."],
      [1985, "La democrazia", "Finisce la dittatura militare iniziata nel 1964."]
    ] },
    AR: { i: "Dalle pampas al tango, l'Argentina è stata uno dei paesi più ricchi del mondo all'inizio del Novecento.", e: [
      [1536, "Buenos Aires", "Gli Spagnoli fondano per la prima volta Buenos Aires, ricostruita nel 1580."],
      [1816, "L'indipendenza", "Il congresso di Tucumán proclama l'indipendenza; José de San Martín libera anche Cile e Perù."],
      [1880, "La grande immigrazione", "Milioni di europei, soprattutto italiani e spagnoli, arrivano nel paese. Buenos Aires diventa una metropoli."],
      [1946, "Perón", "Juan Domingo Perón e la moglie Evita creano un movimento politico che domina ancora la politica argentina."],
      [1976, "La dittatura militare", "La giunta militare fa sparire circa 30.000 oppositori, i desaparecidos. Nel 1982 perde la guerra delle Falkland/Malvinas."],
      [1983, "La democrazia", "L'Argentina torna a elezioni libere."]
    ] },
    PE: { i: "Terra delle civiltà andine e dell'Impero inca, il Perù fu il cuore dell'America spagnola del Sud.", e: [
      [-3000, "Caral", "Caral, sulla costa, è la città più antica delle Americhe, contemporanea alle piramidi egizie."],
      [-900, "Chavín", "La cultura Chavín diffonde un'arte e una religione comuni sulle Ande."],
      [100, "Moche e Nazca", "I Moche costruiscono piramidi di mattoni crudi; i Nazca tracciano nel deserto le celebri linee giganti."],
      [1438, "L'Impero inca", "Da Cuzco gli Inca creano il più grande impero delle Americhe precolombiane, il Tawantinsuyu."],
      [1532, "La conquista spagnola", "Francisco Pizarro cattura l'imperatore Atahualpa. Lima, fondata nel 1535, diventa capitale del vicereame."],
      [1821, "L'indipendenza", "José de San Martín proclama l'indipendenza a Lima; la guerra finisce nel 1824 con la battaglia di Ayacucho."]
    ] },
    CL: { i: "Lunga striscia tra le Ande e il Pacifico, il Cile è indipendente dal 1818.", e: [
      [1200, "Rapa Nui e i moai", "Sull'Isola di Pasqua, oggi cilena, i Polinesiani scolpiscono centinaia di statue giganti."],
      [1541, "Santiago", "Pedro de Valdivia fonda Santiago. I Mapuche resistono agli Spagnoli per oltre tre secoli."],
      [1818, "L'indipendenza", "Bernardo O'Higgins e José de San Martín vincono gli Spagnoli a Maipú."],
      [1879, "La guerra del Pacifico", "Il Cile vince Perù e Bolivia e conquista il deserto di Atacama, ricco di salnitro e rame. La Bolivia perde l'accesso al mare."],
      [1973, "Il golpe di Pinochet", "Il presidente Salvador Allende muore durante il colpo di stato. La dittatura dura fino al 1990."]
    ] },
    CO: { i: "Affacciata su due oceani, la Colombia ha preso il nome da Colombo ed è stata il cuore della Grande Colombia di Bolívar.", e: [
      [1000, "I Muisca", "Sugli altopiani i Muisca lavorano l'oro: dai loro riti nasce la leggenda dell'Eldorado."],
      [1538, "Bogotà", "Gli Spagnoli fondano Santa Fe de Bogotá, capitale del vicereame della Nuova Granada."],
      [1819, "La Grande Colombia", "Bolívar vince a Boyacá e crea uno stato che comprende anche Venezuela, Ecuador e Panamá, sciolto nel 1831."],
      [1948, "La Violencia", "L'assassinio del leader Gaitán scatena un decennio di guerra civile tra liberali e conservatori."],
      [2016, "La pace con le FARC", "Un accordo chiude oltre cinquant'anni di conflitto armato con la guerriglia."]
    ] },
    CH: { i: "Confederazione di cantoni nata nel Medioevo, la Svizzera è famosa per neutralità e democrazia diretta.", e: [
      [1291, "Il patto federale", "I cantoni di Uri, Svitto e Untervaldo si alleano: è la data simbolica di nascita della Svizzera."],
      [1515, "La neutralità", "Dopo la sconfitta di Marignano gli Svizzeri rinunciano all'espansione. La neutralità è riconosciuta nel 1815."],
      [1848, "Lo stato federale", "Una nuova Costituzione trasforma la confederazione in uno stato federale con capitale Berna."],
      [1863, "La Croce Rossa", "A Ginevra Henry Dunant fonda la Croce Rossa."],
      [1971, "Il voto alle donne", "Le donne votano a livello federale solo dal 1971; l'ultimo cantone a concederlo lo fa nel 1990."]
    ] },
    AT: { i: "Cuore dell'impero degli Asburgo per oltre sei secoli, l'Austria è oggi un piccolo paese neutrale.", e: [
      [1278, "Gli Asburgo", "Rodolfo d'Asburgo conquista l'Austria: la dinastia regnerà fino al 1918."],
      [1683, "L'assedio di Vienna", "Gli Ottomani vengono respinti: inizia l'espansione asburgica nei Balcani."],
      [1780, "Vienna capitale della musica", "Haydn, Mozart e poi Beethoven e Schubert fanno di Vienna la capitale musicale d'Europa."],
      [1867, "L'Austria-Ungheria", "L'impero si trasforma in una doppia monarchia. L'attentato di Sarajevo del 1914 contro l'erede al trono fa scoppiare la Prima guerra mondiale."],
      [1938, "L'Anschluss", "La Germania nazista annette l'Austria."],
      [1955, "La neutralità", "Le truppe alleate lasciano il paese, che si dichiara neutrale. Entra nell'Unione europea nel 1995."]
    ] }
  };
})(window.ORBIS);

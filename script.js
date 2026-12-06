const questionsBank = [
  // --- GRILĂ (30 întrebări) ---
  {
    topic: "1. Colonizarea greacă",
    type: "grila",
    question: "Care au fost cauzele economice ale colonizării grecești din jurul secolului al VIII-lea î.Hr.?",
    options: [
      "Creșterea demografică asociată cu suprafețele reduse de pământ arabil și dorința de acces la materii prime și rute comerciale noi",
      "Invazia Imperiului Persan și distrugerea orașelor-state din Elada",
      "Luptele acerbe pentru putere dintre aristocrați și plebei",
      "Introducerea monedei unice și obligativitatea comerțului maritim"
    ],
    answer: "Creșterea demografică asociată cu suprafețele reduse de pământ arabil și dorința de acces la materii prime și rute comerciale noi",
    explanation: "Conform Temei 1, creșterea demografică, lipsa pământului arabil, accesul la materii prime absente în Elada și rutele comerciale noi au constituit cauzele economice ale colonizării."
  },
  {
    topic: "1. Colonizarea greacă",
    type: "grila",
    question: "În ce zone s-au stabilit coloniștii greci plecați spre țărmurile Mării Mediterane?",
    options: [
      "În sudul Franței, sudul Italiei, Bizanț, strâmtori, Egipt și bazinul Mării Negre",
      "În nordul Britanniei, Scandinavia și peninsula Iberică",
      "Doar în insulele din Marea Egee și în Asia Mică",
      "În Mesopotamia, Iudeea și munții Caucaz"
    ],
    answer: "În sudul Franței, sudul Italiei, Bizanț, strâmtori, Egipt și bazinul Mării Negre",
    explanation: "Coloniștii din mai multe polisuri s-au stabilit în sudul Franței, în sudul Italiei, în Bizanț, în strâmtori, în Egipt și în bazinul Mării Negre."
  },
  {
    topic: "2. Civilizația romană",
    type: "grila",
    question: "Unde și când a început istoria civilizației romane?",
    options: [
      "În secolul al VIII-lea î.Hr., în câmpia Latium, pe malul stâng al fluviului Tibru",
      "În secolul al V-lea î.Hr., în peninsula Pelopones, pe malul mării",
      "În secolul I î.Hr., în nordul Italiei, la poalele Alpilor",
      "În secolul al III-lea î.Hr., în sudul Italiei, în coloniile grecești"
    ],
    answer: "În secolul al VIII-lea î.Hr., în câmpia Latium, pe malul stâng al fluviului Tibru",
    explanation: "Istoria civilizației romane începe în secolul al VIII-lea î.Hr., în câmpia Latium, pe malul stâng al fluviului Tibru, unde trăiau latinii și sabinii."
  },
  {
    topic: "2. Civilizația romană",
    type: "grila",
    question: "În ce an a fost fondată cetatea Roma?",
    options: [
      "753 î.Hr.",
      "509 î.Hr.",
      "338 î.Hr.",
      "27 î.Hr."
    ],
    answer: "753 î.Hr.",
    explanation: "În anul 753 î.Hr., locuitorii din câmpia Latium au fondat cetatea Roma."
  },
  {
    topic: "3. Civilizațiile străvechi din spațiul românesc",
    type: "grila",
    question: "Care sunt culturile materiale prin care este binecunoscut complexul cultural anatoliano-balcanic pe teritoriul României?",
    options: [
      "Boian, Gumelnița, Hamangia, Noua și Monteoru",
      "Sarmizegetusa, Tropaeum Traiani și Histria",
      "Latium, Atica și Laconia",
      "Tarabostes, Pileati și Comati"
    ],
    answer: "Boian, Gumelnița, Hamangia, Noua și Monteoru",
    explanation: "Complexul cultural anatoliano-balcanic este binecunoscut prin culturile materiale Boian, Gumelnița, Hamangia, Noua și Monteoru."
  },
  {
    topic: "3. Civilizațiile străvechi din spațiul românesc",
    type: "grila",
    question: "Pe ce două componente principale s-a bazat etnogeneza tracilor?",
    options: [
      "Triburile locale de agricultori și triburile de păstori venite din stepa eurasiatică",
      "Coloniștii greci din Marea Neagră și legiunile romane",
      "Triburile celților și populațiile germanice",
      "Latinii și sabinii din câmpia Latium"
    ],
    answer: "Triburile locale de agricultori și triburile de păstori venite din stepa eurasiatică",
    explanation: "Procesul de formare (etnogeneza) a tracilor s-a bazat pe triburile locale de agricultori și triburile de păstori venite din stepa eurasiatică."
  },
  {
    topic: "4. Modele de organizare politică în lumea antică",
    type: "grila",
    question: "Care au fost cele trei forme principale de organizare politică cunoscute de statele din Orientul Antic?",
    options: [
      "Orașul-stat, regatul și imperiul",
      "Republica, principatul și dominatul",
      "Democrația, tirania și oligarhia",
      "Polisul, senatul și adunarea poporului"
    ],
    answer: "Orașul-stat, regatul și imperiul",
    explanation: "Statele din Orientul Antic au cunoscut trei forme principale de organizare politică: orașul-stat, regatul și imperiul."
  },
  {
    topic: "5. Modele de organizare politică în Grecia Antică",
    type: "grila",
    question: "În ce secole au apărut polisurile grecești și cum funcționau acestea?",
    options: [
      "În secolele al VIII-lea – al VI-lea î.Hr., funcționând ca cetăți autonome",
      "În secolele al III-lea – I î.Hr., funcționând ca provincii romane",
      "În mileniul al III-lea î.Hr., funcționând ca imperii centralizate",
      "În secolele I – al II-lea d.Hr., funcționând sub autoritatea unui singur rege"
    ],
    answer: "În secolele al VIII-lea – al VI-lea î.Hr., funcționând ca cetăți autonome",
    explanation: "Polisurile grecești au apărut în secolele al VIII-lea – al VI-lea î.Hr., funcționând ca cetăți autonome."
  },
  {
    topic: "6. Atena și Sparta",
    type: "grila",
    question: "Cum era alcătuită societatea spartană?",
    options: [
      "Din cetățeni cu drepturi egale, oameni liberi fără drepturi politice (perieci) și sclavi ai statului (iloți)",
      "Din patricieni, plebei și veterani",
      "Din tarabostes, comati și preoți",
      "Din cetățeni ionieni, meteci și aristocrați"
    ],
    answer: "Din cetățeni cu drepturi egale, oameni liberi fără drepturi politice (perieci) și sclavi ai statului (iloți)",
    explanation: "Societatea spartană era alcătuită din cetățeni cu drepturi egale, perieci și iloți."
  },
  {
    topic: "7. Imperiul lui Alexandru Macedon",
    type: "grila",
    question: "Prin ce bătălii a cucerit Alexandru Macedon Imperiul Persan?",
    options: [
      "Granicus, Issos și Gaugamela",
      "Cheroneea, Maraton și Salamina",
      "Tapae, Sarmizegetusa și Adamclisi",
      "Actium, Zama și Cannae"
    ],
    answer: "Granicus, Issos și Gaugamela",
    explanation: "Prin victorii strălucite obținute la Granicus, Issos și Gaugamela, Alexandru Macedon a creat un imperiu vast."
  },
  {
    topic: "8. Forme de organizare politico-statală în Roma Antică",
    type: "grila",
    question: "Care sunt cele trei etape fundamentale parcurse de statul roman în evoluția sa?",
    options: [
      "Regatul, republica și imperiul",
      "Orașul-stat, polisul și tirania",
      "Aristocrația, oligarhia și democrația",
      "Triburile, uniunile de triburi și regatul elenistic"
    ],
    answer: "Regatul, republica și imperiul",
    explanation: "Statul roman a parcurs în evoluția sa trei etape fundamentale: regatul, republica și imperiul."
  },
  {
    topic: "9. Apariția statului la geto-daci. Burebista",
    type: "grila",
    question: "Unde a stabilit Burebista capitala statului dac?",
    options: [
      "La Sarmizegetusa, în Munții Orăștiei",
      "La Histria, pe țărmul Mării Negre",
      "La Apulum, în centrul Transilvaniei",
      "La Drobeta, pe malul Dunării"
    ],
    answer: "La Sarmizegetusa, în Munții Orăștiei",
    explanation: "Burebista a stabilit capitala la Sarmizegetusa, în Munții Orăștiei, unde a ridicat un sistem de cetăți fortificate."
  },
  {
    topic: "10. Fărâmițarea statului dac și Decebal",
    type: "grila",
    question: "Între ce ani a domnit regele Decebal, cel care a refăcut unitatea politică a geto-dacilor?",
    options: [
      "87 – 106 d.Hr.",
      "82 – 44 î.Hr.",
      "101 – 102 d.Hr.",
      "27 î.Hr. – 14 d.Hr."
    ],
    answer: "87 – 106 d.Hr.",
    explanation: "Unitatea politică a geto-dacilor s-a refăcut sub regele Decebal, aflat la domnie între anii 87 și 106 d.Hr."
  },
  {
    topic: "11. Dacia și Imperiul Roman",
    type: "grila",
    question: "Prin ce monumente reprezentative a fost eternizată victoria Romei asupra dacilor?",
    options: [
      "Columna lui Traian și Tropaeum Traiani",
      "Parthenonul și Acropola",
      "Sanctuarele din Munții Orăștiei",
      "Colosseumul și Panteonul"
    ],
    answer: "Columna lui Traian și Tropaeum Traiani",
    explanation: "Victoria Romei a fost eternizată prin monumente precum Columna lui Traian și Tropaeum Traiani."
  },
  {
    topic: "12. Romanizarea geto-dacilor",
    type: "grila",
    question: "Care au fost principalii factori ai procesului de romanizare a geto-dacilor?",
    options: [
      "Armata, administrația, coloniștii, veteranii, dezvoltarea orașelor și viața economică",
      "Doar schimburile comerciale ocazionale cu negustorii greci",
      "Migrația goților, hunilor, gepizilor și slavilor",
      "Activitatea preoților lui Zalmoxis și sanctuarele astronomice"
    ],
    answer: "Armata, administrația, coloniștii, veteranii, dezvoltarea orașelor și viața economică",
    explanation: "Principalii factori ai romanizării au fost armata, administrația, coloniștii, veteranii, dezvoltarea orașelor și viața economică."
  },
  {
    topic: "13. Economia geto-dacilor",
    type: "grila",
    question: "Ce monede proprii utilizau geto-dacii în activitățile lor comerciale?",
    options: [
      "Kosonii",
      "Drahmele ateniene",
      "Sesterții imperiali",
      "Dinarii bizantini"
    ],
    answer: "Kosonii",
    explanation: "Dacii practicau agricultura, meșteșugurile și comerțul, utilizând monede proprii (kosonii)."
  },
  {
    topic: "14. Structuri sociale în lumea antică",
    type: "grila",
    question: "Sub ce două forme principale s-a manifestat sclavia în lumea antică?",
    options: [
      "Orientală (patriarhală) și clasică (greco-romană)",
      "Feudală și modernă",
      "Agrară și industrială",
      "Aristocratică și democratică"
    ],
    answer: "Orientală (patriarhală) și clasică (greco-romană)",
    explanation: "Sclavia s-a manifestat sub formă orientală (patriarhală) și clasică (greco-romană)."
  },
  {
    topic: "15. Organizarea socială la geto-daci",
    type: "grila",
    question: "Cum erau numiți nobilii care formau aristocrația dacică?",
    options: [
      "Tarabostes sau pileati",
      "Comati",
      "Perieci și iloți",
      "Patricieni și plebei"
    ],
    answer: "Tarabostes sau pileati",
    explanation: "Aristocrația dacică era compusă din nobili numiți tarabostes sau pileati."
  },
  {
    topic: "18. Cultura și religia geto-dacilor",
    type: "grila",
    question: "Care era trăsătura esențială în plan spiritual a geto-dacilor și cine era divinitatea supremă?",
    options: [
      "Credința profundă în nemurire și divinitatea supremă Zalmoxis",
      "Credința în zeii Olimpului conduși de Zeus",
      "Cultul împăratului roman și al zeiței Roma",
      "Venerarea exclusivă a forțelor naturii fără divinități"
    ],
    answer: "Credința profundă în nemurire și divinitatea supremă Zalmoxis",
    explanation: "În plan spiritual, trăsătura esențială era credința în nemurire și în divinitatea supremă Zalmoxis."
  },
  {
    topic: "20. Marile migrațiuni și declinul lumii antice",
    type: "grila",
    question: "Ce eveniment major a avut loc în anul 476 d.Hr.?",
    options: [
      "A căzut Imperiul Roman de Apus, marcând sfârșitul Antichității și deschiderea căii către Evul Mediu",
      "A avut loc retragerea aureliană din Dacia",
      "A fost întemeiat orașul Roma",
      "A fost proclamată Republica Romană"
    ],
    answer: "A căzut Imperiul Roman de Apus, marcând sfârșitul Antichității și deschiderea căii către Evul Mediu",
    explanation: "În 476 d.Hr. a căzut Imperiul Roman de Apus, marcând sfârșitul Antichității."
  },
  {
    topic: "1. Colonizarea greacă",
    type: "grila",
    question: "Care au fost cauzele de ordin politic ale colonizării grecești?",
    options: [
      "Luptele acerbe pentru putere",
      "Descoperirea unor mine uriașe de argint",
      "Tratatele de pace semnate cu perșii",
      "Unificarea forțată a tuturor polisurilor"
    ],
    answer: "Luptele acerbe pentru putere",
    explanation: "Cauzele de ordin politic au constat în luptele acerbe pentru putere."
  },
  {
    topic: "5. Modele de organizare politică în Grecia Antică",
    type: "grila",
    question: "Ce însemna democrația în Grecia Antică?",
    options: [
      "„Puterea poporului”, în care toți cetățenii bărbați participau direct la adoptarea legilor",
      "Conducerea absolută exercitată de un singur rege pe viață",
      "Conducerea exclusivă a statului de către o singură familie aristocratică",
      "Autoritatea absolută a comandanților militari"
    ],
    answer: "„Puterea poporului”, în care toți cetățenii bărbați participau direct la adoptarea legilor",
    explanation: "Democrația însemna „puterea poporului”, cu participarea directă a cetățenilor bărbați."
  },
  {
    topic: "6. Atena și Sparta",
    type: "grila",
    question: "Ce instituții asigurau conducerea Spartei?",
    options: [
      "Doi regi, un sfat al bătrânilor (Gerusia) și un colegiu de efori",
      "Adunarea Poporului, Sfatul și Tribunalul",
      "Senatul și magistrații romani",
      "Un singur tiran ales pe o perioadă determinată"
    ],
    answer: "Doi regi, un sfat al bătrânilor (Gerusia) și un colegiu de efori",
    explanation: "Conducerea Spartei era asigurată de doi regi, Gerusia și eforii."
  },
  {
    topic: "7. Imperiul lui Alexandru Macedon",
    type: "grila",
    question: "Ce stat a condus Filip al II-lea înainte de a obține victoria de la Cheroneea?",
    options: [
      "Macedonia",
      "Atena",
      "Sparta",
      "Persia"
    ],
    answer: "Macedonia",
    explanation: "Macedonia a fost un regat situat în nordul Greciei Antice, unificat și consolidat sub Filip al II-lea."
  },
  {
    topic: "10. Fărâmițarea statului dac și Decebal",
    type: "grila",
    question: "Ce regiune a constituit nucleul pentru refacerea unității politice a geto-dacilor de către Decebal?",
    options: [
      "Regiunea din Munții Orăștiei",
      "Delta Dunării",
      "Câmpia Latium",
      "Peninsula Pelopones"
    ],
    answer: "Regiunea din Munții Orăștiei",
    explanation: "Unitatea s-a refăcut având ca nucleu aceeași regiune din Munții Orăștiei."
  },
  {
    topic: "12. Romanizarea geto-dacilor",
    type: "grila",
    question: "Ce a reprezentat romanizarea geto-dacilor?",
    options: [
      "Un proces istoric complex, dirijat de statul roman, prin care populațiile băștinașe au preluat limba latină și modul de viață roman",
      "O alianță militară temporară împotriva goților",
      "Distrugerea completă a culturii autohtone fără asimilare lingvistică",
      "Migrația populației dace în peninsula Italică"
    ],
    answer: "Un proces istoric complex, dirijat de statul roman, prin care populațiile băștinașe au preluat limba latină și modul de viață roman",
    explanation: "Romanizarea a fost procesul prin care băștinașii au preluat limba latină, instituțiile și cultura romană."
  },
  {
    topic: "15. Organizarea socială la geto-daci",
    type: "grila",
    question: "Cine reprezenta majoritatea populației în societatea dacică?",
    options: [
      "Oamenii liberi numiți comati",
      "Nobilii tarabostes",
      "Sclavii aduși din războaie",
      "Marii preoți ai sanctuarelor"
    ],
    answer: "Oamenii liberi numiți comati",
    explanation: "Populația de rând, reprezentând majoritatea, era alcătuită din oameni liberi numiți comati."
  },
  {
    topic: "16. Modul de viață al geto-dacilor",
    type: "grila",
    question: "Cum erau cunoscute locuințele semiîngropate ale geto-dacilor?",
    options: [
      "Bordeie",
      "Latifundii",
      "Polisuri",
      "Gerusii"
    ],
    answer: "Bordeie",
    explanation: "Locuințele semiîngropate erau cunoscute drept bordeie."
  },
  {
    topic: "18. Cultura și religia geto-dacilor",
    type: "grila",
    question: "Ce zeități, pe lângă Zalmoxis, mai venerau geto-dacii?",
    options: [
      "Zeul furtunii Gebeleizis și zeița Bendis",
      "Jupiter și Juno",
      "Zeus și Hera",
      "Osiris și Anubis"
    ],
    answer: "Zeul furtunii Gebeleizis și zeița Bendis",
    explanation: "Geto-dacii îi venerau pe Gebeleizis și pe zeița Bendis."
  },
  {
    topic: "19. Creștinismul",
    type: "grila",
    question: "Unde a apărut creștinismul în perioada romană?",
    options: [
      "În Iudeea",
      "În Atica",
      "În Dacia",
      "În Latium"
    ],
    answer: "În Iudeea",
    explanation: "Creștinismul a apărut în Iudeea în perioada romană."
  },

  // --- ADEVĂRAT / FALS: 10 ADEVĂRATE ---
  {
    topic: "1. Colonizarea greacă",
    type: "tf",
    question: "Cauzele de ordin politic ale colonizării grecești au constat în luptele acerbe pentru putere.",
    options: ["Adevărat", "Fals"],
    answer: "Adevărat",
    explanation: "Luptele acerbe pentru putere au reprezentat cauzele de ordin politic ale colonizării."
  },
  {
    topic: "3. Civilizațiile străvechi din spațiul românesc",
    type: "tf",
    question: "În mileniul I î.Hr., în nordul Balcanilor, tracii s-au delimitat etnic și lingvistic de cei din sud, devencreatorii unei culturi originale și unitare.",
    options: ["Adevărat", "Fals"],
    answer: "Adevărat",
    explanation: "Tracii din nordul Balcanilor s-au delimitat etnic și lingvistic, creând o cultură originală și unitară."
  },
  {
    topic: "4. Modele de organizare politică",
    type: "tf",
    question: "Orașul-stat este cea mai veche formă de organizare politică din istorie, fiind un model concentrat în jurul unui centru urban.",
    options: ["Adevărat", "Fals"],
    answer: "Adevărat",
    explanation: "Orașul-stat este cea mai veche formă de organizare politică, concentrată în jurul unui centru urban."
  },
  {
    topic: "6. Atena și Sparta",
    type: "tf",
    question: "Rivalitatea dintre Atena și Sparta a culminat cu izbucnirea Războiului Peloponesiac.",
    options: ["Adevărat", "Fals"],
    answer: "Adevărat",
    explanation: "Rivalitatea dintre aceste două polisuri a culminat cu Războiul Peloponesiac."
  },
  {
    topic: "7. Imperiul lui Alexandru Macedon",
    type: "tf",
    question: "După moartea prematură a lui Alexandru Macedon din anul 323 î.Hr., imperiul său s-a destrămat, favorizând apariția regatelor elenistice.",
    options: ["Adevărat", "Fals"],
    answer: "Adevărat",
    explanation: "Moartea sa din 323 î.Hr. a dus la destrămarea imperiului și apariția regatelor elenistice."
  },
  {
    topic: "8. Forme de organizare în Roma Antică",
    type: "tf",
    question: "Republica romană, proclamată în anul 509 î.Hr., a fost marcată de conflictele sociale dintre nobili (patricieni) și oamenii de rând (plebei).",
    options: ["Adevărat", "Fals"],
    answer: "Adevărat",
    explanation: "Republica proclamată în 509 î.Hr. a fost marcată de conflictele dintre patricieni și plebei."
  },
  {
    topic: "9. Apariția statului la geto-daci",
    type: "tf",
    question: "Prin campaniile sale militare, Burebista a supus triburile vecine, i-a învins pe celți și a cucerit orașele grecești de la Marea Neagră.",
    options: ["Adevărat", "Fals"],
    answer: "Adevărat",
    explanation: "Burebista a supus triburile vecine, i-a învins pe celți și a cucerit orașele grecești de la Marea Neagră."
  },
  {
    topic: "11. Dacia și Imperiul Roman",
    type: "tf",
    question: "În anul 106 d.Hr., Dacia a fost transformată în provincie romană după cel de-al doilea război daco-roman.",
    options: ["Adevărat", "Fals"],
    answer: "Adevărat",
    explanation: "În urma celui de-al doilea război, Dacia a devenit provincie romană în 106 d.Hr."
  },
  {
    topic: "14. Structuri sociale în lumea antică",
    type: "tf",
    question: "În lumea antică, statutul social era determinat de origine, avere și drepturi politice, iar exploatarea aspră a declanșat revolte și războaie ale sclavilor.",
    options: ["Adevărat", "Fals"],
    answer: "Adevărat",
    explanation: "Statul social era determinat de origine, avere și drepturi, iar inegalitățile au provocat revolte."
  },
  {
    topic: "16. Modul de viață al geto-dacilor",
    type: "tf",
    question: "Alimentația geto-dacilor se baza pe produsele obținute din agricultură, creșterea animalelor, viticultură, apicultură și pescuit.",
    options: ["Adevărat", "Fals"],
    answer: "Adevărat",
    explanation: "Aceste activități tradiționale constituiau baza alimentației geto-dacilor."
  },

  // --- ADEVĂRAT / FALS: 10 FALSE ---
  {
    topic: "5. Modele de organizare în Grecia Antică",
    type: "tf",
    question: "În democrația ateniană, toți locuitorii orașului, inclusiv femeile și sclavii, participau direct la adoptarea legilor.",
    options: ["Adevărat", "Fals"],
    answer: "Fals",
    explanation: "Fals. Doar cetățenii bărbați participau direct la adoptarea legilor și la conducerea statului atenian."
  },
  {
    topic: "11. Dacia și Imperiul Roman",
    type: "tf",
    question: "Împăratul Traian a declanșat războaiele daco-romane doar din motive religioase, fără interese economice sau strategice.",
    options: ["Adevărat", "Fals"],
    answer: "Fals",
    explanation: "Fals. Războaiele au fost declanșate din motive economice, politice și strategice."
  },
  {
    topic: "12. Romanizarea geto-dacilor",
    type: "tf",
    question: "Procesul de romanizare s-a oprit brusc odată cu retragerea aureliană din anul 275 d.Hr.",
    options: ["Adevărat", "Fals"],
    answer: "Fals",
    explanation: "Fals. Chiar și după retragerea aureliană, procesul de romanizare a continuat, dovedind continuitatea daco-romană."
  },
  {
    topic: "15. Organizarea socială la geto-daci",
    type: "tf",
    question: "Sclavia la geto-daci avea o răspândire largă și constituia principala forță de muncă în întreaga agricultură dacică.",
    options: ["Adevărat", "Fals"],
    answer: "Fals",
    explanation: "Fals. Sclavia la geto-daci avea o răspândire restrânsă și un caracter casnic."
  },
  {
    topic: "1. Colonizarea greacă",
    type: "tf",
    question: "Coloniștii greci s-au îndreptat exclusiv spre nordul Europei și peninsula Scandinavă.",
    options: ["Adevărat", "Fals"],
    answer: "Fals",
    explanation: "Fals. Coloniștii s-au stabilit în sudul Franței, sudul Italiei, Bizanț, strâmtori, Egipt și bazinul Mării Negre."
  },
  {
    topic: "2. Civilizația romană",
    type: "tf",
    question: "Cetatea Roma a fost fondată pe malul drept al fluviului Dunărea în anul 753 î.Hr.",
    options: ["Adevărat", "Fals"],
    answer: "Fals",
    explanation: "Fals. Roma a fost fondată pe malul stâng al fluviului Tibru, în câmpia Latium."
  },
  {
    topic: "6. Atena și Sparta",
    type: "tf",
    question: "Sparta a fost fondată de ionieni în Atica ca o democrație directă.",
    options: ["Adevărat", "Fals"],
    answer: "Fals",
    explanation: "Fals. Sparta a fost fondată de dorieni în Laconia cu un regim aristocratic, oligarhic și militarist."
  },
  {
    topic: "9. Apariția statului la geto-daci",
    type: "tf",
    question: "Burebista și-a stabilit capitala statului dac în orașul roman Histria.",
    options: ["Adevărat", "Fals"],
    answer: "Fals",
    explanation: "Fals. Burebista a stabilit capitala la Sarmizegetusa, în Munții Orăștiei."
  },
  {
    topic: "13. Economia geto-dacilor",
    type: "tf",
    question: "Geto-dacii nu au folosit niciodată monede proprii, bazându-se exclusiv pe troc.",
    options: ["Adevărat", "Fals"],
    answer: "Fals",
    explanation: "Fals. Geto-dacii au utilizat monede proprii, cum erau kosonii."
  },
  {
    topic: "20. Marile migrațiuni",
    type: "tf",
    question: "Căderea Imperiului Roman de Apus în anul 476 d.Hr. a marcat începutul epocii Antichității.",
    options: ["Adevărat", "Fals"],
    answer: "Fals",
    explanation: "Fals. Căderea Imperiului Roman de Apus în 476 d.Hr. a marcat sfârșitul Antichității și deschiderea căii către Evul Mediu."
  }
];

// Elemente DOM
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const topicFilter = document.getElementById("topic-filter");
const startBtn = document.getElementById("start-btn");
const quitBtn = document.getElementById("quit-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const retryWrongBtn = document.getElementById("retry-wrong-btn");

const questionCounter = document.getElementById("question-counter");
const scoreCounter = document.getElementById("score-counter");
const progressBar = document.getElementById("progress-bar");
const topicTag = document.getElementById("topic-tag");
const typeTag = document.getElementById("type-tag");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedbackBox = document.getElementById("feedback-box");
const feedbackStatus = document.getElementById("feedback-status");
const feedbackExplanation = document.getElementById("feedback-explanation");

const finalPercentage = document.getElementById("final-percentage");
const finalFraction = document.getElementById("final-fraction");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");
const reviewSection = document.getElementById("review-section");
const reviewList = document.getElementById("review-list");

// Stare quiz
let activeQuestions = [];
let currentIndex = 0;
let score = 0;
let wrongAnswers = [];

// Funcție de amestecare (Fisher-Yates)
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Populare dropdown teme
function populateTopics() {
  const uniqueTopics = [...new Set(questionsBank.map((q) => q.topic))];
  uniqueTopics.forEach((topic) => {
    const count = questionsBank.filter((q) => q.topic === topic).length;
    const option = document.createElement("option");
    option.value = topic;
    option.textContent = `${topic} (${count} întrebări)`;
    topicFilter.appendChild(option);
  });
}

// Pornire quiz
function startQuiz(customQuestions = null) {
  let pool = customQuestions;

  if (!pool) {
    const selectedTopic = topicFilter.value;
    pool =
      selectedTopic === "all"
        ? [...questionsBank]
        : questionsBank.filter((q) => q.topic === selectedTopic);
  }

  // Amestecă întrebările și variantele de răspuns (pentru grilă)
  activeQuestions = shuffleArray(pool).map((q) => ({
    ...q,
    shuffledOptions: q.type === "grila" ? shuffleArray(q.options) : [...q.options]
  }));

  currentIndex = 0;
  score = 0;
  wrongAnswers = [];

  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  renderQuestion();
}

// Afișare întrebare curentă
function renderQuestion() {
  const currentQ = activeQuestions[currentIndex];
  const total = activeQuestions.length;

  questionCounter.textContent = `Întrebarea ${currentIndex + 1} / ${total}`;
  scoreCounter.textContent = `Scor: ${score}`;
  progressBar.style.width = `${(currentIndex / total) * 100}%`;

  topicTag.textContent = `Tema ${currentQ.topic}`;
  typeTag.textContent = currentQ.type === "grila" ? "Variante de răspuns" : "Adevărat / Fals";
  questionText.textContent = currentQ.question;

  feedbackBox.classList.add("hidden");
  feedbackBox.classList.remove("is-correct", "is-wrong");
  nextBtn.classList.add("hidden");
  optionsContainer.innerHTML = "";

  const letters = ["A", "B", "C", "D"];

  currentQ.shuffledOptions.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";

    const badge = document.createElement("span");
    badge.className = "option-letter";
    badge.textContent = currentQ.type === "grila" ? letters[idx] : idx === 0 ? "A" : "F";

    const label = document.createElement("span");
    label.textContent = optText;

    btn.appendChild(badge);
    btn.appendChild(label);

    btn.addEventListener("click", () => handleAnswer(btn, optText));
    optionsContainer.appendChild(btn);
  });
}

// Verificare răspuns
function handleAnswer(selectedBtn, chosenText) {
  const currentQ = activeQuestions[currentIndex];
  const allButtons = optionsContainer.querySelectorAll(".option-btn");
  const isCorrect = chosenText === currentQ.answer;

  allButtons.forEach((btn) => {
    btn.disabled = true;
    const btnText = btn.querySelector("span:last-child").textContent;
    if (btnText === currentQ.answer) {
      btn.classList.add("correct");
    }
  });

  if (isCorrect) {
    score++;
    scoreCounter.textContent = `Scor: ${score}`;
    feedbackBox.classList.add("is-correct");
    feedbackStatus.textContent = "Corect!";
  } else {
    selectedBtn.classList.add("wrong");
    feedbackBox.classList.add("is-wrong");
    feedbackStatus.textContent = `Incorect! Răspunsul corect este: ${currentQ.answer}`;
    wrongAnswers.push({
      ...currentQ,
      userAnswer: chosenText
    });
  }

  feedbackExplanation.textContent = currentQ.explanation;
  feedbackBox.classList.remove("hidden");

  nextBtn.textContent =
    currentIndex < activeQuestions.length - 1 ? "Următoarea întrebare →" : "Vezi rezultatele →";
  nextBtn.classList.remove("hidden");
}

// Trecere la întrebarea următoare sau la rezultate
function nextStep() {
  currentIndex++;
  if (currentIndex < activeQuestions.length) {
    renderQuestion();
  } else {
    showResults();
  }
}

// Ecran final
function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const total = activeQuestions.length;
  const pct = Math.round((score / total) * 100);

  finalPercentage.textContent = `${pct}%`;
  finalFraction.textContent = `${score} / ${total} corecte`;

  if (pct >= 90) {
    resultTitle.textContent = "Excelent!";
    resultMessage.textContent = "Stăpânești foarte bine toate noțiunile din cele 20 de teme de istorie antică.";
  } else if (pct >= 70) {
    resultTitle.textContent = "Foarte bine!";
    resultMessage.textContent = "Ai un rezultat solid. Poți recapitula întrebările greșite mai jos pentru perfecționare.";
  } else if (pct >= 50) {
    resultTitle.textContent = "Rezultat satisfăcător";
    resultMessage.textContent = "Ai trecut pragul de promovare, dar merită să revezi temele la care ai ezitat.";
  } else {
    resultTitle.textContent = "Mai ai nevoie de recapitulare";
    resultMessage.textContent = "Recitește rezumatele temelor și reia testul pentru a-ți fixa informațiile.";
  }

  if (wrongAnswers.length > 0) {
    retryWrongBtn.classList.remove("hidden");
    reviewSection.classList.remove("hidden");
    reviewList.innerHTML = "";

    wrongAnswers.forEach((item) => {
      const div = document.createElement("div");
      div.className = "review-item";
      div.innerHTML = `
        <div class="review-item-topic">Tema ${item.topic}</div>
        <div class="review-item-q">${item.question}</div>
        <div class="review-item-ans text-wrong">Răspunsul tău: <strong>${item.userAnswer}</strong></div>
        <div class="review-item-ans text-correct">Răspuns corect: <strong>${item.answer}</strong></div>
      `;
      reviewList.appendChild(div);
    });
  } else {
    retryWrongBtn.classList.add("hidden");
    reviewSection.classList.add("hidden");
  }
}

// Evenimente
startBtn.addEventListener("click", () => startQuiz());
nextBtn.addEventListener("click", nextStep);
restartBtn.addEventListener("click", () => startQuiz());
retryWrongBtn.addEventListener("click", () => startQuiz(wrongAnswers));
quitBtn.addEventListener("click", () => {
  quizScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
});

// Inițializare
populateTopics();
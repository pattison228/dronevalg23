export interface SlideMeta {
  id: number;
  slug: string;
  chapter: string;
  title: string;
  shortTitle: string;
  speakerNotes: string;
}

export const SLIDES: SlideMeta[] = [
  {
    id: 1,
    slug: 'introduksjon',
    chapter: '01 · Introduksjon',
    title: 'Fremtiden flyr uten pilot',
    shortTitle: 'Introduksjon',
    speakerNotes:
      'Start med å spørre klassen hvem som har prøvd å fly drone, eller sett FPV-videoer på nett. Poengter at droner i dag handler om alt fra livredning i fjellet til ingeniørkunst og film — og at valget de tar til videregående kan lede rett inn i denne bransjen.',
  },
  {
    id: 2,
    slug: 'teknologi',
    chapter: '02 · Teknologi',
    title: 'Hva er egentlig inni en drone?',
    shortTitle: 'Anatomi',
    speakerNotes:
      'Klikk gjennom de 5 delene på skjermen. Vis hvordan hvert eneste punkt henger sammen med skolefagene de kjenner fra ungdomsskolen og VGS: batterikjemi, fysikk, programmering og elektronikk.',
  },
  {
    id: 3,
    slug: 'bruksomrader',
    chapter: '03 · Norge i praksis',
    title: 'Hvor brukes droner i Norge i dag?',
    shortTitle: 'Bruksområder',
    speakerNotes:
      'Bytt mellom fanene for å vise konkrete norske eksempler. Mange 10.-klassinger tror droner bare er til feriebilder — vis hvordan redningstjenesten, kraftselskap og havbruk bruker dem hver dag.',
  },
  {
    id: 4,
    slug: 'fordeler',
    chapter: '04 · Pluss-siden',
    title: 'Alle fordelene med droner',
    shortTitle: 'Fordeler',
    speakerNotes:
      'Gå gjennom de seks hovedfordelene og bruk sammenligningen mellom helikopter og drone for å vise hvorfor bedrifter sparer både penger, tid og CO₂.',
  },
  {
    id: 5,
    slug: 'ulemper',
    chapter: '05 · Minus-siden',
    title: 'Ulempene og utfordringene du må kjenne til',
    shortTitle: 'Ulemper',
    speakerNotes:
      'Vær ærlig med elevene: en dronejobb er ikke bare å fly med kontroller i sola. Norsk kulde, strengt lovverk og mye papirarbeid er ekte utfordringer. Test luftromsreglene sammen i klassen.',
  },
  {
    id: 6,
    slug: 'simulator',
    chapter: '06 · Værlaboratorium',
    title: 'Tåler dronen oppdraget? Test selv',
    shortTitle: 'Simulator',
    speakerNotes:
      'La en elev styre glidebryterne for vind, kulde og kamera. Se hva som skjer med batteritiden når temperaturen kryper ned mot minusgrader. Gå deretter gjennom mytene til høyre.',
  },
  {
    id: 7,
    slug: 'utdanning',
    chapter: '07 · Studievalg',
    title: 'Hvordan velger du på videregående?',
    shortTitle: 'Veien på VGS',
    speakerNotes:
      'Dette er hovedpoenget for 10.-klassingene: det finnes ikke bare én vei. Vis forskjellen mellom yrkesfag (Elektro, TIF, IM) og studiespesialisering med realfag, og la dem teste interessekompasset.',
  },
  {
    id: 8,
    slug: 'oppsummering',
    chapter: '08 · Neste steg',
    title: 'Oppsummering og dine neste steg',
    shortTitle: 'Oppsummering',
    speakerNotes:
      'Oppsummer pluss og minus på én skjerm. Minn om søknadsfristen 1. mars på vigo.no og oppfordre dem til å stille spørsmål til elevene på verkstedet i dag.',
  },
];

export interface DronePart {
  id: string;
  number: number;
  name: string;
  role: string;
  description: string;
  specLabel: string;
  specValue: string;
  schoolSubject: string;
  x: number;
  y: number;
}

export const DRONE_PARTS: DronePart[] = [
  {
    id: 'fc',
    number: 1,
    name: 'Flykontroll (Flight Controller)',
    role: 'Dronens hjerne og balansesenter',
    description:
      'En liten datamaskin som leser av gyroskop og akselerometer hundrevis av ganger i sekundet. Den beregner nøyaktig hvor fort hver motor må spinne for at dronen ikke skal velte i vinden.',
    specLabel: 'Oppdateringsfrekvens',
    specValue: '1 000 – 8 000 Hz',
    schoolSubject: 'Programmering, reguleringsteknikk & matematikk',
    x: 50,
    y: 44,
  },
  {
    id: 'motors',
    number: 2,
    name: 'Børsteløse motorer & Propeller',
    role: 'Skaper løft og lynrask styring',
    description:
      'Fire (eller flere) kraftige elmotorer uten slitedeler som børster. To propeller snurrer med klokken og to mot klokken, slik at kreftene utligner hverandre og dronen kan styre presist i alle retninger.',
    specLabel: 'Rotasjonshastighet',
    specValue: 'Opptil 25 000 o/min',
    schoolSubject: 'Fysikk (krefter & aerodynamikk) & mekanikk',
    x: 21,
    y: 25,
  },
  {
    id: 'battery',
    number: 3,
    name: 'LiPo-batteri',
    role: 'Høy energi på kort tid',
    description:
      'Litium-polymer-batterier leverer enorm strømstyrke på kort tid slik at dronen kan løfte tungt utstyr. Samtidig er batterivekten og følsomheten for norsk kulde den største begrensningen.',
    specLabel: 'Typisk flytid',
    specValue: '22 – 42 min',
    schoolSubject: 'Naturfag, kjemi & elektroteknikk',
    x: 50,
    y: 63,
  },
  {
    id: 'sensors',
    number: 4,
    name: 'GPS, RTK & Hindringssensorer',
    role: 'Holder posisjon på centimeteren',
    description:
      'Satellittnavigasjon kombinert med bakkestasjoner (RTK) og radar/kameraer gjør at dronen kan stå bom stille i lufta og automatisk bremse før den treffer en kraftlinje eller fjellvegg.',
    specLabel: 'Posisjonspresisjon',
    specValue: '1 – 2 cm (med RTK)',
    schoolSubject: 'Geomatikk, elektronikk & sensorteknologi',
    x: 78,
    y: 25,
  },
  {
    id: 'payload',
    number: 5,
    name: 'Nyttelast (Kamera, Termisk & LiDAR)',
    role: 'Verktøyet som løser selve oppdraget',
    description:
      'Selve dronen er bare transportmiddelet. Det er kameraet med zoom, varmesøkende sensor (termisk) eller laserskanneren (LiDAR) under buken som skaper verdien for redningstjeneste, film eller ingeniører.',
    specLabel: 'Bæreevne (proff)',
    specValue: '0,5 – 6,0 kg',
    schoolSubject: 'Medieproduksjon, optikk & dataanalyse',
    x: 50,
    y: 80,
  },
];

export interface UseCase {
  id: string;
  label: string;
  headline: string;
  summary: string;
  norwegianExample: string;
  impactStat: string;
  impactLabel: string;
  skills: string;
  image: string;
  imageAlt: string;
}

export const USE_CASES: UseCase[] = [
  {
    id: 'rescue',
    label: 'Redning & Beredskap',
    headline: 'Finner savnede i fjellet før kulda tar dem',
    summary:
      'Når noen går seg vill i tåke eller tas av snøskred, kan politiet og Røde Kors sende opp droner med varmesøkende kamera på få minutter — lenge før et redningshelikopter rekker frem.',
    norwegianExample:
      'Norsk politi og frivillige mannskaper bruker droner daglig til søk etter savnede, oversikt ved skogbranner og kartlegging av skredfare langs norske veier.',
    impactStat: 'Under 4 min',
    impactLabel: 'Fra ankomst til søk i lufta',
    skills: 'Krisehåndtering · Termografi · Kartlesing',
    image: '/src/assets/images/drone_rescue_mountain_1796196680749.jpg',
    imageAlt: 'Norsk redningsoperatør som sender opp en termisk drone på snødekt fjellplatå',
  },
  {
    id: 'energy',
    label: 'Energi & Havbruk',
    headline: 'Inspeksjon av vindturbiner, strømnett og laksemerder',
    summary:
      'I stedet for at teknikere må klatre 100 meter opp i en vindturbin eller balansere i storm ved høyspentmaster, flyr en drone tett inntil og tar høyoppløselige bilder av sprekker og skader.',
    norwegianExample:
      'Kraftselskaper langs vestkysten og i Nord-Norge bruker autonome droner til å sjekke tusenvis av kilometer med strømlinjer og inspisere oppdrettsanlegg både over og under vann.',
    impactStat: '70 % raskere',
    impactLabel: 'Enn manuell klatreinspeksjon',
    skills: 'Elektrofag · Autonomi · Teknisk analyse',
    image: '/src/assets/images/drone_energy_inspection_1796196681836.jpg',
    imageAlt: 'Inspeksjonsdrone som undersøker en vindturbin ved norskekysten',
  },
  {
    id: 'media',
    label: 'Film, Sport & FPV',
    headline: 'Kameravinkler som før krevde helikopter',
    summary:
      'FPV-droner (First Person View) styres med videobriller og kan følge alpinister, syklister og racerbiler i over 120 km/t gjennom trange passasjer med total kontroll.',
    norwegianExample:
      'Norske TV-produksjoner, reiselivsfilmer fra Lofoten og ekstremsport-sendinger bruker spesialbygde FPV-droner for å skape levende bilder publikum aldri har sett før.',
    impactStat: '120+ km/t',
    impactLabel: 'Toppfart på moderne FPV-rigg',
    skills: 'Foto & komposisjon · Lodding · Finmotorikk',
    image: '/src/assets/images/drone_fpv_film_1796196681812.jpg',
    imageAlt: 'Karbon-FPV-drone med actionkamera over norsk skog og elvedal',
  },
  {
    id: 'mapping',
    label: 'Bygg, Vei & Skog',
    headline: 'Laserskanning som lager 3D-modeller av Norge',
    summary:
      'Med LiDAR-laser under dronen måles millioner av punkter på bakken i sekundet. Ingeniører får nøyaktige 3D-kart for å planlegge nye tunneler, veier og klimatilpasning.',
    norwegianExample:
      'Entreprenører og kommuner bruker droner hver uke til å beregne hvor mye stein som er sprengt ut på byggeplasser, og til å overvåke barkbilleangrep i norsk skog.',
    impactStat: '1–2 cm',
    impactLabel: 'Nøyaktighet på 3D-terrengmodell',
    skills: 'Matematikk · 3D-modellering · Geodata',
    image: '/src/assets/images/drone_vgs_workshop_1796196682240.jpg',
    imageAlt: 'Teknisk verkstedbenk på videregående skole med dronebygging og telemetri på bærbar PC',
  },
];

export interface ProItem {
  id: string;
  title: string;
  category: string;
  description: string;
  metric: string;
}

export const PRO_ITEMS: ProItem[] = [
  {
    id: 'safety',
    title: 'Mindre risiko for mennesker (HMS)',
    category: 'Sikkerhet',
    description:
      'Droner tar over de kjedelige, skitne og farlige oppdragene: høyspentmaster, rasutsatte fjellsider, broer og kjemiske anlegg.',
    metric: 'Null fallrisiko i høyden',
  },
  {
    id: 'climate',
    title: 'Lavere utslipp og grønn teknologi',
    category: 'Miljø',
    description:
      'En elektrisk drone som lades med norsk vannkraft erstatter tunge helikoptre og dieseldrevne servicebåter på inspeksjonsrunder.',
    metric: 'Opptil 95 % lavere CO₂',
  },
  {
    id: 'speed',
    title: 'Ekstrem tidsbesparelse i felt',
    category: 'Effektivitet',
    description:
      'Et område som tidligere tok to landmålere tre dager å gå gjennom til fots, kan kartlegges komplett fra lufta på under 45 minutter.',
    metric: '10× raskere kartlegging',
  },
  {
    id: 'precision',
    title: 'Tidlig feilsøking med sensorer',
    category: 'Presisjon',
    description:
      'Termiske kameraer oppdager varmgang i strømnettet eller lekkasjer i fjernvarmerør før det oppstår brann eller strømbrudd.',
    metric: 'Millimeter-deteksjon',
  },
  {
    id: 'career',
    title: 'Voksende jobbmarked for unge',
    category: 'Karriere',
    description:
      'Norge ligger langt fremme på bruk av droner i energi, havbruk og forsvar. Bedrifter trenger både piloter, reparatører og programmerere.',
    metric: 'Sterk etterspørsel i hele landet',
  },
  {
    id: 'variety',
    title: 'Variert arbeidshverdag',
    category: 'Arbeidsliv',
    description:
      'Du slipper å sitte stille på et kontor 100 % av tiden. Du får kombinere praktisk arbeid ute i naturen med moderne data og teknologi.',
    metric: 'Feltarbeid + kontorteknologi',
  },
];

export interface ConItem {
  id: string;
  title: string;
  category: string;
  description: string;
  realityCheck: string;
}

export const CON_ITEMS: ConItem[] = [
  {
    id: 'laws',
    title: 'Strengt lovverk og mange flyforbudssoner',
    category: 'Regelverk',
    description:
      'Du kan ikke fly hvor som helst. Det er forbudssoner 5 km rundt flyplasser, over folkemengder, nær militære anlegg og i mange verneområder.',
    realityCheck: 'Krever sertifikat (A1/A3 eller A2) og ofte forhåndsgodkjenning.',
  },
  {
    id: 'weather',
    title: 'Norsk vær, sterk vind og ising',
    category: 'Klima',
    description:
      'Regn, sludd, tåke og kuling langs norskekysten gjør at mange planlagte flydager må avlyses. Kulde kan også gi farlig ising på propellene.',
    realityCheck: 'Under –10 °C mister batteriene ofte 25–40 % av kapasiteten.',
  },
  {
    id: 'battery',
    title: 'Kort flytid og kostbart vedlikehold',
    category: 'Teknikk',
    description:
      'De fleste profesjonelle droner må lande etter 25–40 minutter. Batterier er ferskvare, dyre å bytte ut og krever streng sikkerhet under transport og lading.',
    realityCheck: 'Et proff-batterisett koster ofte 5 000–12 000 kr og varer ~200 turer.',
  },
  {
    id: 'paperwork',
    title: 'Mer planlegging enn faktisk flyging',
    category: 'Arbeidsmengde',
    description:
      'Mange tror jobben bare handler om å styre med stikker. I virkeligheten går størstedelen av tiden til risikovurdering, loggføring og databehandling.',
    realityCheck: 'Ca. 20 % flyging i lufta · 80 % forarbeid, sikkerhet og etterarbeid.',
  },
  {
    id: 'privacy',
    title: 'Personvern, støy og skepsis fra folk',
    category: 'Samfunn',
    description:
      'Droner bråker og bærer kamera. Mange blir utrygge når de ser en drone nær bolighus, strender eller hytter, selv når oppdraget er lovlig.',
    realityCheck: 'Du må alltid følge personvernloven og informere berørte naboer.',
  },
  {
    id: 'responsibility',
    title: 'Stort økonomisk og juridisk ansvar',
    category: 'Risiko',
    description:
      'En industridrone med kamera kan koste over 250 000 kr. Hvis du gjør en pilotfeil og krasjer i et bygg eller en person, er det du som er ansvarlig.',
    realityCheck: 'Krever ansvarsforsikring og nulltoleranse for slurv.',
  },
];

export interface AirspaceScenario {
  id: string;
  label: string;
  allowed: 'allowed' | 'conditional' | 'forbidden';
  statusText: string;
  explanation: string;
}

export const AIRSPACE_SCENARIOS: AirspaceScenario[] = [
  {
    id: 'stadium',
    label: 'Over en full fotballkamp',
    allowed: 'forbidden',
    statusText: 'Forbudt i åpen kategori',
    explanation:
      'Det er strengt forbudt å fly over ansamlinger av mennesker i åpen kategori (A1–A3), uansett hvor liten dronen er, på grunn av fallrisiko.',
  },
  {
    id: 'airport',
    label: '3 km unna nærmeste flyplass',
    allowed: 'forbidden',
    statusText: 'Forbudt uten flytårn-klarering',
    explanation:
      'Innenfor 5 km fra en lufthavn er det flyforbudssone for vanlige droner. Brudd kan gi store bøter og politianmeldelse.',
  },
  {
    id: 'mountain',
    label: 'På fjellet, 80 m høyde, i sikte',
    allowed: 'conditional',
    statusText: 'Tillatt med registrering og hensyn',
    explanation:
      'Tillatt opptil 120 m høyde så lenge du ser dronen hele tiden (VLOS), ikke er i verneområde med droneforbud og respekterer dyreliv.',
  },
];

export interface MythItem {
  id: string;
  myth: string;
  reality: string;
}

export const MYTH_ITEMS: MythItem[] = [
  {
    id: 'gaming',
    myth: '«Å være dronepilot er akkurat som å spille dataspill hele dagen.»',
    reality:
      'Virkelighet: Selve flygingen er bare en liten del av jobben. Det meste handler om sjekklister, værvurdering, luftromssøknader og å analysere bildene eller 3D-dataene etterpå.',
  },
  {
    id: 'anywhere',
    myth: '«Hvis dronen veier under 250 gram kan jeg fly hvor jeg vil.»',
    reality:
      'Virkelighet: Reglene er enklere under 250 g, men 5 km-sonen rundt flyplasser, forbud over folkemengder, naturreservater og personvernloven gjelder fortsatt fullt ut.',
  },
  {
    id: 'autonomous',
    myth: '«Autonome droner gjør at ingen trenger piloter eller teknikere lenger.»',
    reality:
      'Virkelighet: Jo mer avanserte dronene blir, desto større blir behovet for folk som kan programmere rutene, vedlikeholde sensorene og ta ansvar i komplekse oppdrag.',
  },
  {
    id: 'hobby',
    myth: '«Du må ta høyere utdanning i mange år for å jobbe med droner.»',
    reality:
      'Virkelighet: Flere yrkesfag på VGS (som Elektro og TIF) kan føre deg rett inn i læretid og jobb som tekniker eller operatør — eller du kan bygge videre med ingeniørstudier.',
  },
];

export interface VgsPathway {
  id: string;
  program: string;
  type: 'Yrkesfag' | 'Studieforberedende';
  vg2Vg3: string;
  droneRole: string;
  subjects: string;
  description: string;
}

export const VGS_PATHWAYS: VgsPathway[] = [
  {
    id: 'elektro',
    program: 'Elektro og datateknologi',
    type: 'Yrkesfag',
    vg2Vg3: 'Vg2 Dronefag / Dataelektroniker → Læretid & Fagbrev',
    droneRole: 'Dronetekniker, systemoperatør & vedlikehold',
    subjects: 'Elektronikk · Sensorer · Programmering · Sikkerhet',
    description:
      'Den mest direkte praktiske veien. Du lærer å feilsøke kretskort, lodde, sette opp radiokommunikasjon og vedlikeholde avanserte dronesystemer — og det finnes eget Vg2-løp innen dronefag (bl.a. i Nordland) og dataelektroniker.',
  },
  {
    id: 'tif',
    program: 'Teknologi- og industrifag (TIF)',
    type: 'Yrkesfag',
    vg2Vg3: 'Vg2 Industriteknologi / Flyfag → Fagbrev',
    droneRole: 'Mekaniker, komposittbygger & felttekniker',
    subjects: 'Mekanikk · Materialteknikk · Konstruksjon · HMS',
    description:
      'Perfekt hvis du liker å bygge og skru. Du lærer hvordan lette karbonrammer, motorer, girsystemer og større ubemannede luftfartøy konstrueres og holdes luftdyktige.',
  },
  {
    id: 'realfag',
    program: 'Studiespesialisering (Realfag)',
    type: 'Studieforberedende',
    vg2Vg3: 'Matematikk R1/R2 + Fysikk 1/2 → Universitet / Høyskole',
    droneRole: 'Autonomi-utvikler, kybernetiker & droneingeniør',
    subjects: 'Matematikk R1/R2 · Fysikk · Informasjonsteknologi',
    description:
      'Veien for deg som vil designe fremtidens droner, skrive koden som får svermer til å fly selv, eller jobbe med kunstig intelligens og robotikk på studier som NTNU eller UiT.',
  },
  {
    id: 'im',
    program: 'Informasjonsteknologi og medieproduksjon (IM)',
    type: 'Yrkesfag',
    vg2Vg3: 'Vg2 Medieproduksjon / IT-utvikling → Fagbrev / Påbygg',
    droneRole: 'FPV-filmfotograf, 3D-visualiserer & medieprodusent',
    subjects: 'Foto & video · Redigering · IT · Visuell historiefortelling',
    description:
      'For deg som er mest opptatt av kameraet og det visuelle resultatet. Du lærer lys, komposisjon, videoredigering og IT-verktøy som gjør rå droneopptak til ferdige produksjoner.',
  },
];

export interface CompassQuestion {
  id: string;
  question: string;
  options: {
    label: string;
    pathwayId: string;
  }[];
}

export const COMPASS_QUESTIONS: CompassQuestion[] = [
  {
    id: 'q1',
    question: 'Hva høres mest gøy ut i en praktisk økt på skolen?',
    options: [
      { label: 'Lodde elektronikk og teste sensorer', pathwayId: 'elektro' },
      { label: 'Bygge rammer og skru på motorer', pathwayId: 'tif' },
      { label: 'Regne på flybaner og skrive kode', pathwayId: 'realfag' },
      { label: 'Filme actionscener og redigere video', pathwayId: 'im' },
    ],
  },
  {
    id: 'q2',
    question: 'Hvilken rolle vil du helst ha i et droneprosjekt?',
    options: [
      { label: 'Feilsøke systemer og sikre at alt virker', pathwayId: 'elektro' },
      { label: 'Designe og reparere selve maskinvaren', pathwayId: 'tif' },
      { label: 'Programmere dronen til å fly helt selv', pathwayId: 'realfag' },
      { label: 'Styre kameraet og lage sluttproduktet', pathwayId: 'im' },
    ],
  },
  {
    id: 'q3',
    question: 'Hvordan ser drømmeveien etter VGS ut for deg?',
    options: [
      { label: 'Raskt ut i lære og fagbrev med elektronikk', pathwayId: 'elektro' },
      { label: 'Praktisk fagbrev i industri eller luftfart', pathwayId: 'tif' },
      { label: 'Studere ingeniørfag eller robotikk videre', pathwayId: 'realfag' },
      { label: 'Jobbe kreativt i medie-, film- eller IT-bransjen', pathwayId: 'im' },
    ],
  },
];

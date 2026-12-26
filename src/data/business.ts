export type ServiceId =
  | 'caldaie'
  | 'climatizzazione'
  | 'pavimento-idraulica'
  | 'solare-rinnovabili';

export type ConfiguratorServiceId =
  | 'caldaia-assistenza'
  | 'clima-pompa'
  | 'pavimento-idraulica'
  | 'solare-termico'
  | 'manutenzione-stagionale';

export type PropertyTypeId =
  | 'appartamento-casa'
  | 'villa-indipendente'
  | 'trullo-masseria'
  | 'bb-casa-vacanza'
  | 'locale-condominio';

export type ZoneId =
  | 'carovigno'
  | 'specchiolla-sabina'
  | 'ostuni'
  | 'san-vito'
  | 'serranova-contrade'
  | 'brindisi-provincia';

export type UrgencyId =
  | 'urgente'
  | 'entro-settimana'
  | 'preventivo-lavori'
  | 'stagionale';

export interface BusinessInfo {
  brandName: string;
  legalName: string;
  ownerName: string;
  city: string;
  province: string;
  region: string;
  address: string;
  postalCode: string;
  fullAddress: string;
  foundedYear: number;
  foundedDate: string;
  yearsActiveLabel: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  landlineDisplay: string;
  landlineHref: string;
  email: string;
  pec: string;
  vat: string;
  rea: string;
  ateco: string;
  atecoLabel: string;
  catBrandNote: string;
}

export const BUSINESS: BusinessInfo = {
  brandName: 'Uni Termica',
  legalName: 'Uni Termica di Franco Martucci',
  ownerName: 'Franco Martucci',
  city: 'Carovigno',
  province: 'BR',
  region: 'Puglia',
  address: 'Via Carbinia 49',
  postalCode: '72012',
  fullAddress: 'Via Carbinia 49, 72012 Carovigno (BR)',
  foundedYear: 2002,
  foundedDate: '20 maggio 2002',
  yearsActiveLabel: '24 anni di attività',
  phoneDisplay: '+39 338 914 1775',
  phoneHref: 'tel:+393389141775',
  whatsappNumber: '393389141775',
  landlineDisplay: '0831 991019',
  landlineHref: 'tel:+390831991019',
  email: 'unitermica2000@alice.it',
  pec: 'unitermica200@pec.it',
  vat: '01980160749',
  rea: 'BR-112558',
  ateco: '43.22',
  atecoLabel:
    "Installazione di impianti idraulici, di riscaldamento e di condizionamento dell'aria",
  catBrandNote:
    'Centro assistenza tecnica Radiant censito per la provincia di Brindisi e interventi su impianti multi-marca',
};

export interface ServiceItem {
  id: ServiceId;
  tabLabel: string;
  title: string;
  shortTitle: string;
  summary: string;
  deliverables: string[];
  image?: string;
  imageAlt: string;
  visualType?: 'clima-elevation';
  configuratorServiceId: ConfiguratorServiceId;
  ctaLabel: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'caldaie',
    tabLabel: 'Caldaie e assistenza',
    title: "Acqua calda costante e consumi sotto controllo tutto l'anno",
    shortTitle: 'Caldaie a condensazione e assistenza',
    summary:
      'Sostituzione, installazione e manutenzione ordinaria di caldaie murali e a basamento, con rilascio della Dichiarazione di Conformità DM 37/08. Esperienza consolidata come centro assistenza Radiant e interventi tecnici su apparecchi multi-marca.',
    deliverables: [
      'Installazione caldaie a condensazione ad alto rendimento',
      'Controllo fumi, pulizia scambiatori e manutenzione programmata',
      'Diagnosi guasti su caldaie Radiant e principali marchi diffusi',
      'Adeguamento canne fumarie e verifica sicurezza gas',
    ],
    image: '/images/service-caldaia.jpg',
    imageAlt:
      'Vano tecnico luminoso con caldaia murale a condensazione e collettori in rame installati in modo ordinato',
    configuratorServiceId: 'caldaia-assistenza',
    ctaLabel: 'Configura richiesta per caldaia',
  },
  {
    id: 'climatizzazione',
    tabLabel: 'Clima e pompe di calore',
    title: 'Fresco silenzioso in estate e riscaldamento efficiente in inverno',
    shortTitle: 'Climatizzatori inverter e pompe di calore',
    summary:
      'Progettazione e posa di impianti mono e multisplit, soluzioni canalizzate discrete per abitazioni e strutture ricettive, e pompe di calore aria-acqua integrate con i sistemi esistenti per ridurre il consumo energetico stagionale.',
    deliverables: [
      'Climatizzatori inverter ad alta efficienza e bassa rumorosità',
      'Sistemi canalizzati integrati in controsoffitti per ville e B&B',
      'Pompe di calore per riscaldamento, raffrescamento e acqua sanitaria',
      'Sanificazione periodica, ricarica e controllo perdite circuito',
    ],
    imageAlt:
      'Sezione tecnica di climatizzazione inverter e canalizzata in ambiente mediterraneo in pietra chiara',
    visualType: 'clima-elevation',
    configuratorServiceId: 'clima-pompa',
    ctaLabel: 'Configura richiesta per climatizzazione',
  },
  {
    id: 'pavimento-idraulica',
    tabLabel: 'Pavimento e idraulica',
    title: 'Calore uniforme in ogni stanza senza ingombri a parete',
    shortTitle: 'Riscaldamento a pavimento e termoidraulica',
    summary:
      'Realizzazione di impianti radianti a pavimento ideali per ristrutturazioni e nuove costruzioni in Alto Salento, affiancati da collettori idronici bilanciati, linee idrico-sanitarie complete e installazione di stufe e camini.',
    deliverables: [
      'Posa serpentine radianti a pavimento con bilanciamento per stanza',
      'Rifacimento completo di linee idriche, scarichi e centrali termiche',
      "Installazione e integrazione di stufe e camini con l'impianto termico",
      'Dichiarazione di Conformità finale secondo DM 37/08',
    ],
    image: '/images/service-pavimento.jpg',
    imageAlt:
      'Posa geometrica di tubazioni per riscaldamento radiante a pavimento collegate al collettore in acciaio inox',
    configuratorServiceId: 'pavimento-idraulica',
    ctaLabel: 'Configura richiesta per impianto termoidraulico',
  },
  {
    id: 'solare-rinnovabili',
    tabLabel: 'Solare termico e rinnovabili',
    title: 'Sfrutta il sole di Puglia per abbattere la bolletta energetica',
    shortTitle: 'Solare termico e integrazione rinnovabili',
    summary:
      "Sistemi a pannelli solari termici dimensionati sul fabbisogno reale di famiglie e case vacanza, con accumulo coibentato e abbinamento diretto a caldaie a condensazione o pompe di calore per acqua calda gratuita per buona parte dell'anno.",
    deliverables: [
      'Impianti solari termici a circolazione naturale o forzata',
      'Integrazione con bollitori, caldaie e pompe di calore esistenti',
      "Dimensionamento mirato per nuclei familiari e picchi estivi dei B&B",
      "Controllo glicole, valvole di sicurezza e resa stagionale",
    ],
    image: '/images/service-solare.jpg',
    imageAlt:
      'Pannelli solari termici moderni installati su copertura bianca pugliese con vista sugli uliveti',
    configuratorServiceId: 'solare-termico',
    ctaLabel: 'Configura richiesta per solare termico',
  },
];

export interface AudienceTrack {
  id: string;
  title: string;
  subtitle: string;
  points: string[];
  preselectedProperty: PropertyTypeId;
}

export const AUDIENCES: AudienceTrack[] = [
  {
    id: 'famiglie',
    title: 'Famiglie e residenti a Carovigno',
    subtitle:
      'Interventi chiari, tempi concordati e assistenza diretta dal titolare senza intermediari o call center esterni.',
    points: [
      'Sostituzione rapida di caldaie datate e climatizzatori inefficienti',
      'Controlli periodici e manutenzioni programmate prima della stagione',
      'Rifacimento impianti idraulici e termici con documentazione DM 37/08',
    ],
    preselectedProperty: 'appartamento-casa',
  },
  {
    id: 'ville-strutture',
    title: 'Ville, trulli, masserie e B&B',
    subtitle:
      "Soluzioni discrete e affidabili pensate per garantire comfort continuo agli ospiti tra maggio e ottobre e protezione dell'impianto in inverno.",
    points: [
      'Climatizzazione silenziosa e canalizzata rispettosa della pietra locale',
      'Pompe di calore e solare termico dimensionati per più bagni e docce',
      "Piani di apertura e verifica tecnica pre-stagione su tutta l'area costiera",
    ],
    preselectedProperty: 'villa-indipendente',
  },
];

export interface MethodStep {
  number: string;
  title: string;
  description: string;
}

export const METHOD_STEPS: MethodStep[] = [
  {
    number: '1',
    title: 'Ascolto e sopralluogo tecnico',
    description:
      'Raccogliamo i dati essenziali via telefono o WhatsApp e verifichiamo sul posto esposizione, isolamenti, linee esistenti e consumi effettivi.',
  },
  {
    number: '2',
    title: 'Proposta chiara e dimensionata',
    description:
      'Definiamo la soluzione tecnica adeguata al tipo di immobile, spiegando in anticipo tempi di posa, materiali impiegati e alternative praticabili.',
  },
  {
    number: '3',
    title: "Installazione pulita a regola d'arte",
    description:
      'Posa ordinata di tubazioni, collettori e unità, prove di tenuta, prima accensione e taratura ottimale per limitare consumi e rumorosità.',
  },
  {
    number: '4',
    title: 'Conformità DM 37/08 e continuità',
    description:
      'Consegna della Dichiarazione di Conformità dove prevista e disponibilità diretta nel tempo per tagliandi, verifiche stagionali e ricambi.',
  },
];

export interface TerritoryZone {
  id: ZoneId;
  name: string;
  shortLabel: string;
  x: number;
  y: number;
  labelOffsetX: number;
  labelOffsetY: number;
  textAnchor: 'start' | 'middle' | 'end';
  coverageNote: string;
  typicalWork: string;
  isHub?: boolean;
}

export const TERRITORY_ZONES: TerritoryZone[] = [
  {
    id: 'carovigno',
    name: 'Carovigno (sede operativa)',
    shortLabel: 'Carovigno',
    x: 245,
    y: 162,
    labelOffsetX: 0,
    labelOffsetY: -18,
    textAnchor: 'middle',
    coverageNote: 'Presidio diretto dalla sede di Via Carbinia 49 con massima priorità di intervento.',
    typicalWork: 'Assistenza caldaie, climatizzazione residenziale, impianti completi e ristrutturazioni termiche.',
    isHub: true,
  },
  {
    id: 'specchiolla-sabina',
    name: 'Specchiolla e Torre Santa Sabina',
    shortLabel: 'Specchiolla / S. Sabina',
    x: 288,
    y: 92,
    labelOffsetX: 12,
    labelOffsetY: -10,
    textAnchor: 'start',
    coverageNote: 'Copertura costante sulla fascia costiera, ideale per aperture estive e controlli pre-stagione.',
    typicalWork: 'Climatizzatori resistenti alla salsedine, solare termico e pompe di calore per case al mare.',
  },
  {
    id: 'ostuni',
    name: 'Ostuni e campagne limitrofe',
    shortLabel: 'Ostuni',
    x: 132,
    y: 146,
    labelOffsetX: -12,
    labelOffsetY: -12,
    textAnchor: 'end',
    coverageNote: 'Interventi programmati su centro storico, contrade collinari e proprietà ricettive.',
    typicalWork: 'Impianti canalizzati discreti in trulli e ville, riscaldamento a pavimento e caldaie.',
  },
  {
    id: 'san-vito',
    name: 'San Vito dei Normanni',
    shortLabel: 'San Vito dei Normanni',
    x: 256,
    y: 238,
    labelOffsetX: 0,
    labelOffsetY: 24,
    textAnchor: 'middle',
    coverageNote: "Collegamento rapido nell'entroterra brindisino per privati, uffici e attività locali.",
    typicalWork: 'Sostituzione caldaie a condensazione, manutenzione programmata e climatizzazione multisplit.',
  },
  {
    id: 'serranova-contrade',
    name: 'Serranova e riserva di Torre Guaceto',
    shortLabel: 'Serranova',
    x: 368,
    y: 162,
    labelOffsetX: 14,
    labelOffsetY: 5,
    textAnchor: 'start',
    coverageNote: 'Assistenza dedicata alle masserie e alle abitazioni immerse negli uliveti verso la costa sud.',
    typicalWork: 'Centrali termiche in pompa di calore, solare termico per B&B e revisioni idrauliche.',
  },
  {
    id: 'brindisi-provincia',
    name: 'Brindisi e comuni della provincia',
    shortLabel: 'Brindisi',
    x: 422,
    y: 248,
    labelOffsetX: 0,
    labelOffsetY: 24,
    textAnchor: 'middle',
    coverageNote: 'Servizio su appuntamento per sopralluoghi tecnici, assistenza Radiant e nuovi impianti.',
    typicalWork: 'Assistenza tecnica su caldaie Radiant, impianti civili e riqualificazione energetica.',
  },
];

export interface ConfigOption<T extends string> {
  id: T;
  label: string;
}

export const CONFIGURATOR_OPTIONS: {
  services: ConfigOption<ConfiguratorServiceId>[];
  propertyTypes: ConfigOption<PropertyTypeId>[];
  zones: ConfigOption<ZoneId>[];
  urgencies: ConfigOption<UrgencyId>[];
} = {
  services: [
    { id: 'caldaia-assistenza', label: 'Caldaia o assistenza' },
    { id: 'clima-pompa', label: 'Clima o pompa di calore' },
    { id: 'pavimento-idraulica', label: 'Pavimento o idraulica' },
    { id: 'solare-termico', label: 'Solare termico' },
    { id: 'manutenzione-stagionale', label: 'Tagliando o apertura B&B' },
  ],
  propertyTypes: [
    { id: 'appartamento-casa', label: 'Appartamento o casa' },
    { id: 'villa-indipendente', label: 'Villa indipendente' },
    { id: 'trullo-masseria', label: 'Trullo o masseria' },
    { id: 'bb-casa-vacanza', label: 'B&B o casa vacanza' },
    { id: 'locale-condominio', label: 'Locale o condominio' },
  ],
  zones: [
    { id: 'carovigno', label: 'Carovigno' },
    { id: 'specchiolla-sabina', label: 'Specchiolla / Torre S. Sabina' },
    { id: 'ostuni', label: 'Ostuni' },
    { id: 'san-vito', label: 'San Vito dei Normanni' },
    { id: 'serranova-contrade', label: 'Serranova e contrade' },
    { id: 'brindisi-provincia', label: 'Brindisi e provincia' },
  ],
  urgencies: [
    { id: 'urgente', label: 'Guasto urgente' },
    { id: 'entro-settimana', label: 'Entro pochi giorni' },
    { id: 'preventivo-lavori', label: 'Preventivo per lavori' },
    { id: 'stagionale', label: 'Controllo pre-stagione' },
  ],
};

export interface QuoteState {
  service: ConfiguratorServiceId;
  propertyType: PropertyTypeId;
  zone: ZoneId;
  urgency: UrgencyId;
  name: string;
  notes: string;
}

export function getOptionLabel<T extends string>(
  list: ConfigOption<T>[],
  id: T
): string {
  return list.find((item) => item.id === id)?.label ?? id;
}

export function getContextualNote(state: QuoteState): {
  title: string;
  body: string;
} {
  if (state.urgency === 'urgente') {
    return {
      title: 'Per fermo impianto o perdita attiva',
      body: 'Invia il riepilogo su WhatsApp oppure chiama subito il +39 338 914 1775 per verificare la disponibilità più rapida in zona.',
    };
  }
  if (
    state.service === 'solare-termico' ||
    state.service === 'clima-pompa' ||
    state.service === 'caldaia-assistenza'
  ) {
    return {
      title: 'Valutazione efficienza e incentivi',
      body: 'Durante il sopralluogo verifichiamo se la sostituzione o il nuovo impianto rientra nelle agevolazioni fiscali o nei bandi Conto Termico vigenti.',
    };
  }
  if (
    state.propertyType === 'bb-casa-vacanza' ||
    state.propertyType === 'trullo-masseria' ||
    state.service === 'manutenzione-stagionale'
  ) {
    return {
      title: 'Pianificazione dedicata a strutture e seconde case',
      body: 'Possiamo programmare verifiche e manutenzioni prima degli arrivi estivi, così da evitare blocchi imprevisti in alta stagione.',
    };
  }
  return {
    title: 'Risposta diretta senza intermediari',
    body: 'Il messaggio arriva direttamente al numero operativo di Franco Martucci con tutti i dettagli essenziali per ricontattarti in modo preciso.',
  };
}

export function buildWhatsAppMessage(state: QuoteState): string {
  const serviceLabel = getOptionLabel(CONFIGURATOR_OPTIONS.services, state.service);
  const propertyLabel = getOptionLabel(
    CONFIGURATOR_OPTIONS.propertyTypes,
    state.propertyType
  );
  const zoneLabel = getOptionLabel(CONFIGURATOR_OPTIONS.zones, state.zone);
  const urgencyLabel = getOptionLabel(CONFIGURATOR_OPTIONS.urgencies, state.urgency);

  const lines: string[] = [
    'Buongiorno Franco, vorrei richiedere un intervento o preventivo con Uni Termica:',
    '',
    `Servizio: ${serviceLabel}`,
    `Immobile: ${propertyLabel}`,
    `Zona: ${zoneLabel}`,
    `Priorità: ${urgencyLabel}`,
  ];

  const cleanName = state.name.trim();
  const cleanNotes = state.notes.trim();

  if (cleanName) {
    lines.push(`Nome: ${cleanName}`);
  }
  if (cleanNotes) {
    lines.push(`Dettagli: ${cleanNotes}`);
  }

  lines.push('', 'Attendo riscontro per concordare un contatto o sopralluogo. Grazie.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(state: QuoteState): string {
  const message = buildWhatsAppMessage(state);
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-zone',
    question: 'In quali comuni e contrade operate oltre Carovigno?',
    answer:
      "La sede operativa è in Via Carbinia 49 a Carovigno. Interveniamo regolarmente su Specchiolla, Torre Santa Sabina, Serranova, Ostuni, San Vito dei Normanni e nei principali comuni della provincia di Brindisi.",
  },
  {
    id: 'faq-marchi',
    question: 'Eseguite assistenza solo su caldaie Radiant o anche su altri marchi?',
    answer:
      'Uni Termica risulta storicamente censita come centro assistenza tecnica Radiant per la provincia di Brindisi. Operiamo inoltre per installazione, manutenzione e riparazione su impianti termici, caldaie e climatizzatori dei principali marchi diffusi sul mercato.',
  },
  {
    id: 'faq-conformita',
    question: 'Viene rilasciata la Dichiarazione di Conformità degli impianti?',
    answer:
      "Sì. Al termine dell'installazione o dell'adeguamento di impianti idraulici, termici e di climatizzazione rilasciamo la documentazione tecnica e la Dichiarazione di Conformità prevista dal DM 37/08.",
  },
  {
    id: 'faq-ville-bb',
    question: 'Seguite anche ville, trulli e B&B con proprietari fuori regione?',
    answer:
      'Certamente. Concordiamo il sopralluogo o il controllo pre-stagione anche tramite referente locale o custode e aggiorniamo il proprietario via WhatsApp con riepilogo chiaro degli interventi necessari.',
  },
  {
    id: 'faq-sopralluogo',
    question: 'Quali informazioni conviene inviare per ricevere un preventivo preciso?',
    answer:
      "Bastano il tipo di intervento desiderato, la tipologia di immobile, la località e una breve nota sull'impianto attuale. Il configuratore guidato presente in questa pagina prepara già un messaggio completo pronto da inviare su WhatsApp.",
  },
  {
    id: 'faq-urgenza',
    question: 'Come richiedere un intervento prioritario in caso di guasto?',
    answer:
      "Se la caldaia è in blocco o è presente una perdita d'acqua, consigliamo di selezionare la priorità Guasto urgente nel configuratore oppure di chiamare direttamente il numero +39 338 914 1775 (alternativa fissa 0831 991019).",
  },
];

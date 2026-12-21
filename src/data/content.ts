export type PageId =
  | 'home'
  | 'services'
  | 'systems'
  | 'projects'
  | 'about'
  | 'resources'
  | 'contact';

export const MEDIA = {
  // Real original brand logos & photography downloaded from dfwurethane.com
  logoDark: '/src/assets/original/logo-dark.png',
  logoWhite: '/src/assets/original/logo-white.png',
  logoSymbolWhite: '/src/assets/original/logo-symbol-white.png',
  logoSymbolGreen: '/src/assets/original/logo-symbol-green.png',
  realCrewRoof: '/src/assets/original/home-hero-1.jpg',
  realAerialRoof: '/src/assets/original/home-roof-2.jpg',
  realDataWarehouse: '/src/assets/original/data-warehouse-modbit.jpg',
  realScottishRite: '/src/assets/original/scottish-rite-8.jpg',
  realScottishRiteWide: '/src/assets/original/scottish-rite-museum-6.jpg',
  realScottishRiteAlt: '/src/assets/original/scottish-rite-museum-1.jpg',
  realSharedHousing: '/src/assets/original/shared-housing-after.jpg',
  realSantasHelpers: '/src/assets/original/santas-helpers-1.jpg',
  realSantasHelpers2: '/src/assets/original/santas-helpers-2.jpg',
  realSantasHelpers4: '/src/assets/original/santas-helpers-4.jpg',
  realBillyBobs: '/src/assets/original/billy-bobs.jpg',
  realMetalSpray0249: '/src/assets/original/img-0249.jpg',
  realWindScreen5245: '/src/assets/original/img-5245.jpg',
  realWindScreen5246: '/src/assets/original/img-5246.jpg',
  realHandSpray5567: '/src/assets/original/img-5567.jpg',
  realWalkInFreezer: '/src/assets/original/walk-in-freezer.jpg',
  realRubberCoating: '/src/assets/original/rubber-roof-coating.jpg',
  realSummerHeat: '/src/assets/original/spray-foam-summer-heat.jpg',

  // High-resolution supplementary architectural imagery for remaining slots
  heroRoof: '/src/assets/images/hero_commercial_roof_1797860624985.jpg',
  spfCrew: '/src/assets/images/spf_application_crew_1797860626048.jpg',
  siliconeFinish: '/src/assets/images/silicone_coating_finish_1797860626023.jpg',
  warehouseComplex: '/src/assets/images/warehouse_metal_roof_1797860625170.jpg',
  inspectionEngineers: '/src/assets/images/roof_inspection_engineer_1797860626970.jpg',
  foamCutaway: '/src/assets/images/spray_foam_cutaway_1797860627417.jpg',
} as const;

export const COMPANY = {
  name: 'DFW Urethane',
  legalName: 'Dallas Urethane, Inc.',
  taglineShort: 'Leaders in Insulated Roofing',
  founded: 1986,
  tagline:
    'Commercial spray polyurethane foam roofing, silicone roof coatings, and insulation built to perform for decades.',
  phoneDallas: '(972) 222-8462',
  phoneDallasHref: 'tel:+19722228462',
  phoneFortWorth: '(817) 654-0510',
  phoneFortWorthHref: 'tel:+18176540510',
  fax: '(972) 564-4564',
  email: 'johnewell@dfwurethane.com',
  emailHref: 'mailto:johnewell@dfwurethane.com',
  mailingAddress: 'P.O. Box 1918, Forney, TX 75126',
  officeAddress: '3400 W Division St, Ste 500, Arlington, TX 76012',
  mapsUrl: 'https://www.google.com/maps?cid=6317655439143681838',
  website: 'https://dfwurethane.com/',
  youtubeChannel: 'https://www.youtube.com/user/dfwurethane',
  facebookUrl: 'https://www.facebook.com/dfwurethane',
  linkedinUrl: 'https://www.linkedin.com/company/dfw-urethane',
  twitterUrl: 'https://x.com/dfwurethane',
  bbbDallasUrl: 'http://dallas.bbb.org/',
  bbbFortWorthUrl: 'http://fortworth.bbb.org/',
  spfaUrl: 'http://www.sprayfoam.org/',
  bbbAccreditedSince: 'November 1989',
  bbbRating: 'A+',
  bondingCapacity: '$6M',
  serviceAreas: [
    { state: 'Texas', detail: 'Dallas–Fort Worth Metroplex, Austin, San Antonio, Houston & Statewide' },
    { state: 'Oklahoma', detail: 'Commercial & Industrial Facilities' },
    { state: 'Louisiana', detail: 'Licensed & Bonded Commercial Contractor' },
    { state: 'Mississippi', detail: 'Licensed Commercial Contractor' },
  ],
} as const;

export const KEY_CREDENTIALS = [
  { value: '1986', label: 'Founded in North Texas', detail: 'Four decades of commercial roofing' },
  { value: 'A+', label: 'BBB Accredited Rating', detail: 'Dallas & Fort Worth BBB since Nov 1989' },
  { value: '$6M', label: 'Bonding Capacity', detail: 'Licensed in LA & MS, bonded & insured' },
  { value: '1.1M', label: 'Sq. Ft. for One Client', detail: 'Trouble-free L-3 Communications roofs' },
] as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  substrates: string[];
  warranty: string;
  keyBenefit: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'spf-roofing',
    number: '01',
    title: 'Spray Polyurethane Foam Roofing',
    shortTitle: 'SPF Roofing Systems',
    summary:
      'Seamless, airtight, self-flashing closed-cell foam installed directly over existing commercial roofs — with 6.88 R-value and 10%–50% lower 30-year life cycle costs.',
    description:
      'SPF is a sprayed insulating foam plastic applied as a liquid that expands to form a monolithic, waterproof roof membrane. In a 2004 life cycle cost analysis by Michelsen Technologies, SPF roofs cost 10%–50% less over a 30-year lifespan than comparable commercial roofs. On a 90° day, an SPF roof surface measures only 120° compared to 200° for traditional commercial roofs.',
    image: MEDIA.realCrewRoof,
    imageAlt: 'DFW Urethane crew installing commercial spray polyurethane foam roofing in Dallas-Fort Worth',
    highlights: [
      'No tear-off required over sound existing substrates — zero landfill waste and minimal business disruption',
      'Highest roofing R-value (6.88) — DFW Urethane customers have banked up to 30% utility savings',
      'Withstands 1¾" hail and hurricane-force winds (I-90 wind uplift rating); expands/contracts with temperature changes',
      '10-year, 15-year, and 20-year warranties available, plus a 15-year hail-proof warranty on select systems',
    ],
    substrates: ['Metal', 'BUR (Tar & Gravel)', 'Modified Bitumen', 'TPO / PVC', 'EPDM', 'Existing SPF'],
    warranty: '10-, 15-, and 20-year warranties (+ 15-yr hail-proof option)',
    keyBenefit: 'R-6.88 continuous insulation; up to 30% reported utility savings.',
  },
  {
    id: 'silicone-coatings',
    number: '02',
    title: 'GE Enduris™ Silicone Roof Coatings',
    shortTitle: 'Silicone Roof Coatings',
    summary:
      'The best-kept secret in commercial roof repair — 100% silicone restoration applied without closing your business, backed by up to a 20-year GE warranty.',
    description:
      'GE’s Enduris™ Silicone Roof Coating System repairs leaks, eliminates costly tear-offs, and extends commercial roof service life for less than a full replacement. If your repair is covered by insurance, your costs may even be fully covered by the insurance payout including deductible. We also apply Neogard Permathane II polyurethane elastomeric coatings for severe hail protection.',
    image: MEDIA.realAerialRoof,
    imageAlt: 'Aerial view of DFW Urethane crew finishing a bright white reflective commercial roof coating',
    highlights: [
      'Repairs active leaks and stands up to long-term ponding water without peeling or softening',
      'Applied without closing your business, disrupting tenants, or tearing off the existing roof',
      'Adds a written GE Enduris™ warranty of up to 20 years on qualified commercial membranes',
      'Renewable lifecycle — simply clean and recoat decades later to extend service life indefinitely',
    ],
    substrates: ['TPO / PVC', 'EPDM', 'Metal', 'Modified Bitumen', 'BUR', 'Existing SPF'],
    warranty: 'Written GE Enduris™ manufacturer warranty up to 20 years',
    keyBenefit: 'Stops leaks for less than a full roof removal and replacement.',
  },
  {
    id: 'repair-maintenance',
    number: '03',
    title: 'Commercial Roof Repair & Retrofits',
    shortTitle: 'Repair & Retrofits',
    summary:
      'Since 1986, hundreds of flat and metal commercial roofs repaired, retrofitted, and restored — including Modified Bitumen and Tar & Gravel (BUR) retrofits.',
    description:
      'Break the endless cycle of patching and replacing with high-performance commercial roof retrofits engineered for hail, high winds, and severe North Texas weather. DFW Urethane handles emergency storm repairs, historic building restorations, metal roof repairs, modified bitumen retrofits, and tar-and-gravel/BUR retrofits backed by independent outside inspectors.',
    image: MEDIA.realScottishRite,
    imageAlt: 'DFW Urethane technician applying elastomeric coating on the historic Scottish Rite roof in Downtown Dallas',
    highlights: [
      'Modified Bitumen Retrofit: cost-effective, long-lasting solution without removal, plus 20-year warranty option',
      'Tar & Gravel / BUR Retrofit: end repeated repairs without full replacement using seamless SPF',
      'Immediate, enduring storm restoration for commercial buildings hit by hail, high winds, or hurricanes',
      'Outside roofing inspectors routinely included in estimates to verify workmanship quality',
    ],
    substrates: ['Metal', 'TPO / PVC', 'EPDM', 'Modified Bitumen', 'BUR (Tar & Gravel)', 'Existing SPF'],
    warranty: 'DFW Urethane Leak-Proof Warranties & manufacturer options',
    keyBenefit: 'Proven across historic landmarks, warehouses, and high-rises.',
  },
  {
    id: 'spray-foam-insulation',
    number: '04',
    title: 'Commercial & Agricultural Spray Foam Insulation',
    shortTitle: 'Spray Foam Insulation',
    summary:
      'Closed-cell (R-6.8/in) and open-cell (R-3.6/in) insulation expanding 120× for metal buildings, commercial offices, refrigerated trailers, and agricultural facilities.',
    description:
      'Spray polyurethane foam seals drafts, stops metal building sweating and mold, minimizes sound transmission, and contains no formaldehyde or ozone-depleting substances. DFW Urethane provides approved thermal and ignition barriers as well as USDA- and FDA-approved coatings for commercial, industrial, and agricultural buildings across Texas and Oklahoma.',
    image: MEDIA.realSharedHousing,
    imageAlt: 'DFW Urethane commercial service truck parked outside Shared Housing Center Inc. in Deep Ellum, Dallas',
    highlights: [
      'R-3.6 per inch (open-cell) and R-6.8 per inch (closed-cell); expands 120× its initial volume to air-seal gaps',
      'Stops condensation/sweating on metal buildings, preventing mold, mildew, and fungus growth',
      'Dramatic acoustic soundproofing — Utility Trailer of Dallas reported cutting 98% of shop noise in their offices',
      'Ideal for agriculture (potato houses, barns, stables) — never sags, shreds, or attracts birds, insects, or rodents',
    ],
    substrates: ['Metal Buildings', 'Commercial Offices', 'Warehouses', 'Reefer Trailers', 'Agricultural Buildings'],
    warranty: 'USDA/FDA-compliant coating options & workmanship backing',
    keyBenefit: 'Lower utility bills, quieter interiors, and complete vapor barrier.',
  },
];

export interface RoofLayer {
  id: string;
  index: string;
  name: string;
  role: string;
  specification: string;
  detail: string;
  swatchColor: string;
  heightRatio: number;
}

export const ROOF_LAYERS: RoofLayer[] = [
  {
    id: 'topcoat',
    index: '05',
    name: 'UV-Stable Reflective Topcoat',
    role: 'Solar Reflectivity & Weathering Shield',
    specification: 'GE Enduris™ Silicone or Neogard Permathane II',
    detail:
      'Keeps surface temperatures around 120° on a 90° day (vs. 200° for traditional roofs), resists UV breakdown and ponding water, and carries 10-, 15-, or 20-year manufacturer warranties.',
    swatchColor: '#F8FAFC',
    heightRatio: 12,
  },
  {
    id: 'basecoat',
    index: '04',
    name: 'Protective Base Membrane',
    role: 'Seamless Waterproofing Tie-Layer',
    specification: 'High-Solids Elastomeric Barrier',
    detail:
      'Bonds directly over the spray foam surface to lock out moisture and create a uniform, flexible waterproof plane around HVAC curbs, pipe boots, and parapet walls.',
    swatchColor: '#94A3B8',
    heightRatio: 11,
  },
  {
    id: 'spf-core',
    index: '03',
    name: 'Closed-Cell SPF Insulation Core',
    role: 'R-6.88 Structural Insulation & Slope',
    specification: 'Seamless Rigid Polyurethane Foam',
    detail:
      'Sprayed directly as a liquid that expands to form a dense, lightweight closed-cell layer. Eliminates fasteners and seams while withstanding 1¾" hail and hurricane-force winds.',
    swatchColor: '#E8CFA0',
    heightRatio: 44,
  },
  {
    id: 'primer',
    index: '02',
    name: 'Substrate Preparation & Primer',
    role: 'Long-Term Adhesion Assurance',
    specification: 'Cleaned, Dried & Moisture-Verified',
    detail:
      'Existing debris, loose gravel, or failing mastics are removed and moisture-verified so the foam or silicone bonds chemically and mechanically across the commercial deck.',
    swatchColor: '#475569',
    heightRatio: 9,
  },
  {
    id: 'substrate',
    index: '01',
    name: 'Existing Commercial Roof Deck',
    role: 'Preserved Structural Deck (No Tear-Off)',
    specification: 'Metal, BUR, Mod-Bit, TPO, PVC, or EPDM',
    detail:
      'In most commercial buildings, the existing roof stays in place — sparing the facility from landfill disposal fees, exposed interiors, loud tear-off equipment, and operational shutdowns.',
    swatchColor: '#1E293B',
    heightRatio: 24,
  },
];

export const COMPARISON_ROWS = [
  {
    criterion: 'Existing Roof Tear-Off',
    spf: 'Rarely required — installed directly over sound roof',
    silicone: 'Not required — restores existing membrane in place',
    tearOff: 'Mandatory full removal & landfill disposal',
  },
  {
    criterion: '30-Year Life Cycle Cost',
    spf: '10%–50% less over 30 years (Michelsen Tech. study)',
    silicone: 'Restores existing asset for less than replacement',
    tearOff: 'Highest upfront & recurring replacement expense',
  },
  {
    criterion: 'Surface Temp on 90° Day',
    spf: 'Approx. 120°F reflective surface',
    silicone: 'High solar reflectivity reduces HVAC load',
    tearOff: 'Up to 200°F on traditional dark commercial roofs',
  },
  {
    criterion: 'Thermal Insulation (R-Value)',
    spf: 'R-6.88 roofing / R-6.8 per inch closed-cell',
    silicone: 'Reflective heat reduction without added R-value',
    tearOff: 'Requires separate tapered insulation boards',
  },
  {
    criterion: 'Hail & Wind Resistance',
    spf: 'Withstands 1¾" hail & hurricane winds (I-90)',
    silicone: 'Engineered for standing/ponding water resistance',
    tearOff: 'Varies by membrane; seams vulnerable over time',
  },
  {
    criterion: 'Warranty Options',
    spf: '10-, 15-, or 20-year (+ 15-yr hail-proof option)',
    silicone: 'Written GE warranty up to 20 years',
    tearOff: 'Standard manufacturer term; new tear-off at end',
  },
];

export const SUBSTRATE_MATRIX = [
  { substrate: 'Corrugated & Standing Seam Metal', spf: true, silicone: true, repair: true, notes: 'Self-flashes fasteners and stops thermal leak expansion.' },
  { substrate: 'Built-Up Roofs (BUR / Tar & Gravel)', spf: true, silicone: true, repair: true, notes: 'Spud loose gravel and apply seamless monolithic protection.' },
  { substrate: 'Modified Bitumen (Mod-Bit)', spf: true, silicone: true, repair: true, notes: 'Seals aging laps, cracks, and UV-deteriorated granules.' },
  { substrate: 'Single-Ply TPO & PVC', spf: true, silicone: true, repair: true, notes: 'Restores chalking membranes and failing welded seams.' },
  { substrate: 'EPDM Rubber Membrane', spf: true, silicone: true, repair: true, notes: 'Reinforces shrinking seams and stops heat absorption.' },
  { substrate: 'Existing Spray Polyurethane Foam', spf: true, silicone: true, repair: true, notes: 'Ideal candidate for clean-and-recoat lifecycle renewal.' },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Site Evaluation & Diagnostic Audit',
    description:
      'We inspect the existing roof assembly, drainage patterns, flashing integrity, and moisture conditions — identifying whether targeted repair, silicone restoration, or full SPF roofing delivers the best long-term value.',
  },
  {
    number: '02',
    title: 'Engineered Scope & Free Estimate',
    description:
      'You receive a clear, specification-driven estimate covering substrate prep, foam thickness or coating mils, drainage corrections, warranty terms, and independent outside inspection options.',
  },
  {
    number: '03',
    title: 'Safe, Low-Disruption Installation',
    description:
      'Our background-checked U.S. citizen crews operate under strict ISN and OSHA safety standards — daily toolbox meetings, on-site SDS documentation, and clean staging that keeps your facility open.',
  },
  {
    number: '04',
    title: 'Independent Inspection & Warranty',
    description:
      'Upon completion, independent outside roofing inspectors verify coating thickness and quality before issuing DFW Urethane’s Leak-Proof Warranties and written manufacturer warranties.',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  highlight: string;
  category: 'industrial' | 'architecture' | 'manufacturer' | 'long-term';
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'l3-communications',
    quote:
      'They have done a fantastic job—they truly have. They stand behind their work. They have been absolutely excellent to work with. When you consider how few calls I get on the 1.1 million square feet of roofing they installed, that’s a high recommendation that what they have done has worked well.',
    author: 'Bob Woodworth',
    role: 'Facilities Engineer (Retired in 2011)',
    organization: 'L-3 Communications',
    highlight: '1.1M sq. ft. trouble-free roofing',
    category: 'industrial',
  },
  {
    id: 'neogard',
    quote:
      'We simply haven’t had any warranty claims with DFW Urethane at all. Period.',
    author: 'Mike Steele',
    role: 'President (Retired)',
    organization: 'NEOGARD®',
    highlight: 'Zero warranty claims',
    category: 'manufacturer',
  },
  {
    id: 'scottish-rite',
    quote:
      'They’re a great company to work with, and I think we’ve established a friendship that will last a long time.',
    author: 'Donnie Broughton',
    role: 'General Secretary',
    organization: 'Dallas Scottish Rite Library & Museum',
    highlight: '25+ yr roof · R-25 hail upgrade',
    category: 'architecture',
  },
  {
    id: 'dougherty-brothers',
    quote:
      'You sprayed the roof of our business in 1986—33 years ago! We are as pleased today with the results as we were when you first installed it. We were so impressed that we also had it installed in the walls of our personal homes and metal buildings.',
    author: 'Dougherty Brothers',
    role: 'Leadership Team',
    organization: 'Dougherty Brothers Construction, Inc.',
    highlight: '33+ years and counting',
    category: 'long-term',
  },
  {
    id: 'utility-trailer',
    quote:
      'Utility Trailer of Dallas has been using DFW Urethane for close to 35 years to insulate our reefer trailers. Our new shop has been 20 degrees cooler than the old shop this summer, and the office foam cut out 98% of the shop noise.',
    author: 'Jerry Armitage',
    role: 'Operations Manager',
    organization: 'Utility Trailer of Dallas, Inc.',
    highlight: '20° cooler · 98% less noise',
    category: 'long-term',
  },
  {
    id: 'ernie-wright',
    quote:
      'We needed to come in and put a roof over an old building without tearing the old roof off, and also get the insulation that we needed. DFW Urethane has done an excellent job for us.',
    author: 'Ernie Wright',
    role: 'Retired Architect',
    organization: 'Commercial Architecture Practice',
    highlight: 'Zero tear-off restoration',
    category: 'architecture',
  },
  {
    id: 'john-day',
    quote:
      'If you have issues with your existing roof right now—ponding, leaking, deterioration in general—I would recommend calling John Ewell with DFW Urethane and having him come out and give you an estimate.',
    author: 'John Day',
    role: 'Retired Director of Maintenance',
    organization: 'Christ for the Nations',
    highlight: 'Honest commercial estimates',
    category: 'industrial',
  },
];

export const LEADERSHIP = [
  {
    name: 'John Ewell',
    role: 'President & Co-Founder',
    since: 'In SPF since 1980',
    credentials: 'SPFA PCP Certified Project Manager — Roofing',
    bio: 'Co-founded DFW Urethane in 1986 after six years in the spray polyurethane foam industry. Oversees client consulting, commercial estimates, independent inspection coordination, and long-term warranty stewardship across Texas and surrounding states.',
  },
  {
    name: 'Benjamin Hurd',
    role: 'Vice President & Co-Founder',
    since: 'In roofing since late 1970s',
    credentials: 'SPFA PCP Certified Master Installer — Roofing',
    bio: 'Co-founder and field authority who has personally overseen the installation of millions of square feet of commercial spray foam roofing. Leads technical standards, substrate engineering, and crew training.',
  },
];

export const CORE_TEAM = [
  {
    name: 'James Webb',
    role: 'Senior Technician & Core Team',
    note: 'Two technicians have been with DFW Urethane for more than 30 years.',
  },
  {
    name: 'Chad Ewell',
    role: 'Core Operations & Project Team',
    note: 'Spent his career in the roofing industry upholding DFW Urethane’s quality and safety standards.',
  },
];

export const SAFETY_STANDARDS = [
  {
    title: 'Full OSHA & ISN Compliance',
    detail: 'Complies fully with OSHA safety recommendations and ISNetworld standards, including safety & forklift training for all technicians.',
  },
  {
    title: 'Job-Site Toolbox Meetings',
    detail: 'Initial and ongoing toolbox meetings review building specifics, ladder placement, and site-specific precautions before crews step onto the roof.',
  },
  {
    title: 'On-Site SDS & Client Coordination',
    detail: 'Safety Data Sheets (SDS) on every product readily accessible in job trailers, coordinated closely with your facility safety personnel.',
  },
  {
    title: 'Background-Checked U.S. Crews',
    detail: 'Every employee undergoes criminal background checks through a U.S. Department of Defense contractor and is a legal U.S. citizen.',
  },
];

export const COMMUNITY_ORGANIZATIONS = [
  { name: 'Hella Shriners Classic', detail: 'Annual supporter since 2016' },
  { name: 'Episcopal Diocese of Fort Worth', detail: 'Golf Tournament for Camp Crucis (annual since 2004) & Bishop Iker Golf Tournament' },
  { name: 'United Way', detail: 'Texas Instruments Drive (since 2018)' },
  { name: 'Forney Education Foundation', detail: 'Supporter since 2018' },
  { name: 'Arlington Football Association', detail: 'Local youth athletics sponsorship' },
  { name: 'Forney Chamber of Commerce', detail: 'Senior Citizens Bingo community support' },
  { name: 'Seagoville Youth Sports Association', detail: 'Youth sports program sponsor' },
];

export const SELECTING_CONTRACTOR_QUESTIONS = [
  {
    number: '01',
    question: 'How many years of experience do their employees possess?',
    answer:
      'There’s no substitute for longevity and loyalty. Two of our technicians have been with us for more than 30 years, and the other two have spent their entire careers in the roofing industry with DFW Urethane. Dedicated and experienced workers make for higher-quality results.',
  },
  {
    number: '02',
    question: 'Is the contractor bonded?',
    answer:
      'DFW Urethane can bond jobs for up to $6 million. The only way to obtain bonding at this level is to have a proven track record of successful, problem-free jobs in your portfolio.',
  },
  {
    number: '03',
    question: 'Do they use an outside roofing inspector when making their estimates?',
    answer:
      'A reputable contractor will include the services of an outside roofing inspector in their estimates to ensure the proper level of quality. DFW Urethane gladly includes an outside inspector on any job.',
  },
  {
    number: '04',
    question: 'What type of warranty comes with your new roof?',
    answer:
      'DFW Urethane is a manufacturer-preferred contractor, meaning we provide a written warranty directly from the manufacturer if desired, in addition to our own Leak-Proof Warranties.',
  },
  {
    number: '05',
    question: 'Does the contractor have verifiable references?',
    answer:
      'Ask any contractor to show you 3 roofs that are at least 5 years old. If they cannot show you any, that is a red flag that you are not getting an experienced, long-term performing contractor.',
  },
  {
    number: '06',
    question: 'What kind of people employed by the contractor will be on your property?',
    answer:
      'All of DFW Urethane’s employees have undergone criminal background checks through a U.S. Department of Defense contractor and have been cleared to work. All employees are legal U.S. citizens.',
  },
  {
    number: '07',
    question: 'What level of training have employees undergone?',
    answer:
      'All employees receive extensive ongoing in-house training plus manufacturer and industry training from Honeywell, BASF, Carlisle, Everest, Neogard, GE, and the Spray Polyurethane Foam Alliance (SPFA).',
  },
];

export const FAQS = [
  {
    question: 'Can you install spray foam or silicone directly over our existing commercial roof?',
    answer:
      'In most cases, yes. As long as the underlying roof deck is structurally sound and dry, both spray polyurethane foam (SPF) and GE Enduris™ 100% silicone coatings can be applied over metal, BUR (tar and gravel), modified bitumen, TPO/PVC, EPDM, and existing SPF — avoiding costly tear-off fees and landfill waste.',
  },
  {
    question: 'Will our warehouse, tenants, or manufacturing line need to shut down during installation?',
    answer:
      'No. Because there is no destructive tear-off exposing the building interior to rain or falling debris, normal business operations typically continue uninterrupted while our crew completes the roof above.',
  },
  {
    question: 'How do spray foam and silicone handle severe North Texas hail, wind, and ponding water?',
    answer:
      'Closed-cell SPF forms a fully adhered, monolithic layer with no seams or fasteners, withstanding 1¾" hail and hurricane-force winds (I-90 uplift rating). GE Enduris™ 100% silicone topcoats are UV-stable and engineered to stand up to ponding water without peeling.',
  },
  {
    question: 'What warranties and bonding do you provide?',
    answer:
      'DFW Urethane provides Leak-Proof Warranties, is bonded up to $6 million, and offers 10-, 15-, and 20-year manufacturer warranties (plus a 15-year hail-proof warranty on select projects). Independent outside roofing inspectors are routinely included for verification.',
  },
  {
    question: 'How much can SPF roofing reduce utility costs?',
    answer:
      'SPF roofing offers the highest R-value in roofing (6.88). On a 90° day, an SPF roof surface measures only ~120° compared to ~200° for traditional commercial roofs. Customers report up to 30% energy savings, and a 2004 Michelsen Technologies analysis showed 10%–50% lower 30-year life cycle costs.',
  },
  {
    question: 'How do I get a free commercial roof estimate?',
    answer:
      'Fill out the request form on this site, call (972) 222-8462 (Dallas) or (817) 654-0510 (Fort Worth), fax (972) 564-4564, or email John Ewell directly at johnewell@dfwurethane.com.',
  },
];

export interface LandmarkProject {
  id: string;
  name: string;
  location: string;
  sector: string;
  metric: string;
  system: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export const LANDMARK_PROJECTS: LandmarkProject[] = [
  {
    id: 'scottish-rite',
    name: 'Scottish Rite Museum and Library',
    location: 'Downtown Dallas, TX',
    sector: 'Historic Landmark',
    metric: '5 Weeks (vs. 6–8 est.) · R-25',
    system: 'Carlisle Isoboard + 2" SPF Upgrade',
    summary:
      'DFW Urethane installed the Scottish Rite’s roof in the early 1990s — lasting over 25 years. After spring 2017 tennis-ball-sized hail struck Downtown Dallas, we removed damaged coating and upgraded the historic early-1900s landmark to R-25 using a 290-foot nighttime crane with full business continuity, finishing in 5 weeks instead of 6–8.',
    image: MEDIA.realScottishRite,
    imageAlt: 'Real photo of DFW Urethane technician working on the historic Scottish Rite rooftop in Downtown Dallas',
  },
  {
    id: 'anheuser-busch',
    name: 'Anheuser-Busch Bottling Plant',
    location: 'Houston, TX',
    sector: 'Industrial Manufacturing',
    metric: '250,000 sq. ft. Total',
    system: '100k Metal Re-Roof + 150k Emergency Repair',
    summary:
      'Hired to re-roof 100,000 sq. ft. of metal roofing in Houston. Halfway through, a full week of heavy rain flooded an adjacent warehouse — while DFW Urethane’s finished sections didn’t leak a drop. Anheuser-Busch expanded the contract to emergency repairs on the 150,000 sq. ft. warehouse, completing a quarter-million square feet total.',
    image: MEDIA.realAerialRoof,
    imageAlt: 'Aerial photograph of DFW Urethane crew applying white commercial roof coating',
  },
  {
    id: 'texas-instruments',
    name: 'Texas Instruments',
    location: 'Sherman, TX',
    sector: 'Semiconductor Manufacturing',
    metric: '10-Year Leak-Proof Warranty',
    system: 'Scarify + SPF + Neogard Permathane II',
    summary:
      'Overseen by Norm Francis of Benchmark Consultants, DFW Urethane scarified (shaved) and renewed TI’s existing SPF roof to increase insulation, recoating with Neogard Permathane II polyurethane elastomeric coating. Benchmark praised the roof as better than the original, leading TI to engage DFW Urethane for additional facility roofs.',
    image: MEDIA.realCrewRoof,
    imageAlt: 'Real DFW Urethane crew applying commercial spray foam roofing system',
  },
  {
    id: 'shared-housing',
    name: 'Shared Housing Center, Inc.',
    location: 'Deep Ellum, Dallas, TX',
    sector: 'Community Restoration',
    metric: 'Zero Leaks in 2–3 Days of Rain',
    system: 'Carlisle SPF + Everest Systems Acrylic',
    summary:
      'Contacted by Southwest Airlines about buckets and tubs catching leaks throughout this Deep Ellum social institution. DFW Urethane reduced pricing to match their nonprofit means and installed a brand-new Carlisle SPF roof with Everest Systems acrylic coating — zero leaks reported immediately after 2–3 days of rain.',
    image: MEDIA.realSharedHousing,
    imageAlt: 'Real photo of DFW Urethane truck parked at Shared Housing Center, Inc. in Deep Ellum, Dallas',
  },
  {
    id: 'billy-bobs-texas',
    name: 'Billy Bob’s Texas',
    location: 'Fort Worth, TX',
    sector: 'Historic Venue',
    metric: 'SPF Roof Tune-Up & Recoat',
    system: 'EverFoam Elastomeric Coating Renewal',
    summary:
      'Contracted alongside Clayton Pool of Pool Insulation and Roofing to execute a tune-up and recoat of the spray polyurethane foam roof protecting the world-famous Fort Worth honky-tonk landmark.',
    image: MEDIA.realBillyBobs,
    imageAlt: 'Billy Bob’s Texas landmark neon facade in Fort Worth, TX',
  },
  {
    id: 'iowa-data-center',
    name: 'Critical Infrastructure Data Center',
    location: 'Iowa',
    sector: 'Data Center',
    metric: '~45 mils Neogard Permathane II',
    system: 'High-Compressive-Strength SPF + Neogard',
    summary:
      'Engineered an FM/SH-rated, hail-resistant roof system combining high-compressive-strength SPF with an average 45-mil layer of Neogard Permathane II elastomeric polyurethane coating to safeguard critical network servers and stabilize internal temperatures.',
    image: MEDIA.realDataWarehouse,
    imageAlt: 'DFW Urethane crew installing seamless commercial spray polyurethane foam roofing on a data warehouse deck',
  },
];

export interface VideoShowcaseItem {
  id: string;
  title: string;
  category: string;
  description: string;
  url: string;
  youtubeId?: string;
  thumbnail: string;
  thumbnailAlt: string;
}

export const SITE_VIDEOS: VideoShowcaseItem[] = [
  {
    id: 'metal-roof-texas-heat',
    title: 'DFW Urethane Protects Metal Roof from Texas Heat',
    category: 'Homepage Featured Video',
    description:
      'Original featured video from dfwurethane.com showcasing how commercial spray polyurethane foam and reflective coatings shield metal roofs against intense Texas heat.',
    url: 'https://www.youtube.com/watch?v=P-pnIl0PaLY',
    youtubeId: 'P-pnIl0PaLY',
    thumbnail: 'https://i.ytimg.com/vi/P-pnIl0PaLY/hqdefault.jpg',
    thumbnailAlt: 'DFW Urethane Protects Metal Roof from Texas Heat video thumbnail',
  },
  {
    id: 'billy-bobs-showcase',
    title: 'DFW Urethane Recoat Billy Bobs Texas',
    category: 'Homepage Featured Video',
    description:
      'Original featured video from dfwurethane.com highlighting the spray polyurethane foam roof tune-up and elastomeric recoat at Billy Bob’s Texas in Fort Worth.',
    url: 'https://www.youtube.com/watch?v=yt1H6T_kvb8',
    youtubeId: 'yt1H6T_kvb8',
    thumbnail: 'https://i.ytimg.com/vi/yt1H6T_kvb8/hqdefault.jpg',
    thumbnailAlt: 'DFW Urethane Recoat Billy Bobs Texas video thumbnail',
  },
  {
    id: 'data-center-neogard',
    title: 'DFW Urethane Reviews Step by Step Installation of a Hail Proof Neogard/Urethane Roof on Data Center',
    category: 'Commercial Roofing Page',
    description:
      'Step-by-step installation walkthrough covering gravel removal, wet vacuuming, blister repair, closed-cell SPF, and Neogard coating over mission-critical servers.',
    url: 'https://www.youtube.com/watch?v=7avs4j9pq44',
    youtubeId: '7avs4j9pq44',
    thumbnail: 'https://i.ytimg.com/vi/7avs4j9pq44/hqdefault.jpg',
    thumbnailAlt: 'Hail Proof Neogard/Urethane Roof on Data Center video thumbnail',
  },
  {
    id: 'mod-bit-french-settlement',
    title: 'DFW Urethane Restores Mod-Bit Roof in French Settlement',
    category: 'Commercial Roofing Page',
    description:
      'Field showcase demonstrating how aging modified bitumen commercial roofs are sealed and restored without full tear-off demolition.',
    url: 'https://www.youtube.com/watch?v=d7uIJc3YCPY',
    youtubeId: 'd7uIJc3YCPY',
    thumbnail: 'https://i.ytimg.com/vi/d7uIJc3YCPY/hqdefault.jpg',
    thumbnailAlt: 'Mod-Bit Roof restoration in French Settlement video thumbnail',
  },
  {
    id: 'scottish-rite-interview',
    title: 'DFW Urethane Repairs Historic Scottish Rite Building in Dallas - John Ewell Interview',
    category: 'Historic Landmark',
    description:
      'John Ewell walks through the complex commercial roof replacement on the early-1900s Scottish Rite Library & Museum in Downtown Dallas following severe hail damage.',
    url: 'https://www.youtube.com/watch?v=A1IyDIISYZQ',
    youtubeId: 'A1IyDIISYZQ',
    thumbnail: 'https://i.ytimg.com/vi/A1IyDIISYZQ/hqdefault.jpg',
    thumbnailAlt: 'Historic Scottish Rite Building Dallas John Ewell Interview video thumbnail',
  },
  {
    id: 'utility-trailer-testimonial',
    title: 'DFW Urethane Provides Insulation for Dallas Utility Trailer - Client Testimonial',
    category: 'Client Testimonial',
    description:
      'Client perspective on nearly 35 years of spray foam insulation work for refrigerated trailers and acoustic/thermal office savings at Utility Trailer of Dallas.',
    url: 'https://www.youtube.com/watch?v=9gJdi6jURUY',
    youtubeId: '9gJdi6jURUY',
    thumbnail: 'https://i.ytimg.com/vi/9gJdi6jURUY/hqdefault.jpg',
    thumbnailAlt: 'Dallas Utility Trailer client testimonial video thumbnail',
  },
  {
    id: 'john-day-testimonial',
    title: 'Facility Guru, John Day, Chooses DFW Urethane to Restore Many of His Facility Roof Restorations',
    category: 'Client Testimonial',
    description:
      'Long-time facilities director John Day discusses why he repeatedly turns to DFW Urethane for commercial ponding water, leak mitigation, and honest roof evaluations.',
    url: 'https://www.youtube.com/watch?v=GuJQh4O95mE',
    youtubeId: 'GuJQh4O95mE',
    thumbnail: 'https://i.ytimg.com/vi/GuJQh4O95mE/hqdefault.jpg',
    thumbnailAlt: 'John Day DFW Urethane facility roof restoration testimonial video thumbnail',
  },
  {
    id: 'luke-vermillion-interview',
    title: 'DFW Urethane Discusses Spray Foam with Roofing Consultant Luke Vermillion',
    category: 'Technical Q&A',
    description:
      'Industry discussion covering spray polyurethane foam longevity, independent inspection practices, thermal savings, and commercial specification standards.',
    url: 'https://www.youtube.com/watch?v=tiRB3XuPlEo',
    youtubeId: 'tiRB3XuPlEo',
    thumbnail: 'https://i.ytimg.com/vi/tiRB3XuPlEo/hqdefault.jpg',
    thumbnailAlt: 'Roofing consultant Luke Vermillion spray foam interview video thumbnail',
  },
  {
    id: 'university-dallas-library',
    title: "DFW Urethane Restores Roof on University of Dallas' Cowan-Blakely Memorial Library",
    category: 'Campus Project',
    description:
      'Restoration case study showing seamless waterproofing and thermal protection installed on the University of Dallas Cowan-Blakely Memorial Library.',
    url: 'https://www.youtube.com/watch?v=aZ2lAB6v4iM',
    youtubeId: 'aZ2lAB6v4iM',
    thumbnail: 'https://i.ytimg.com/vi/aZ2lAB6v4iM/hqdefault.jpg',
    thumbnailAlt: 'University of Dallas Cowan-Blakely Memorial Library roof restoration video thumbnail',
  },
];

export const ENERGY_METRICS = [
  {
    value: 'Up to 30%',
    label: 'Reported Utility Savings',
    detail: 'Savings reported by DFW Urethane customers from SPF roofing',
  },
  {
    value: '120° vs 200°',
    label: '90° Day Surface Temp',
    detail: 'SPF roof temperature compared to traditional commercial roofs',
  },
  {
    value: 'R-6.88',
    label: 'Roofing R-Value',
    detail: '10%–50% lower 30-year life cycle cost (Michelsen Tech.)',
  },
  {
    value: '10–20 Years',
    label: 'Manufacturer Warranties',
    detail: 'Plus 15-year hail-proof warranty on select systems',
  },
] as const;

export const EXTERNAL_LINKS = [
  { label: 'Official Website (dfwurethane.com)', href: COMPANY.website, description: 'Original company site & free estimate info' },
  { label: 'YouTube Channel (@dfwurethane)', href: COMPANY.youtubeChannel, description: '30+ project walkthroughs, testimonials & interviews' },
  { label: 'Facebook (/dfwurethane)', href: COMPANY.facebookUrl, description: 'Company updates & local project news' },
  { label: 'LinkedIn (DFW Urethane)', href: COMPANY.linkedinUrl, description: 'Commercial roofing company profile' },
  { label: 'X / Twitter (@dfwurethane)', href: COMPANY.twitterUrl, description: 'Industry news & Texas weather tips' },
  { label: 'Google Business Profile & Maps', href: COMPANY.mapsUrl, description: 'Arlington / DFW commercial roofing listing' },
  { label: 'Dallas BBB', href: COMPANY.bbbDallasUrl, description: 'A+ Accredited since November 1989' },
  { label: 'Fort Worth BBB', href: COMPANY.bbbFortWorthUrl, description: 'A+ Accredited since November 1989' },
  { label: 'SPFA (sprayfoam.org)', href: COMPANY.spfaUrl, description: 'Spray Polyurethane Foam Alliance' },
];

export interface ArchivePhotoItem {
  id: string;
  title: string;
  category: string;
  src: string;
  alt: string;
  dimensions: string;
}

export const ORIGINAL_PHOTO_ARCHIVE: ArchivePhotoItem[] = [
  {
    id: 'archive-home-hero',
    title: 'Commercial Spray Foam Rig & Crew',
    category: 'SPF Roofing',
    src: MEDIA.realCrewRoof,
    alt: 'DFW Urethane crew in branded shirts applying spray polyurethane foam on a commercial roof',
    dimensions: '2560×1496',
  },
  {
    id: 'archive-scottish-rite-6',
    title: 'Scottish Rite Skyline View',
    category: 'Historic Landmark',
    src: MEDIA.realScottishRiteWide,
    alt: 'Downtown Dallas skyline behind DFW Urethane crew spraying white coating over yellow SPF at Scottish Rite',
    dimensions: '2000×1500',
  },
  {
    id: 'archive-scottish-rite-8',
    title: 'Scottish Rite Coating Application',
    category: 'Historic Landmark',
    src: MEDIA.realScottishRite,
    alt: 'DFW Urethane technician applying elastomeric coating on the historic Scottish Rite roof in Downtown Dallas',
    dimensions: '1632×1224',
  },
  {
    id: 'archive-scottish-rite-1',
    title: 'Scottish Rite Roller & Wand Crew',
    category: 'Historic Landmark',
    src: MEDIA.realScottishRiteAlt,
    alt: 'DFW Urethane technicians rolling and spraying reflective coating across the Scottish Rite rooftop',
    dimensions: '1024×768',
  },
  {
    id: 'archive-shared-housing',
    title: 'Shared Housing Center, Deep Ellum',
    category: 'Community',
    src: MEDIA.realSharedHousing,
    alt: 'DFW Urethane truck parked outside Shared Housing Center in Deep Ellum, Dallas',
    dimensions: '1000×750',
  },
  {
    id: 'archive-home-roof-2',
    title: 'Reflective White Elastomeric Finish',
    category: 'Silicone Coatings',
    src: MEDIA.realAerialRoof,
    alt: 'Aerial view of a bright white reflective roof coating installation',
    dimensions: '960×720',
  },
  {
    id: 'archive-santas-1',
    title: 'Santa’s Helpers Toy & Bike Drive',
    category: 'Community',
    src: MEDIA.realSantasHelpers,
    alt: 'DFW Urethane community holiday toy and bicycle drive',
    dimensions: '600×450',
  },
  {
    id: 'archive-santas-2',
    title: 'Santa’s Helpers Donation Lineup',
    category: 'Community',
    src: MEDIA.realSantasHelpers2,
    alt: 'Bicycles and toys gathered for Santa’s Helpers North Texas drive',
    dimensions: '600×450',
  },
  {
    id: 'archive-santas-4',
    title: 'Santa’s Helpers Volunteer Team',
    category: 'Community',
    src: MEDIA.realSantasHelpers4,
    alt: 'Volunteers supporting Santa’s Helpers holiday drive with DFW Urethane',
    dimensions: '600×450',
  },
  {
    id: 'archive-img-0249',
    title: 'Corrugated Metal Deck SPF',
    category: 'Field Archive',
    src: MEDIA.realMetalSpray0249,
    alt: 'Spray polyurethane foam application across a corrugated metal commercial roof',
    dimensions: '320×240',
  },
  {
    id: 'archive-img-5245',
    title: 'Portable Overspray Wind Screen',
    category: 'Field Archive',
    src: MEDIA.realWindScreen5245,
    alt: 'Rolling overspray wind-screen rig on a sloped black-primed metal roof',
    dimensions: '320×240',
  },
  {
    id: 'archive-img-5246',
    title: 'Sloped Metal Roof Application',
    category: 'Field Archive',
    src: MEDIA.realWindScreen5246,
    alt: 'Crew spraying foam inside the rolling enclosure under clear Texas sky',
    dimensions: '320×240',
  },
  {
    id: 'archive-img-5567',
    title: 'Closed-Cell Spray Detail',
    category: 'Field Archive',
    src: MEDIA.realHandSpray5567,
    alt: 'Technician hand-spraying golden closed-cell SPF over a dark primed corrugated deck',
    dimensions: '320×240',
  },
  {
    id: 'archive-billy-bobs',
    title: 'Billy Bob’s Texas Facade',
    category: 'Historic Venue',
    src: MEDIA.realBillyBobs,
    alt: 'Iconic Billy Bob’s Texas neon sign and facade in Fort Worth, TX',
    dimensions: '300×200',
  },
  {
    id: 'archive-freezer',
    title: 'Closed-Cell Rib Insulation',
    category: 'Blog Archive',
    src: MEDIA.realWalkInFreezer,
    alt: 'Archived dfwurethane.com walk-in freezer and metal rib closed-cell foam graphic',
    dimensions: '300×200',
  },
  {
    id: 'archive-rubber-coating',
    title: 'Flat Commercial Roof Inspection',
    category: 'Blog Archive',
    src: MEDIA.realRubberCoating,
    alt: 'Archived dfwurethane.com commercial flat roof coating graphic',
    dimensions: '300×200',
  },
  {
    id: 'archive-summer-heat',
    title: 'Texas Heat Spray Crew Silhouette',
    category: 'Blog Archive',
    src: MEDIA.realSummerHeat,
    alt: 'Archived dfwurethane.com closed-cell foam summer heat protection silhouette',
    dimensions: '300×200',
  },
];

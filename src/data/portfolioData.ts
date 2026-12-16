export interface SkillPillar {
  id: string;
  badge: string;
  title: string;
  sfx: string;
  color: string;
  summary: string;
  items: string[];
  highlight?: boolean;
}

export interface TimelineEra {
  id: string;
  issueNumber: string;
  yearTag: string;
  period: string;
  role: string;
  company: string;
  client: string;
  region?: string;
  sfx: string;
  accent: string;
  tech: string[];
  summary: string;
  highlights: string[];
  achievement?: string;
}

export interface Recommendation {
  id: string;
  name: string;
  headline: string;
  dateAndRelationship: string;
  text: string;
  avatar: string;
  profileUrl: string;
  comicTag: string;
  accent: string;
}

export const PROFILE = {
  fullName: 'Vibinchandar Venkatasubramanian',
  alias: 'Vibin Guevara',
  role: 'Healthcare Interoperability & Integration Architect',
  subtitle: 'HL7v2 • FHIR • CCDA • Mirth Connect • AWS • US EHR Certification',
  location: 'Bengaluru, Karnataka, India',
  experienceYears: '10+ Years',
  email: 'vibinces@gmail.com',
  phone: '+91 8526363508',
  phoneRaw: '8526363508',
  website: 'https://www.vibinchander.com',
  avatar: '/avatars/vibin.png',
  resumePdf: '/Vibinchandar_Venkatasubramanian_Resume.pdf',
  resumeFilename: 'Vibinchandar_Venkatasubramanian_Resume.pdf',
  statement:
    'Astute and zealous software engineer with 10+ years of experience untangling gnarly healthcare interoperability puzzles across Ireland, the UK, Australia, and the US by turning legacy HL7v2 pipes, FHIR bundles, and stubborn hospital EHRs into seamless real-time structured clinical data.',
  socials: [
    {
      label: 'LinkedIn',
      handle: 'vibinchander-venkatasubramaniyan',
      url: 'https://www.linkedin.com/in/vibinchander-venkatasubramaniyan/',
      color: '#0A66C2',
      sfx: 'CONNECT!',
    },
    {
      label: 'GitHub',
      handle: '@vibinguevara',
      url: 'https://github.com/vibinguevara',
      color: '#FF3B7F',
      sfx: 'COMMIT!',
    },
    {
      label: 'YouTube',
      handle: '@fungiblestory',
      url: 'https://www.youtube.com/@fungiblestory',
      color: '#FF2E2E',
      sfx: 'WATCH!',
    },
    {
      label: 'Instagram',
      handle: '@vibinguevara',
      url: 'https://www.instagram.com/vibinguevara/',
      color: '#9D4EDD',
      sfx: 'SNAP!',
    },
    {
      label: 'X / Twitter',
      handle: '@vibin_guvera',
      url: 'https://x.com/vibin_guvera',
      color: '#00D9FF',
      sfx: 'ZAP!',
    },
    {
      label: 'Website',
      handle: 'www.vibinguevara.com',
      url: 'https://www.vibinguevara.com',
      color: '#FFE600',
      sfx: 'PORTAL!',
    },
  ],
};

export interface HeroPersona {
  id: string;
  src: string;
  alt: string;
  title: string;
  sfx: string;
  caption: string;
  accent: string;
  mangaKanji: string;
}

export const HERO_GALLERY: HeroPersona[] = [
  {
    id: 'architect',
    src: '/avatars/vibin.png',
    alt: 'Vibinchandar Venkatasubramanian (Vibin Guevara), Healthcare Interoperability and Integration Architect',
    title: 'THE INTEROP ARCHITECT',
    sfx: '200 OK!',
    caption:
      'I make Several hospitals with multiple EHR system to speak fluent HL7v2 & FHIR across EMEA, APAC & US',
    accent: '#00e5ff',
    mangaKanji: '建築家',
  },
  {
    id: 'bhutan',
    src: '/hero/bhutan-hero.jpg',
    alt: 'Vibin Guevara in a martial arts stance wearing traditional Bhutanese attire in front of Paro Dzong',
    title: 'GUARDIAN OF THE HL7 GATES',
    sfx: 'KUNG-FU HL7!',
    caption:
      'Blocking rogue malformed PID segments and legacy Mirth bottlenecks with martial-arts precision!',
    accent: '#ff2e7e',
    mangaKanji: '武道家',
  },
  {
    id: 'ocean',
    src: '/hero/ocean-hero.jpg',
    alt: 'Vibin Guevara posing dramatically by the turquoise ocean like a comic book sorcerer',
    title: 'SORCERER OF FHIR R4',
    sfx: 'FHIR SPELL!',
    caption:
      'Channeling Doctor Strange vibes to transmute stubborn DSTU2 payloads into certified G10 FHIR R4 bundles!',
    accent: '#ffe600',
    mangaKanji: '魔術師',
  },
  {
    id: 'parrot',
    src: '/hero/parrot-hero.jpg',
    alt: 'Vibin Guevara with four colorful macaws and parrots perched across his shoulders and arms',
    title: 'MULTI-CHANNEL ROUTER',
    sfx: '4-WAY SYNC!',
    caption:
      'Routing 4 live hospital interfaces simultaneously just like balancing 4 parrots without dropping a packet!',
    accent: '#b8ff00',
    mangaKanji: '多重通信',
  },
  {
    id: 'desert',
    src: '/hero/desert-hero.jpg',
    alt: 'Vibin Guevara in the Thar Desert beside a decorated camel',
    title: 'NOMAD OF THE CLOUD DUNES',
    sfx: 'AWS VPN!',
    caption:
      'Crossing continents, desert dunes, and secure AWS VPN tunnels to deliver real-time clinical documents!',
    accent: '#ff7a00',
    mangaKanji: '冒険家',
  },
  {
    id: 'memorial',
    src: '/hero/memorial-hero.jpg',
    alt: 'Vibin Guevara standing at a desert war memorial statue',
    title: 'ZERO-DOWNTIME COMMANDER',
    sfx: 'CERTIFIED!',
    caption:
      'Battle-tested through US ONC G10/G9/H1B1, Drummond QRDA certifications where zero downtime tolerated!',
    accent: '#9d4edd',
    mangaKanji: '司令官',
  },
];

export const HL7_TICKER_MESSAGES = [
  'MSH|^~\\&|VIBIN_GUEVARA|BLR|GLOBAL_EHRS|EARTH||ADT^A01|INTEROP-200-OK|P|2.5',
  'FHIR R4 BUNDLE // 25+ RESOURCES // G10 CERTIFIED FHIR SERVER DEVELOPER',
  'MIRTH CONNECT v2.8 → v4.5.2 // BRIDGELINK // QVERA // OPEN INTEGRATION ENGINE',
  'IRISH HEALTHCARE // UK HEALTHCARE // AUSTRALIA HEALTHCARE // US HEALTHCARE',
  'TEMPLE TRACKER LIVE AT TEMPLETRACKER.INFO & TEMPLETRACKER.COM',
];

export const SKILL_PILLARS: SkillPillar[] = [
  {
    id: 'protocols',
    badge: 'BREAD & BUTTER',
    title: 'HL7v2.x, FHIR & CCDA',
    sfx: 'FHIR-BALL!',
    color: '#FFE600',
    highlight: true,
    summary:
      'Fluent in every cryptic pipe-delimited message and clinical standard hospitals throw across continents.',
    items: [
      'HL7v2.x (ORM, ORU, ADT, SIU)',
      '25+ FHIR Resources (DSTU2, R3, R4)',
      'G10 FHIR Server for US EHR Cert',
      'CCDA for H1B1 & G9 Certification',
      'EDI X12 (834, 835, 837, 270, 271)',
      'QRDA Category 1 & 3 (93 Measures)',
    ],
  },
  {
    id: 'engines',
    badge: 'THE MACHINERY',
    title: 'Integration Engines',
    sfx: 'KRAK-OOM!',
    color: '#00F0FF',
    summary:
      'From ancient Mirth v2.8 relics to modern v4.5.2 clusters, routing live hospital traffic without dropping a packet.',
    items: [
      'Mirth Connect (v2.8 → v4.5.2)',
      'Open Integration Engine',
      'BridgeLink',
      'Qvera',
      'HAPI FHIR Server',
      'N8N Workflow Automation',
    ],
  },
  {
    id: 'backend',
    badge: 'HEAVY ARTILLERY',
    title: 'Core Java, Spring Boot & AWS',
    sfx: 'POW-SQL!',
    color: '#FF3B7F',
    summary:
      'Building custom clinical libraries, certified FHIR servers, and battle-tested cloud VPN pipelines.',
    items: [
      'Core Java & Spring Boot / JPA',
      'Custom QRDA & IHE Profile Libraries',
      'CCDA with CDAPI & MDHT',
      'MySQL, PostgreSQL & MSSQL',
      'AWS (RDS, VPN, EKS, EC2, Lambda)',
      'Custom JSON & SOAP Protocols',
    ],
  },
  {
    id: 'frontend',
    badge: 'UI UTILITY BELT',
    title: 'Angular & Web Craft',
    sfx: 'SHING!',
    color: '#B8FF00',
    summary:
      'Not just backend pipes crafting crisp, mockup-faithful frontends for medical devices and IoT platforms.',
    items: [
      'Angular 11 & AngularJS',
      'JavaScript & TypeScript',
      'SonarQube Code Quality',
      'Third-Party Integrations (Salesforce, Falcon)',
      'Requirements & Architecture Docs',
    ],
  },
];

export const EHR_MULTIVERSE = [
  { name: 'iPMS', region: 'Ireland' },
  { name: 'iCM', region: 'Ireland' },
  { name: 'Evolve', region: 'Ireland' },
  { name: 'ARIA', region: 'Ireland' },
  { name: 'Shared Care Record', region: 'Ireland' },
  { name: 'Healthlink', region: 'Ireland' },
  { name: 'Lorenzo', region: 'UK' },
  { name: 'RIO (Access Group)', region: 'UK' },
  { name: 'Synertec', region: 'UK' },
  { name: 'EMIS (Optum)', region: 'UK' },
  { name: 'SystmOne', region: 'UK' },
  { name: 'IMS Maxims', region: 'Global' },
  { name: 'TrakCare', region: 'Global' },
  { name: 'EPIC', region: 'Global' },
  { name: 'Cerner', region: 'Global' },
  { name: 'Meditech', region: 'Global' },
  { name: 'Allscripts', region: 'Global' },
  { name: 'Medical Objects', region: 'Australia' },
  { name: 'Bingfax', region: 'Australia' },
  { name: 'Send Safely', region: 'Australia' },
  { name: 'Referral Net', region: 'Australia' },
  { name: 'STS', region: 'Australia' },
];

export const BOSS_ACHIEVEMENTS = [
  {
    title: 'ONC G10, G9 & H1B1 Certified!',
    detail: 'Built certification capability for R4 FHIR Server and made it open source',
    tag: '2026 BOSS WIN',
    color: '#FFE600',
  },
  {
    title: 'Drummond QRDA Certified',
    detail: 'Led a 4-engineer team building Java QRDA 1 & 3 (93 measures) passing Cypress C1–C4 validation.',
    tag: 'US EHR CERT',
    color: '#FF3B7F',
  }
];

export const TIMELINE_ERAS: TimelineEra[] = [
  {
    id: 'ces-billing',
    issueNumber: 'ISSUE #01',
    yearTag: '2015',
    period: 'Jul 2015 – Jul 2016',
    role: 'Associate SE — Billing Interface',
    company: 'CES Pvt Ltd',
    client: 'CareHere EMR',
    region: 'US Healthcare',
    sfx: 'ORIGIN!',
    accent: '#00F0FF',
    tech: ['Mirth Connect', 'EDI X12', 'Java', 'JavaScript', 'MySQL'],
    summary:
      'Every superhero has an origin story. Mine began taming wild EDI X12 billing transactions and translating them into clean JSON pipelines.',
    highlights: [
      'Architected a generalized JSON schema for EDI X12 billing documents communicating with clearinghouses.',
      'Built Mirth Interface channels transforming inbound EDI X12 (834, 271, 835) into structured JSON.',
      'Engineered outbound channels converting JSON back into compliant EDI X12 (837, 270) messages.',
      'Owned end-to-end deployment and live testing in the client environment (Team of 3).',
    ],
  },
  {
    id: 'ces-qrda',
    issueNumber: 'ISSUE #02',
    yearTag: '2016',
    period: 'Aug 2016 – Aug 2017',
    role: 'Associate SE / Lead Engineer — QRDA & EHR Certification',
    company: 'CES Pvt Ltd',
    client: 'Roji Health Intelligence',
    region: 'US ONC Certification',
    sfx: 'CERTIFIED!',
    accent: '#FFE600',
    tech: ['Java', 'Mirth Connect', 'MSSQL', 'JavaScript', 'Cypress 3.0.2/3.0.3'],
    summary:
      'Led a 4-engineer squad through 93 clinical quality measures to achieve official Drummond ONC CEHRT certification.',
    highlights: [
      'Developed a complete custom Java library generating QRDA 1 (93 Measures) and QRDA 3 (93 Measures) clinical reports.',
      'Built generalized Mirth channels integrating seamlessly with the client application registry.',
      'Upgraded library capabilities to pass C1+C2, C2+C3, and C4 certification criteria.',
      'Revamped legacy 2014 QRDA Category 1 Mirth parser to 2015 specifications and validated with Cypress.',
    ],
    achievement: 'Achieved Drummond ONC CEHRT Certification!',
  },
  {
    id: 'accolite-radiology',
    issueNumber: 'ISSUE #03',
    yearTag: '2017',
    period: 'Aug 2017 – May 2018',
    role: 'Senior SE — Radiology App Integration',
    company: 'Accolite India Pvt Ltd',
    client: 'Envision (Connect Application)',
    region: 'US Radiology',
    sfx: 'iGEEK!',
    accent: '#B8FF00',
    tech: ['HL7 Interfaces', 'MySQL', 'Amazon AMI Linux', 'PHP'],
    summary:
      'Dived deep into live radiology interfaces, Linux server triage, and custom scripting — earning Accolite’s iGeek Award.',
    highlights: [
      'Gathered complex interface requirements directly from radiology clients.',
      'Performed deep root-cause analysis (RCA) across MySQL databases and Amazon AMI Linux servers.',
      'Authored custom PHP scripts extending core clinical application capabilities.',
    ],
    achievement: 'Winner — Accolite iGeek Award for Stable Interface Development',
  },
  {
    id: 'accolite-hws',
    issueNumber: 'ISSUE #04',
    yearTag: '2018',
    period: 'May 2018 – Nov 2020',
    role: 'Senior SE — EMR to FHIR Mobile Integration',
    company: 'Accolite India Pvt Ltd',
    client: 'Health Wealth Safe (Mobile App)',
    region: 'US Hospitals',
    sfx: 'FHIR-UP!',
    accent: '#FF3B7F',
    tech: ['FHIR DSTU2 → R4', 'HL7v2', 'Mirth Connect', 'EMR APIs'],
    summary:
      'Bridged hospital EMR feeds and live HL7v2 streams into modern FHIR resources powering patient mobile apps across three live hospitals.',
    highlights: [
      'Mapped EMR exports and live hospital HL7v2 feeds into Patient, Coverage, Insurance, Conditions, and Medications FHIR resources.',
      'Built Mirth interfaces fetching EMR FHIR data and translating DSTU2 payloads into FHIR R4 on the fly.',
      'Collaborated directly with hospital EMR teams to align clinical workflows.',
    ],
    achievement: 'Went live across 3 hospitals!',
  },
  {
    id: 'accolite-caringly',
    issueNumber: 'ISSUE #05',
    yearTag: '2018–20',
    period: 'May 2018 – Nov 2020',
    role: 'Senior SE — HL7v2 to FHIR Care Team Integration',
    company: 'Accolite India Pvt Ltd',
    client: 'Caringly (Care Team Mobile Health App)',
    region: 'US Hospitals',
    sfx: 'SYNCED!',
    accent: '#9D4EDD',
    tech: ['HL7v2', 'HAPI FHIR Server', 'Mirth Connect', 'Structured Definitions'],
    summary:
      'Turned raw hospital HL7v2 streams into a living HAPI FHIR repository for real-time care team coordination.',
    highlights: [
      'Converted live HL7v2 hospital messages to FHIR resources via Mirth Connect.',
      'Built and operated HAPI FHIR Server as the core clinical resource repository.',
      'Engineered Patient, CareTeam, Practitioner, Allergy, Observation, and ServiceRequest resources & structured definitions.',
    ],
    achievement: 'Successfully launched live hospital HL7v2-to-FHIR pipeline!',
  },
  {
    id: 'hcl-carrier',
    issueNumber: 'ISSUE #06',
    yearTag: '2020',
    period: 'Nov 2020 – Mar 2021',
    role: 'Technical Lead — IoT & HL7 Integration',
    company: 'HCL Technologies Pvt Ltd (ERS)',
    client: 'Carrier (Building Management IoT)',
    region: 'Global IoT',
    sfx: 'ZAP-IOT!',
    accent: '#00F0FF',
    tech: ['HAPI Java', 'Spring Boot', 'AngularJS', 'HL7', 'JSON'],
    summary:
      'Even smart buildings needed HL7! Led a full-stack add-on connecting HAPI HL7 parsers to Carrier’s IoT Hub.',
    highlights: [
      'Defined technical requirements for the Building Management System IoT integration spec.',
      'Built a HAPI-based Java application receiving HL7 messages and parsing them with custom JSON mappings.',
      'Delivered a standalone add-on for the existing IoT Hub with Spring Boot APIs and an AngularJS UI.',
    ],
  },
  {
    id: 'hcl-biosense',
    issueNumber: 'ISSUE #07',
    yearTag: '2021',
    period: 'Apr 2021 – Dec 2021',
    role: 'Technical Lead — CARDIO Device Platform',
    company: 'HCL Technologies Pvt Ltd (ERS)',
    client: 'Biosense Webster (J&J MedTech)',
    region: 'MedTech Global',
    sfx: 'PULSE!',
    accent: '#FF7A00',
    tech: ['Spring Boot / JPA', 'Angular 11', 'SonarQube', 'Salesforce', 'Falcon'],
    summary:
      'Architected the automated license update platform for CARDIO medical devices across web, mobile, and enterprise CRMs.',
    highlights: [
      'Owned requirements and Spring Boot / JPA backend APIs for both web and mobile apps.',
      'Built the Angular 11 frontend matching UI mockups to the pixel.',
      'Enforced high code coverage and quality gates via SonarQube.',
      'Integrated the platform with third-party enterprise systems including Falcon and Salesforce.',
    ],
  },
  {
    id: 'tpro-global',
    issueNumber: 'ISSUE #08',
    yearTag: '2022–NOW',
    period: 'Feb 2022 – Present',
    role: 'Integration Engineer — EMEA & APAC Interoperability',
    company: 'T-Pro',
    client: 'Hospitals across Ireland, UK & Australia',
    region: 'Europe & Australia',
    sfx: 'MULTIVERSE!',
    accent: '#FFE600',
    tech: [
      'Mirth',
      'BridgeLink',
      'HL7v2 / FHIR (DSTU2-R4)',
      'AWS (RDS, VPN, EKS, EC2, Lambda)',
      'Spring Boot',
      'Angular',
      'PostgreSQL',
      'N8N',
    ],
    summary:
      'Full end-to-end ownership integrating T-Pro’s Ambient AI Scribe with 12+ major EHRs, national health records, and 7 document networks across three countries.',
    highlights: [
      'Integrated T-Pro Ambient Scribe with EPIC, Cerner, EMIS (Optum), SystmOne, Meditech, Allscripts, iPMS, ARIA, Lorenzo, IMS Maxims, TrakCare, and RIO.',
      'Connected all T-Pro documents to Ireland’s Shared Care Record',
      'Built clinical letter delivery into Healthlink (IE), Synertec (UK), Bingfax, Medical Objects, Send Safely, Referral Net, and STS (AU).',
      'Owned full lifecycle: hospital stakeholder discovery, architecture, AWS VPN setup, coding, and project delivery.',
      'Automated integration revenue estimation reports using N8N workflows.',
    ],
    achievement: 'Connecting hospitals across Ireland, UK & Australia in real time!',
  },
  {
    id: 'boss-quests-2026',
    issueNumber: 'ISSUE #09',
    yearTag: '2026+',
    period: '2026 & Beyond',
    role: 'US EHR G10 Certification Specialist',
    company: 'Independent Consulting & Temple Tracker',
    client: 'Global Clients',
    region: 'Global',
    sfx: 'LEVEL UP!',
    accent: '#FF3B7F',
    tech: ['G10 FHIR Server', 'CCDA (G9, H1B1)', 'ONC Compliance', 'Temple Tracker'],
    summary:
      'Developed US ONC G9, G10, H1B1 certification capabilities and made it open source for EHRs to use across globe & launched Temple Tracker as a side-quest.',
    highlights: [
      'Engineered G10, G9, and H1B1 certification capabilities for EHRs in General and made it open source. I heard two EHRs named (keeping it secret) used it as it is & got certified. Both of them didnt even say thank you or put a star for my repository FFS',
      'Founded Temple Tracker (templetracker.info & templetracker.com) bringing interoperability energy to ancient temple discovery.',
    ],
    achievement: 'Successfully Made 0 Money with Temple Tracker & Made 0 money by making FHIR server with ONC specified G10 capabilities which is used by more than one EHR for getting Certified',
  },
];

export const RECOMMENDATIONS: Recommendation[] = [
  {
    id: 'stephen-lynch',
    name: 'Stephen Lynch',
    headline: 'Head of Integrations at T-Pro',
    dateAndRelationship: 'Nov 3, 2026 • Managed Vibin directly',
    avatar: '/avatars/stephen-lynch.png',
    profileUrl: 'https://www.linkedin.com/in/stephen-lynch-44b89140/',
    comicTag: 'THE BOSS VERDICT',
    accent: '#FFE600',
    text: 'I have had the pleasure of working with Vibin over the past five years, during which time he has become a valued and integral member of the team. As an Integration Engineer, he brings strong technical knowledge, excellent attention to detail and a real commitment to delivering high-quality work. He is a hardworking and dependable professional who consistently demonstrates a strong focus on project delivery and ensuring that tasks are completed effectively and to a high standard. Beyond his technical capabilities, he is a great team player who works collaboratively and communicates effectively across internal teams and external stakeholders. He has great ability to coordinate across different teams, build positive working relationships and contribute to shared goals. He has been a core member of the team, and his dedication, professionalism and collaborative approach have made a significant contribution over the years.',
  },
  {
    id: 'blayne-scott',
    name: 'Blayne Scott',
    headline: 'Empowering AI-driven development',
    dateAndRelationship: 'Jan 23, 2026 • Worked across teams',
    avatar: '/avatars/blayne-scott.png',
    profileUrl: 'https://www.linkedin.com/in/blaynescott/',
    comicTag: 'SPEEDSTER ETHIC',
    accent: '#00F0FF',
    text: "I've had the opportunity to work alongside Vibin for the last 2 years. Not only is he skilled in what he does, he possesses a work ethic that is unparalleled and he's very enjoyable to work with. He consistently meets deadlines and can jump from one project to another without skipping a beat. I can recommend Vibin for his on-the-job learning skills, work ethic and dependability.",
  },
  {
    id: 'saiwah-kennedy-man',
    name: 'Saiwah Kennedy-Man',
    headline: 'Senior Integration Engineer | T-Pro | NHS-Focused | HL7/API/FHIR',
    dateAndRelationship: 'Dec 17, 2024 • Same integration squad',
    avatar: '/avatars/saiwah-kennedy-man.png',
    profileUrl: 'https://www.linkedin.com/in/saiwah-kennedy-man/',
    comicTag: 'MENTOR MODE',
    accent: '#FF3B7F',
    text: 'As of writing this recommendation, I’ve had the pleasure of working with Vibin at T-Pro for just under a year. In that time, Vibin has consistently demonstrated that he is not only a skilled professional but also a fantastic colleague. From my very first days, Vibin has been incredibly patient and supportive during my onboarding and training. His ability to explain complex concepts clearly and thoroughly has been invaluable in helping me quickly get up to speed. I’ve had the privilege of relying on Vibin as a mentor, particularly during some highly complex projects. His expertise and innovative problem-solving have provided impactful solutions that not only enhanced my own skills but also significantly benefited the projects and the company as a whole. His contributions have been especially notable in areas such as HL7/FHIR integrations, advanced technical workflows using integration engines like Mirth, and leveraging cloud technologies to establish secure VPNs with customers. Vibin’s work consistently reflects the highest standards of quality and best practices, resulting in efficient, scalable solutions that benefit both our team and our customers. Beyond his technical acumen, Vibin is a joy to work with on a personal level. He’s kind, approachable, and genuinely interested in the well-being of his colleagues. His positive attitude and collaborative spirit make him an invaluable asset to our team.',
  },
  {
    id: 'matheus-santos',
    name: 'Matheus Bernardo dos Santos',
    headline: 'Project Manager | Ambient AI Scribe | PRINCE2 Practitioner',
    dateAndRelationship: 'Jun 5, 2024 • Project delivery ally',
    avatar: '/avatars/matheus-santos.png',
    profileUrl: 'https://www.linkedin.com/in/matheusbsantos/',
    comicTag: 'ZERO DOWNTIME',
    accent: '#B8FF00',
    text: "I am pleased to recommend Vibinchander for their outstanding work as a Data Integration Engineer at T-Pro. Vibinchander has a deep understanding of data integration processes and tools, which has been instrumental in ensuring our systems run smoothly and efficiently. Their ability to design and implement robust data processes has significantly improved our data workflows, making our operations more reliable and scalable. One of Vibinchander's standout qualities is their problem-solving mindset. They have an exceptional ability to diagnose issues quickly and come up with effective solutions, often going above and beyond to ensure minimal downtime and optimal performance. His technical prowess, coupled with their collaborative nature and dedication, make them an invaluable asset to any team.",
  },
  {
    id: 'kiran-garg',
    name: 'Kiran Garg',
    headline: 'Associate Director at Bounteous',
    dateAndRelationship: 'Sep 7, 2021 • Managed Vibin directly',
    avatar: '/avatars/kiran-garg.png',
    profileUrl: 'https://www.linkedin.com/in/kiran-garg-4b78b727/',
    comicTag: 'HL7 WIZARD',
    accent: '#FF7A00',
    text: 'Vibin is a technical person with strong knowledge in healthcare domain, HL7, Mirth and always ready to take challenging tasks. He always comes up with an efficient solution. Would highly recommend him for any technical role in healthcare domain.',
  },
  {
    id: 'pankaj-tiwari',
    name: 'Pankaj Tiwari',
    headline: 'Technology Lead at CMART',
    dateAndRelationship: 'Aug 17, 2021 • Same team',
    avatar: '/avatars/pankaj-tiwari.png',
    profileUrl: 'https://www.linkedin.com/in/pankaj-tiwari-2745681b3/',
    comicTag: 'PROBLEM CRUSHER',
    accent: '#9D4EDD',
    text: 'Vibin is an excellent team player. He is really good in Healthcare technologies. He is innovative and always has solutions for any complex problem.',
  },
  {
    id: 'sambashivareddy-manda',
    name: 'Sambashivareddy Manda',
    headline: 'Group Technical Manager at HCL Technologies',
    dateAndRelationship: 'Aug 5, 2021 • Managed Vibin directly',
    avatar: '/avatars/sambashivareddy-manda.png',
    profileUrl: 'https://www.linkedin.com/in/sambashivareddy-manda-96807a28/',
    comicTag: 'FULL-STACK HERO',
    accent: '#00F0FF',
    text: 'Vibin is a full stack web developer with Spring Boot and Angular. His work always stood by the expectations and made a meaningful contribution to deliver high-quality work. Keep progressing, and keep up your great work!',
  },
  {
    id: 'roshani-mehata',
    name: 'Roshani Mehata',
    headline: 'Associate Technical Delivery Manager | Backend Developer | Healthcare',
    dateAndRelationship: 'Sep 16, 2019 • Same team',
    avatar: '/avatars/roshani-mehata.png',
    profileUrl: 'https://www.linkedin.com/in/roshani-mehata-807885111/',
    comicTag: 'ENGINE MASTER',
    accent: '#FFE600',
    text: 'Vibin has strong knowledge of Computer Science basics and also latest technologies specially in healthcare like HL7, Mirth, Rhapsody, Corepoint and Iguana. We have learnt so many things from him while working in one team. He is always ready to share his knowledge and also eager to learn new things.',
  },
  {
    id: 'ray-bonds',
    name: 'Ray Bonds',
    headline: 'Health IT Professional | Mirth Certified | HL7 Certified | FHIR',
    dateAndRelationship: 'Nov 6, 2018 • Vibin’s client',
    avatar: '/avatars/ray-bonds.png',
    profileUrl: 'https://www.linkedin.com/in/ray-bonds/',
    comicTag: 'CLIENT APPLAUSE',
    accent: '#B8FF00',
    text: 'Vibin Chander is a delight to work with. He is very knowledgeable in interface development and always has exceeded our expectations.',
  },
  {
    id: 'satya-sahoo',
    name: 'Satya Sahoo',
    headline: 'Director of Development | Engineering & AI Product Leader',
    dateAndRelationship: 'May 21, 2018 • Managed Vibin directly',
    avatar: '/avatars/satya-sahoo.png',
    profileUrl: 'https://www.linkedin.com/in/satya-sahoo-02190614/',
    comicTag: 'FAST LEARNER',
    accent: '#FF3B7F',
    text: 'Vibin is a quick learner, strong in technology, very supportive in every aspect, a key team member and ready to take up new challenges. Very quick in learning new systems and ready to share with the team. I wish Vibin all the success and would highly recommend him for any technical role.',
  },
  {
    id: 'george-hernandez',
    name: 'George Hernandez',
    headline: 'Lead Full Stack Engineer (ex-Chief of Applications, Roji Health Intelligence)',
    dateAndRelationship: 'Mar 3, 2017 • ONC CEHRT Project Lead',
    avatar: '/avatars/george-hernandez.png',
    profileUrl: 'https://www.linkedin.com/in/georgelhernandez/',
    comicTag: 'ONC CERT LEGEND',
    accent: '#00F0FF',
    text: 'I am George Hernandez, Chief of Applications at Roji Health Intelligence LLC. I worked with Vibin Chander on a 5-month project for the certification of Roji Health Intelligence as a Certified EHR Technology (CEHRT) with the Office of the National Coordinator for Health Information Technology (ONC). I was the Project Lead and Vibin was one of the key Developers on the project. Vibin displayed technical proficiency and creativity with Java for the purpose of consuming and generating highly structured HL7 documents. This general IT expertise was combined with detailed knowledge and digging into CMS measures and implementing as Quality Reporting Document Architecture (QRDA) documents. Vibin displayed professionalism and communication skills during meetings. Vibin worked well with the team and we worked long and hard hours, but we successfully completed the project on time and achieved certification. I would hire Vibin again knowing that he has the chops and adaptability for whatever we throw at him.',
  },
  {
    id: 'jagadeesh-chirumamilla',
    name: 'Jagadeesh Chirumamilla',
    headline: 'Project Manager | Stakeholder Manager | Digital Transformation',
    dateAndRelationship: 'Feb 10, 2017 • Managed Vibin directly',
    avatar: '/avatars/jagadeesh-chirumamilla.png',
    profileUrl: 'https://www.linkedin.com/in/jagadeesh-chirumamilla-1a4b519/',
    comicTag: 'NEXT LEVEL',
    accent: '#FF7A00',
    text: 'Vibin has demonstrated excellent commitment towards all his assignments and projects and has taken them to the next level. He is a very sharp learner and always self-motivated to keep upgrading himself on the latest happening in the Healthcare domain. I have observed that Vibin is highly objective oriented and displays his knowledge and skills in the best interests of key stakeholders. Keep up the great work Vibin!',
  },
  {
    id: 'chaim-pollak',
    name: 'Chaim Pollak',
    headline: 'CTO & Founder at By Your Day',
    dateAndRelationship: 'Feb 9, 2017 • Managed Vibin directly',
    avatar: '/avatars/chaim-pollak.png',
    profileUrl: 'https://www.linkedin.com/in/byyourday/',
    comicTag: 'CTO STAMP',
    accent: '#9D4EDD',
    text: 'Vibin is very professional and thoughtful. It was a pleasure working with him as he managed the workload and made sure at each step of the way that we were aligned with business needs. Working with Vibin was a real pleasure.',
  },
];

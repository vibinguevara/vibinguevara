export type RouteKey =
  | 'home'
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'temple-tracker'
  | 'hl7-inspector'
  | 'contact'
  | 'not-found';

export interface RouteSeo {
  key: RouteKey;
  path: string;
  navLabel: string;
  chapterCode: string;
  title: string;
  description: string;
  canonical: string;
  robots: string;
  ogType: 'website' | 'profile' | 'article';
  ogImage: string;
  keywords: string;
}

export const SITE_URL = 'https://vibinguevara.com';
export const OG_IMAGE_URL = `${SITE_URL}/og-cover.png`;

export const SAME_AS_LINKS = [
  'https://www.linkedin.com/in/vibinchander-venkatasubramaniyan/',
  'https://github.com/vibinguevara',
  'https://www.youtube.com/@fungiblestory',
  'https://www.instagram.com/vibinguevara/',
  'https://x.com/vibin_guvera',
  'https://templetracker.info/',
  'https://templetracker.com/',
];

export const ROUTES_SEO: Record<RouteKey, RouteSeo> = {
  home: {
    key: 'home',
    path: '/',
    navLabel: 'COVER',
    chapterCode: '00',
    title:
      'Vibinchandar Venkatasubramanian (Vibin Guevara) | Healthcare Interoperability Architect',
    description:
      'Portfolio of Vibinchandar Venkatasubramanian (Vibin Guevara) — Healthcare Interoperability & Integration Architect with 10+ years in HL7v2, FHIR, CCDA, Mirth Connect, AWS, and Founder of Temple Tracker.',
    canonical: `${SITE_URL}/`,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'profile',
    ogImage: OG_IMAGE_URL,
    keywords:
      'Vibinchandar Venkatasubramanian, Vibin Guevara, Healthcare Interoperability Architect, HL7v2, FHIR R4, Mirth Connect, CCDA, EHR Integration, Temple Tracker',
  },
  skills: {
    key: 'skills',
    path: '/skills',
    navLabel: 'SKILLS',
    chapterCode: '01',
    title:
      'Healthcare Interoperability Skills — HL7v2, FHIR, CCDA, Mirth & AWS | Vibin Guevara',
    description:
      'Technical specializations of Vibinchandar Venkatasubramanian: Mirth Connect (v2.8–v4.5.2), HL7v2.x, 25+ FHIR R4 resources, G10/G9/H1B1 EHR certification, Core Java, Spring Boot, AWS, and 21 EHR networks.',
    canonical: `${SITE_URL}/skills`,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'website',
    ogImage: OG_IMAGE_URL,
    keywords:
      'HL7v2, FHIR DSTU2 R3 R4, Mirth Connect, BridgeLink, Qvera, CCDA, QRDA, EDI X12, EPIC, Cerner, EMIS, SystmOne, AWS',
  },
  experience: {
    key: 'experience',
    path: '/experience',
    navLabel: 'EXPERIENCE',
    chapterCode: '02',
    title:
      'Career Experience & Timeline (2015–Present) | Vibinchandar Venkatasubramanian',
    description:
      'Explore Vibinchandar Venkatasubramanian’s 10+ year career timeline across T-Pro, HCL Technologies, Accolite, and CES — integrating hospital EHRs across Ireland, UK, Australia, and the US.',
    canonical: `${SITE_URL}/experience`,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'profile',
    ogImage: OG_IMAGE_URL,
    keywords:
      'T-Pro Integration Engineer, HCL Technologies Technical Lead, Accolite Senior SE, CES Healthcare, ONC CEHRT Certification',
  },
  projects: {
    key: 'projects',
    path: '/projects',
    navLabel: 'PROJECTS',
    chapterCode: '03',
    title:
      'Healthcare Interoperability & Software Projects | Vibinchandar Venkatasubramanian',
    description:
      'Flagship projects by Vibin Guevara: Medical Office Force ONC G10/G9/H1B1 Certification (Leidos), Ireland National Shared Care Record, Drummond QRDA Java library, and Temple Tracker.',
    canonical: `${SITE_URL}/projects`,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'website',
    ogImage: OG_IMAGE_URL,
    keywords:
      'Medical Office Force G10 Certification, Leidos ONC, Ireland National Shared Care Record, Drummond QRDA, Temple Tracker',
  },
  'temple-tracker': {
    key: 'temple-tracker',
    path: '/projects/temple-tracker',
    navLabel: 'TEMPLE TRACKER',
    chapterCode: '04',
    title: 'Temple Tracker Case Study — Founded by Vibin Guevara (Vibinchandar)',
    description:
      'Detailed case study of Temple Tracker (templetracker.info & templetracker.com), a heritage and sacred site discovery platform founded by Healthcare Interoperability Architect Vibin Guevara.',
    canonical: `${SITE_URL}/projects/temple-tracker`,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'article',
    ogImage: OG_IMAGE_URL,
    keywords:
      'Temple Tracker, templetracker.info, templetracker.com, Vibin Guevara, Vibinchandar Venkatasubramanian, Heritage Discovery App',
  },
  about: {
    key: 'about',
    path: '/about',
    navLabel: 'ABOUT & WITNESSES',
    chapterCode: '05',
    title:
      'About Vibinchandar Venkatasubramanian (Vibin Guevara) | Background & 13 Testimonials',
    description:
      'Professional background of Vibinchandar Venkatasubramanian plus 13 verified LinkedIn recommendations from engineering leaders, CTOs, project managers, and healthcare clients.',
    canonical: `${SITE_URL}/about`,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'profile',
    ogImage: OG_IMAGE_URL,
    keywords:
      'About Vibinchandar Venkatasubramanian, Vibin Guevara Reviews, LinkedIn Recommendations, Healthcare Integration Architect India',
  },
  'hl7-inspector': {
    key: 'hl7-inspector',
    path: '/hl7-inspector',
    navLabel: 'HL7® INSPECTOR',
    chapterCode: '06',
    title: 'HL7® Inspector — Free Browser-Local HL7v2 Parser & FHIR® R4 Previewer | Vibin Guevara',
    description:
      '100% browser-local, zero-storage HL7v2 message inspector by Vibinchandar Venkatasubramanian (Vibin Guevara). Decode segments, repetition separators (~), mask PHI in memory, and preview FHIR R4 JSON.',
    canonical: `${SITE_URL}/hl7-inspector`,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'website',
    ogImage: OG_IMAGE_URL,
    keywords:
      'HL7 Inspector, HL7v2 Parser Online, Browser Local HL7 Decoder, HL7 Repetition Separator, FHIR R4 Preview, PHI De-identifier, Mirth Connect Tool',
  },
  contact: {
    key: 'contact',
    path: '/contact',
    navLabel: 'CONTACT',
    chapterCode: '07',
    title:
      'Contact Vibinchandar Venkatasubramanian (Vibin Guevara) | Healthcare Interop Consulting',
    description:
      'Contact Vibinchandar Venkatasubramanian in Bengaluru for Healthcare Interoperability architecture, HL7v2/FHIR/Mirth consulting, or US ONC EHR certification. Email, phone, LinkedIn, GitHub & socials.',
    canonical: `${SITE_URL}/contact`,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'website',
    ogImage: OG_IMAGE_URL,
    keywords:
      'Contact Vibinchandar Venkatasubramanian, vibinces@gmail.com, Healthcare Interoperability Consultant, HL7 FHIR Consultant',
  },
  'not-found': {
    key: 'not-found',
    path: '/404',
    navLabel: '404',
    chapterCode: '404',
    title: '404 — Lost in the Multiverse | Vibin Guevara',
    description:
      'The page you requested could not be found on Vibinchandar Venkatasubramanian’s portfolio.',
    canonical: `${SITE_URL}/404`,
    robots: 'noindex, follow',
    ogType: 'website',
    ogImage: OG_IMAGE_URL,
    keywords: '404, Page Not Found',
  },
};

export const NAV_ROUTES: RouteSeo[] = [
  ROUTES_SEO.home,
  ROUTES_SEO.skills,
  ROUTES_SEO.experience,
  ROUTES_SEO.projects,
  ROUTES_SEO['temple-tracker'],
  ROUTES_SEO.about,
  ROUTES_SEO.contact,
];

export function resolveRouteKey(pathname: string): RouteKey {
  const clean = pathname.replace(/\/+$/, '') || '/';
  switch (clean) {
    case '/':
      return 'home';
    case '/skills':
      return 'skills';
    case '/experience':
      return 'experience';
    case '/projects':
      return 'projects';
    case '/projects/temple-tracker':
      return 'temple-tracker';
    case '/hl7-inspector':
      return 'hl7-inspector';
    case '/about':
      return 'about';
    case '/contact':
      return 'contact';
    default:
      return 'not-found';
  }
}

export function buildJsonLd(routeKey: RouteKey): Record<string, unknown> {
  const seo = ROUTES_SEO[routeKey];

  const personNode = {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: 'Vibinchandar Venkatasubramanian',
    alternateName: ['Vibin Guevara', 'Vibin Chander'],
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/avatars/vibin.png`,
    jobTitle: 'Healthcare Interoperability & Integration Architect',
    description:
      'Healthcare Domain & Technical Architect with 10+ years of experience building HL7v2, FHIR, CCDA, Mirth Connect, and AWS hospital integrations across Europe, Australia, and the US, and Founder of Temple Tracker.',
    email: 'mailto:vibinces@gmail.com',
    telephone: '+91-8526363508',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bengaluru',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
    },
    worksFor: {
      '@type': 'Organization',
      name: 'T-Pro',
    },
    knowsAbout: [
      'Healthcare Interoperability',
      'HL7v2',
      'FHIR (DSTU2, R3, R4)',
      'CCDA',
      'Mirth Connect',
      'BridgeLink',
      'Qvera',
      'ONC EHR Certification (G10, G9, H1B1)',
      'QRDA Category 1 & 3',
      'EDI X12',
      'Java',
      'Spring Boot',
      'AWS',
      'Angular',
    ],
    sameAs: SAME_AS_LINKS,
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: 'Vibinchandar Venkatasubramanian (Vibin Guevara) — Portfolio',
    description: ROUTES_SEO.home.description,
    inLanguage: 'en',
    publisher: { '@id': `${SITE_URL}/#person` },
  };

  const templeTrackerNode = {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/projects/temple-tracker#software`,
    name: 'Temple Tracker',
    applicationCategory: 'TravelApplication',
    operatingSystem: 'Web',
    url: 'https://templetracker.info/',
    sameAs: ['https://templetracker.com/'],
    description:
      'Temple discovery and cultural heritage tracking platform founded by Vibinchandar Venkatasubramanian (Vibin Guevara).',
    author: { '@id': `${SITE_URL}/#person` },
    creator: { '@id': `${SITE_URL}/#person` },
  };

  const oncCertWorkNode = {
    '@type': 'CreativeWork',
    '@id': `${SITE_URL}/projects#onc-g10-certification`,
    name: 'US ONC G10, G9 & H1B1 EHR Certification Engine (Medical Office Force)',
    description:
      'Built G10 FHIR Server and G9/H1B1 CCDA certification capability for EHR Medical Office Force with Leidos as testing partner (certified May 12, 2026).',
    author: { '@id': `${SITE_URL}/#person` },
    datePublished: '2026-05-12',
  };

  const qrdaLibraryNode = {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/projects#qrda-java-library`,
    name: 'Java QRDA Category 1 & 3 (93 Measures) Library',
    applicationCategory: 'HealthcareApplication',
    operatingSystem: 'Cross-platform (JVM)',
    description:
      'Custom Java library and Mirth Connect channels for generating and validating QRDA 1 & 3 clinical quality reports passing Cypress C1–C4 Drummond Certification.',
    author: { '@id': `${SITE_URL}/#person` },
  };

  const breadcrumbs =
    routeKey === 'home' || routeKey === 'not-found'
      ? null
      : {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${SITE_URL}/`,
            },
            ...(routeKey === 'temple-tracker'
              ? [
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Projects',
                    item: `${SITE_URL}/projects`,
                  },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: 'Temple Tracker',
                    item: `${SITE_URL}/projects/temple-tracker`,
                  },
                ]
              : [
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: seo.navLabel,
                    item: seo.canonical,
                  },
                ]),
          ],
        };

  const pageType =
    routeKey === 'home' || routeKey === 'about' || routeKey === 'experience'
      ? 'ProfilePage'
      : routeKey === 'contact'
        ? 'ContactPage'
        : routeKey === 'projects'
          ? 'CollectionPage'
          : 'WebPage';

  const pageNode: Record<string, unknown> = {
    '@type': pageType,
    '@id': `${seo.canonical}#webpage`,
    url: seo.canonical,
    name: seo.title,
    description: seo.description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#person` },
    mainEntity:
      routeKey === 'temple-tracker'
        ? { '@id': `${SITE_URL}/projects/temple-tracker#software` }
        : { '@id': `${SITE_URL}/#person` },
  };

  const graph: Record<string, unknown>[] = [personNode, websiteNode, pageNode];
  if (routeKey === 'projects' || routeKey === 'home') {
    graph.push(templeTrackerNode, oncCertWorkNode, qrdaLibraryNode);
  } else if (routeKey === 'temple-tracker') {
    graph.push(templeTrackerNode);
  } else if (routeKey === 'hl7-inspector') {
    graph.push({
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/hl7-inspector#software`,
      name: 'Vibin’s HL7 Inspector',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Web (100% Browser-Local)',
      url: `${SITE_URL}/hl7-inspector`,
      description:
        'Zero-storage, client-only HL7v2 message parser with repetition separator breakdown, one-click PHI masking, HL7 ACK generator, and FHIR R4 preview.',
      author: { '@id': `${SITE_URL}/#person` },
    });
  }
  if (breadcrumbs) {
    graph.push(breadcrumbs);
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

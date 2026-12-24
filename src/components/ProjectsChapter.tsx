import React from 'react';
import { ArrowRight, Compass, ExternalLink, ShieldCheck, Sparkles } from 'lucide-react';
import type { RouteKey } from '../seo/seoConfig';

interface ProjectsChapterProps {
  isStandalonePage?: boolean;
  onNavigateRoute: (route: RouteKey) => void;
  onTriggerSfx: (text: string, e?: React.MouseEvent) => void;
}

const FLAGSHIP_PROJECTS = [
  {
    id: 'medical-office-force',
    tag: 'US ONC CERTIFICATION • 2026',
    title: 'Created Open Source FHIR® R4 G10, G9 & H1B1 Certification Repository',
    sfx: 'CERTIFIED!',
    accent: '#ffe600',
    period: 'Certified May 12, 2026',
    summary:
      'Engineered end-to-end G10 FHIR Server and G9/H1B1 CCDA certification capabilities that any EHR can plug-and-play',
    tech: ['FHIR R4 (G10)', 'CCDA (G9 / H1B1)', 'Java', 'Spring Boot', 'ONC Compliance'],
  },
  {
    id: 'ireland-nscr',
    tag: 'Primary Focus on Irish Healthcare',
    title: 'T-Pro',
    sfx: 'MULTIVERSE!',
    accent: '#00e5ff',
    period: '2022 – Present',
    summary:
      'Integrated T-Pro Products across 20+ EHRs serving hospitals and 7+ document sharing system',
    tech: ['Mirth Connect', 'BridgeLink', 'HL7®v2', 'FHIR', 'AWS (VPN/EKS/RDS/Lambda)', 'N8N'],
  },
  {
    id: 'drummond-qrda',
    tag: 'CLINICAL QUALITY • US EHR',
    title: 'Java QRDA 1 & 3 Engine (93 Measures) Drummond Certified',
    sfx: '93 MEASURES!',
    accent: '#ff3b7f',
    period: '2016 – 2017',
    summary:
      'Led a 4-engineer team for Roji Health Intelligence building a custom Java library and Mirth Connect channels generating QRDA Category 1 & 3 documents passing Cypress C1+C2, C2+C3, and C4 validation.',
    tech: ['Core Java', 'QRDA 1 & 3', 'Mirth Connect', 'MSSQL', 'Cypress 3.0.2 / 3.0.3'],
  },
  {
    id: 'hl7-to-fhir-mobile',
    tag: 'REAL-TIME MOBILE FHIR • US HOSPITALS',
    title: 'Live Hospital HL7v2-to-FHIR R4 Mobile Integrations',
    sfx: 'FHIR-UP!',
    accent: '#b8ff00',
    period: '2018 – 2020',
    summary:
      'Converted live hospital HL7v2 feeds and EMR DSTU2 payloads into FHIR R4 resources (Patient, CareTeam, Coverage, Conditions, Medications, Allergy, Observation) powering Health Wealth Safe and Caringly across 4 live hospitals.',
    tech: ['HAPI FHIR Server', 'HL7v2', 'FHIR DSTU2 → R4', 'Mirth Connect'],
  },
];

export const ProjectsChapter: React.FC<ProjectsChapterProps> = ({
  isStandalonePage = true,
  onNavigateRoute,
  onTriggerSfx,
}) => {
  const HeadingTag = isStandalonePage ? 'h1' : 'h2';

  return (
    <section aria-label="Healthcare Interoperability and Software Projects">
      <div className="chapter-header">
        <div>
          <span className="narrator-box">
            CHAPTER 03 • FLAGSHIP BUILDS &amp; CASE STUDIES
          </span>
          <HeadingTag className="chapter-title">
            PROJECTS THAT POWER HOSPITALS (AND TEMPLES!)
          </HeadingTag>
        </div>
        <span className="sfx-burst" style={{ background: '#8b2cf5' }}>
          SHIPPED!
        </span>
      </div>

      {/* Healthcare Flagship Projects */}
      <div className="skills-grid">
        {FLAGSHIP_PROJECTS.map((project) => (
          <article
            key={project.id}
            className="comic-panel interactive halftone skill-card"
            style={{ borderTop: `9px solid ${project.accent}` }}
            onClick={(e) => onTriggerSfx(project.sfx, e)}
          >
            <div className="skill-top">
              <div>
                <span className="skill-badge">{project.tag}</span>
                <h2 className="skill-title" style={{ marginTop: 8 }}>
                  {project.title}
                </h2>
              </div>
              <span
                className="font-comic"
                style={{
                  background: project.accent,
                  color: '#0e0e14',
                  border: '3px solid #0e0e14',
                  padding: '4px 10px',
                  fontSize: '0.95rem',
                  boxShadow: '3px 3px 0 #0e0e14',
                  transform: 'rotate(3deg)',
                }}
              >
                {project.sfx}
              </span>
            </div>

            <div className="font-mono" style={{ fontSize: '0.76rem', fontWeight: 800, color: '#ff2e7e' }}>
              <ShieldCheck size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              {project.period}
            </div>

            <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: 1.55 }}>
              {project.summary}
            </p>

            <div className="skill-pills">
              {project.tech.map((t) => (
                <span key={t} className="tech-pill">
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Temple Tracker Case Study Teaser Banner */}
      <article
        className="comic-panel halftone"
        style={{
          marginTop: 24,
          padding: 24,
          background: 'linear-gradient(135deg, #fffdf0 0%, #ffe6cc 100%)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 18,
        }}
      >
        <div style={{ maxWidth: 680 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Sparkles size={18} color="#ff2e7e" />
            <span className="skill-badge" style={{ background: '#ff2e7e', color: '#ffffff' }}>
              FEATURED FOUNDER CASE STUDY
            </span>
          </div>
          <h2 className="font-comic" style={{ fontSize: '2.1rem', margin: '0 0 8px', lineHeight: 1 }}>
            TEMPLE TRACKER
            <span className="tm-circle" aria-label="trademark">
              TM
            </span>
          </h2>
          <p style={{ margin: 0, fontSize: '0.98rem', lineHeight: 1.55 }}>
            While Healthcare Interoperability is my bread and butter, I also founded{' '}
            <strong>
              Temple Tracker
              <span className="tm-circle" aria-label="trademark">
                TM
              </span>
            </strong>{' '}
            (<code>templetracker.info</code> &amp;{' '}
            <code>templetracker.com</code>). Read the full case study — plus the funny
            story of why temples are easier to integrate than hospital EHRs!
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <a
            href="/projects/temple-tracker"
            className="comic-btn magenta"
            onClick={(e) => {
              e.preventDefault();
              onTriggerSfx('CASE STUDY!', e);
              onNavigateRoute('temple-tracker');
            }}
          >
            <Compass size={18} />
            READ TEMPLE TRACKER CASE STUDY
            <ArrowRight size={18} />
          </a>
          <a
            href="/experience"
            className="comic-btn cyan"
            onClick={(e) => {
              e.preventDefault();
              onTriggerSfx('TIME-WARP!', e);
              onNavigateRoute('experience');
            }}
          >
            FULL 2015–2026 TIMELINE
            <ExternalLink size={16} />
          </a>
        </div>
      </article>
    </section>
  );
};

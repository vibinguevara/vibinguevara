import React from 'react';
import { Award, Cpu, Globe2, ShieldCheck } from 'lucide-react';
import {
  BOSS_ACHIEVEMENTS,
  EHR_MULTIVERSE,
  SKILL_PILLARS,
} from '../data/portfolioData';

interface SuperpowersChapterProps {
  isStandalonePage?: boolean;
  onTriggerSfx: (text: string, e?: React.MouseEvent) => void;
}

const EHR_SFX = ['HL7 ACK!', '200 OK!', 'FHIR SYNC!', 'LINKED!', 'PIPE-OK!'];

export const SuperpowersChapter: React.FC<SuperpowersChapterProps> = ({
  isStandalonePage = false,
  onTriggerSfx,
}) => {
  const HeadingTag = isStandalonePage ? 'h1' : 'h2';
  return (
    <section aria-label="Healthcare Interoperability Superpowers">
      <div className="chapter-header">
        <div>
          <span className="narrator-box">
            CHAPTER 01 • THE BREAD &amp; BUTTER
          </span>
          <HeadingTag className="chapter-title">
            HEALTHCARE INTEROPERABILITY SUPERPOWERS
          </HeadingTag>
        </div>
        <span className="sfx-burst" style={{ background: '#00e5ff', color: '#0e0e14' }}>
          100% INTEROP!
        </span>
      </div>

      {/* 4 Core Skill Pillars */}
      <div className="skills-grid">
        {SKILL_PILLARS.map((pillar) => (
          <article
            key={pillar.id}
            className={`comic-panel interactive halftone skill-card ${
              pillar.highlight ? 'featured' : ''
            }`}
            onClick={(e) => onTriggerSfx(pillar.sfx, e)}
          >
            <div className="skill-top">
              <div>
                <span
                  className="skill-badge"
                  style={{
                    background: pillar.highlight ? '#ff2e7e' : '#0e0e14',
                    color: pillar.highlight ? '#ffffff' : '#ffe600',
                  }}
                >
                  {pillar.badge}
                </span>
                <h3 className="skill-title">{pillar.title}</h3>
              </div>
              <span
                className="font-comic"
                style={{
                  background: pillar.color,
                  border: '3px solid #0e0e14',
                  padding: '4px 10px',
                  fontSize: '1rem',
                  transform: 'rotate(4deg)',
                  boxShadow: '3px 3px 0 #0e0e14',
                }}
              >
                {pillar.sfx}
              </span>
            </div>

            <p style={{ margin: 0, fontSize: '0.96rem', lineHeight: 1.5 }}>
              {pillar.summary}
            </p>

            <div className="skill-pills">
              {pillar.items.map((item) => (
                <span key={item} className="tech-pill">
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* EHR & Document Network Multiverse Wall */}
      <div className="comic-panel ehr-wall">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Globe2 size={28} color="#00e5ff" />
            <div>
              <div
                className="font-comic"
                style={{ fontSize: '1.85rem', color: '#ffe600', lineHeight: 1 }}
              >
                THE EHR &amp; CLINICAL NETWORK MULTIVERSE (CLICK TO PING!)
              </div>
              <div className="font-mono" style={{ fontSize: '0.78rem', color: '#c8d0ff' }}>
                Hospitals, PAS &amp; National Health Exchanges integrated across Ireland, UK, Australia &amp; US
              </div>
            </div>
          </div>
          <span
            className="font-mono"
            style={{
              background: '#b8ff00',
              color: '#0e0e14',
              padding: '4px 10px',
              fontWeight: 800,
              fontSize: '0.75rem',
            }}
          >
            <Cpu size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
            {EHR_MULTIVERSE.length} LIVE SYSTEMS TAMED
          </span>
        </div>

        <div className="ehr-grid">
          {EHR_MULTIVERSE.map((ehr, idx) => (
            <button
              key={ehr.name}
              type="button"
              className="ehr-chip"
              onClick={(e) =>
                onTriggerSfx(EHR_SFX[idx % EHR_SFX.length], e)
              }
            >
              <span>{ehr.name}</span>
              <span className="ehr-region">{ehr.region}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Boss Achievements */}
      <div className="boss-grid">
        {BOSS_ACHIEVEMENTS.map((item) => (
          <div
            key={item.title}
            className="comic-panel interactive boss-card"
            style={{ background: item.color }}
            onClick={(e) => onTriggerSfx('TROPHY!', e)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                className="font-mono"
                style={{
                  background: '#0e0e14',
                  color: '#ffffff',
                  padding: '3px 8px',
                  fontSize: '0.68rem',
                  fontWeight: 800,
                }}
              >
                {item.tag}
              </span>
              {item.tag.includes('CERT') ? (
                <ShieldCheck size={20} />
              ) : (
                <Award size={20} />
              )}
            </div>
            <div className="font-comic" style={{ fontSize: '1.45rem', lineHeight: 1.05 }}>
              {item.title}
            </div>
            <p style={{ margin: 0, fontSize: '0.86rem', fontWeight: 500, lineHeight: 1.45 }}>
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

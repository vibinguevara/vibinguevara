import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Dices,
  ExternalLink,
  GraduationCap,
  LayoutGrid,
  MessageSquareQuote,
} from 'lucide-react';
import { PROFILE, RECOMMENDATIONS } from '../data/portfolioData';
import { OptimizedAvatar } from './OptimizedAvatar';

interface WitnessesChapterProps {
  isStandalonePage?: boolean;
  onTriggerSfx: (text: string, e?: React.MouseEvent) => void;
}

export const WitnessesChapter: React.FC<WitnessesChapterProps> = ({
  isStandalonePage = false,
  onTriggerSfx,
}) => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [wallMode, setWallMode] = useState<boolean>(false);
  const HeadingTag = isStandalonePage ? 'h1' : 'h2';

  const current = RECOMMENDATIONS[activeIdx];

  const prevWitness = (e: React.MouseEvent) => {
    setActiveIdx((i) => (i - 1 + RECOMMENDATIONS.length) % RECOMMENDATIONS.length);
    onTriggerSfx('FLIP!', e);
  };

  const nextWitness = (e: React.MouseEvent) => {
    setActiveIdx((i) => (i + 1) % RECOMMENDATIONS.length);
    onTriggerSfx('NEXT!', e);
  };

  const shuffleWitness = (e: React.MouseEvent) => {
    let next = activeIdx;
    while (next === activeIdx) {
      next = Math.floor(Math.random() * RECOMMENDATIONS.length);
    }
    setActiveIdx(next);
    onTriggerSfx('SHUFFLE!', e);
  };

  return (
    <section aria-label="About Vibinchandar Venkatasubramanian and LinkedIn Recommendations">
      <div className="chapter-header">
        <div>
          <span className="narrator-box">
            CHAPTER 05 • ORIGIN STORY &amp; {RECOMMENDATIONS.length} VERIFIED WITNESSES
          </span>
          <HeadingTag className="chapter-title">
            ABOUT VIBIN &amp; THE HALL OF WITNESSES
          </HeadingTag>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            className="comic-btn cyan"
            style={{ fontSize: '1rem', padding: '8px 14px' }}
            onClick={shuffleWitness}
          >
            <Dices size={17} />
            SURPRISE WITNESS
          </button>
          <button
            type="button"
            className="comic-btn lime"
            style={{ fontSize: '1rem', padding: '8px 14px' }}
            onClick={(e) => {
              setWallMode((v) => !v);
              onTriggerSfx(wallMode ? 'SPOTLIGHT!' : 'ALL 13!', e);
            }}
          >
            <LayoutGrid size={17} />
            {wallMode ? 'COMIC DECK VIEW' : 'WALL OF ALL 13'}
          </button>
        </div>
      </div>

      {/* Professional Background Panel for /about SEO */}
      <article
        className="comic-panel halftone"
        style={{
          padding: 22,
          marginBottom: 24,
          background: 'linear-gradient(135deg, #fffdf4 0%, #e9fcff 100%)',
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          gap: 18,
          alignItems: 'center',
        }}
      >
        <div>
          <h2 className="font-comic" style={{ fontSize: '1.85rem', margin: '0 0 8px', lineHeight: 1 }}>
            10+ YEARS UNTANGLING GLOBAL HEALTHCARE INTEROPERABILITY
          </h2>
          <p style={{ margin: 0, fontSize: '0.97rem', lineHeight: 1.6 }}>
            I&apos;m <strong>{PROFILE.fullName}</strong> (also known as{' '}
            <strong>{PROFILE.alias}</strong>), a Healthcare Domain &amp; Technical Architect
            based in <strong>{PROFILE.location}</strong> and an alumnus of{' '}
            <strong>Saranathan College of Engineering</strong>. Since 2015, I have designed,
            coded, and certified real-time clinical integrations across Ireland, the UK,
            Australia, and the United States with several integration engines &amp; HL7®v2 pipes to
            ONC-certified G10 FHIR® servers, CCDA/QRDA data formats. Below are {RECOMMENDATIONS.length} verified LinkedIn recommendations
            from the managers, CTOs, teammates, and clients I&apos;ve built with.
          </p>
        </div>
        <div
          className="narrator-box"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' }}
        >
          <GraduationCap size={18} />
          SARANATHAN COLLEGE OF ENG.
        </div>
      </article>

      {/* Clickable 13-Face Witness Lineup */}
      <div className="witness-lineup" role="tablist" aria-label="Select a LinkedIn recommender">
        {RECOMMENDATIONS.map((rec, idx) => (
          <button
            key={rec.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIdx}
            title={`${rec.name} — ${rec.headline}`}
            className={`witness-avatar-btn ${idx === activeIdx && !wallMode ? 'active' : ''}`}
            onClick={(e) => {
              setWallMode(false);
              setActiveIdx(idx);
              onTriggerSfx(rec.comicTag, e);
            }}
          >
            <OptimizedAvatar
              src={rec.avatar}
              alt={`${rec.name}, ${rec.headline}`}
              width={58}
              height={58}
            />
          </button>
        ))}
      </div>

      {!wallMode ? (
        /* Spotlight Comic Speech-Bubble Card */
        <article
          key={current.id}
          className="comic-panel halftone witness-spotlight"
          style={{
            borderTop: `10px solid ${current.accent}`,
          }}
        >
          <div className="witness-portrait-col">
            <span
              className="font-comic"
              style={{
                background: current.accent,
                color: '#0e0e14',
                border: '3px solid #0e0e14',
                padding: '4px 12px',
                fontSize: '1.05rem',
                boxShadow: '3px 3px 0 #0e0e14',
                transform: 'rotate(-2deg)',
              }}
            >
              {current.comicTag}
            </span>

            <div className="witness-big-avatar">
              <OptimizedAvatar
                src={current.avatar}
                alt={`Profile photo of ${current.name}, ${current.headline}`}
                width={148}
                height={148}
              />
            </div>

            <div>
              <h3 className="font-comic" style={{ fontSize: '1.7rem', margin: 0, lineHeight: 1.05 }}>
                {current.name}
              </h3>
              <p
                style={{
                  margin: '5px 0 6px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: '#34344a',
                  lineHeight: 1.35,
                }}
              >
                {current.headline}
              </p>
              <div
                className="font-mono"
                style={{ fontSize: '0.7rem', color: '#ff2e7e', fontWeight: 800 }}
              >
                {current.dateAndRelationship}
              </div>
            </div>

            <a
              href={current.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="tech-pill"
              style={{
                textDecoration: 'none',
                color: '#0e0e14',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                background: '#ffe600',
              }}
            >
              LinkedIn Profile <ExternalLink size={12} />
            </a>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="speech-bubble">
              <MessageSquareQuote
                size={28}
                color="#ff2e7e"
                style={{ marginBottom: 8, display: 'block' }}
              />
              <p style={{ margin: 0, whiteSpace: 'pre-line' }}>“{current.text}”</p>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 10,
              }}
            >
              <button type="button" className="comic-btn" onClick={prevWitness}>
                <ChevronLeft size={18} />
                PREV WITNESS
              </button>
              <span className="font-mono" style={{ fontWeight: 800, fontSize: '0.85rem' }}>
                WITNESS #{activeIdx + 1} OF {RECOMMENDATIONS.length}
              </span>
              <button type="button" className="comic-btn magenta" onClick={nextWitness}>
                NEXT WITNESS
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </article>
      ) : (
        /* Wall of Fame: All 13 Recommendations */
        <div className="witness-wall-grid">
          {RECOMMENDATIONS.map((rec, idx) => (
            <article
              key={rec.id}
              className="comic-panel interactive"
              style={{
                padding: 18,
                borderTop: `8px solid ${rec.accent}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                cursor: 'pointer',
              }}
              onClick={(e) => {
                setActiveIdx(idx);
                setWallMode(false);
                onTriggerSfx(rec.comicTag, e);
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <OptimizedAvatar
                  src={rec.avatar}
                  alt={`Profile photo of ${rec.name}`}
                  width={56}
                  height={56}
                  style={{
                    borderRadius: '50%',
                    border: '3px solid #0e0e14',
                    boxShadow: '3px 3px 0 #0e0e14',
                    objectFit: 'cover',
                    flexShrink: 0,
                  }}
                />
                <div>
                  <h3 className="font-comic" style={{ fontSize: '1.35rem', lineHeight: 1, margin: 0 }}>
                    {rec.name}
                  </h3>
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#3b3b52', marginTop: 2 }}>
                    {rec.headline}
                  </div>
                  <div className="font-mono" style={{ fontSize: '0.65rem', color: '#ff2e7e', fontWeight: 800, marginTop: 2 }}>
                    {rec.dateAndRelationship}
                  </div>
                </div>
              </div>

              <p
                style={{
                  margin: 0,
                  fontSize: '0.88rem',
                  lineHeight: 1.52,
                  background: '#fff8e7',
                  border: '2px solid #0e0e14',
                  padding: 12,
                  borderRadius: 12,
                }}
              >
                “{rec.text}”
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

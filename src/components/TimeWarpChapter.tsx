import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Dices,
  Download,
  LayoutGrid,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { PROFILE, TIMELINE_ERAS } from '../data/portfolioData';

interface TimeWarpChapterProps {
  isStandalonePage?: boolean;
  onTriggerSfx: (text: string, e?: React.MouseEvent) => void;
}

export const TimeWarpChapter: React.FC<TimeWarpChapterProps> = ({
  isStandalonePage = false,
  onTriggerSfx,
}) => {
  const HeadingTag = isStandalonePage ? 'h1' : 'h2';
  // Start on Issue #08 (T-Pro Present) so recruiters immediately see current role, while being able to warp anywhere 2015 -> 2026+
  const [activeIndex, setActiveIndex] = useState<number>(7);
  const [showAllGrid, setShowAllGrid] = useState<boolean>(false);

  const era = TIMELINE_ERAS[activeIndex];

  const goPrev = (e: React.MouseEvent) => {
    const next = (activeIndex - 1 + TIMELINE_ERAS.length) % TIMELINE_ERAS.length;
    setActiveIndex(next);
    onTriggerSfx('REWIND!', e);
  };

  const goNext = (e: React.MouseEvent) => {
    const next = (activeIndex + 1) % TIMELINE_ERAS.length;
    setActiveIndex(next);
    onTriggerSfx('WARP!', e);
  };

  const randomWarp = (e: React.MouseEvent) => {
    let next = activeIndex;
    while (next === activeIndex) {
      next = Math.floor(Math.random() * TIMELINE_ERAS.length);
    }
    setActiveIndex(next);
    onTriggerSfx('TIME-GLITCH!', e);
  };

  return (
    <section aria-label="Trippy Career Time-Warp Timeline">
      <div className="chapter-header">
        <div>
          <span className="narrator-box">
            CHAPTER 02 • 2015 → PRESENT • 9 COMIC ISSUES
          </span>
          <HeadingTag className="chapter-title">THE CAREER TIME-WARP MACHINE</HeadingTag>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            className="comic-btn cyan"
            style={{ fontSize: '1rem', padding: '8px 14px' }}
            onClick={randomWarp}
          >
            <Dices size={17} />
            RANDOM WARP
          </button>
          <button
            type="button"
            className="comic-btn lime"
            style={{ fontSize: '1rem', padding: '8px 14px' }}
            onClick={(e) => {
              setShowAllGrid((v) => !v);
              onTriggerSfx(showAllGrid ? 'SINGLE ISSUE!' : 'ALL 9 ISSUES!', e);
            }}
          >
            <LayoutGrid size={17} />
            {showAllGrid ? 'TIME-WARP VIEW' : 'ALL 9 ISSUES'}
          </button>
          <a
            href={PROFILE.resumePdf}
            download={PROFILE.resumeFilename}
            className="comic-btn"
            style={{ fontSize: '1rem', padding: '8px 14px' }}
            onClick={(e) => onTriggerSfx('PDF SAVED!', e)}
          >
            <Download size={17} />
            DOWNLOAD PDF
          </a>
        </div>
      </div>

      {/* Warped Interactive Era Rail */}
      <div className="timewarp-rail" role="tablist" aria-label="Career Eras">
        {TIMELINE_ERAS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            className={`era-node ${idx === activeIndex && !showAllGrid ? 'active' : ''}`}
            onClick={(e) => {
              setShowAllGrid(false);
              setActiveIndex(idx);
              onTriggerSfx(item.sfx, e);
            }}
          >
            <span className="era-node-issue">{item.issueNumber}</span>
            <span className="era-node-year">{item.yearTag}</span>
            <span className="era-node-company">
              {item.company.split(' ')[0]}
            </span>
          </button>
        ))}
      </div>

      {!showAllGrid ? (
        /* Single Interactive Storyboard Spread */
        <div
          key={era.id}
          className="comic-panel halftone era-stage-panel"
          style={{
            borderTop: `10px solid ${era.accent}`,
          }}
        >
          <div className="era-header-row">
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                <span
                  className="font-mono"
                  style={{
                    background: '#0e0e14',
                    color: '#ffe600',
                    padding: '4px 10px',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                  }}
                >
                  {era.issueNumber} • {era.period}
                </span>
                {era.region && (
                  <span
                    className="font-mono"
                    style={{
                      background: era.accent,
                      color: '#0e0e14',
                      border: '2.5px solid #0e0e14',
                      padding: '3px 10px',
                      fontSize: '0.76rem',
                      fontWeight: 800,
                    }}
                  >
                    {era.region}
                  </span>
                )}
              </div>

              <h3
                className="font-comic"
                style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.7rem)', margin: 0, lineHeight: 1.02 }}
              >
                {era.role}
              </h3>

              <div
                style={{
                  marginTop: 6,
                  fontWeight: 700,
                  fontSize: '1.02rem',
                  color: '#2b2b3d',
                }}
              >
                {era.company}{' '}
                <span style={{ color: '#ff2e7e' }}>// Client: {era.client}</span>
              </div>
            </div>

            <span
              className="sfx-burst"
              style={{
                background: era.accent,
                color: '#0e0e14',
                textShadow: 'none',
              }}
            >
              {era.sfx}
            </span>
          </div>

          {/* Narrator Caption */}
          <p
            style={{
              background: '#fff8e7',
              borderLeft: '6px solid #ff2e7e',
              padding: '12px 16px',
              margin: '0 0 16px',
              fontSize: '1.04rem',
              fontWeight: 600,
              fontStyle: 'italic',
            }}
          >
            “{era.summary}”
          </p>

          {era.achievement && (
            <div
              style={{
                background: '#ffe600',
                border: '3px solid #0e0e14',
                boxShadow: '4px 4px 0 #0e0e14',
                padding: '10px 14px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontWeight: 800,
                marginBottom: 14,
              }}
            >
              <Trophy size={18} />
              <span>{era.achievement}</span>
            </div>
          )}

          {/* Action Panel Bullets */}
          <ul className="era-highlights">
            {era.highlights.map((point, idx) => (
              <li key={point}>
                <span className="bullet-bolt">{idx + 1}</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {/* Tech Utility Belt */}
          <div style={{ marginTop: 18 }}>
            <div
              className="font-mono"
              style={{
                fontSize: '0.74rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                marginBottom: 8,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Sparkles size={14} /> TECH ARSENAL DEPLOYED IN THIS ISSUE:
            </div>
            <div className="skill-pills">
              {era.tech.map((t) => (
                <span
                  key={t}
                  className="tech-pill"
                  style={{ background: era.accent }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Era Controls */}
          <div
            style={{
              marginTop: 24,
              paddingTop: 16,
              borderTop: '3px dashed #0e0e14',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <button type="button" className="comic-btn" onClick={goPrev}>
              <ChevronLeft size={18} />
              PREV ERA
            </button>
            <span className="font-mono" style={{ fontWeight: 800, fontSize: '0.85rem' }}>
              ISSUE {activeIndex + 1} OF {TIMELINE_ERAS.length} ({era.yearTag})
            </span>
            <button type="button" className="comic-btn magenta" onClick={goNext}>
              NEXT ERA
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      ) : (
        /* All 9 Issues Comic Grid */
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 18,
          }}
        >
          {TIMELINE_ERAS.map((item, idx) => (
            <article
              key={item.id}
              className="comic-panel interactive"
              style={{
                padding: 18,
                borderTop: `8px solid ${item.accent}`,
                cursor: 'pointer',
              }}
              onClick={(e) => {
                setActiveIndex(idx);
                setShowAllGrid(false);
                onTriggerSfx(item.sfx, e);
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="font-mono" style={{ fontSize: '0.72rem', fontWeight: 800 }}>
                  {item.issueNumber} • {item.period}
                </span>
                <span
                  className="font-comic"
                  style={{
                    background: item.accent,
                    border: '2px solid #0e0e14',
                    padding: '2px 8px',
                    fontSize: '0.9rem',
                  }}
                >
                  {item.sfx}
                </span>
              </div>
              <h3 className="font-comic" style={{ fontSize: '1.5rem', margin: '8px 0 4px' }}>
                {item.role}
              </h3>
              <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#ff2e7e' }}>
                {item.company} — {item.client}
              </div>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.5, margin: '10px 0' }}>
                {item.summary}
              </p>
              <div className="skill-pills">
                {item.tech.slice(0, 4).map((t) => (
                  <span key={t} className="tech-pill" style={{ fontSize: '0.7rem', padding: '3px 7px' }}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

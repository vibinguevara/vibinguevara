import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Download,
  Film,
  Mail,
  Pause,
  Phone,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react';
import { HERO_GALLERY, PROFILE } from '../data/portfolioData';
import type { RouteKey } from '../seo/seoConfig';
import { OptimizedAvatar } from './OptimizedAvatar';

interface CoverChapterProps {
  onNavigateRoute: (route: RouteKey) => void;
  onTriggerSfx: (text: string, e?: React.MouseEvent) => void;
  onReplayIntro: () => void;
}

export const CoverChapter: React.FC<CoverChapterProps> = ({
  onNavigateRoute,
  onTriggerSfx,
  onReplayIntro,
}) => {
  const [heroIdx, setHeroIdx] = useState<number>(0);
  const [autoPlay, setAutoPlay] = useState<boolean>(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setHeroIdx((i) => (i + 1) % HERO_GALLERY.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const activeHero = HERO_GALLERY[heroIdx];

  return (
    <section aria-label="Comic Cover — Vibinchandar Venkatasubramanian">
      <div className="cover-grid">
        {/* Left Splash Panel */}
        <div className="comic-panel halftone hero-splash trippy-wobble">
          <div>
            <div className="hero-kicker">
              <span className="narrator-box">
                INTEROP COMICS • ISSUE #10+ • EST. 2015
              </span>
              <span className="sfx-burst">HL7® + FHIR®!</span>
            </div>

            <h1
              className="hero-headline comic-title-glitch"
              style={{ marginTop: 16 }}
            >
              VIBINCHANDAR
              <br />
              VENKATASUBRAMANIAN
            </h1>

            <div className="alias-ribbon" style={{ marginTop: 12 }}>
              <Sparkles size={16} />
              <span>A.K.A. VIBIN GUEVARA • {PROFILE.location.toUpperCase()}</span>
            </div>
          </div>

          <p className="hero-statement">
            <strong style={{ color: '#ff2e7e' }}>BREAD &amp; BUTTER:</strong>{' '}
            {PROFILE.statement}
          </p>

          <div className="hero-stats-strip">
            <div className="stat-box">
              <div className="stat-num">10+ YRS</div>
              <div className="stat-label">Healthcare Interop</div>
            </div>
            <div className="stat-box">
              <div className="stat-num">12+ EHRs</div>
              <div className="stat-label">IE • UK • AU • US</div>
            </div>
            <div className="stat-box">
              <div className="stat-num">13</div>
              <div className="stat-label">LinkedIn Witnesses</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a
              href="/experience"
              className="comic-btn"
              onClick={(e) => {
                e.preventDefault();
                onTriggerSfx('WHOOSH!', e);
                onNavigateRoute('experience');
              }}
            >
              <Zap size={18} />
              ENTER TIME-WARP TIMELINE
              <ArrowRight size={18} />
            </a>
            <a
              href="/skills"
              className="comic-btn cyan"
              onClick={(e) => {
                e.preventDefault();
                onTriggerSfx('POW!', e);
                onNavigateRoute('skills');
              }}
            >
              INSPECT SUPERPOWERS
            </a>
            <a
              href="/contact"
              className="comic-btn magenta"
              onClick={(e) => {
                e.preventDefault();
                onTriggerSfx('RING-RING!', e);
                onNavigateRoute('contact');
              }}
            >
              SUMMON VIBIN
            </a>
            <a
              href={PROFILE.resumePdf}
              download={PROFILE.resumeFilename}
              className="comic-btn lime"
              onClick={(e) => onTriggerSfx('PDF SAVED!', e)}
            >
              <Download size={18} />
              GRAB RESUME (.PDF)
            </a>
          </div>
        </div>

        {/* Right Manga / Marvel Rotating Hero Showcase Panel */}
        <div className="comic-panel portrait-panel manga-hero-panel">
          <div className="manga-speedlines-bg" aria-hidden="true" />

          {/* Top Persona Title Bar */}
          <div
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              zIndex: 3,
            }}
          >
            <div
              className="narrator-box"
              style={{
                background: '#0e0e14',
                color: activeHero.accent,
                borderColor: '#ffffff',
                fontSize: '0.95rem',
              }}
            >
              {activeHero.title}
            </div>

            <button
              type="button"
              className="manga-mini-btn"
              onClick={(e) => {
                onTriggerSfx('ACTION!', e);
                onReplayIntro();
              }}
              title="Replay Marvel Opening Intro"
            >
              <Film size={13} />
              INTRO
            </button>
          </div>

          {/* Manga Vertical Stamp + Rotating Hero Medallion */}
          <div className="manga-stage-center">
            <span className="manga-kanji-stamp" aria-hidden="true">
              {activeHero.mangaKanji}
            </span>

            <div
              key={activeHero.id}
              className="portrait-frame manga-hero-slam"
              style={{
                boxShadow: `0 0 0 6px #ffffff, 10px 10px 0 #0e0e14, 0 0 28px ${activeHero.accent}`,
                cursor: 'pointer',
              }}
              onClick={(e) => {
                const next = (heroIdx + 1) % HERO_GALLERY.length;
                setHeroIdx(next);
                onTriggerSfx(HERO_GALLERY[next].sfx, e);
              }}
              title="Click to cycle Vibin's Hero Personas!"
            >
              <OptimizedAvatar
                src={activeHero.src}
                alt={activeHero.alt}
                width={260}
                height={260}
                priority={heroIdx === 0}
              />
            </div>

            <span
              key={`sfx-${activeHero.id}`}
              className="manga-hero-sfx-tag"
              style={{ background: activeHero.accent }}
            >
              {activeHero.sfx}
            </span>
          </div>

          {/* Dynamic Speech Bubble */}
          <div key={`cap-${activeHero.id}`} className="portrait-speech manga-caption-pop">
            “{activeHero.caption}”{' '}
            <a
              href="/projects/temple-tracker"
              onClick={(e) => {
                e.preventDefault();
                onTriggerSfx('OM-SYNC!', e);
                onNavigateRoute('temple-tracker');
              }}
              style={{
                background: '#ffe600',
                border: '2px solid #0e0e14',
                fontWeight: 800,
                padding: '0px 5px',
                color: '#0e0e14',
                textDecoration: 'none',
                display: 'inline-block',
                marginTop: 4,
              }}
            >
            </a>
          </div>

          {/* 6-Pose Hero Filmstrip Selector */}
          <div className="hero-filmstrip" role="tablist" aria-label="Choose Vibin hero pose">
            {HERO_GALLERY.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === heroIdx}
                title={item.title}
                className={`hero-thumb-btn ${idx === heroIdx ? 'active' : ''}`}
                onClick={(e) => {
                  setHeroIdx(idx);
                  onTriggerSfx(item.sfx, e);
                }}
              >
                <OptimizedAvatar
                  src={item.src}
                  alt={item.title}
                  width={42}
                  height={42}
                />
              </button>
            ))}

            <button
              type="button"
              className="hero-play-btn"
              onClick={(e) => {
                setAutoPlay((p) => !p);
                onTriggerSfx(autoPlay ? 'PAUSED!' : 'AUTO-SPIN!', e);
              }}
              title={autoPlay ? 'Pause rotation' : 'Resume rotation'}
              aria-label={autoPlay ? 'Pause hero rotation' : 'Resume hero rotation'}
            >
              {autoPlay ? <Pause size={14} /> : <Play size={14} />}
            </button>
          </div>

          {/* Direct Quick Contact Chips */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 8,
              justifyContent: 'center',
              zIndex: 3,
            }}
          >
            <a
              href={`mailto:${PROFILE.email}`}
              className="tech-pill"
              style={{
                textDecoration: 'none',
                color: '#0e0e14',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Mail size={14} /> {PROFILE.email}
            </a>
            <a
              href={`tel:${PROFILE.phoneRaw}`}
              className="tech-pill"
              style={{
                textDecoration: 'none',
                color: '#0e0e14',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Phone size={14} /> {PROFILE.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

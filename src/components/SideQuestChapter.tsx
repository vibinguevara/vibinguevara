import React from 'react';
import { ArrowLeft, Compass, ExternalLink, Laugh, Map, Sparkles, Zap } from 'lucide-react';
import type { RouteKey } from '../seo/seoConfig';

interface SideQuestChapterProps {
  isStandalonePage?: boolean;
  onNavigateRoute?: (route: RouteKey) => void;
  onTriggerSfx: (text: string, e?: React.MouseEvent) => void;
}

export const SideQuestChapter: React.FC<SideQuestChapterProps> = ({
  isStandalonePage = false,
  onNavigateRoute,
  onTriggerSfx,
}) => {
  const HeadingTag = isStandalonePage ? 'h1' : 'h2';

  return (
    <section aria-label="Temple Tracker Case Study">
      <div className="chapter-header">
        <div>
          <span className="narrator-box">
            CHAPTER 04 • CASE STUDY • MEANWHILE, IN A PARALLEL UNIVERSE...
          </span>
          <HeadingTag className="chapter-title">
            TEMPLE TRACKER
            <span className="tm-circle" aria-label="trademark">
              TM
            </span>
          </HeadingTag>
        </div>
        <span className="sfx-burst" style={{ background: '#ff7a00' }}>
          DIVINE PING!
        </span>
      </div>

      <div className="sidequest-grid">
        {/* Main Side-Quest Comic Panel */}
        <article
          className="comic-panel halftone"
          style={{
            padding: 26,
            background: 'linear-gradient(135deg, #fffdf4 0%, #ffe6cc 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 18,
          }}
        >
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
              <span className="skill-badge" style={{ background: '#ff2e7e', color: '#fff' }}>
                FOUNDER CASE STUDY
              </span>
              <span className="skill-badge">
                PSA: HEALTHCARE INTEROP IS STILL MY BREAD &amp; BUTTER!
              </span>
            </div>

            <h2
              className="font-comic"
              style={{ fontSize: '2.25rem', margin: '0 0 10px', lineHeight: 1 }}
            >
              TEMPLE TRACKER
              <span className="tm-circle" aria-label="trademark">
                TM
              </span>
            </h2>

            <p style={{ margin: 0, fontSize: '1.02rem', lineHeight: 1.6 }}>
              Outside of wiring up hospital EHRs and real-time FHIR® pipes, I founded{' '}
              <strong>
                Temple Tracker
                <span className="tm-circle" aria-label="trademark">
                  TM
                </span>
              </strong>{' '}
              — a dedicated discovery &amp; heritage
              platform built to help travelers, researchers, and devotees explore
              ancient temples, their architecture, history, and visit details without
              hunting across scattered blogs and broken links.
            </p>
          </div>

          {/* THE FUNNY NOTE */}
          <div className="funny-note-box">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 8,
              }}
            >
              <Laugh size={22} />
              <h3 className="font-comic" style={{ fontSize: '1.45rem', margin: 0 }}>
                OFFICIAL FUNNY DISCLAIMER (READ BEFORE PRAYING!)
              </h3>
            </div>
            <p style={{ margin: 0, fontSize: '0.96rem', lineHeight: 1.58, fontWeight: 600 }}>
              After 10+ years persuading stubborn hospital EHRs across three continents
              to talk to each other, I figured tracking ancient temples would be a piece
              of cake. Spoiler alert: at least temples never reject your prayers with an{' '}
              <code
                className="font-mono"
                style={{
                  background: '#0e0e14',
                  color: '#00e5ff',
                  padding: '2px 6px',
                  fontSize: '0.82rem',
                }}
              >
                HL7® NAK — Invalid Segment PID-3
              </code>
              … though syncing accurate darshan timings across centuries-old shrines
              still requires <em>divine interoperability</em>!
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a
              href="https://templetracker.info/"
              target="_blank"
              rel="noreferrer"
              className="comic-btn"
              onClick={(e) => onTriggerSfx('TEMPLE.INFO!', e)}
            >
              <Compass size={18} />
              VISIT TEMPLETRACKER.INFO
              <ExternalLink size={16} />
            </a>
            <a
              href="https://templetracker.com/"
              target="_blank"
              rel="noreferrer"
              className="comic-btn cyan"
              onClick={(e) => onTriggerSfx('TEMPLE.COM!', e)}
            >
              VISIT TEMPLETRACKER.COM
              <ExternalLink size={16} />
            </a>
            {onNavigateRoute && (
              <a
                href="/projects"
                className="comic-btn lime"
                onClick={(e) => {
                  e.preventDefault();
                  onTriggerSfx('PROJECTS!', e);
                  onNavigateRoute('projects');
                }}
              >
                <ArrowLeft size={16} />
                ALL PROJECTS
              </a>
            )}
          </div>
        </article>

        {/* Right Comic Gag Card */}
        <aside
          className="comic-panel"
          style={{
            padding: 24,
            background: '#141422',
            color: '#fff8e7',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={20} color="#ffe600" />
            <span className="font-mono" style={{ color: '#00e5ff', fontWeight: 800, fontSize: '0.78rem' }}>
              DUAL-CLASS ARCHITECTURE SPEC
            </span>
          </div>

          <div
            style={{
              background: '#1f1f36',
              border: '3px solid #00e5ff',
              padding: 16,
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              lineHeight: 1.7,
            }}
          >
            <div style={{ color: '#ffe600' }}> 09:00 AM — DAY JOB (MAIN QUEST)</div>
            <div>PIPE: EHR system integration</div>
            <div style={{ color: '#b8ff00' }}>STATUS: 200 OK (Clinical Interop)</div>
            <br />
            <div style={{ color: '#ff2e7e' }}> 09:00 PM — SIDE QUEST</div>
            <div>PIPE: Devotee → Temple Tracker → Heritage Map</div>
            <div style={{ color: '#00e5ff' }}>STATUS: 108 OM-OK (Zero Karma Dropped)</div>
          </div>

          <div
            style={{
              background: '#ff2e7e',
              color: '#ffffff',
              border: '3px solid #ffffff',
              padding: 14,
              fontWeight: 700,
              fontSize: '0.92rem',
              lineHeight: 1.5,
            }}
          >
            “My day job connects hospitals. My side-quest connects you to ancient
            temples. Either way, if two systems refuse to talk, I’m the guy who builds
            the bridge!”
          </div>
        </aside>
      </div>

      {/* Crawl-rich Case Study Breakdown */}
      <div
        style={{
          marginTop: 22,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 16,
        }}
      >
        <article className="comic-panel" style={{ padding: 18, borderTop: '8px solid #ffe600' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Map size={18} />
            <h3 className="font-comic" style={{ fontSize: '1.45rem', margin: 0 }}>
              THE CHALLENGE
            </h3>
          </div>
          <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.55 }}>
            Information about historic temples, local temple darshan timings, architectural heritage,
            festivals, and routes are fragmented across outdated forums and word-of-mouth.
          </p>
        </article>

        <article className="comic-panel" style={{ padding: 18, borderTop: '8px solid #00e5ff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Zap size={18} />
            <h3 className="font-comic" style={{ fontSize: '1.45rem', margin: 0 }}>
              THE INTEROP MINDSET
            </h3>
          </div>
          <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.55 }}>
            Applied the same data-modeling discipline used in FHIR and HL7v2 clinical
            registries to structure sacred sites, regional heritage metadata, and fast search.
          </p>
        </article>

        <article className="comic-panel" style={{ padding: 18, borderTop: '8px solid #b8ff00' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Compass size={18} />
            <h3 className="font-comic" style={{ fontSize: '1.45rem', margin: 0 }}>
              LIVE &amp; GROWING
            </h3>
          </div>
          <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.55 }}>
            Published on both <strong>templetracker.info</strong> and{' '}
            <strong>templetracker.com</strong>, complemented by cultural storytelling on
            my YouTube channel <strong>@fungiblestory</strong>.
          </p>
        </article>
      </div>
    </section>
  );
};
